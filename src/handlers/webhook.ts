import type { Request, Response } from 'express';
import { transcriptionService } from '../services/transcription.js';
import { storageService } from '../services/storage.js';
import logger from '../utils/logger.js';
import type {
  WebhookEventType,
  RecordingReadyBody,
  VoicemailReceivedBody,
  ProcessableWebhookEvent,
} from '../types/index.js';

/**
 * Queue for processing recordings asynchronously
 * In production, this would be a proper job queue like Bull or BullMQ
 */
interface ProcessingJob {
  type: 'recording' | 'voicemail';
  data: RecordingReadyBody | VoicemailReceivedBody;
  attempts: number;
  createdAt: Date;
}

const processingQueue: ProcessingJob[] = [];
let isProcessing = false;

/**
 * Process the next job in the queue
 */
async function processNextJob(): Promise<void> {
  if (isProcessing || processingQueue.length === 0) {
    return;
  }

  isProcessing = true;
  const job = processingQueue.shift()!;

  try {
    logger.info({ jobType: job.type, callId: job.data.call_id }, 'Processing job');

    if (job.type === 'recording') {
      await processRecording(job.data as RecordingReadyBody);
    } else if (job.type === 'voicemail') {
      await processVoicemail(job.data as VoicemailReceivedBody);
    }

    logger.info({ jobType: job.type, callId: job.data.call_id }, 'Job completed successfully');
  } catch (error) {
    logger.error({ error, jobType: job.type, callId: job.data.call_id }, 'Job failed');

    // Retry logic
    if (job.attempts < 3) {
      job.attempts++;
      processingQueue.push(job);
      logger.info({ attempts: job.attempts, callId: job.data.call_id }, 'Job requeued for retry');
    } else {
      logger.error({ callId: job.data.call_id }, 'Job failed after max retries');
    }
  } finally {
    isProcessing = false;
    // Process next job if available
    if (processingQueue.length > 0) {
      setImmediate(processNextJob);
    }
  }
}

/**
 * Process a call recording - download and transcribe
 */
async function processRecording(data: RecordingReadyBody): Promise<void> {
  logger.info({
    callId: data.call_id,
    recordingId: data.recording_id,
    from: data.from,
    to: data.to,
  }, 'Processing call recording');

  // Check if already processed
  const existing = await storageService.getTranscriptionByCallId(data.call_id);
  if (existing) {
    logger.info({ callId: data.call_id }, 'Recording already transcribed, skipping');
    return;
  }

  // Transcribe the recording
  const transcription = await transcriptionService.transcribe(
    data.url,
    data.call_id,
    data.recording_id,
    {
      from: data.from,
      to: data.to,
      call_flow: data.call_flow,
      username: data.username,
    }
  );

  // Save the transcription
  await storageService.saveTranscription(transcription);

  logger.info({
    callId: data.call_id,
    transcriptionId: transcription.id,
    textLength: transcription.text.length,
  }, 'Call recording transcribed and saved');
}

/**
 * Process a voicemail - use Telzio's transcription if available, otherwise transcribe ourselves
 */
async function processVoicemail(data: VoicemailReceivedBody): Promise<void> {
  logger.info({
    callId: data.call_id,
    hasTranscription: !!data.transcription,
    from: data.from,
    to: data.to,
  }, 'Processing voicemail');

  // Check if already processed
  const existing = await storageService.getTranscriptionByCallId(data.call_id);
  if (existing) {
    logger.info({ callId: data.call_id }, 'Voicemail already transcribed, skipping');
    return;
  }

  let transcription;

  if (data.transcription) {
    // Use Telzio's built-in transcription
    logger.info({ callId: data.call_id }, 'Using Telzio built-in transcription');
    transcription = transcriptionService.createFromTelzioTranscription(
      data.call_id,
      data.transcription,
      {
        from: data.from,
        to: data.to,
        call_flow: data.call_flow,
        username: data.username,
        duration: data.duration,
      }
    );
  } else if (data.file || data.url) {
    // Telzio didn't provide transcription, do it ourselves
    const audioUrl = data.file || data.url;
    const recordingId = data.call_id + '-voicemail';
    
    logger.info({ callId: data.call_id }, 'Telzio transcription not available, transcribing manually');
    transcription = await transcriptionService.transcribe(
      audioUrl,
      data.call_id,
      recordingId,
      {
        from: data.from,
        to: data.to,
        call_flow: data.call_flow,
        username: data.username,
        duration: data.duration,
      }
    );
  } else {
    logger.warn({ callId: data.call_id }, 'No transcription or audio URL available');
    return;
  }

  // Save the transcription
  await storageService.saveTranscription(transcription);

  logger.info({
    callId: data.call_id,
    transcriptionId: transcription.id,
    textLength: transcription.text.length,
    provider: transcription.provider,
  }, 'Voicemail transcribed and saved');
}

/**
 * Main webhook handler
 */
export async function handleWebhook(req: Request, res: Response): Promise<void> {
  try {
    const body = req.body as ProcessableWebhookEvent;
    const eventType = body.EventType as WebhookEventType;

    logger.info({ eventType, callId: (body as any).call_id }, 'Received webhook event');

    switch (eventType) {
      case 'call_recording_ready':
        // Queue recording for transcription
        processingQueue.push({
          type: 'recording',
          data: body as RecordingReadyBody,
          attempts: 0,
          createdAt: new Date(),
        });
        logger.info({ callId: body.call_id }, 'Recording queued for transcription');
        setImmediate(processNextJob);
        break;

      case 'voicemail_received':
        // Queue voicemail for processing
        processingQueue.push({
          type: 'voicemail',
          data: body as VoicemailReceivedBody,
          attempts: 0,
          createdAt: new Date(),
        });
        logger.info({ callId: body.call_id }, 'Voicemail queued for processing');
        setImmediate(processNextJob);
        break;

      default:
        logger.debug({ eventType }, 'Ignoring unhandled event type');
    }

    // Always return 200 quickly to acknowledge webhook receipt
    // Processing happens asynchronously
    res.status(200).json({ success: true, message: 'Webhook received' });
  } catch (error) {
    logger.error({ error }, 'Error handling webhook');
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
}

/**
 * Get queue status
 */
export function getQueueStatus(): { queueLength: number; isProcessing: boolean } {
  return {
    queueLength: processingQueue.length,
    isProcessing,
  };
}

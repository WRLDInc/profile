import OpenAI from 'openai';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { config } from '../utils/config.js';
import logger from '../utils/logger.js';
import type { TranscriptionResult } from '../types/index.js';

/**
 * TranscriptionService handles converting audio recordings to text
 * using either OpenAI Whisper or AssemblyAI
 */
export class TranscriptionService {
  private openai: OpenAI | null = null;
  private provider: 'openai' | 'assemblyai';

  constructor() {
    this.provider = config.transcriptionProvider;
    
    if (this.provider === 'openai' && config.openai.apiKey) {
      this.openai = new OpenAI({
        apiKey: config.openai.apiKey,
      });
    }
    
    logger.info(`TranscriptionService initialized with provider: ${this.provider}`);
  }

  /**
   * Download audio file from URL to local storage
   */
  async downloadAudio(url: string, recordingId: string): Promise<string> {
    const tempDir = path.join(config.storagePath, 'temp');
    
    // Ensure temp directory exists
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const filePath = path.join(tempDir, `${recordingId}.mp3`);
    
    logger.info({ url, filePath }, 'Downloading audio file');

    try {
      const response = await axios({
        method: 'GET',
        url: url,
        responseType: 'stream',
        timeout: 300000, // 5 minute timeout for large files
      });

      const writer = fs.createWriteStream(filePath);
      response.data.pipe(writer);

      return new Promise((resolve, reject) => {
        writer.on('finish', () => {
          logger.info({ filePath }, 'Audio file downloaded successfully');
          resolve(filePath);
        });
        writer.on('error', (error) => {
          logger.error({ error, filePath }, 'Failed to write audio file');
          reject(error);
        });
      });
    } catch (error) {
      logger.error({ error, url }, 'Failed to download audio file');
      throw error;
    }
  }

  /**
   * Transcribe audio using OpenAI Whisper
   */
  async transcribeWithOpenAI(audioPath: string): Promise<string> {
    if (!this.openai) {
      throw new Error('OpenAI client not initialized. Check OPENAI_API_KEY configuration.');
    }

    logger.info({ audioPath }, 'Transcribing with OpenAI Whisper');

    try {
      const audioFile = fs.createReadStream(audioPath);
      
      const transcription = await this.openai.audio.transcriptions.create({
        file: audioFile,
        model: 'whisper-1',
        language: 'en',
        response_format: 'text',
      });

      logger.info('OpenAI transcription completed successfully');
      return transcription;
    } catch (error) {
      logger.error({ error, audioPath }, 'OpenAI transcription failed');
      throw error;
    }
  }

  /**
   * Transcribe audio using AssemblyAI
   */
  async transcribeWithAssemblyAI(audioPath: string): Promise<string> {
    if (!config.assemblyai.apiKey) {
      throw new Error('AssemblyAI API key not configured');
    }

    logger.info({ audioPath }, 'Transcribing with AssemblyAI');

    try {
      // Upload the audio file
      const audioData = fs.readFileSync(audioPath);
      const uploadResponse = await axios.post(
        'https://api.assemblyai.com/v2/upload',
        audioData,
        {
          headers: {
            'Authorization': config.assemblyai.apiKey,
            'Content-Type': 'application/octet-stream',
          },
        }
      );

      const uploadUrl = uploadResponse.data.upload_url;

      // Request transcription
      const transcriptResponse = await axios.post(
        'https://api.assemblyai.com/v2/transcript',
        {
          audio_url: uploadUrl,
          language_code: 'en',
        },
        {
          headers: {
            'Authorization': config.assemblyai.apiKey,
            'Content-Type': 'application/json',
          },
        }
      );

      const transcriptId = transcriptResponse.data.id;

      // Poll for completion
      let transcript = transcriptResponse.data;
      while (transcript.status !== 'completed' && transcript.status !== 'error') {
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        const pollResponse = await axios.get(
          `https://api.assemblyai.com/v2/transcript/${transcriptId}`,
          {
            headers: {
              'Authorization': config.assemblyai.apiKey,
            },
          }
        );
        
        transcript = pollResponse.data;
        logger.debug({ status: transcript.status }, 'AssemblyAI transcription status');
      }

      if (transcript.status === 'error') {
        throw new Error(`AssemblyAI transcription failed: ${transcript.error}`);
      }

      logger.info('AssemblyAI transcription completed successfully');
      return transcript.text;
    } catch (error) {
      logger.error({ error, audioPath }, 'AssemblyAI transcription failed');
      throw error;
    }
  }

  /**
   * Main transcription method - routes to appropriate provider
   */
  async transcribe(
    audioUrl: string,
    callId: string,
    recordingId: string,
    metadata: {
      from: string;
      to: string;
      call_flow?: string;
      username?: string;
      duration?: number;
    }
  ): Promise<TranscriptionResult> {
    logger.info({ callId, recordingId, provider: this.provider }, 'Starting transcription');

    let audioPath: string | null = null;

    try {
      // Download the audio file
      audioPath = await this.downloadAudio(audioUrl, recordingId);

      // Transcribe based on provider
      let text: string;
      if (this.provider === 'openai') {
        text = await this.transcribeWithOpenAI(audioPath);
      } else {
        text = await this.transcribeWithAssemblyAI(audioPath);
      }

      // Create transcription result
      const result: TranscriptionResult = {
        id: uuidv4(),
        call_id: callId,
        recording_id: recordingId,
        text,
        duration: metadata.duration || 0,
        provider: this.provider,
        created_at: new Date().toISOString(),
        metadata: {
          from: metadata.from,
          to: metadata.to,
          call_flow: metadata.call_flow,
          username: metadata.username,
        },
      };

      logger.info({ transcriptionId: result.id, callId }, 'Transcription completed');
      return result;
    } finally {
      // Clean up temp file
      if (audioPath && fs.existsSync(audioPath)) {
        fs.unlinkSync(audioPath);
        logger.debug({ audioPath }, 'Cleaned up temp audio file');
      }
    }
  }

  /**
   * Create transcription result from Telzio's built-in voicemail transcription
   */
  createFromTelzioTranscription(
    callId: string,
    transcription: string,
    metadata: {
      from: string;
      to: string;
      call_flow?: string;
      username?: string;
      duration?: number;
    }
  ): TranscriptionResult {
    return {
      id: uuidv4(),
      call_id: callId,
      text: transcription,
      duration: metadata.duration || 0,
      provider: 'telzio',
      created_at: new Date().toISOString(),
      metadata: {
        from: metadata.from,
        to: metadata.to,
        call_flow: metadata.call_flow,
        username: metadata.username,
      },
    };
  }
}

export const transcriptionService = new TranscriptionService();

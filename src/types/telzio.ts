/**
 * Telzio Webhook Event Types
 */
export type WebhookEventType =
  | 'call_created'
  | 'call_ended'
  | 'call_hungup'
  | 'call_status_changed'
  | 'child_call_connected'
  | 'child_call_created'
  | 'call_recording_ready'
  | 'sms_processed'
  | 'voicemail_received'
  | 'attended_transfer'
  | 'blind_transfer'
  | 'fax_received'
  | 'call_updated'
  | 'call_tagged'
  | 'call_flow_entered';

export type CallDirection = 'inbound' | 'outbound';

export type CallStatusType =
  | 'initializing'
  | 'ringing'
  | 'in-progress'
  | 'cancel'
  | 'noanswer'
  | 'completed';

/**
 * Base webhook body structure
 */
export interface WebhookBody {
  EventType: WebhookEventType;
  date: string | null;
}

/**
 * Recording Ready webhook event - fired when a call recording is available
 */
export interface RecordingReadyBody extends WebhookBody {
  EventType: 'call_recording_ready';
  call_id: string;
  recording_id: string;
  username: string;
  call_flow: string;
  from: string;
  from_name?: string;
  to: string;
  url: string;
}

/**
 * Voicemail Received webhook event - includes transcription from Telzio
 */
export interface VoicemailReceivedBody extends WebhookBody {
  EventType: 'voicemail_received';
  call_id: string;
  parent_call_id: string | null;
  call_flow?: string;
  flow_action_title?: string | null;
  username: string;
  from: string;
  from_name?: string;
  to: string;
  transcription: string | null;
  url: string;
  file?: string;
  duration: number;
}

/**
 * Call Ended webhook event
 */
export interface CallEndedBody extends WebhookBody {
  EventType: 'call_ended';
  call_id: string;
  parent_call_id: string | null;
  call_status: CallStatusType;
  direction?: CallDirection;
  reason: string;
  from: string;
  to: string;
  duration: number;
  billed_duration: number;
  price: number;
  rate: number;
  free_minutes: number;
  was_missed_call?: boolean;
}

/**
 * Union type for all webhook events we process
 */
export type ProcessableWebhookEvent = 
  | RecordingReadyBody 
  | VoicemailReceivedBody 
  | CallEndedBody;

/**
 * Transcription result
 */
export interface TranscriptionResult {
  id: string;
  call_id: string;
  recording_id?: string;
  text: string;
  duration: number;
  provider: 'openai' | 'assemblyai' | 'telzio';
  created_at: string;
  metadata: {
    from: string;
    to: string;
    call_flow?: string;
    username?: string;
  };
}

/**
 * Call analysis result
 */
export interface CallAnalysis {
  id: string;
  transcription_id: string;
  call_id: string;
  summary?: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
  topics?: string[];
  action_items?: string[];
  created_at: string;
}

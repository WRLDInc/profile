import fs from 'fs';
import path from 'path';
import { config } from '../utils/config.js';
import logger from '../utils/logger.js';
import type { TranscriptionResult, CallAnalysis } from '../types/index.js';

/**
 * StorageService handles persisting transcriptions and analysis results
 * In production, this would be replaced with a proper database
 */
export class StorageService {
  private transcriptionsDir: string;
  private analysisDir: string;

  constructor() {
    this.transcriptionsDir = path.join(config.storagePath, 'transcriptions');
    this.analysisDir = path.join(config.storagePath, 'analysis');
    
    this.ensureDirectories();
    logger.info({ storagePath: config.storagePath }, 'StorageService initialized');
  }

  private ensureDirectories(): void {
    [this.transcriptionsDir, this.analysisDir].forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        logger.info({ dir }, 'Created storage directory');
      }
    });
  }

  /**
   * Save a transcription result
   */
  async saveTranscription(transcription: TranscriptionResult): Promise<void> {
    const filePath = path.join(this.transcriptionsDir, `${transcription.id}.json`);
    
    try {
      fs.writeFileSync(filePath, JSON.stringify(transcription, null, 2));
      logger.info({ transcriptionId: transcription.id, filePath }, 'Transcription saved');
    } catch (error) {
      logger.error({ error, transcriptionId: transcription.id }, 'Failed to save transcription');
      throw error;
    }
  }

  /**
   * Get a transcription by ID
   */
  async getTranscription(id: string): Promise<TranscriptionResult | null> {
    const filePath = path.join(this.transcriptionsDir, `${id}.json`);
    
    if (!fs.existsSync(filePath)) {
      return null;
    }

    try {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data) as TranscriptionResult;
    } catch (error) {
      logger.error({ error, id }, 'Failed to read transcription');
      throw error;
    }
  }

  /**
   * Get transcription by call ID
   */
  async getTranscriptionByCallId(callId: string): Promise<TranscriptionResult | null> {
    const files = fs.readdirSync(this.transcriptionsDir);
    
    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(this.transcriptionsDir, file);
        const data = fs.readFileSync(filePath, 'utf-8');
        const transcription = JSON.parse(data) as TranscriptionResult;
        
        if (transcription.call_id === callId) {
          return transcription;
        }
      }
    }
    
    return null;
  }

  /**
   * Get all transcriptions
   */
  async getAllTranscriptions(): Promise<TranscriptionResult[]> {
    const files = fs.readdirSync(this.transcriptionsDir);
    const transcriptions: TranscriptionResult[] = [];
    
    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(this.transcriptionsDir, file);
        const data = fs.readFileSync(filePath, 'utf-8');
        transcriptions.push(JSON.parse(data) as TranscriptionResult);
      }
    }
    
    // Sort by created_at descending
    return transcriptions.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  /**
   * Save a call analysis result
   */
  async saveAnalysis(analysis: CallAnalysis): Promise<void> {
    const filePath = path.join(this.analysisDir, `${analysis.id}.json`);
    
    try {
      fs.writeFileSync(filePath, JSON.stringify(analysis, null, 2));
      logger.info({ analysisId: analysis.id, filePath }, 'Analysis saved');
    } catch (error) {
      logger.error({ error, analysisId: analysis.id }, 'Failed to save analysis');
      throw error;
    }
  }

  /**
   * Get analysis by ID
   */
  async getAnalysis(id: string): Promise<CallAnalysis | null> {
    const filePath = path.join(this.analysisDir, `${id}.json`);
    
    if (!fs.existsSync(filePath)) {
      return null;
    }

    try {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data) as CallAnalysis;
    } catch (error) {
      logger.error({ error, id }, 'Failed to read analysis');
      throw error;
    }
  }

  /**
   * Get analysis by call ID
   */
  async getAnalysisByCallId(callId: string): Promise<CallAnalysis | null> {
    const files = fs.readdirSync(this.analysisDir);
    
    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(this.analysisDir, file);
        const data = fs.readFileSync(filePath, 'utf-8');
        const analysis = JSON.parse(data) as CallAnalysis;
        
        if (analysis.call_id === callId) {
          return analysis;
        }
      }
    }
    
    return null;
  }

  /**
   * Get processing statistics
   */
  async getStats(): Promise<{
    totalTranscriptions: number;
    totalAnalyses: number;
    byProvider: Record<string, number>;
  }> {
    const transcriptions = await this.getAllTranscriptions();
    const analysisFiles = fs.readdirSync(this.analysisDir).filter(f => f.endsWith('.json'));
    
    const byProvider: Record<string, number> = {};
    transcriptions.forEach(t => {
      byProvider[t.provider] = (byProvider[t.provider] || 0) + 1;
    });
    
    return {
      totalTranscriptions: transcriptions.length,
      totalAnalyses: analysisFiles.length,
      byProvider,
    };
  }
}

export const storageService = new StorageService();

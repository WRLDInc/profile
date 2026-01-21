import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export interface Config {
  port: number;
  nodeEnv: string;
  telzio: {
    apiKey: string;
    webhookSecret: string;
  };
  openai: {
    apiKey: string;
  };
  assemblyai: {
    apiKey: string;
  };
  transcriptionProvider: 'openai' | 'assemblyai';
  storagePath: string;
}

function getEnvVar(key: string, required: boolean = true): string {
  const value = process.env[key];
  if (!value && required) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value || '';
}

function getEnvVarWithDefault(key: string, defaultValue: string): string {
  return process.env[key] || defaultValue;
}

export function loadConfig(): Config {
  const provider = getEnvVarWithDefault('TRANSCRIPTION_PROVIDER', 'openai');
  
  if (provider !== 'openai' && provider !== 'assemblyai') {
    throw new Error(`Invalid TRANSCRIPTION_PROVIDER: ${provider}. Must be 'openai' or 'assemblyai'`);
  }

  return {
    port: parseInt(getEnvVarWithDefault('PORT', '3000'), 10),
    nodeEnv: getEnvVarWithDefault('NODE_ENV', 'development'),
    telzio: {
      apiKey: getEnvVar('TELZIO_API_KEY', false),
      webhookSecret: getEnvVar('TELZIO_WEBHOOK_SECRET', false),
    },
    openai: {
      apiKey: getEnvVar('OPENAI_API_KEY', false),
    },
    assemblyai: {
      apiKey: getEnvVar('ASSEMBLYAI_API_KEY', false),
    },
    transcriptionProvider: provider,
    storagePath: getEnvVarWithDefault('STORAGE_PATH', './data'),
  };
}

export const config = loadConfig();

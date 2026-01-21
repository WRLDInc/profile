import express from 'express';
import { config } from './utils/config.js';
import logger from './utils/logger.js';
import { handleWebhook, getQueueStatus } from './handlers/webhook.js';
import { storageService } from './services/storage.js';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  logger.info({ method: req.method, path: req.path }, 'Incoming request');
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  const queueStatus = getQueueStatus();
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    queue: queueStatus,
  });
});

// Telzio webhook endpoint
app.post('/webhook', handleWebhook);

// API endpoints for accessing transcriptions
app.get('/api/transcriptions', async (req, res) => {
  try {
    const transcriptions = await storageService.getAllTranscriptions();
    res.json({
      success: true,
      count: transcriptions.length,
      data: transcriptions,
    });
  } catch (error) {
    logger.error({ error }, 'Failed to get transcriptions');
    res.status(500).json({ success: false, error: 'Failed to get transcriptions' });
  }
});

app.get('/api/transcriptions/:id', async (req, res) => {
  try {
    const transcription = await storageService.getTranscription(req.params.id);
    if (!transcription) {
      res.status(404).json({ success: false, error: 'Transcription not found' });
      return;
    }
    res.json({ success: true, data: transcription });
  } catch (error) {
    logger.error({ error, id: req.params.id }, 'Failed to get transcription');
    res.status(500).json({ success: false, error: 'Failed to get transcription' });
  }
});

app.get('/api/transcriptions/call/:callId', async (req, res) => {
  try {
    const transcription = await storageService.getTranscriptionByCallId(req.params.callId);
    if (!transcription) {
      res.status(404).json({ success: false, error: 'Transcription not found for call' });
      return;
    }
    res.json({ success: true, data: transcription });
  } catch (error) {
    logger.error({ error, callId: req.params.callId }, 'Failed to get transcription by call ID');
    res.status(500).json({ success: false, error: 'Failed to get transcription' });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const stats = await storageService.getStats();
    const queueStatus = getQueueStatus();
    res.json({
      success: true,
      data: {
        ...stats,
        queue: queueStatus,
      },
    });
  } catch (error) {
    logger.error({ error }, 'Failed to get stats');
    res.status(500).json({ success: false, error: 'Failed to get stats' });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Not found' });
});

// Error handler
app.use((err: Error, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  logger.error({ error: err, stack: err.stack }, 'Unhandled error');
  res.status(500).json({ success: false, error: 'Internal server error' });
});

// Start server
app.listen(config.port, () => {
  logger.info({ port: config.port, env: config.nodeEnv }, 'Telzio Call Analysis server started');
  logger.info(`Webhook endpoint: http://localhost:${config.port}/webhook`);
  logger.info(`Health check: http://localhost:${config.port}/health`);
  logger.info(`Transcription provider: ${config.transcriptionProvider}`);
});

export default app;

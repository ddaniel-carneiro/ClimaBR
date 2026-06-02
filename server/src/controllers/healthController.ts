import { Request, Response } from 'express';
import { HealthResponse } from '../types/index.js';

export class HealthController {
  static health(req: Request, res: Response): void {
    const response: HealthResponse = {
      status: 'healthy',
      versao: '1.0.0',
      timestamp: new Date().toISOString()
    };
    res.status(200).json(response);
  }
}

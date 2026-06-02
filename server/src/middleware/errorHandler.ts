import { Request, Response, NextFunction } from 'express';

export class ErrorHandler {
  static handle(err: any, req: Request, res: Response, next: NextFunction): void {
    console.error('Error:', err);

    res.status(500).json({
      erro: 'Erro interno do servidor',
      mensagem: err.message
    });
  }
}

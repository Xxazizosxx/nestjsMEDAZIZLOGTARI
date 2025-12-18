import { Injectable, NestMiddleware, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class RankMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { rank } = req.body;
    if (rank && ![1, 2, 3].includes(Number(rank))) {
      throw new BadRequestException('Le Rank doit être 1, 2 ou 3.');
    }
    next();
  }
}
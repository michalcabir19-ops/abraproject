import { Request, Response } from 'express';
import { StockService } from '../services/stock.service';
import { z } from 'zod';

const StockHistorySchema = z.object({
  symbol: z.string().min(1, "Symbol is required"),
  start_date: z.string().refine((date) => !isNaN(Date.parse(date)), { message: "Invalid start_date format" }),
  end_date: z.string().refine((date) => !isNaN(Date.parse(date)), { message: "Invalid end_date format" }),
}).refine((data) => new Date(data.start_date) < new Date(data.end_date), {
  message: "start_date must be before end_date",
  path: ["start_date"],
});

export class StockController {
  constructor(private stockService: StockService) {}

  async getStockHistory(req: Request, res: Response): Promise<void> {
    try {
      const params = StockHistorySchema.parse(req.query); 
      
      const data = await this.stockService.getStockHistory(
        params.symbol,
        params.start_date,
        params.end_date
      );

      res.json({ status: 'ok', data });

    } catch (error: any) {
      if (error instanceof z.ZodError) {
         res.status(400).json({
          status: 'error',
          message: error.issues[0].message,
        });
        return; 
      }

      console.error('System Error:', error);
      res.status(500).json({ status: 'error', message: 'Failed to fetch stock data' });
    }
  }
}
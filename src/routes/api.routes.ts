import { Router } from 'express';
import { StockController } from '../controllers/stock.controller';

export const createApiRouter = (stockController: StockController): Router => {
  const router = Router();

  router.get('/stock-history', (req, res) => {
    stockController.getStockHistory(req, res);
  });

  return router;
};
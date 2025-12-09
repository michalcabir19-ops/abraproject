import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { StockService } from '../services/stock.service';
import { StockController } from '../controllers/stock.controller';
import { createApiRouter } from '../routes/api.routes';

dotenv.config({ path: path.join(process.cwd(), '.env') });

async function init() {
  try {
    const app: express.Application = express();
    const PORT: number = 3000;

    app.use(cors());
    app.use(express.json());

    const apiKey = process.env.TWELVE_DATA_API_KEY;
    if (!apiKey) {
      throw new Error('TWELVE_DATA_API_KEY is missing in .env file');
    }

    const stockService: StockService = new StockService(apiKey);
    const stockController: StockController = new StockController(stockService);
    const apiRouter: express.Router = createApiRouter(stockController);

    app.use('/api', apiRouter);

    app.get('/health', (req, res) => {
      res.json({ status: 'ok' });
    });

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

init();
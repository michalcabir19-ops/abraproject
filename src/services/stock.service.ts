import axios from 'axios';
import { TwelveDataResponse } from '../interfaces/TwelveDataResponse';
import { StockValue } from '../interfaces/StockValue';


export class StockService {
  private apiKey: string;
  private apiUrl = 'https://api.twelvedata.com/time_series';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private calculateInterval(startDate: string, endDate: string): '1week' | '1day' {
    const startDateObj: Date = new Date(startDate);
    const endDateObj: Date = new Date(endDate);

    const timeDiffMs: number = endDateObj.getTime() - startDateObj.getTime();
    const timeDiffYears: number = timeDiffMs / (1000 * 60 * 60 * 24 * 365.25);

    return timeDiffYears > 2 ? '1week' : '1day';
  }

  async getStockHistory(symbol: string, startDate: string, endDate: string): Promise<StockValue[]> {
    try {
      const interval: string = this.calculateInterval(startDate, endDate);

      const response = await axios.get<TwelveDataResponse>(this.apiUrl, {
        params: {
          symbol,
          interval,
          start_date: startDate,
          end_date: endDate,
          apikey: this.apiKey,
        },
      });

      return response.data.values || [];

    } catch (error: any) {
        throw new Error(`Error while getting stock history: ${error}`);
    }
  }
}
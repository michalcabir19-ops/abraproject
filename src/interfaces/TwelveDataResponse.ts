import { StockValue } from './StockValue';

export interface TwelveDataResponse {
  status?: string;
  message?: string;
  meta?: any;
  values?: StockValue[];
}
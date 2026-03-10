import Stock from "../../Domain/entities/stock";
import { StockDto } from './../dtos/stock.dto';

export interface IStockService {
  findAll(page: number, pageSize: number): Promise<Stock[]>;
  findById(id: string): Promise<Stock | null>;
  create(data: StockDto): Promise<Stock>;
  update(id: string, data: StockDto): Promise<Stock | null>;
  delete(id: string): Promise<void>;
}

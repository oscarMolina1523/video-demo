import Stock from '../entities/stock';

export interface IStockRepository {
  findAll(page: number, pageSize: number): Promise<Stock[]>;
  findById(id: string): Promise<Stock | null>;
  create(data: Stock): Promise<void>;
  update(data: Stock): Promise<void>;
  delete(data: Stock): Promise<void>;
}

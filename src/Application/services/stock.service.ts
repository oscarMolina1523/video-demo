import { inject, injectable } from "tsyringe";
import { IStockService } from "../interfaces/stock.service.interface";
import { IStockRepository } from "../../Domain/repositories/stockRepository.interface";
import { StockDto } from "../dtos/stock.dto";
import Stock from "../../Domain/entities/stock";
import { generateId } from "../../shared/utils/generateId";

@injectable()
export class StockService implements IStockService {
  private readonly _stockRepository: IStockRepository;

  constructor(@inject("IStockRepository") repository: IStockRepository) {
    this._stockRepository = repository;
  }
  
  async findAll(page: number = 1, pageSize: number = 100): Promise<Stock[]> {
    return await this._stockRepository.findAll(page, pageSize);
  }
  
  async findById(id: string) : Promise<Stock | null> {
    return await this._stockRepository.findById(id);
  }
  
  async create(data: StockDto): Promise<Stock> {
    const now = new Date();
    const newData: Stock = {
      ...data,
      id: generateId(), 
      createdAt: now,
      updatedAt: now, 
      createdBy: "system", 
      updatedBy: "system", 
    }
    await this._stockRepository.create(newData);
    return newData;
  }

  async update(id: string, data: StockDto): Promise<Stock | null> {
    const existing = await this._stockRepository.findById(id);
    if (!existing) {
      return null;
    }

    const now = new Date();
    const newData: Stock = {
      ...data,
      id, 
      createdAt: now,
      updatedAt: now, 
      createdBy: "system", 
      updatedBy: "system", 
    }
    await this._stockRepository.update(newData);
    return newData;
  }

  async delete(id: string) : Promise<void> {
    const existing = await this._stockRepository.findById(id);
    if (!existing) {
      return ;
    }
    return await this._stockRepository.delete(existing);
  }
}

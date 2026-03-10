import { inject, injectable } from "tsyringe";
import { IProviderService } from "../interfaces/provider.service.interface";
import { IProviderRepository } from "../../Domain/repositories/providerRepository.interface";
import { ProviderDto } from "../dtos/provider.dto";
import Provider from "../../Domain/entities/provider";
import { generateId } from "../../shared/utils/generateId";

@injectable()
export class ProviderService implements IProviderService {
  private readonly _providerRepository: IProviderRepository;

  constructor(@inject("IProviderRepository") repository: IProviderRepository) {
    this._providerRepository = repository;
  }
  
  async findAll(page: number = 1, pageSize: number = 100): Promise<Provider[]> {
    return await this._providerRepository.findAll(page, pageSize);
  }
  
  async findById(id: string) : Promise<Provider | null> {
    return await this._providerRepository.findById(id);
  }
  
  async create(data: ProviderDto): Promise<Provider> {
    const now = new Date();
    const newData: Provider = {
      ...data,
      id: generateId(), 
      createdAt: now,
      updatedAt: now, 
      createdBy: "system", 
      updatedBy: "system", 
    }
    await this._providerRepository.create(newData);
    return newData;
  }

  async update(id: string, data: ProviderDto): Promise<Provider | null> {
    const existing = await this._providerRepository.findById(id);
    if (!existing) {
      return null;
    }

    const now = new Date();
    const newData: Provider = {
      ...data,
      id, 
      createdAt: now,
      updatedAt: now, 
      createdBy: "system", 
      updatedBy: "system", 
    }
    await this._providerRepository.update(newData);
    return newData;
  }

  async delete(id: string) : Promise<void> {
    const existing = await this._providerRepository.findById(id);
    if (!existing) {
      return ;
    }
    return await this._providerRepository.delete(existing);
  }
}

import { inject, injectable } from "tsyringe";
import { IBrandService } from "../interfaces/brand.service.interface";
import { IBrandRepository } from "../../Domain/repositories/brandRepository.interface";
import { BrandDto } from "../dtos/brand.dto";
import Brand from "../../Domain/entities/brand";
import { generateId } from "../../shared/utils/generateId";

@injectable()
export class BrandService implements IBrandService {
  private readonly _brandRepository: IBrandRepository;

  constructor(@inject("IBrandRepository") repository: IBrandRepository) {
    this._brandRepository = repository;
  }
  
  async findAll(page: number = 1, pageSize: number = 100): Promise<Brand[]> {
    return await this._brandRepository.findAll(page, pageSize);
  }
  
  async findById(id: string) : Promise<Brand | null> {
    return await this._brandRepository.findById(id);
  }
  
  async create(data: BrandDto): Promise<Brand> {
    const now = new Date();
    const newData: Brand = {
      ...data,
      id: generateId(), 
      createdAt: now,
      updatedAt: now, 
      createdBy: "system", 
      updatedBy: "system", 
    }
    await this._brandRepository.create(newData);
    return newData;
  }

  async update(id: string, data: BrandDto): Promise<Brand | null> {
    const existing = await this._brandRepository.findById(id);
    if (!existing) {
      return null;
    }

    const now = new Date();
    const newData: Brand = {
      ...data,
      id, 
      createdAt: now,
      updatedAt: now, 
      createdBy: "system", 
      updatedBy: "system", 
    }
    await this._brandRepository.update(newData);
    return newData;
  }

  async delete(id: string) : Promise<void> {
    const existing = await this._brandRepository.findById(id);
    if (!existing) {
      return ;
    }
    return await this._brandRepository.delete(existing);
  }
}

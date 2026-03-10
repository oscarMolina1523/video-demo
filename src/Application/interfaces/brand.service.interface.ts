import Brand from "../../Domain/entities/brand";
import { BrandDto } from './../dtos/brand.dto';

export interface IBrandService {
  findAll(page: number, pageSize: number): Promise<Brand[]>;
  findById(id: string): Promise<Brand | null>;
  create(data: BrandDto): Promise<Brand>;
  update(id: string, data: BrandDto): Promise<Brand | null>;
  delete(id: string): Promise<void>;
}

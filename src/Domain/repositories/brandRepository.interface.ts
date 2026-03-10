import Brand from '../entities/brand';

export interface IBrandRepository {
  findAll(page: number, pageSize: number): Promise<Brand[]>;
  findById(id: string): Promise<Brand | null>;
  create(data: Brand): Promise<void>;
  update(data: Brand): Promise<void>;
  delete(data: Brand): Promise<void>;
}

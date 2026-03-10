import Provider from '../entities/provider';

export interface IProviderRepository {
  findAll(page: number, pageSize: number): Promise<Provider[]>;
  findById(id: string): Promise<Provider | null>;
  create(data: Provider): Promise<void>;
  update(data: Provider): Promise<void>;
  delete(data: Provider): Promise<void>;
}

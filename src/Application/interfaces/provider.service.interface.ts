import Provider from "../../Domain/entities/provider";
import { ProviderDto } from './../dtos/provider.dto';

export interface IProviderService {
  findAll(page: number, pageSize: number): Promise<Provider[]>;
  findById(id: string): Promise<Provider | null>;
  create(data: ProviderDto): Promise<Provider>;
  update(id: string, data: ProviderDto): Promise<Provider | null>;
  delete(id: string): Promise<void>;
}

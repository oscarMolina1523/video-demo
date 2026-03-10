import { EntityType } from "../utils/entityTypes";
import {
  SqlEntitySettings,
  SqlColumnSettings,
} from "../builders/sqlEntitySettings";
import { IEntitiesService } from "../interface/entitiesService.interface";
import { injectable } from "tsyringe";

@injectable()
export class EntitiesService implements IEntitiesService {
  private entities = new Map<EntityType, SqlEntitySettings>();

  constructor() {
    this.buildEntities();
  }

  GetSettings(type: EntityType): SqlEntitySettings {
    const settings = this.entities.get(type);
    if (!settings) {
      throw new Error(`Entidad no encontrada: ${type}`);
    }
    return settings;
  }

  private buildEntities(): void {
        this.entities.set(EntityType.Brand, this.getBrandSettings());
    this.entities.set(EntityType.Product, this.getProductSettings());
    this.entities.set(EntityType.Provider, this.getProviderSettings());
    this.entities.set(EntityType.User, this.getUserSettings());
    this.entities.set(EntityType.Stock, this.getStockSettings());
  }

    
  private getBrandSettings(): SqlEntitySettings {
    const columns: SqlColumnSettings[] = [
        new SqlColumnSettings("ID", "id", true),
            new SqlColumnSettings("NAME", "name", false),
            new SqlColumnSettings("DESCRIPTION", "description", false),
            new SqlColumnSettings("IMAGE", "image", false),
            new SqlColumnSettings("CREATEDAT", "createdAt", false),
            new SqlColumnSettings("UPDATEDAT", "updatedAt", false),
            new SqlColumnSettings("CREATEDBY", "createdBy", false),
            new SqlColumnSettings("UPDATEDBY", "updatedBy", false),
        ];
    return new SqlEntitySettings("BRANDS", columns);
  }

  private getProductSettings(): SqlEntitySettings {
    const columns: SqlColumnSettings[] = [
        new SqlColumnSettings("ID", "id", true),
            new SqlColumnSettings("NAME", "name", false),
            new SqlColumnSettings("DATE", "date", false),
            new SqlColumnSettings("DESCRIPTION", "description", false),
            new SqlColumnSettings("BRANDID", "brandId", false),
            new SqlColumnSettings("CREATEDAT", "createdAt", false),
            new SqlColumnSettings("UPDATEDAT", "updatedAt", false),
            new SqlColumnSettings("CREATEDBY", "createdBy", false),
            new SqlColumnSettings("UPDATEDBY", "updatedBy", false),
        ];
    return new SqlEntitySettings("PRODUCTS", columns);
  }

  private getProviderSettings(): SqlEntitySettings {
    const columns: SqlColumnSettings[] = [
        new SqlColumnSettings("ID", "id", true),
            new SqlColumnSettings("NAME", "name", false),
            new SqlColumnSettings("ADDRESS", "address", false),
            new SqlColumnSettings("PHONE", "phone", false),
            new SqlColumnSettings("EMAIL", "email", false),
            new SqlColumnSettings("CREATEDAT", "createdAt", false),
            new SqlColumnSettings("UPDATEDAT", "updatedAt", false),
            new SqlColumnSettings("CREATEDBY", "createdBy", false),
            new SqlColumnSettings("UPDATEDBY", "updatedBy", false),
        ];
    return new SqlEntitySettings("PROVIDERS", columns);
  }

  private getUserSettings(): SqlEntitySettings {
    const columns: SqlColumnSettings[] = [
        new SqlColumnSettings("ID", "id", true),
            new SqlColumnSettings("USERNAME", "username", false),
            new SqlColumnSettings("EMAIL", "email", false),
            new SqlColumnSettings("PASSWORD", "password", false),
            new SqlColumnSettings("CREATEDAT", "createdAt", false),
            new SqlColumnSettings("UPDATEDAT", "updatedAt", false),
            new SqlColumnSettings("CREATEDBY", "createdBy", false),
            new SqlColumnSettings("UPDATEDBY", "updatedBy", false),
        ];
    return new SqlEntitySettings("USERS", columns);
  }

  private getStockSettings(): SqlEntitySettings {
    const columns: SqlColumnSettings[] = [
        new SqlColumnSettings("ID", "id", true),
            new SqlColumnSettings("PRODUCTID", "productId", false),
            new SqlColumnSettings("COUNT", "count", false),
            new SqlColumnSettings("DATE", "date", false),
            new SqlColumnSettings("CREATEDAT", "createdAt", false),
            new SqlColumnSettings("UPDATEDAT", "updatedAt", false),
            new SqlColumnSettings("CREATEDBY", "createdBy", false),
            new SqlColumnSettings("UPDATEDBY", "updatedBy", false),
        ];
    return new SqlEntitySettings("STOCKS", columns);
  }

}
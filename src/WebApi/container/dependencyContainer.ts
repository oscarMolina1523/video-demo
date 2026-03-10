import { container } from "tsyringe";
import { IStockRepository } from "./../../Domain/repositories/stockRepository.interface";
import { StockRepository } from "./../../Infrastructure/repositories/stock.repository";
import { IStockService } from "./../../Application/interfaces/stock.service.interface";
import { StockService } from "./../../Application/services/stock.service";
import { StockController } from "./../controllers/stock.controller";
import { IUserRepository } from "./../../Domain/repositories/userRepository.interface";
import { UserRepository } from "./../../Infrastructure/repositories/user.repository";
import { IUserService } from "./../../Application/interfaces/user.service.interface";
import { UserService } from "./../../Application/services/user.service";
import { UserController } from "./../controllers/user.controller";
import { IProviderRepository } from "./../../Domain/repositories/providerRepository.interface";
import { ProviderRepository } from "./../../Infrastructure/repositories/provider.repository";
import { IProviderService } from "./../../Application/interfaces/provider.service.interface";
import { ProviderService } from "./../../Application/services/provider.service";
import { ProviderController } from "./../controllers/provider.controller";
import { IProductRepository } from "./../../Domain/repositories/productRepository.interface";
import { ProductRepository } from "./../../Infrastructure/repositories/product.repository";
import { IProductService } from "./../../Application/interfaces/product.service.interface";
import { ProductService } from "./../../Application/services/product.service";
import { ProductController } from "./../controllers/product.controller";
import { IBrandRepository } from "./../../Domain/repositories/brandRepository.interface";
import { BrandRepository } from "./../../Infrastructure/repositories/brand.repository";
import { IBrandService } from "./../../Application/interfaces/brand.service.interface";
import { BrandService } from "./../../Application/services/brand.service";
import { BrandController } from "./../controllers/brand.controller";
import { ISingletonSqlConnection } from '../../Infrastructure/interface/dbConnection.interface';
import { SingletonSqlConnection } from '../../Infrastructure/database/dbConnection';
import { ISqlCommandOperationBuilder } from "../../Infrastructure/interface/sqlCommandOperation.interface";
import { SqlCommandOperationBuilder } from "../../Infrastructure/builders/sqlCommandOperation.builder";
import { EntitiesService } from "../../Infrastructure/services/entities.service";
import { IEntitiesService } from "../../Infrastructure/interface/entitiesService.interface";
//builder, database connection and entity service
container.registerSingleton<ISingletonSqlConnection>('ISingletonSqlConnection', SingletonSqlConnection);
container.register<ISqlCommandOperationBuilder>('IOperationBuilder', { useClass: SqlCommandOperationBuilder });
container.registerSingleton<IEntitiesService>('IEntityService', EntitiesService);

// AUTO-GENERATED MODULE REGISTRATIONS
// Stock
container.register<IStockRepository>("IStockRepository", { useClass: StockRepository });
container.register<IStockService>("IStockService", { useClass: StockService });
container.register<StockController>("StockController", { useClass: StockController });
// User
container.register<IUserRepository>("IUserRepository", { useClass: UserRepository });
container.register<IUserService>("IUserService", { useClass: UserService });
container.register<UserController>("UserController", { useClass: UserController });
// Provider
container.register<IProviderRepository>("IProviderRepository", { useClass: ProviderRepository });
container.register<IProviderService>("IProviderService", { useClass: ProviderService });
container.register<ProviderController>("ProviderController", { useClass: ProviderController });
// Product
container.register<IProductRepository>("IProductRepository", { useClass: ProductRepository });
container.register<IProductService>("IProductService", { useClass: ProductService });
container.register<ProductController>("ProductController", { useClass: ProductController });
// Brand
container.register<IBrandRepository>("IBrandRepository", { useClass: BrandRepository });
container.register<IBrandService>("IBrandService", { useClass: BrandService });
container.register<BrandController>("BrandController", { useClass: BrandController });
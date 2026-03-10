import { StockSchemas } from "./schemas/stock.schema";
import { StockPaths } from "./paths/stock.path";
import { UserSchemas } from "./schemas/user.schema";
import { UserPaths } from "./paths/user.path";
import { ProviderSchemas } from "./schemas/provider.schema";
import { ProviderPaths } from "./paths/provider.path";
import { ProductSchemas } from "./schemas/product.schema";
import { ProductPaths } from "./paths/product.path";
import { BrandSchemas } from "./schemas/brand.schema";
import { BrandPaths } from "./paths/brand.path";
export const OpenApiSpecification = {
  openapi: "3.0.0",
  info: {
    title: "My API",
    version: "1.0.0",
    description: "Auto-generated API documentation"
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local server"
    }
  ],
  paths: {
    ...StockPaths,
    ...UserPaths,
    ...ProviderPaths,
    ...ProductPaths,
    ...BrandPaths,},
  components: {
    securitySchemes: {
      BearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    },
    schemas: {
      ...StockSchemas,
      ...UserSchemas,
      ...ProviderSchemas,
      ...ProductSchemas,
      ...BrandSchemas,}
  }
};
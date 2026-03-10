import "reflect-metadata";
//AUTO-IMPORT-DOTENV
import express from "express";
import { initializeDatabase } from "./Infrastructure/database/initializeDatabase";
//AUTO-IMPORT-CONTAINER
import "./WebApi/container/dependencyContainer";
//AUTO-IMPORT-ROUTES
import stockRoutes from "./WebApi/routes/stock.routes";
import userRoutes from "./WebApi/routes/user.routes";
import providerRoutes from "./WebApi/routes/provider.routes";
import productRoutes from "./WebApi/routes/product.routes";
import brandRoutes from "./WebApi/routes/brand.routes";
//AUTO-IMPORT-OPENAPI
import { apiReference } from "@scalar/express-api-reference";
import { OpenApiSpecification } from "./WebApi/docs/openapi";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

//AUTO-REGISTER-OPENAPI
app.use(
	"/api-docs",
	apiReference({
		spec: {
			content: OpenApiSpecification,
		},
	})
);
//AUTO-REGISTER-ROUTES
app.use("/stock", stockRoutes);
app.use("/user", userRoutes);
app.use("/provider", providerRoutes);
app.use("/product", productRoutes);
app.use("/brand", brandRoutes);

async function startServer() {
  await initializeDatabase();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
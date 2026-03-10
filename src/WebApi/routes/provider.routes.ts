import express from "express";
import { container } from "tsyringe";
import { ProviderController } from "../controllers/provider.controller";

const router = express.Router();
const controller = container.resolve(ProviderController);

router.post("/", controller.create);
router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);

export default router;

import { inject, injectable } from "tsyringe";
import { Request, Response } from "express";
import { IStockService } from './../../Application/interfaces/stock.service.interface';

@injectable()
export class StockController {

  private readonly _stockService: IStockService;

  constructor(@inject("IStockService") service: IStockService) {
    this._stockService = service;
  }

  getAll= async (req: Request, res: Response)=> {
    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.pageSize) || 100;
    const result = await this._stockService.findAll(page, pageSize);
    res.json(result);
  }

  create= async (req: Request, res: Response)=> {
    const result = await this._stockService.create(req.body);
    res.status(201).json(result);
  }

  getById= async (req: Request, res: Response)=> {
    const id = req.params.id as string;
    const result = await this._stockService.findById(id);
    res.json(result);
  }

  update= async (req: Request, res: Response)=> {
    const id = req.params.id as string;
    const result = await this._stockService.update(id, req.body);
    res.json(result);
  }

  delete= async (req: Request, res: Response)=> {
    const id = req.params.id as string;
    await this._stockService.delete(id);
    res.status(204).send();
  }
}

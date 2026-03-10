import { inject, injectable } from "tsyringe";
import { Request, Response } from "express";
import { IBrandService } from './../../Application/interfaces/brand.service.interface';

@injectable()
export class BrandController {

  private readonly _brandService: IBrandService;

  constructor(@inject("IBrandService") service: IBrandService) {
    this._brandService = service;
  }

  getAll= async (req: Request, res: Response)=> {
    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.pageSize) || 100;
    const result = await this._brandService.findAll(page, pageSize);
    res.json(result);
  }

  create= async (req: Request, res: Response)=> {
    const result = await this._brandService.create(req.body);
    res.status(201).json(result);
  }

  getById= async (req: Request, res: Response)=> {
    const id = req.params.id as string;
    const result = await this._brandService.findById(id);
    res.json(result);
  }

  update= async (req: Request, res: Response)=> {
    const id = req.params.id as string;
    const result = await this._brandService.update(id, req.body);
    res.json(result);
  }

  delete= async (req: Request, res: Response)=> {
    const id = req.params.id as string;
    await this._brandService.delete(id);
    res.status(204).send();
  }
}

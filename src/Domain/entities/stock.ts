import BaseModel from "./base.model";

export default class Stock extends BaseModel {
  productId: string;
  count: number;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;

  constructor({
    id,
    productId,
    count,
    date,
    createdAt,
    updatedAt,
    createdBy,
    updatedBy,
  }: {
    id: string;
    productId: string;
    count: number;
    date: Date;
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
    updatedBy: string;
  }) {
    super(id);
    this.productId = productId;
    this.count = count;
    this.date = date;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.createdBy = createdBy;
    this.updatedBy = updatedBy;
  }
}

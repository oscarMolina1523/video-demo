import { SqlCommand } from "../interface/sqlCommand.interface";
import { injectable } from "tsyringe";
import { ISingletonSqlConnection } from "../interface/dbConnection.interface";
import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
import { getDatabasePath } from "../../shared/utils/databasePath";

@injectable()
export class SingletonSqlConnection implements ISingletonSqlConnection {
  private static instance: SingletonSqlConnection;
  private db!: Database;

  public constructor() {}

  public static getInstance(): SingletonSqlConnection {
    if (!SingletonSqlConnection.instance) {
      SingletonSqlConnection.instance = new SingletonSqlConnection();
    }
    return SingletonSqlConnection.instance;
  }

  async openConnection(): Promise<void> {
    if (!this.db) {
      this.db = await open({
        filename: getDatabasePath(),
        driver: sqlite3.Database,
      });
      console.log("Conexión SQLite abierta");
    }
  }

  async closeConnection(): Promise<void> {
    if (this.db) {
      await this.db.close();
      this.db = undefined as any;
      console.log("Conexión SQLite cerrada");
    }
  }

  async executeNonQuery(command: SqlCommand): Promise<void> {
    await this.openConnection();
    const params = this.mapParameters(command.parameters);
    await this.db.run(command.query, params);
  }

  async executeQuery(command: SqlCommand): Promise<any[]> {
    await this.openConnection();
    const params = this.mapParameters(command.parameters);
    return await this.db.all(command.query, params);
  }

  async executeScalar(command: SqlCommand): Promise<any> {
    await this.openConnection();
    const params = this.mapParameters(command.parameters);
    return await this.db.get(command.query, params);
  }


  private mapParameters(parameters: { name: string; value: any }[]) {
    const mapped: any = {};
    for (const p of parameters) {
      mapped[p.name] = p.value;
    }
    return mapped;
  }
}

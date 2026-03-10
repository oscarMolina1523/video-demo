import sqlite3 from "sqlite3";
import { open } from "sqlite";
import { getDatabasePath } from "../../shared/utils/databasePath";

export async function initializeDatabase(): Promise<void> {
  const db = await open({
    filename: getDatabasePath(),
    driver: sqlite3.Database,
  });

  try {

  await db.exec(`
    CREATE TABLE IF NOT EXISTS BRANDS (
        ID TEXT PRIMARY KEY,
        NAME TEXT,
        DESCRIPTION TEXT,
        IMAGE TEXT,
        CREATEDAT DATETIME,
        UPDATEDAT DATETIME,
        CREATEDBY TEXT,
        UPDATEDBY TEXT
    );
    `);

    console.log("✔ Brand ready");
  await db.exec(`
    CREATE TABLE IF NOT EXISTS PRODUCTS (
        ID TEXT PRIMARY KEY,
        NAME TEXT,
        DATE DATETIME,
        DESCRIPTION TEXT,
        BRANDID TEXT,
        CREATEDAT DATETIME,
        UPDATEDAT DATETIME,
        CREATEDBY TEXT,
        UPDATEDBY TEXT
    );
    `);

    console.log("✔ Product ready");
  await db.exec(`
    CREATE TABLE IF NOT EXISTS PROVIDERS (
        ID TEXT PRIMARY KEY,
        NAME TEXT,
        ADDRESS TEXT,
        PHONE INTEGER,
        EMAIL TEXT,
        CREATEDAT DATETIME,
        UPDATEDAT DATETIME,
        CREATEDBY TEXT,
        UPDATEDBY TEXT
    );
    `);

    console.log("✔ Provider ready");
  await db.exec(`
    CREATE TABLE IF NOT EXISTS USERS (
        ID TEXT PRIMARY KEY,
        USERNAME TEXT,
        EMAIL TEXT,
        PASSWORD TEXT,
        CREATEDAT DATETIME,
        UPDATEDAT DATETIME,
        CREATEDBY TEXT,
        UPDATEDBY TEXT
    );
    `);

    console.log("✔ User ready");
  await db.exec(`
    CREATE TABLE IF NOT EXISTS STOCKS (
        ID TEXT PRIMARY KEY,
        PRODUCTID TEXT,
        COUNT INTEGER,
        DATE DATETIME,
        CREATEDAT DATETIME,
        UPDATEDAT DATETIME,
        CREATEDBY TEXT,
        UPDATEDBY TEXT
    );
    `);

    console.log("✔ Stock ready");
  

    console.log("\n SQLite database initialized correctly.");

  } catch (error) {
    console.error(" Database init error:", error);
  }
}
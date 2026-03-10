import path from "path";

export const getDatabasePath = (): string => {
// siempre resuelve desde donde ejecutas npm run dev
return path.resolve(process.cwd(), "app.db");
};
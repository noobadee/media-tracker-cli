import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Film } from "../types/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const directoryPath = path.join(__dirname, "..", ".data");


export async function readJSONFile(chosenMedia: string): Promise<Film[]> {
  
  const filePath = path.join(directoryPath, `${chosenMedia}.json`);

  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw);

  } catch (err: unknown) {

    if (err instanceof Error && "code" in err && err.code === "ENOENT") {
      return createStorage(filePath);
    }

    console.error(err);
  }

  return [];
}

export async function writeJSONFile(chosenMedia: string, newData: Film[]): Promise<void> {

  const filePath = path.join(directoryPath, `${chosenMedia}.json`);

  try {
    await fs.writeFile(filePath, JSON.stringify(newData, null, 2), "utf-8");

  } catch (err) {

    console.error(err);
  }
}

async function createStorage(filePath: string) {

  const tmpPath = `${directoryPath}.tmp`;

  try {
    await fs.mkdir(directoryPath, { recursive: true });
    await fs.writeFile(tmpPath, JSON.stringify([], null, 2), "utf-8");
    await fs.rename(tmpPath, filePath);

  } catch (err) {

    await fs.unlink(tmpPath).catch(() => {});
    console.error("Failed to create file at:", filePath);
  }

  return [];
}
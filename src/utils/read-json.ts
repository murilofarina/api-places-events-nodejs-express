import fs from "fs/promises";

export const readJsonFile = async <T>(path: string): Promise<T> => {

    const data = await fs.readFile(path, "utf-8");
    return JSON.parse(data) as T;

}
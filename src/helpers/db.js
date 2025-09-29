import fs from "fs/promises";

export async function readDB(path) {
    try {
        const data = await fs.readFile(path, "utf-8");
        return JSON.parse(data || "[]");
    } catch {
        return [];
    }
}

export async function writeDB(path, data) {
    await fs.writeFile(path, JSON.stringify(data, null, 2));
}

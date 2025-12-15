import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { success } from "zod";

const RECETTE_FILE = path.join(process.cwd(), "data", "recettes.json");

export async function GET() {
  try {
    const data = await fs.readFile(RECETTE_FILE, "utf-8");
    const recettes = JSON.parse(data);
    return NextResponse.json({ success: true, data: recettes });
  } catch {
    return NextResponse.json({ success: true, data: [] });
  }
}

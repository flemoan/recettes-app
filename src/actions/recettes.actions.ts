"use server";

import { recetteSchema, type Recette } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";

const RECETTE_FILE = path.join(process.cwd(), "data", "recettes.json");

// assurer que le dossier data existe
async function dataDirectory() {
  const dataDir = path.join(process.cwd(), "data");
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

// lire les recettes
async function lireRecettes(): Promise<Recette[]> {
  try {
    await dataDirectory();
    const data = await fs.readFile(RECETTE_FILE, "utf-8");
    return JSON.parse(data); // convertir en tableau js
  } catch {
    return [];
  }
}

// serveur action : ajouter une recette
export async function ajouterRecette(formData: FormData) {
  // 1 - Extraire les données
  const data = {
    nom: formData.get("nom"),
    categorie: formData.get("categorie"),
    origine: formData.get("origine"),
    instructions: formData.get("instructions"),
    ingredients: formData.get("ingredients"),
    image: formData.get("image"),
  };

  // 2 - validation coté serveur avec zod
  const validation = recetteSchema.safeParse(data);
  if (!validation.success) {
    return {
      success: false,
      errors: validation.error.flatten().fieldErrors,
    };
  }

  // 3 - créer la nouvelle recette
  const newRecette: Recette = {
    id: Date.now().toString(),
    dateCreation: new Date().toISOString(),
    ...validation.data,
  };

  // 4 - Lire les recettes existantes
  const recettes = await lireRecettes();

  // 5 - ajouter la nouvelle recette
  recettes.push(newRecette);

  // 6 - sauvegarder dans le fichier
  await dataDirectory();
  await fs.writeFile(RECETTE_FILE, JSON.stringify(recettes, null, 2));

  // 7 - revalider le cache de la page
  revalidatePath("/mes-recettes");
  return {
    success: true,
    data: newRecette,
  };
}

// server action : récupérer toutes les recettes locales
export async function getRecettesLocales() {
  return await lireRecettes();
}

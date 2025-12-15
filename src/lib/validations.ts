import { z } from "zod";

export const recetteSchema = z.object({
  nom: z
    .string()
    .min(3, "Le nom doit contenir au moins 3 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),

  categorie: z.string().min(1, "La catégorie est obligatoire"),

  origine: z.string().min(2, "L'origine doit contenir au moins 2 caractères"),

  instructions: z
    .string()
    .min(20, "Les instructions doivent contenir au moins 20 caractères")
    .max(2000, "Les instructions ne peuvent pas dépasser 2000 caractères"),

  ingredients: z
    .string()
    .min(5, "Les ingrédients doivent contenir au moins 5 caractères")
    .max(500, "Les ingrédients ne peuvent pas dépasser 500 caractères"),

  image: z
    .string()
    .url("L'URL de l'image doit être valide")
    .optional()
    .or(z.literal("")),
});

export type RecetteFormData = z.infer<typeof recetteSchema>;

export interface Recette extends RecetteFormData {
  id: string;
  dateCreation: string;
}

"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { recetteSchema, type RecetteFormData } from "@/lib/validations";
import { ajouterRecette } from "@/actions/recettes.actions";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useState } from "react";
import { Value } from "@radix-ui/react-select";

export function RecetteForm() {
  // etats locaux
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  //configuration avec react hook form
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RecetteFormData>({ resolver: zodResolver(recetteSchema) });

  // fonction onSubmit
  const onSubmit = async (data: RecetteFormData) => {
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value || "");
    });

    const result = await ajouterRecette(formData);

    if (result.success) {
      setMessage({ type: "success", text: "Recette ajoutée avec succès !" });
      reset();
    } else {
      setMessage({
        type: "error",
        text: "Erreur lors de l'ajout de la recette",
      });
    }

    setIsSubmitting(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ajouter une nouvelle recette</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="nom">Nom de la recette *</Label>
            <Input id="nom" {...register("nom")} />
            {errors.nom && (
              <p className="text-sm text-red-500 mt-1">{errors.nom.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="categorie">Catégorie *</Label>
            <Input
              id="categorie"
              {...register("categorie")}
              placeholder="Ex: Dessert, Plat principal"
            />
            {errors.categorie && (
              <p className="text-sm text-red-500 mt-1">
                {errors.categorie.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="origine">Origine *</Label>
            <Input
              id="origine"
              {...register("origine")}
              placeholder="Ex: France, Italie"
            />
            {errors.origine && (
              <p className="text-sm text-red-500 mt-1">
                {errors.origine.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="ingredients">Ingrédients *</Label>
            <Textarea
              id="ingredients"
              {...register("ingredients")}
              rows={4}
              placeholder="Liste des ingrédients..."
            />
            {errors.ingredients && (
              <p className="text-sm text-red-500 mt-1">
                {errors.ingredients.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="instructions">Instructions *</Label>
            <Textarea
              id="instructions"
              {...register("instructions")}
              rows={6}
              placeholder="Étapes de préparation..."
            />
            {errors.instructions && (
              <p className="text-sm text-red-500 mt-1">
                {errors.instructions.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="image">URL image (optionnel)</Label>
            <Input
              id="image"
              {...register("image")}
              placeholder="https://..."
            />
            {errors.image && (
              <p className="text-sm text-red-500 mt-1">
                {errors.image.message}
              </p>
            )}
          </div>

          {message && (
            <div
              className={`p-3 rounded ${
                message.type === "success"
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {message.text}
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Ajout en cours..." : "Ajouter la recette"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

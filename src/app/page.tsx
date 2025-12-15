import { RecetteCard } from "@/components/RecetteCard";

// fetch depuis API externe
async function getRecettesExternes() {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s=",
    {
      next: { revalidate: 3600 }, // Cache 1h
    }
  );

  if (!res.ok) {
    throw new Error("Erreur lors du fetch des recettes");
  }

  const data = await res.json();
  return data.meals || [];
}

export default async function Home() {
  const recettes = await getRecettesExternes();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Recettes depuis API Externe (TheMealDB)
      </h1>
      <p className="text-gray-600 mb-8">
        Ces recettes proviennent de l&apos;API publique TheMealDB (fetch externe
        avec cache)
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recettes.slice(0, 12).map((recette: any) => (
          <RecetteCard
            key={recette.idMeal}
            nom={recette.strMeal}
            categorie={recette.strCategory}
            origine={recette.strArea}
            image={recette.strMealThumb}
            instructions={recette.strInstructions}
          />
        ))}
      </div>
    </div>
  );
}

import { RecetteCard } from "@/components/RecetteCard";
import { RecetteForm } from "@/components/RecetteForm";
import { getRecettesLocales } from "@/actions/recettes.actions";

export default async function MesRecettesPage() {
  const recettes = await getRecettesLocales();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-6">Mes Recettes Personnelles</h1>
        <p className="text-gray-600 mb-8">
          Recettes stockées localement via Server Actions et fichier JSON
        </p>
      </div>

      <RecetteForm />

      <div>
        <h2 className="text-2xl font-semibold mb-4">
          Recettes enregistrées ({recettes.length})
        </h2>

        {recettes.length === 0 ? (
          <p className="text-gray-500">
            Aucune recette pour le moment. Ajoutez-en une ci-dessus !
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recettes.map((recette) => (
              <RecetteCard
                key={recette.id}
                nom={recette.nom}
                categorie={recette.categorie}
                origine={recette.origine}
                image={recette.image}
                instructions={recette.instructions}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

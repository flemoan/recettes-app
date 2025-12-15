import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import Image from "next/image";

interface RecetteCardProps {
  nom: string;
  categorie: string;
  origine: string;
  image?: string;
  instructions?: string;
}

export function RecetteCard({
  nom,
  categorie,
  origine,
  image,
  instructions,
}: RecetteCardProps) {
  return (
    <Card className="overflow-hidden">
      {image && (
        <div className="relative h-48 w-full">
          <Image
            src={image}
            alt={nom}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle>{nom}</CardTitle>
        <CardDescription>
          {categorie} . {origine}
        </CardDescription>
      </CardHeader>
      {instructions && (
        <CardContent>
          <p className="text-sm line-clamp-3">{instructions}</p>
        </CardContent>
      )}
    </Card>
  );
}

import recettesData from '@/recettes_quotidien_france.json';
import RecipeDetailClient from './RecipeDetailClient';
import Link from 'next/link';

export function generateStaticParams() {
  return (recettesData as any[]).map((recette) => ({
    id: recette.id.toString(),
  }));
}

export default async function RecipeDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const recetteId = resolvedParams.id;
  const recette = (recettesData as any[]).find((r) => r.id === recetteId);

  // Si on passe un mauvais ID dans l'URL
  if (!recette) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h1 className="text-2xl font-bold mb-4 text-white">Recette introuvable</h1>
        <Link href="/" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  return <RecipeDetailClient recette={recette} />;
}

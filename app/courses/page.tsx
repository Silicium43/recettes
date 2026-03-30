'use client';

import { useState, useMemo } from 'react';
import { useShoppingStore, useStore } from '@/store/useShoppingStore';
// Assurez-vous d'avoir ce fichier ou ajustez le chemin vers vos recettes.
// Le type d'import dépendra de la configuration de votre projet.
import recettesData from '@/recettes_quotidien_france.json'; // ou "@/data/recettes.json" selon votre structure

type Ingredient = {
  nom: string;
  quantite: number;
  unite: string;
  rayon: string;
};

type Recette = {
  id: string;
  titre: string;
  portions_de_base: number;
  ingredients: Ingredient[];
};

const recettes = recettesData as Recette[];

const appetiteMultipliers = {
  petit: 0.75,
  normal: 1.0,
  gros: 1.25,
};

// Fonction optionnelle pour uniformiser certains noms (ex: "Jaunes d'œufs" -> "Œufs") afin de mieux les fusionner
function normalizeIngredientName(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('œuf') || lower.includes('oeuf')) return 'Œufs';
  // Ajoutez d'autres règles de normalisation ici si besoin
  return name;
}

export default function CoursesPage() {
  // Utilisation du custom hook useStore pour contrer le hydration mismatch de Zustand Persist
  const meals = useStore(useShoppingStore, (state) => state.meals);
  
  // State local React pour les checkboxes d'ingrédients barrés
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // Memoisation du calcul des ingrédients
  const shoppingListByRayon = useMemo(() => {
    if (!meals) return {}; // Pas encore hydraté

    const list: Record<string, { quantite: number; unite: string; rayon: string }> = {};

    meals.forEach((meal) => {
      const recette = recettes.find((r) => r.id.toString() === meal.id_recette.toString());
      if (!recette) return;

      const ratio = (meal.portions / recette.portions_de_base) * appetiteMultipliers[meal.appetit];

      recette.ingredients.forEach((ing) => {
        // Uniformisation du nom pour mieux regrouper
        const nomNormalise = normalizeIngredientName(ing.nom);
        // Clé unique pour grouper par nom normalisé + unité + rayon
        const key = `${nomNormalise}-${ing.unite}-${ing.rayon}`;
        const quantiteCalculee = ing.quantite * ratio;

        if (list[key]) {
          list[key].quantite += quantiteCalculee;
        } else {
          list[key] = {
            quantite: quantiteCalculee,
            unite: ing.unite,
            rayon: ing.rayon,
          };
        }
      });
    });

    // Arrondis et groupement par rayon
    const grouped: Record<string, { key: string; nom: string; quantite: number; unite: string }[]> = {};

    Object.entries(list).forEach(([key, data]) => {
      const nom = key.split('-')[0];
      // Arrondis finals pour éviter les chiffres absurdes (ex: 3.6 deviennent 4)
      let finalQuantite = Math.round(data.quantite);

      // Si c'est une toute petite quantité (ex sel, poivre qui serait 0.3), on peut avoir besoin d'un traitement spécial,
      // mais Math.round est souvent suffisant pour ce qui est demandé.
      if (finalQuantite === 0 && data.quantite > 0) finalQuantite = 1; // On garde au moins 1 s'il y en avait

      if (!grouped[data.rayon]) {
        grouped[data.rayon] = [];
      }

      grouped[data.rayon].push({
        key,
        nom,
        quantite: finalQuantite,
        unite: data.unite
      });
    });

    return grouped;
  }, [meals]);

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Tant que l'hydratation Zustand n'est pas faite, on évite le rendu côté serveur des données
  if (!meals) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <p className="text-gray-500">Chargement de votre liste de courses...</p>
      </main>
    );
  }

  const rayons = Object.keys(shoppingListByRayon).sort();

  return (
    <main className="min-h-screen pb-32 pt-[env(safe-area-inset-top)] px-4 sm:px-6 animate-fade-up">
      <div className="max-w-xl mx-auto mt-6">
        
        {/* Notebook Header */}
        <h1 className="text-4xl md:text-5xl font-heading text-nonna-text italic mb-8 relative inline-block">
          <span className="relative z-10">La Liste du marché</span>
          <div className="absolute left-0 bottom-1.5 w-full h-3 bg-nonna-chianti/15 -z-10 -rotate-1"></div>
        </h1>
        
        {rayons.length === 0 ? (
          <div className="lined-paper p-10 text-center min-h-[350px] flex flex-col items-center justify-center animate-fade-up delay-200">
            <span className="text-5xl opacity-40 mb-4 block">🍋</span>
            <p className="font-heading text-2xl text-nonna-chiantidark italic">Panier vide</p>
            <p className="text-nonna-muted text-sm mt-3 font-medium max-w-[200px]">Sélectionnez des recettes de Nonna pour préparer le marché.</p>
          </div>
        ) : (
          <div className="lined-paper min-h-[500px] pb-12 mb-8 animate-fade-up delay-200">
            <div className="pt-8 px-4 md:px-12">
              {rayons.map((rayon) => (
                <div key={rayon} className="mb-10 pl-8 md:pl-10 relative z-10">
                  
                  {/* Category Subheading */}
                  <h2 className="text-xl font-heading font-bold text-nonna-chianti mb-5 flex items-center gap-3">
                    <span className="w-6 h-px bg-nonna-chianti/40"></span>
                    {rayon}
                  </h2>
                  
                  <ul className="space-y-5">
                    {shoppingListByRayon[rayon].map((ing) => {
                      const isChecked = checkedItems[ing.key];
                      return (
                        <li key={ing.key} className="flex">
                          <button
                            onClick={() => toggleCheck(ing.key)}
                            className="flex-1 text-left flex items-baseline gap-4 focus:outline-none group relative"
                            aria-pressed={isChecked}
                          >
                            {/* Checkbox vintage circle */}
                            <div className={`mt-1 w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors duration-300 ${isChecked ? 'border-nonna-chianti/30 bg-nonna-chianti/10' : 'border-nonna-muted/30 group-hover:border-nonna-chianti/30'}`}>
                              {isChecked && (
                                <svg className="w-full h-full text-nonna-chianti scale-75" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                              )}
                            </div>
                            
                            {/* Ingredient Text */}
                            <div className="flex-1 flex justify-between items-baseline min-w-0 pr-4">
                              <span className={`text-[17px] font-medium strike-line transition-all duration-300 ${isChecked ? 'is-checked text-nonna-muted/60' : 'text-nonna-text'}`}>
                                {ing.nom}
                              </span>
                              <span className={`ml-4 flex-shrink-0 text-base font-bold tabular-nums transition-colors ${isChecked ? 'text-nonna-muted/30' : 'text-nonna-olivedark'}`}>
                                {ing.quantite > 0 ? ing.quantite : ''} 
                                <span className="ml-1 text-xs opacity-70 font-semibold uppercase">{ing.unite && ing.unite !== 'pièce' && ing.unite !== 'pièces' ? ing.unite : ''}</span>
                              </span>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Export / Share Button */}
        {rayons.length > 0 && (
          <div className="mt-8 flex justify-center pb-8 animate-fade-up delay-400">
            <button
              onClick={() => {
                let text = "🛒 Ma Liste de Courses (Nonna)\n\n";
                rayons.forEach((rayon) => {
                  const items = shoppingListByRayon[rayon].filter((ing) => !checkedItems[ing.key]);
                  if (items.length > 0) {
                    text += `📍 ${rayon.toUpperCase()}\n`;
                    items.forEach((ing) => {
                      text += `• ${ing.quantite > 0 ? ing.quantite : ''} ${ing.unite !== 'pièce' && ing.unite !== 'pièces' ? ing.unite + ' ' : ''}${ing.nom}\n`;
                    });
                    text += '\n';
                  }
                });

                if (navigator.share) {
                  navigator.share({
                    title: 'Ma Liste de Courses',
                    text: text,
                  }).catch((error) => console.log('Share error', error));
                } else {
                  navigator.clipboard.writeText(text);
                  alert('Liste copiée dans le presse-papier !');
                }
              }}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-nonna-chianti px-8 py-4 font-bold uppercase tracking-widest text-white shadow-warm hover:bg-nonna-chiantidark hover:shadow-warm-hover hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-nonna-chianti/40"
            >
              <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              <span>Esporta</span>
            </button>
          </div>
        )}

      </div>
    </main>
  );
}

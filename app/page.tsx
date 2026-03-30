'use client';

import { useMemo, useState, useCallback, useEffect } from 'react';
import { type Recette } from '@/lib/recipes';
import { RecipeCard } from '@/components/RecipeCard';
import { Search, X, ChefHat, Filter } from 'lucide-react';
import recettesData from '@/recettes_quotidien_france.json';

function getRegimesUniques(recettesList: Recette[]): string[] {
  const set = new Set<string>();
  (recettesList || []).forEach((r) =>
    ((r && r.regimes) ? r.regimes : []).forEach((reg) => set.add(reg)),
  );
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'fr'));
}

function recetteContientIngredient(recette: Recette, mot: string): boolean {
  const motNorm = mot.toLowerCase().trim();
  if (!motNorm) return false;
  return ((recette && recette.ingredients) ? recette.ingredients : []).some((ing) =>
    ((ing && ing.nom) ? ing.nom : '').toLowerCase().includes(motNorm),
  );
}

function scoreAntiGaspi(recette: Recette, ingredientsAEcouler: string[]): number {
  if (ingredientsAEcouler.length === 0) return 0;
  return ingredientsAEcouler.filter((mot) =>
    recetteContientIngredient(recette, mot),
  ).length;
}

export default function CataloguePage() {
  const [recettes, setRecettes] = useState<Recette[]>(recettesData as Recette[]);
  const [search, setSearch] = useState('');
  const [regimesActifs, setRegimesActifs] = useState<Set<string>>(new Set());
  const [ingredientsInterdits, setIngredientsInterdits] = useState<string[]>([]);
  const [inputIngredient, setInputIngredient] = useState('');
  const [ingredientsAEcouler, setIngredientsAEcouler] = useState<string[]>([]);
  const [inputAEcouler, setInputAEcouler] = useState('');

  const [showFilters, setShowFilters] = useState(false);

  const regimesUniques = useMemo(() => getRegimesUniques(recettes), [recettes]);

  const toggleRegime = useCallback((regime: string) => {
    setRegimesActifs((prev) => {
      const next = new Set(prev);
      if (next.has(regime)) next.delete(regime);
      else next.add(regime);
      return next;
    });
  }, []);

  const ajouterIngredientInterdit = useCallback(() => {
    const val = inputIngredient.trim();
    if (!val) return;
    setIngredientsInterdits((prev) =>
      prev.some((i) => i.toLowerCase() === val.toLowerCase()) ? prev : [...prev, val],
    );
    setInputIngredient('');
  }, [inputIngredient]);

  const retirerIngredientInterdit = useCallback((ing: string) => {
    setIngredientsInterdits((prev) => prev.filter((i) => i !== ing));
  }, []);

  const ajouterIngredientAEcouler = useCallback(() => {
    const val = inputAEcouler.trim();
    if (!val) return;
    setIngredientsAEcouler((prev) =>
      prev.some((i) => i.toLowerCase() === val.toLowerCase()) ? prev : [...prev, val],
    );
    setInputAEcouler('');
  }, [inputAEcouler]);

  const retirerIngredientAEcouler = useCallback((ing: string) => {
    setIngredientsAEcouler((prev) => prev.filter((i) => i !== ing));
  }, []);

  const recettesFiltrees = useMemo(() => {
    const filtrees = (recettes || []).filter((r) => {
      const matchSearch =
        !search.trim() || ((r && r.titre) ? r.titre : '').toLowerCase().includes(search.toLowerCase().trim());
      const matchRegimes =
        regimesActifs.size === 0 || ((r && r.regimes) ? r.regimes : []).some((reg) => regimesActifs.has(reg));
      const sansIngredientInterdit =
        ingredientsInterdits.length === 0 ||
        !ingredientsInterdits.some((interdit) => recetteContientIngredient(r, interdit));
      return matchSearch && matchRegimes && sansIngredientInterdit;
    });

    if (ingredientsAEcouler.length === 0) return filtrees;

    return [...filtrees].sort((a, b) => {
      const scoreA = scoreAntiGaspi(a, ingredientsAEcouler);
      const scoreB = scoreAntiGaspi(b, ingredientsAEcouler);
      return scoreB - scoreA;
    });
  }, [recettes, search, regimesActifs, ingredientsInterdits, ingredientsAEcouler]);

  return (
    <div className="flex flex-1 flex-col gap-6 py-4 animate-fade-up delay-100">

      {/* 1. Header Nonna */}
      <header className="flex flex-col items-center justify-center text-center gap-2 mb-4 mt-2 relative">
        <ChefHat className="h-10 w-10 text-nonna-chianti opacity-80 mb-1" strokeWidth={1.5} />
        <h1 className="text-4xl md:text-5xl font-heading text-nonna-chiantidark italic">
          On va faire les courses ?
        </h1>
        <p className="text-sm md:text-base text-nonna-muted max-w-sm font-medium mt-1 uppercase tracking-widest px-4">
          On mange quoi ?
        </p>

        {/* Simple decorative stroke under title */}
        <div className="w-16 h-px bg-nonna-chianti mt-3 opacity-30"></div>
      </header>

      {/* 2. Bloc de recherche "Reçu" */}
      <div className="bg-nonna-beige rounded-2xl p-5 shadow-warm border border-nonna-muted/10 relative overflow-hidden transition-all duration-300 z-10 tablecloth-border">

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-nonna-muted" />
            <input
              type="search"
              placeholder="Que mange-t-on ce soir ?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border-none bg-nonna-dough py-4 pl-12 pr-4 text-[15px] font-medium text-nonna-text placeholder-nonna-muted focus:outline-none focus:ring-2 focus:ring-nonna-chianti/40 shadow-inner"
              aria-label="Rechercher une recette"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center justify-center w-14 rounded-2xl transition-colors ${showFilters ? 'bg-nonna-chianti text-white shadow-warm' : 'bg-nonna-dough text-nonna-muted hover:bg-nonna-beige hover:text-nonna-text'}`}
          >
            <Filter className="h-5 w-5" />
          </button>
        </div>

        {/* Panneau de filtres déroulant */}
        {showFilters && (
          <div className="mt-5 pt-5 border-t border-nonna-muted/10 flex flex-col gap-6 animate-fade-up">

            {/* Régimes */}
            {regimesUniques.length > 0 && (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-nonna-chianti">Régimes alimentaires</span>
                <div className="flex flex-wrap gap-2">
                  {regimesUniques.map((regime) => {
                    const actif = regimesActifs.has(regime);
                    return (
                      <button
                        key={regime}
                        type="button"
                        onClick={() => toggleRegime(regime)}
                        className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${actif
                          ? 'bg-nonna-olive text-white shadow-warm ring-2 ring-nonna-olive ring-offset-2 ring-offset-nonna-beige'
                          : 'bg-nonna-dough text-nonna-muted hover:bg-nonna-muted/20 hover:text-nonna-text'
                          }`}
                      >
                        {regime}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Ingrédients */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-nonna-chianti">Sans... (Exclus)</span>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    placeholder="Ex: Piment..."
                    value={inputIngredient}
                    onChange={(e) => setInputIngredient(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') { e.preventDefault(); ajouterIngredientInterdit(); }
                    }}
                    className="flex-1 min-w-[120px] rounded-xl border-none bg-nonna-dough py-2.5 px-4 text-sm font-medium focus:ring-2 focus:ring-nonna-chianti/40 shadow-inner"
                  />
                  <button
                    type="button"
                    onClick={ajouterIngredientInterdit}
                    className="rounded-xl bg-nonna-chianti px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-nonna-chiantidark transition-colors"
                  >
                    +
                  </button>
                </div>
                {ingredientsInterdits.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {ingredientsInterdits.map((ing) => (
                      <span key={ing} className="inline-flex items-center gap-1.5 rounded-full bg-nonna-chianti/10 px-3 py-1.5 text-xs font-semibold text-nonna-chianti border border-nonna-chianti/20">
                        {ing}
                        <button onClick={() => retirerIngredientInterdit(ing)} className="opacity-60 hover:opacity-100"><X className="h-3.5 w-3.5" /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-nonna-olive">Avec... (Anti-gaspi)</span>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    placeholder="Ex: Courgette..."
                    value={inputAEcouler}
                    onChange={(e) => setInputAEcouler(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') { e.preventDefault(); ajouterIngredientAEcouler(); }
                    }}
                    className="flex-1 min-w-[120px] rounded-xl border-none bg-nonna-dough py-2.5 px-4 text-sm font-medium focus:ring-2 focus:ring-nonna-olive/40 shadow-inner"
                  />
                  <button
                    type="button"
                    onClick={ajouterIngredientAEcouler}
                    className="rounded-xl bg-nonna-olive px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-nonna-olivedark transition-colors"
                  >
                    +
                  </button>
                </div>
                {ingredientsAEcouler.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {ingredientsAEcouler.map((ing) => (
                      <span key={ing} className="inline-flex items-center gap-1.5 rounded-full bg-nonna-olive/10 px-3 py-1.5 text-xs font-semibold text-nonna-olivedark border border-nonna-olive/20">
                        {ing}
                        <button onClick={() => retirerIngredientAEcouler(ing)} className="opacity-60 hover:opacity-100"><X className="h-3.5 w-3.5" /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        )}
      </div>

      {/* 3. Grille Organique de Recettes */}
      <section className="mt-4 columns-1 sm:columns-2 gap-6 space-y-6 pb-4">
        {recettesFiltrees.length === 0 ? (
          <div className="col-span-full py-16 text-center break-inside-avoid">
            <span className="text-4xl mb-4 block opacity-60">🌿</span>
            <p className="font-heading text-xl text-nonna-chianti italic">Niente...</p>
            <p className="text-sm font-medium text-nonna-muted mt-2">Aucune recette ne correspond.</p>
          </div>
        ) : (
          recettesFiltrees.map((recette, i) => (
            <div key={recette.id} className="break-inside-avoid animate-fade-up" style={{ animationDelay: `${(i % 5) * 100}ms` }}>
              <RecipeCard
                recette={recette}
                matchScore={ingredientsAEcouler.length > 0 ? scoreAntiGaspi(recette, ingredientsAEcouler) : 0}
                matchTotal={ingredientsAEcouler.length}
              />
            </div>
          ))
        )}
      </section>

    </div>
  );
}

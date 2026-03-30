'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useShoppingStore, Appetit } from '@/store/useShoppingStore';

// Même fonction pour assurer la cohérence des gradients avec la page d'accueil
function getWarmGradient(id: string | number) {
  const gradients = [
    'from-nonna-chianti to-amber-700',
    'from-amber-600 to-nonna-olive',
    'from-nonna-olive to-emerald-800',
    'from-orange-800 to-nonna-chiantidark',
    'from-nonna-chiantidark to-rose-900',
  ];
  return gradients[Number(id) % gradients.length];
}

export default function RecipeDetailClient({ recette }: { recette: any }) {
  const addMeal = useShoppingStore((state) => state.addMeal);

  const [portions, setPortions] = useState(recette?.portions_de_base || 2);
  const [appetit, setAppetit] = useState<Appetit>('normal');
  const [isAdded, setIsAdded] = useState(false);

  if (!recette) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center animate-fade-up">
        <span className="text-6xl opacity-30 mb-6 block">🍅</span>
        <h1 className="text-3xl font-heading font-bold text-nonna-chianti mb-4">Recette égarée</h1>
        <Link href="/" className="text-nonna-muted underline decoration-2 underline-offset-4 hover:text-nonna-chianti transition-colors">
          Retour au carnet
        </Link>
      </div>
    );
  }

  const handleAddMeal = () => {
    addMeal({
      id_recette: parseInt(recette.id, 10),
      portions,
      appetit,
    });
    
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const gradient = getWarmGradient(recette.id);

  return (
    <div className="w-full pb-16 animate-fade-up">
      {/* 1. Header Edge-to-Edge minimal avec effet papier déchiré */}
      <div className={`-mx-4 md:-mx-6 -mt-6 mb-4 h-[220px] md:h-[300px] relative flex flex-col justify-end bg-gradient-to-br ${gradient} torn-edge-mask shadow-inner`}>
        <div className="absolute inset-0 bg-black/15 mix-blend-overlay"></div>
        
        {/* Bouton Retour Flottant */}
        <div className="absolute top-6 left-4 md:left-6 z-20">
          <Link 
            href="/" 
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-nonna-beige/95 text-nonna-chianti shadow-warm backdrop-blur-sm transition-transform hover:scale-105"
            aria-label="Retour à l'accueil"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* 2. Dispositif de Grid/Flex "Breathe Naturally" */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col gap-10">
        
        {/* Titre et Tags dans le flux naturel */}
        <div className="flex flex-col gap-4">
          {recette.regimes && recette.regimes.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {recette.regimes.map((regime: string) => (
                <span key={regime} className="inline-flex items-center rounded-full bg-nonna-olive/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-nonna-olivedark border border-nonna-olive/20">
                  {regime}
                </span>
              ))}
            </div>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-nonna-text tracking-tight leading-tight">
            {recette.titre}
          </h1>
        </div>
        
        {/* Contrôles (Carte) */}
        <div className="bg-nonna-beige rounded-[35px] p-6 md:p-8 shadow-warm border border-nonna-muted/10 relative tablecloth-border w-full flex flex-col md:flex-row gap-6 md:gap-10 justify-between items-center">
          
          <div className="flex flex-col gap-1 items-center md:items-start w-full md:w-auto">
             <span className="text-xs font-bold uppercase tracking-widest text-nonna-muted">Temps de prép.</span>
             <span className="text-2xl font-heading font-bold text-nonna-chianti italic">{recette.temps_preparation_minutes} <span className="text-lg">min</span></span>
          </div>

          <div className="h-px w-full md:w-px md:h-16 bg-nonna-muted/20"></div>

          <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-center">
             <div className="flex-1 flex flex-col gap-2 items-center md:items-start">
                <label className="text-xs font-bold uppercase tracking-widest text-nonna-muted">Portions</label>
                <div className="flex items-center bg-nonna-dough rounded-full p-1 border border-nonna-muted/10">
                   <button onClick={() => setPortions(Math.max(1, portions - 1))} className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-nonna-beige text-nonna-chianti shadow-sm transition-colors font-bold text-xl leading-none" aria-label="Moins">-</button>
                   <span className="w-10 text-center font-bold text-nonna-text text-lg">{portions}</span>
                   <button onClick={() => setPortions(portions + 1)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-nonna-beige text-nonna-chianti shadow-sm transition-colors font-bold text-xl leading-none" aria-label="Plus">+</button>
                </div>
             </div>

             <div className="flex-1 flex flex-col gap-2 items-center md:items-start">
                <label className="text-xs font-bold uppercase tracking-widest text-nonna-muted">Appétit</label>
                <div className="relative">
                  <select 
                    value={appetit}
                    onChange={(e) => setAppetit(e.target.value as Appetit)}
                    className="appearance-none bg-nonna-dough rounded-full py-2.5 pl-4 pr-10 border border-nonna-muted/10 text-sm font-bold text-nonna-text focus:ring-2 focus:ring-nonna-chianti/40 outline-none w-full"
                  >
                    <option value="petit">Petit</option>
                    <option value="normal">Normal</option>
                    <option value="gros">Gros</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-nonna-chianti">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
             </div>
          </div>
          
          <button 
            onClick={handleAddMeal} 
            disabled={isAdded}
            className={`w-full md:w-auto px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-300 shadow-warm outline-none flex-shrink-0 flex items-center justify-center gap-2 ${
              isAdded ? 'bg-nonna-olive text-white ring-2 ring-offset-2 ring-offset-nonna-beige ring-nonna-olive' : 'bg-nonna-chianti text-white hover:bg-nonna-chiantidark ring-2 ring-offset-2 ring-offset-nonna-beige ring-transparent focus:ring-nonna-chianti'
            }`}
          >
            {isAdded ? (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                Ajouté
              </>
            ) : (
              'Au Marché'
            )}
          </button>
        </div>

        {/* 3. Liste des Ingrédients Élégante */}
        <div className="mb-14 animate-fade-up delay-200">
           <h2 className="text-2xl md:text-3xl font-heading font-bold text-nonna-chiantidark mb-8 flex items-center gap-4">
             <span className="w-10 h-px bg-nonna-chiantidark/60"></span>
             Ce qu'il vous faut
           </h2>
           <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {recette.ingredients.map((ing: any, index: number) => {
                const appetitMultipliers = { petit: 0.75, normal: 1.0, gros: 1.25 };
                const ratio = (portions / recette.portions_de_base) * appetitMultipliers[appetit];
                let quantiteAffichee = ing.quantite * ratio;
                quantiteAffichee = Math.round(quantiteAffichee * 10) / 10;
                
                return (
                  <li key={index} className="flex justify-between items-baseline border-b border-nonna-muted/10 pb-3 group">
                    <span className="text-[17px] font-medium text-nonna-text/90 group-hover:text-nonna-chianti transition-colors">
                      {ing.nom}
                    </span>
                    <span className="font-bold text-nonna-chiantidark ml-4 tabular-nums text-right text-lg">
                      {quantiteAffichee > 0 ? quantiteAffichee : ''} 
                      <span className="ml-1 text-xs opacity-70 font-semibold uppercase tracking-wider">
                        {ing.unite && ing.unite !== 'pièce' && ing.unite !== 'pièces' ? ing.unite : ''}
                      </span>
                    </span>
                  </li>
                );
              })}
           </ul>
        </div>

        {/* 4. Préparation avec Lettrines */}
        {recette.etapes && recette.etapes.length > 0 && (
          <div className="animate-fade-up delay-300">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-nonna-chiantidark mb-10 flex items-center gap-4">
              <span className="w-10 h-px bg-nonna-chiantidark/60"></span>
              La Préparation
            </h2>
            <div className="space-y-10">
              {recette.etapes.map((etape: string, index: number) => (
                <p key={index} className="text-[17px] leading-relaxed text-nonna-text/90 md:text-lg clearfix">
                  <span className="drop-cap">{index + 1}</span>
                  <span className="block pt-1">{etape}</span>
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

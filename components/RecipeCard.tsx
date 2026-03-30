import Link from 'next/link';
import { Timer } from 'lucide-react';
import { Recette, formatDuree } from '@/lib/recipes';

type Props = {
  recette: Recette;
  matchScore?: number;
  matchTotal?: number;
  onSelect?: () => void;
};

function getRecipeCategory(recette: Recette): 'pasta' | 'meat' | 'veg' | 'potato' | 'rice' {
  const ingredientsStr = recette.ingredients.map(i => i.nom.toLowerCase()).join(' ');
  
  if (ingredientsStr.includes('pâte') || ingredientsStr.includes('spaghetti') || ingredientsStr.includes('macaroni') || ingredientsStr.includes('penne')) return 'pasta';
  if (ingredientsStr.includes('boeuf') || ingredientsStr.includes('poulet') || ingredientsStr.includes('porc') || ingredientsStr.includes('veau') || ingredientsStr.includes('dinde') || ingredientsStr.includes('saucisse')) return 'meat';
  if (ingredientsStr.includes('pomme de terre') || ingredientsStr.includes('patate')) return 'potato';
  if (ingredientsStr.includes('riz') || ingredientsStr.includes('risotto')) return 'rice';
  
  return 'veg'; // Fallback
}

function RecipeSketch({ category }: { category: 'pasta' | 'meat' | 'veg' | 'potato' | 'rice' }) {
  const strokeColor = "#3e2723"; // Dark espresso/charcoal for sketch ink
  
  // Organic Background Blobs (watercolor effect)
  const blobs = {
    pasta: <path d="M45,20 C60,15 75,25 80,45 C85,60 70,80 50,85 C25,90 15,75 10,55 C5,35 25,25 45,20 Z" fill="rgba(166,44,43,0.15)" />, // Chianti blob
    meat: <path d="M50,15 C65,10 85,20 85,45 C85,75 65,85 45,85 C25,85 15,65 15,40 C15,20 30,20 50,15 Z" fill="rgba(182,143,64,0.18)" />, // Mustard/Dough blob
    veg: <path d="M40,15 C60,10 80,30 75,55 C70,80 40,90 20,70 C5,55 15,25 40,15 Z" fill="rgba(85,107,47,0.15)" />, // Olive blob
    potato: <path d="M55,20 C75,15 85,35 80,55 C75,80 50,85 30,75 C10,65 15,40 30,25 C40,15 45,25 55,20 Z" fill="rgba(182,143,64,0.18)" />, // Mustard/Dough blob
    rice: <path d="M50,20 C70,18 85,30 80,55 C75,75 55,85 30,80 C15,75 10,40 25,25 C35,15 40,22 50,20 Z" fill="rgba(166,44,43,0.15)" />, // Chianti blob
  };

  const icons = {
    pasta: (
      <g stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Bowl */}
        <path d="M20,50 Q50,85 80,50" />
        <path d="M15,50 L85,50" />
        {/* Spaghetti lines */}
        <path d="M30,50 Q35,30 45,45 T60,35 Q65,45 70,50" />
        <path d="M40,50 Q40,25 55,30 T65,50" />
        <path d="M50,50 C45,35 60,40 55,50" />
        {/* Steam */}
        <path d="M40,25 Q35,15 45,10" strokeWidth="1.5" opacity="0.6" />
        <path d="M60,20 Q65,10 55,5" strokeWidth="1.5" opacity="0.6" />
      </g>
    ),
    meat: (
      <g stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Meat shape / Steak */}
        <path d="M30,40 C35,25 65,25 70,40 C75,55 65,70 50,70 C30,70 25,55 30,40 Z" />
        {/* Grill marks / texture */}
        <path d="M40,35 L35,60" />
        <path d="M55,32 L45,65" />
        <path d="M65,38 L60,60" />
        {/* Bone (optional detail for meat) */}
        <path d="M70,45 L80,42" strokeWidth="3" />
        <circle cx="83" cy="40" r="3" fill="none" />
        <circle cx="82" cy="46" r="3" fill="none" />
      </g>
    ),
    veg: (
      <g stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Tomato */}
        <circle cx="40" cy="55" r="18" />
        <path d="M40,37 C35,42 45,42 40,37" fill={strokeColor} />
        <path d="M36,39 C34,44 42,44 44,39" />
        {/* Leaf / Basil */}
        <path d="M50,50 C70,30 85,45 65,65 C45,85 30,70 50,50 Z" />
        <path d="M50,50 L65,65" />
      </g>
    ),
    potato: (
      <g stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Main Potato */}
        <path d="M35,45 C40,25 65,30 65,55 C65,75 40,75 30,60 C20,45 30,65 35,45 Z" />
        {/* Second smaller potato */}
        <path d="M25,50 C15,55 10,70 20,80 C30,90 45,85 40,70" opacity="0.8" />
        {/* Potato eyes / dots */}
        <circle cx="45" cy="40" r="1" fill={strokeColor} strokeWidth="1" />
        <circle cx="55" cy="55" r="1" fill={strokeColor} strokeWidth="1" />
        <circle cx="35" cy="60" r="1" fill={strokeColor} strokeWidth="1" />
      </g>
    ),
    rice: (
      <g stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Bowl */}
        <path d="M25,55 Q50,85 75,55" />
        {/* Chopsticks resting */}
        <path d="M15,45 L85,35" strokeWidth="2" />
        <path d="M15,40 L85,30" strokeWidth="2" />
        {/* Rice mound */}
        <path d="M25,55 C25,30 75,30 75,55" strokeDasharray="4 3" />
        <path d="M35,45 h2 M45,40 h3 M55,46 h2" strokeWidth="2" strokeLinecap="round" />
        {/* Rising steam */}
        <path d="M50,25 Q45,15 50,5" strokeWidth="1.5" opacity="0.6" />
      </g>
    ),
  };

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full transform transition-transform duration-700 ease-out group-hover:scale-105">
      {blobs[category]}
      {icons[category]}
    </svg>
  );
}

// Generates a warm, Mediterranean gradient based on ID (used in detail page header)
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

export function RecipeCard({ recette, matchScore = 0, matchTotal = 0, onSelect }: Props) {
  const gradient = getWarmGradient(recette.id);
  const showMatchBadge = matchTotal > 0 && matchScore > 0;
  const category = getRecipeCategory(recette);

  function handleSelect(e: React.MouseEvent) {
    if (onSelect) {
      e.preventDefault();
      onSelect();
    }
  }

  return (
    <article className="card-organic flex flex-col overflow-hidden group relative" tabIndex={0}>
      
      {/* Top Image Placeholder - organic mask */}
      <div className={`relative flex h-48 w-full items-center justify-center bg-nonna-dough torn-edge-mask overflow-hidden pt-4`}>
        {/* Very subtle background texture inside the card header */}
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(166,44,43,0.03) 0px, rgba(166,44,43,0.03) 2px, transparent 2px, transparent 12px)' }}></div>
        
        {/* Hand-drawn SVG Sketch */}
        <div className="w-32 h-32 relative z-10">
          <RecipeSketch category={category} />
        </div>
        
        {showMatchBadge && (
          <span className="absolute right-3 top-3 rounded-full bg-nonna-beige px-3 py-1 text-[11px] font-bold text-nonna-chianti shadow-warm tracking-wider uppercase z-20">
            Match: {matchScore}/{matchTotal}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 pt-2 relative">
        
        {/* Floating Time Badge overlapping the image */}
        <div className="absolute right-5 -top-6 bg-nonna-beige rounded-full px-3 py-1.5 shadow-warm border border-nonna-muted/10 flex items-center gap-1.5 text-nonna-chianti z-10 w-max">
          <Timer className="h-4 w-4" strokeWidth={2.5} />
          <span className="text-xs font-bold">{formatDuree(recette.temps_preparation_minutes)}</span>
        </div>

        <div>
          <h2 className="line-clamp-3 text-xl font-heading font-bold text-nonna-text leading-tight group-hover:text-nonna-chianti transition-colors">
            {recette.titre}
          </h2>
        </div>

        {/* Regimes Tag */}
        {recette.regimes && recette.regimes.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {recette.regimes.map((regime) => (
              <span key={regime} className="inline-flex items-center rounded-full bg-nonna-olive/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-nonna-olivedark border border-nonna-olive/20">
                {regime}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex justify-start pt-3 border-t border-nonna-muted/10">
          <Link
            href={`/recette/${recette.id}`}
            className="text-sm font-bold text-nonna-chianti underline decoration-2 underline-offset-4 decoration-nonna-chianti/30 hover:decoration-nonna-chianti transition-all"
            tabIndex={0}
            passHref
            onClick={onSelect ? handleSelect : undefined}
          >
            Cuisiner ce plat <span className="inline-block transform group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

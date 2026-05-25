// src/components/experts/ExpertCard.tsx
import { Star, MessageSquare, ShieldCheck } from "lucide-react";

interface ExpertCardProps {
  name: string;
  specialty: string;
  rating: number;
  badges: string[];
  online?: boolean;
}

export function ExpertCard({ name, specialty, rating, badges, online = false }: ExpertCardProps) {
  return (
    <div className="bg-white border border-border rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all border-b-4 border-b-primary-500 relative group">
      {online && (
        <div className="absolute top-4 right-4 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-[10px] font-bold text-success uppercase">Online</span>
        </div>
      )}
      
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-primary-500 flex items-center justify-center font-bold text-2xl text-white shadow-lg shadow-indigo-200">
          {name[0]}
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary-600 transition-colors flex items-center gap-1">
            {name}
            <ShieldCheck className="w-4 h-4 text-primary-500" />
          </h3>
          <p className="text-foreground-secondary text-sm font-medium">{specialty}</p>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-6 min-h-[60px] content-start">
        {badges.map((b: string) => (
          <span key={b} className="bg-primary-50 text-primary-700 text-[10px] font-extrabold px-2.5 py-1 rounded-lg border border-primary-100 uppercase tracking-wider">
            {b}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4 mt-auto">
        <div className="flex items-center gap-1.5">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="font-bold text-foreground">{rating}</span>
          <span className="text-xs text-foreground-muted">(120+)</span>
        </div>
        <button className="flex items-center gap-2 bg-foreground text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-600 transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
          <MessageSquare className="w-4 h-4" /> Konsul
        </button>
      </div>
    </div>
  );
}

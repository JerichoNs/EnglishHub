// src/components/portal/QuestionCard.tsx
import { User, CheckCircle2 } from "lucide-react";

interface QuestionCardProps {
  question: string;
  author: string;
  category: string;
  verified?: boolean;
}

export function QuestionCard({ question, author, category, verified = false }: QuestionCardProps) {
  return (
    <div className="bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
            <User className="text-primary-600" />
          </div>
          <div>
            <div className="font-semibold text-sm">{author}</div>
            <div className="text-xs text-foreground-muted">{category}</div>
          </div>
        </div>
        {verified && (
          <div className="flex items-center gap-1 text-success text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" /> VERIFIED
          </div>
        )}
      </div>
      <p className="text-lg font-medium text-foreground mb-4">{question}</p>
      <div className="flex gap-2">
        <button className="text-sm font-semibold text-primary-600 hover:underline cursor-pointer">Bantu Jawab</button>
        <span className="text-foreground-muted">•</span>
        <button className="text-sm font-semibold text-foreground-secondary hover:underline cursor-pointer">Lihat Jawaban</button>
      </div>
    </div>
  );
}

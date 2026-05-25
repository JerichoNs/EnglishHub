// src/components/portal/QuestionFeed.tsx
import { QuestionCard } from "./QuestionCard";

const MOCK_QUESTIONS = [
  { author: "Budi", category: "Grammar", question: "Apa bedanya 'Have been' dan 'Had been'?", verified: true },
  { author: "Santi", category: "Vocabulary", question: "Persamaan kata 'Beautiful' selain 'Pretty'?", verified: false },
  { author: "Andi", category: "Academic", question: "Tolong bantu koreksi essay saya tentang Global Warming.", verified: true },
  { author: "Rina", category: "Grammar", question: "Kapan kita menggunakan 'whom' alih-alih 'who'?", verified: false },
  { author: "Fajar", category: "Speaking", question: "Tips biar nggak gugup pas presentasi bahasa Inggris?", verified: true },
  { author: "Maya", category: "Academic", question: "Cara membuat thesis statement yang kuat itu gimana ya?", verified: false },
];

export function QuestionFeed() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <h2 className="text-2xl font-bold text-foreground">Diskusi Terbaru</h2>
        <button className="text-primary-600 font-semibold hover:underline cursor-pointer">Lihat Semua</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_QUESTIONS.map((q, i) => (
          <QuestionCard key={i} {...q} />
        ))}
      </div>
    </div>
  );
}

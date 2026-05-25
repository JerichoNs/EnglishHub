// src/app/experts/page.tsx
import { ExpertCard } from "@/components/experts/ExpertCard";

const EXPERTS = [
  { name: "Mr. James", specialty: "IELTS & TOEFL Mentor", rating: 4.9, badges: ["Native Speaker", "IELTS Pro", "Certified"], online: true },
  { name: "Ms. Sarah", specialty: "Grammar & Basic English", rating: 4.8, badges: ["Grammar Guru", "Teaching Degree"], online: true },
  { name: "Pak Budi", specialty: "Academic Writing Expert", rating: 5.0, badges: ["PhD English", "Essay specialist"], online: false },
  { name: "Emma Watson", specialty: "Speaking & Pronunciation", rating: 4.9, badges: ["British Accent", "RP Expert"], online: true },
  { name: "Rendra", specialty: "Bantuan Tugas Sekolah", rating: 4.7, badges: ["LKS Specialist", "Quick Response"], online: true },
  { name: "Siti Aminah", specialty: "Business English", rating: 4.8, badges: ["Corporate Coach", "Business Writing"], online: false },
];

export default function ExpertsPage() {
  return (
    <div className="bg-background-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-foreground">
            Ruang <span className="gradient-text">Ahli</span>
          </h1>
          <p className="text-foreground-secondary text-lg leading-relaxed">
            Punya pertanyaan sulit atau butuh bantuan tugas yang mendesak? 
            Konsultasikan langsung dengan pakar bahasa Inggris pilihanmu secara privat dan real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXPERTS.map((e, i) => (
            <ExpertCard key={i} {...e} />
          ))}
        </div>
        
        {/* Call to Action for Experts */}
        <div className="mt-20 bg-white border border-border rounded-3xl p-8 md:p-12 text-center shadow-glow">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Kamu seorang Ahli Bahasa Inggris?</h2>
          <p className="text-foreground-secondary mb-8 max-w-xl mx-auto">
            Bergabunglah dengan komunitas pakar kami dan bantu anak-anak Indonesia meraih mimpi mereka lewat bahasa Inggris.
          </p>
          <button className="bg-primary-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl active:scale-95 cursor-pointer">
            Daftar Sebagai Ahli
          </button>
        </div>
      </div>
    </div>
  );
}

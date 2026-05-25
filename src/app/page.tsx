import { PortalHero } from "@/components/portal/PortalHero";
import { QuestionFeed } from "@/components/portal/QuestionFeed";
import { FloatingToolbox } from "@/components/shared/FloatingToolbox";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <PortalHero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <QuestionFeed />
      </div>
      <FloatingToolbox />
    </main>
  );
}

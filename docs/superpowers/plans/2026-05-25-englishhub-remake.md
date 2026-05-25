# EnglishHub Remake Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remake EnglishHub into a functional, tool-centric learning portal for Indonesian students, featuring a Brainly-style search, a floating toolbox (Translate/Manuscript), and an expert consultation room.

**Architecture:** Modular React components using Next.js 15 App Router. Styling leverages existing design tokens in `globals.css` with custom CSS classes for unique components. State for the floating toolbox will be managed via React Hooks.

**Tech Stack:** Next.js 15, React 19, Lucide React (icons), Motion (animations), Tailwind CSS (for base utilities).

---

### Task 1: Cleanup & Foundation

**Files:**
- Modify: `src/app/page.tsx`
- Create: `src/components/portal/PortalHero.tsx`
- Create: `src/components/portal/PortalHero.css`

- [ ] **Step 1: Simplify the Main Page**
Replace existing marketing sections with a clean foundation for the new portal.

```tsx
// src/app/page.tsx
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
```

- [ ] **Step 2: Create PortalHero (Search-First)**
Implement the prominent search bar section.

```tsx
// src/components/portal/PortalHero.tsx
"use client";
import { Search, Camera } from "lucide-react";
import "./PortalHero.css";

export function PortalHero() {
  return (
    <section className="portal-hero">
      <div className="portal-hero-content">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          Mau tanya apa <span className="gradient-text">hari ini?</span>
        </h1>
        <div className="search-container">
          <Search className="search-icon" />
          <input 
            type="text" 
            placeholder="Cari jawaban untuk tugasmu..." 
            className="search-input"
          />
          <button className="photo-btn" title="Foto Tugas">
            <Camera className="w-5 h-5" />
            <span className="hidden sm:inline">Foto Tugas</span>
          </button>
        </div>
        <div className="flex gap-4 mt-6 text-sm text-foreground-secondary">
          <span>Populer:</span>
          <span className="badge">Past Tense</span>
          <span className="badge">Passive Voice</span>
          <span className="badge">Essay Tips</span>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create PortalHero CSS**
Define the layout and background for the hero section.

```css
/* src/components/portal/PortalHero.css */
.portal-hero {
  padding: 8rem 1rem 6rem;
  background: var(--gradient-hero);
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.portal-hero-content {
  max-width: 800px;
  width: 100%;
}

.search-container {
  background: white;
  border-radius: 9999px;
  padding: 0.5rem 1rem 0.5rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: var(--shadow-xl);
  border: 2px solid var(--border);
  transition: all 0.3s ease;
}

.search-container:focus-within {
  border-color: var(--primary-500);
  box-shadow: var(--shadow-glow);
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 1.125rem;
  color: var(--foreground);
}

.search-icon {
  color: var(--foreground-muted);
  width: 1.5rem;
  height: 1.5rem;
}

.photo-btn {
  background: var(--foreground);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: transform 0.2s ease;
}

.photo-btn:hover {
  transform: scale(1.05);
}

.badge {
  background: rgba(255, 255, 255, 0.5);
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  border: 1px solid var(--border);
  cursor: pointer;
}
```

- [ ] **Step 4: Commit Foundation**
```bash
git add src/app/page.tsx src/components/portal/PortalHero.*
git commit -m "feat: setup portal foundation and search hero"
```

---

### Task 2: Question Feed & Q&A Logic

**Files:**
- Create: `src/components/portal/QuestionFeed.tsx`
- Create: `src/components/portal/QuestionCard.tsx`

- [ ] **Step 1: Implement QuestionCard**
Create the component for individual Q&A items.

```tsx
// src/components/portal/QuestionCard.tsx
import { User, CheckCircle2 } from "lucide-react";

export function QuestionCard({ question, author, category, verified = false }: any) {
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
        <button className="text-sm font-semibold text-primary-600 hover:underline">Bantu Jawab</button>
        <span className="text-foreground-muted">•</span>
        <button className="text-sm font-semibold text-foreground-secondary hover:underline">Lihat Jawaban</button>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Implement QuestionFeed**
Create the grid layout for questions.

```tsx
// src/components/portal/QuestionFeed.tsx
import { QuestionCard } from "./QuestionCard";

const MOCK_QUESTIONS = [
  { author: "Budi", category: "Grammar", question: "Apa bedanya 'Have been' dan 'Had been'?", verified: true },
  { author: "Santi", category: "Vocabulary", question: "Persamaan kata 'Beautiful' selain 'Pretty'?", verified: false },
  { author: "Andi", category: "Academic", question: "Tolong bantu koreksi essay saya tentang Global Warming.", verified: true },
];

export function QuestionFeed() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <h2 className="text-2xl font-bold">Diskusi Terbaru</h2>
        <button className="text-primary-600 font-semibold hover:underline">Lihat Semua</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_QUESTIONS.map((q, i) => (
          <QuestionCard key={i} {...q} />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit Q&A**
```bash
git add src/components/portal/QuestionCard.tsx src/components/portal/QuestionFeed.tsx
git commit -m "feat: add question feed and cards"
```

---

### Task 3: Floating Toolbox (FAB + UI)

**Files:**
- Create: `src/components/shared/FloatingToolbox.tsx`
- Create: `src/components/shared/FloatingToolbox.css`

- [ ] **Step 1: Implement FloatingToolbox Logic**
Build the widget with open/close state.

```tsx
// src/components/shared/FloatingToolbox.tsx
"use client";
import { useState } from "react";
import { Wrench, Languages, PenLine, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import "./FloatingToolbox.css";

export function FloatingToolbox() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="floating-container">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="toolbox-panel glass shadow-xl"
          >
            <div className="panel-header">
              <h3 className="font-bold flex items-center gap-2">
                <Wrench className="w-4 h-4" /> English Assistant
              </h3>
              <button onClick={() => setIsOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <div className="panel-content">
              <button className="tool-btn">
                <Languages className="w-5 h-5 text-indigo-500" />
                <span>Quick Translate</span>
              </button>
              <button className="tool-btn">
                <PenLine className="w-5 h-5 text-purple-500" />
                <span>Manuscript Checker</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        className={`fab-btn ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X /> : <Wrench />}
        {!isOpen && <span className="fab-label">English Tools</span>}
      </button>
    </div>
  );
}
```

- [ ] **Step 2: Create Toolbox CSS**
```css
/* src/components/shared/FloatingToolbox.css */
.floating-container {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1rem;
  z-index: 1000;
}

.fab-btn {
  background: var(--foreground);
  color: white;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-xl);
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.fab-btn.active {
  background: var(--error);
  transform: rotate(90deg);
}

.fab-label {
  position: absolute;
  right: 4.5rem;
  background: var(--foreground);
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  white-space: nowrap;
  font-weight: 600;
  font-size: 0.875rem;
}

.toolbox-panel {
  width: 300px;
  border-radius: 1.5rem;
  overflow: hidden;
  border: 1px solid var(--border);
}

.panel-header {
  padding: 1rem;
  background: rgba(0, 0, 0, 0.03);
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border);
}

.panel-content {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tool-btn {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 0.75rem;
  border-radius: 1rem;
  transition: background 0.2s;
  text-align: left;
}

.tool-btn:hover {
  background: rgba(59, 130, 246, 0.1);
}
```

- [ ] **Step 3: Commit Toolbox**
```bash
git add src/components/shared/FloatingToolbox.*
git commit -m "feat: add floating toolbox widget"
```

---

### Task 4: Ruang Ahli (Expert Directory)

**Files:**
- Create: `src/app/experts/page.tsx`
- Create: `src/components/experts/ExpertCard.tsx`

- [ ] **Step 1: Create ExpertCard**
Component to show expert profiles with badges and ratings.

```tsx
// src/components/experts/ExpertCard.tsx
import { Star, Award, MessageSquare } from "lucide-react";

export function ExpertCard({ name, specialty, rating, badges }: any) {
  return (
    <div className="bg-white border border-border rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all border-b-4 border-b-primary-500">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center font-bold text-2xl text-indigo-600">
          {name[0]}
        </div>
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-foreground-secondary text-sm">{specialty}</p>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {badges.map((b: string) => (
          <span key={b} className="bg-primary-50 text-primary-700 text-[10px] font-bold px-2 py-1 rounded-md border border-primary-100 uppercase">
            {b}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="font-bold">{rating}</span>
        </div>
        <button className="flex items-center gap-2 bg-foreground text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary-600 transition-colors">
          <MessageSquare className="w-4 h-4" /> Konsul
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create Experts Page**
```tsx
// src/app/experts/page.tsx
import { ExpertCard } from "@/components/experts/ExpertCard";

const EXPERTS = [
  { name: "Mr. James", specialty: "IELTS Mentor", rating: 4.9, badges: ["Native", "IELTS Pro"] },
  { name: "Ms. Sarah", specialty: "Grammar Expert", rating: 4.8, badges: ["TOEFL", "Grammar"] },
  { name: "Pak Budi", specialty: "Academic Writing", rating: 5.0, badges: ["Verified", "Professor"] },
];

export default function ExpertsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-extrabold mb-4">Ruang Ahli</h1>
      <p className="text-foreground-secondary mb-12 max-w-2xl">
        Konsultasikan kesulitan bahasa Inggrismu langsung dengan pakarnya. 
        Pilih ahli yang sesuai dengan kebutuhanmu.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {EXPERTS.map((e, i) => (
          <ExpertCard key={i} {...e} />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit Experts**
```bash
git add src/app/experts/page.tsx src/components/experts/ExpertCard.tsx
git commit -m "feat: add expert directory and cards"
```

---

### Task 5: Navigation & Final Polish

**Files:**
- Modify: `src/components/layout/Navbar.tsx`

- [ ] **Step 1: Update Navbar Links**
Connect the new pages in the navigation.

```tsx
// src/components/layout/Navbar.tsx (Partial)
<nav className="flex items-center gap-8">
  <Link href="/" className="font-semibold hover:text-primary-600 transition-colors">Portal Forum</Link>
  <Link href="/experts" className="font-semibold hover:text-primary-600 transition-colors">Ruang Ahli</Link>
  <button className="bg-primary-600 text-white px-6 py-2 rounded-full font-bold shadow-md hover:shadow-lg transition-all">
    Mulai Belajar
  </button>
</nav>
```

- [ ] **Step 2: Commit & Final Test**
```bash
git add src/components/layout/Navbar.tsx
git commit -m "feat: finalize navigation and polish"
```

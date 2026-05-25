# Design Spec: EnglishHub Remake (The "Tools-First" Learning Portal)

**Date:** 2026-05-25  
**Topic:** Remake EnglishHub into a functional, Brainly-style tool-centric platform for Indonesian students.

## 1. Overview
EnglishHub is a web-based learning platform designed for Indonesian students of all levels. Unlike a marketing site, it functions as a collection of practical tools: a community-driven Q&A forum, a floating translation/manuscript utility, and a direct consultation space with verified experts.

## 2. Core Features

### A. Brainly-Style Q&A Portal (Main Home)
- **Search-First Design:** A prominent search bar at the center for quick access to previous questions and answers.
- **Categorized Feed:** Questions divided by topics (Grammar, Vocabulary, Academic, etc.).
- **Photo-Based Questions:** Students can take a photo of their homework/LKS and post it directly to get help.
- **Dual-Verification:** Answers can be provided by the community but must be verified/refined by "Verified Experts" for quality assurance.

### B. Floating Toolbox (The "Assistant")
- **Persistent Widget:** A floating button (FAB) at the bottom-right corner accessible from any page.
- **Quick Translate:** A mini-panel to translate between Indonesian and English instantly.
- **Manuscript Checker:** A text area to paste essays/sentences to check for typos and grammar errors.
- **Multitasking:** Users can use these tools while browsing the forum or chatting with experts.

### C. Ruang Ahli (Expert Room)
- **Expert Directory:** A list of verified tutors and English professionals.
- **Profile Highlights:** Each expert displays "Badge Keahlian" (e.g., IELTS Pro, Grammar Guru) and "User Rating/Testimonials."
- **Status Indicator:** Shows if an expert is online/available for immediate consultation.
- **Direct Interaction:** Ability to start a private session for personalized homework guidance.

## 3. Visual & UX Direction
- **Vibe:** Clean, modern, and accessible. Uses a "friendly-professional" color palette (Indigos, Slates, and Accents for CTA).
- **Navigation:** Portal-style home with a simple top navbar for "Forum" and "Ruang Ahli." Floating tools handle utilities.
- **Responsive:** Mobile-first approach, as most students will use their phones to snap photos of homework.

## 4. Technical Architecture
- **Framework:** Next.js 15 (App Router).
- **Styling:** Vanilla CSS (for unique branding and maximum control).
- **State Management:** React Context/Hooks for the floating toolbox state.
- **Assets:** Lucide-react for iconography.

## 5. Scope of Work
1. **Refactor Landing Page:** Replace the current landing page with the Search-First Portal.
2. **Implement Floating Toolbox:** Build the persistent widget and its internal logic (Translate/Manuscript).
3. **Build Ruang Ahli:** Create the expert directory and profile cards.
4. **Photo Integration:** Add UI for image uploads in the Q&A and Expert consultation flows.

---
**Status:** Pending User Approval.

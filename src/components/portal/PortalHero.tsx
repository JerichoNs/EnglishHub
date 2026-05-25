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
        <div className="flex gap-4 mt-6 text-sm text-foreground-secondary justify-center">
          <span>Populer:</span>
          <span className="badge">Past Tense</span>
          <span className="badge">Passive Voice</span>
          <span className="badge">Essay Tips</span>
        </div>
      </div>
    </section>
  );
}

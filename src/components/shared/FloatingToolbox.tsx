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
            className="toolbox-panel shadow-xl"
          >
            <div className="panel-header">
              <h3 className="font-bold flex items-center gap-2 text-foreground">
                <Wrench className="w-4 h-4 text-primary-500" /> English Assistant
              </h3>
              <button 
                className="text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="panel-content">
              <button className="tool-btn">
                <Languages className="w-5 h-5 text-indigo-500" />
                <div>
                  <div className="text-sm font-bold">Quick Translate</div>
                  <div className="text-xs text-foreground-secondary">Indo ⇄ English</div>
                </div>
              </button>
              <button className="tool-btn">
                <PenLine className="w-5 h-5 text-purple-500" />
                <div>
                  <div className="text-sm font-bold">Manuscript Checker</div>
                  <div className="text-xs text-foreground-secondary">Cek tata bahasa & typo</div>
                </div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        className={`fab-btn ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close tools" : "Open English tools"}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Wrench className="w-6 h-6" />}
        {!isOpen && (
          <motion.span 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="fab-label"
          >
            English Tools
          </motion.span>
        )}
      </button>
    </div>
  );
}

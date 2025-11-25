// src/components/ThemeToggle.tsx

import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
    const [theme, setTheme] = useState<'dark' | 'light'>(() => {
        // Check localStorage first
        const saved = localStorage.getItem('app-theme');
        if (saved === 'dark' || saved === 'light') {
            return saved;
        }
        // Default to dark
        return 'dark';
    });

    useEffect(() => {
        // Apply theme to HTML element
        const html = document.documentElement;
        html.className = theme;

        // Save to localStorage
        localStorage.setItem('app-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    return (
        <button
            onClick={toggleTheme}
            className="flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-card)] border border-[var(--color-border)] hover:bg-[var(--color-border)] transition-all duration-200"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
            {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
                <Moon className="w-5 h-5 text-indigo-600" />
            )}
        </button>
    );
}

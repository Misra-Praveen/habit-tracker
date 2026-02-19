import React from 'react';
import { Moon, Sun, Calendar } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Header = () => {
    const { isDarkMode, toggleDarkMode } = useTheme();
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    });

    return (
        <header className="py-10 px-6 max-w-7xl mx-auto w-full">
            <div className="flex justify-between items-center">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white lg:text-5xl">
                        Habit <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Tracker</span>
                    </h1>
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium">
                        <Calendar size={16} className="text-indigo-500" />
                        <span className="text-sm tracking-wide uppercase">{today}</span>
                    </div>
                </div>

                <button
                    onClick={toggleDarkMode}
                    className="group relative p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-premium hover:shadow-premium-hover transition-all duration-300 text-slate-600 dark:text-slate-300 overflow-hidden"
                    aria-label="Toggle theme"
                >
                    <div className="relative z-10 transition-transform duration-500 group-hover:rotate-12">
                        {isDarkMode ? <Sun size={22} strokeWidth={2.5} /> : <Moon size={22} strokeWidth={2.5} />}
                    </div>
                    <div className="absolute inset-0 bg-indigo-50 dark:bg-indigo-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
            </div>
        </header>
    );
};

export default Header;

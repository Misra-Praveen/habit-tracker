import React, { useState } from 'react';
import { useHabits } from '../context/HabitContext';
import HabitCard from './HabitCard';
import { Plus, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HabitList = () => {
    const { habits, addHabit } = useHabits();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newHabitName, setNewHabitName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newHabitName.trim()) {
            addHabit(newHabitName, 'Circle');
            setNewHabitName('');
            setIsModalOpen(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 w-full pb-32">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                <div>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                        Your Goals <Sparkles className="text-indigo-500" size={24} />
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Small steps lead to big changes.</p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="group flex items-center gap-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-slate-900/10 dark:shadow-white/5"
                >
                    <Plus size={22} strokeWidth={3} className="text-indigo-400 group-hover:rotate-90 transition-transform duration-300" />
                    <span>New Habit</span>
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                <AnimatePresence mode="popLayout">
                    {habits.map((habit) => (
                        <HabitCard key={habit.id} habit={habit} />
                    ))}
                </AnimatePresence>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 40 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 40 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative bg-white dark:bg-slate-900 w-full max-w-lg p-10 rounded-[3rem] shadow-2xl border border-white dark:border-slate-800"
                        >
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-8 right-8 p-3 bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full transition-colors"
                            >
                                <X size={20} strokeWidth={2.5} />
                            </button>

                            <div className="mb-8">
                                <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Create Habit</h2>
                                <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">What's your next challenge?</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div>
                                    <label className="block text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 ml-1">
                                        Habit Details
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newHabitName}
                                        onChange={(e) => setNewHabitName(e.target.value)}
                                        placeholder="e.g. Morning Meditation"
                                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500/20 rounded-3xl px-6 py-5 text-xl font-bold text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 transition-all outline-none"
                                        autoFocus
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 rounded-3xl font-black text-lg transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-indigo-600/30 flex items-center justify-center gap-3"
                                >
                                    <Sparkles size={20} />
                                    Start Tracking
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default HabitList;

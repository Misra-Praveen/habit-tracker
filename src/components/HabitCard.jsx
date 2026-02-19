import React from 'react';
import { useHabits } from '../context/HabitContext';
import { Check, Dumbbell, Droplets, Flame, Footprints, BookOpen, Circle, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const ICON_MAP = {
    Dumbbell: Dumbbell,
    Droplets: Droplets,
    Flame: Flame,
    Footprints: Footprints,
    BookOpen: BookOpen,
};

const HabitCard = ({ habit }) => {
    const { toggleHabit } = useHabits();
    const Icon = ICON_MAP[habit.icon] || Circle;
    const today = new Date().toISOString().split('T')[0];
    const isCompleted = habit.completedDays.includes(today);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -4 }}
            className={cn(
                "group relative bg-white dark:bg-slate-900 p-7 rounded-[2.5rem] border transition-all duration-500 cursor-pointer overflow-hidden",
                isCompleted
                    ? "border-indigo-500/30 bg-indigo-50/50 dark:bg-indigo-500/5 shadow-indigo-500/10"
                    : "border-slate-200 dark:border-slate-800 shadow-premium hover:shadow-premium-hover"
            )}
            onClick={() => toggleHabit(habit.id)}
        >
            {/* Dynamic Background Pattern */}
            <div className={cn(
                "absolute -right-6 -top-6 w-32 h-32 rounded-full blur-3xl opacity-0 transition-opacity duration-700",
                isCompleted ? "bg-indigo-500/10 opacity-100" : "bg-slate-500/5 group-hover:opacity-100"
            )} />

            <div className="flex justify-between items-start relative z-10">
                <div className={cn(
                    "p-4 rounded-2xl transition-all duration-500 shadow-sm",
                    isCompleted
                        ? "bg-indigo-600 text-white scale-110 rotate-3"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/40 group-hover:text-indigo-600"
                )}>
                    <Icon size={28} strokeWidth={2.5} />
                </div>

                <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
                        <Trophy size={14} className={cn(habit.streak > 0 ? "text-orange-500" : "text-slate-400")} />
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{habit.streak}</span>
                    </div>
                </div>
            </div>

            <div className="mt-8 relative z-10">
                <h3 className={cn(
                    "text-xl font-black tracking-tight transition-all duration-500",
                    isCompleted ? "text-indigo-600 dark:text-indigo-400" : "text-slate-900 dark:text-slate-100"
                )}>
                    {habit.name}
                </h3>
                <p className="text-sm font-medium text-slate-400 dark:text-slate-500 mt-2 flex items-center gap-2">
                    {isCompleted ? (
                        <span className="flex items-center gap-1.5 text-indigo-500">
                            Awesome! You're done today
                        </span>
                    ) : (
                        "Keep going, you got this!"
                    )}
                </p>
            </div>

            <div className="mt-10 flex items-center justify-between relative z-10">
                <div className="flex gap-1.5">
                    {[...Array(5)].map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "h-2 w-2 rounded-full transition-all duration-500",
                                i === 4 && isCompleted
                                    ? "bg-indigo-600 w-8"
                                    : "bg-slate-200 dark:bg-slate-800"
                            )}
                        />
                    ))}
                </div>

                <div className={cn(
                    "w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all duration-500",
                    isCompleted
                        ? "border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-600/40 scale-100"
                        : "border-slate-200 dark:border-slate-800 text-transparent scale-90 opacity-50 group-hover:opacity-100"
                )}>
                    <Check size={20} strokeWidth={4} />
                </div>
            </div>
        </motion.div>
    );
};

export default HabitCard;

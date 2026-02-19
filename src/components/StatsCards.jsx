import React from 'react';
import { useHabits } from '../context/HabitContext';
import { CheckCircle2, TrendingUp, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const StatsCards = () => {
    const { habits, stats } = useHabits();

    const completionPercentage = habits.length > 0
        ? Math.round((stats.completedToday / habits.length) * 100)
        : 0;

    const totalStreaks = habits.reduce((acc, curr) => acc + curr.streak, 0);

    const statsData = [
        {
            label: "Daily Progress",
            value: `${completionPercentage}%`,
            icon: <Target className="text-indigo-600 dark:text-indigo-400" size={24} />,
            bgColor: "bg-indigo-50 dark:bg-indigo-950/30",
            progress: completionPercentage,
        },
        {
            label: "Completed Today",
            value: `${stats.completedToday}/${habits.length}`,
            icon: <CheckCircle2 className="text-emerald-600 dark:text-emerald-400" size={24} />,
            bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
            progress: habits.length > 0 ? (stats.completedToday / habits.length) * 100 : 0,
        },
        {
            label: "Total Streaks",
            value: totalStreaks,
            icon: <TrendingUp className="text-orange-600 dark:text-orange-400" size={24} />,
            bgColor: "bg-orange-50 dark:bg-orange-950/30",
            progress: 100,
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 max-w-7xl mx-auto w-full mb-12">
            {statsData.map((stat, index) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                    className="group bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-premium hover:shadow-premium-hover transition-all duration-300 relative overflow-hidden"
                >
                    <div className="flex items-start justify-between relative z-10">
                        <div>
                            <p className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                            <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{stat.value}</p>
                        </div>
                        <div className={`p-4 rounded-2xl ${stat.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                            {stat.icon}
                        </div>
                    </div>

                    <div className="mt-8 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative z-10">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${stat.progress}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className={`h-full rounded-full ${stat.label === "Daily Progress" ? "bg-indigo-500" :
                                    stat.label === "Completed Today" ? "bg-emerald-500" : "bg-orange-500"
                                }`}
                        />
                    </div>

                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-slate-50 dark:bg-slate-800/20 rounded-full blur-2xl group-hover:bg-indigo-500/5 transition-colors duration-500" />
                </motion.div>
            ))}
        </div>
    );
};

export default StatsCards;

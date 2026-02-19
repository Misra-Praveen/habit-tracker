import React, { createContext, useContext, useEffect, useState } from 'react';

const HabitContext = createContext();

const INITIAL_HABITS = [
    { id: '1', name: 'Gym', icon: 'Dumbbell', completedDays: [], streak: 0 },
    { id: '2', name: 'Water Intake', icon: 'Droplets', completedDays: [], streak: 0 },
    { id: '3', name: 'Protein', icon: 'Flame', completedDays: [], streak: 0 },
    { id: '4', name: 'Steps', icon: 'Footprints', completedDays: [], streak: 0 },
    { id: '5', name: 'Study', icon: 'BookOpen', completedDays: [], streak: 0 },
];

export const HabitProvider = ({ children }) => {
    const [habits, setHabits] = useState(() => {
        const saved = localStorage.getItem('habits');
        return saved ? JSON.parse(saved) : INITIAL_HABITS;
    });

    useEffect(() => {
        localStorage.setItem('habits', JSON.stringify(habits));
    }, [habits]);

    const toggleHabit = (id) => {
        const today = new Date().toISOString().split('T')[0];
        setHabits(prevHabits => prevHabits.map(habit => {
            if (habit.id === id) {
                const isCompleted = habit.completedDays.includes(today);
                let updatedCompletedDays;
                if (isCompleted) {
                    updatedCompletedDays = habit.completedDays.filter(day => day !== today);
                } else {
                    updatedCompletedDays = [...habit.completedDays, today];
                }

                // Calculate streak (simplified version for now)
                const streak = calculateStreak(updatedCompletedDays);

                return { ...habit, completedDays: updatedCompletedDays, streak };
            }
            return habit;
        }));
    };

    const addHabit = (name, icon) => {
        const newHabit = {
            id: Date.now().toString(),
            name,
            icon,
            completedDays: [],
            streak: 0
        };
        setHabits([...habits, newHabit]);
    };

    const calculateStreak = (completedDays) => {
        if (!completedDays.length) return 0;
        const sortedDays = [...completedDays].sort((a, b) => new Date(b) - new Date(a));
        let streak = 0;
        let currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);

        // If not completed today, check if it was completed yesterday to keep streak alive
        const todayStr = currentDate.toISOString().split('T')[0];
        const yesterday = new Date(currentDate);
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        if (!completedDays.includes(todayStr) && !completedDays.includes(yesterdayStr)) {
            return 0;
        }

        let checkDate = completedDays.includes(todayStr) ? currentDate : yesterday;

        for (const day of sortedDays) {
            const dayDate = new Date(day);
            dayDate.setHours(0, 0, 0, 0);

            if (dayDate.getTime() === checkDate.getTime()) {
                streak++;
                checkDate.setDate(checkDate.getDate() - 1);
            } else if (dayDate.getTime() < checkDate.getTime()) {
                break;
            }
        }

        return streak;
    };

    const stats = {
        total: habits.length,
        completedToday: habits.filter(h => h.completedDays.includes(new Date().toISOString().split('T')[0])).length,
    };

    return (
        <HabitContext.Provider value={{ habits, toggleHabit, addHabit, stats }}>
            {children}
        </HabitContext.Provider>
    );
};

export const useHabits = () => useContext(HabitContext);

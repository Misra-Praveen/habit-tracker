import React from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { HabitProvider } from './context/HabitContext'
import Header from './components/Header'
import StatsCards from './components/StatsCards'
import HabitList from './components/HabitList'

function App() {
  return (
    <ThemeProvider>
      <HabitProvider>
        <div className="min-h-screen relative bg-slate-50 dark:bg-[#020617] transition-colors duration-500 overflow-x-hidden selection:bg-indigo-500/30">
          {/* Dashboard Background Accents */}
          <div className="fixed top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-indigo-500/5 dark:bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="fixed bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-violet-500/5 dark:bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            <Header />
            <main>
              <StatsCards />
              <HabitList />
            </main>
          </div>

          {/* Subtle Top Border Gradient */}
          <div className="fixed top-0 left-0 w-full h-[3px] bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 z-50 shadow-[0_4px_20px_rgba(79,70,229,0.3)]" />
        </div>
      </HabitProvider>
    </ThemeProvider>
  )
}

export default App

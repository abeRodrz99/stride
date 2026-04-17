/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  ChevronRight, 
  Activity, 
  Calendar as CalendarIcon, 
  Timer, 
  MapPin, 
  Trash2, 
  ArrowLeft,
  Settings,
  Flame,
  Zap,
  Waves,
  Route,
  Trophy,
  Menu,
  X,
  Repeat,
  Gauge
} from 'lucide-react';
import { RunType, Workout, WorkoutStep } from './types';

const RUN_TYPES: { type: RunType; icon: any; color: string; description: string; bgColor: string }[] = [
  { type: 'Easy', icon: Activity, color: 'text-apple-green', bgColor: 'bg-apple-green/10', description: 'Base training and recovery' },
  { type: 'Long', icon: Route, color: 'text-apple-orange', bgColor: 'bg-apple-orange/10', description: 'Building endurance' },
  { type: 'Intervals', icon: Zap, color: 'text-apple-blue', bgColor: 'bg-apple-blue/10', description: 'Speed work sessions' },
  { type: 'Tempo', icon: Flame, color: 'text-red-500', bgColor: 'bg-red-500/10', description: 'Threshold training' },
  { type: 'Recovery', icon: Waves, color: 'text-cyan-500', bgColor: 'bg-cyan-500/10', description: 'Active recovery' },
  { type: 'Warmup', icon: Timer, color: 'text-gray-500', bgColor: 'bg-gray-500/10', description: 'Pre-workout prep' },
  { type: 'Cooldown', icon: Timer, color: 'text-gray-500', bgColor: 'bg-gray-500/10', description: 'Post-workout cooldown' },
  { type: 'Trail', icon: MapPin, color: 'text-amber-700', bgColor: 'bg-amber-700/10', description: 'Off-road adventures' },
  { type: 'Race', icon: Trophy, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10', description: 'Official events' },
];

const generateTitle = (steps: WorkoutStep[], totalDistance: number) => {
  if (steps.length === 0) return "Empty Workout";
  
  const typeCounts: Record<string, number> = {};
  steps.forEach(s => {
    typeCounts[s.type] = (typeCounts[s.type] || 0) + 1;
  });
  
  const candidateTypes = Object.keys(typeCounts).filter(t => t !== 'Warmup' && t !== 'Cooldown');
  const mainType = candidateTypes.length > 0 
    ? candidateTypes.reduce((a, b) => typeCounts[a] >= typeCounts[b] ? a : b)
    : Object.keys(typeCounts).reduce((a, b) => typeCounts[a] > typeCounts[b] ? a : b);
  
  return `${totalDistance.toFixed(1)}mi ${mainType}${steps.length > 1 ? ' Session' : ''}`;
}

export default function App() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [viewingWorkoutId, setViewingWorkoutId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persistence
  useEffect(() => {
    const saved = localStorage.getItem('stride_workouts');
    if (saved) {
      setWorkouts(JSON.parse(saved));
    }
  }, []);

  const saveWorkouts = (newWorkouts: Workout[]) => {
    setWorkouts(newWorkouts);
    localStorage.setItem('stride_workouts', JSON.stringify(newWorkouts));
  };

  const addWorkout = (workout: Workout) => {
    const newWorkouts = [workout, ...workouts];
    saveWorkouts(newWorkouts);
    setIsCreating(false);
  };

  const deleteWorkout = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    const newWorkouts = workouts.filter(w => w.id !== id);
    saveWorkouts(newWorkouts);
    if (viewingWorkoutId === id) setViewingWorkoutId(null);
  };

  const currentlyViewing = workouts.find(w => w.id === viewingWorkoutId);

  return (
    <div className="min-h-screen flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-5xl h-screen sm:h-[90vh] glass-panel sm:rounded-[40px] flex flex-col md:flex-row overflow-hidden border-none sm:border">
        
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-6 bg-white/50 backdrop-blur-md border-b border-black/5 z-50">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-apple-blue rounded-full" />
            <h1 className="font-bold text-lg tracking-tight">Stride</h1>
          </div>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Sidebar */}
        <aside className={`
          fixed md:relative inset-0 md:inset-auto z-40
          w-full md:w-64 border-r border-black/5 flex flex-col p-8 
          bg-white/90 md:bg-white/30 backdrop-blur-3xl md:backdrop-blur-md
          transition-transform duration-300 ease-in-out
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <div className="hidden md:flex items-center gap-3 mb-12">
            <div className="w-4 h-4 bg-apple-blue rounded-full shadow-lg shadow-apple-blue/50" />
            <h1 className="text-xl font-bold tracking-tight">Stride</h1>
          </div>

          <nav className="space-y-2 flex-1 pt-12 md:pt-0">
            <p className="nav-group-label">Architect</p>
            <button 
              onClick={() => { setIsCreating(true); setViewingWorkoutId(null); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${isCreating ? 'bg-apple-blue text-white shadow-xl shadow-apple-blue/20' : 'text-apple-text hover:bg-black/5'}`}
            >
              <Activity size={18} /> New Workout
            </button>
            <button 
              onClick={() => { setIsCreating(false); setViewingWorkoutId(null); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${!isCreating && !viewingWorkoutId ? 'bg-apple-blue text-white shadow-xl shadow-apple-blue/20' : 'text-apple-text hover:bg-black/5'}`}
            >
              <Route size={18} /> Library
            </button>
          </nav>

          <footer className="mt-auto space-y-1">
            <p className="nav-group-label">Preferences</p>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-apple-text hover:bg-black/5 transition-colors">
              <Settings size={18} /> Settings
            </button>
          </footer>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col relative overflow-hidden bg-white/5 pb-20 md:pb-0">
          <header className={`px-6 md:px-10 py-6 md:py-10 flex items-center justify-between ${isCreating ? 'pointer-events-auto' : 'pointer-events-none'}`}>
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                {isCreating ? 'The Blueprint' : viewingWorkoutId ? currentlyViewing?.title : 'Archives'}
              </h2>
              <p className="text-text-secondary mt-1 text-sm font-medium">
                {isCreating ? 'Draft your next training masterpiece.' : viewingWorkoutId ? 'Performance metrics and structure.' : 'Reflect on your previous accomplishments.'}
              </p>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-6 md:px-10 pb-12 no-scrollbar">
            <AnimatePresence mode="wait">
              {isCreating ? (
                <motion.div
                  key="creator"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                   <WorkoutCreatorView onSave={addWorkout} onCancel={() => setIsCreating(false)} />
                </motion.div>
              ) : !viewingWorkoutId ? (
                <motion.div
                  key="list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <section>
                    {workouts.length === 0 ? (
                      <div className="py-20 flex flex-col items-center text-center">
                        <div className="w-24 h-24 glass-panel rounded-[40px] flex items-center justify-center mb-8 text-apple-blue">
                          <Zap size={48} />
                        </div>
                        <h3 className="font-bold text-2xl">The Void</h3>
                        <p className="text-text-secondary mt-3 mb-10 max-w-xs text-base">Your library is currently empty. Start your journey by architecting a new session.</p>
                        <button 
                          onClick={() => setIsCreating(true)}
                          className="btn-primary !px-10 !py-4"
                        >
                          Architect a Run
                        </button>
                      </div>
                    ) : (
                      <div className="grid gap-4">
                        {workouts.map(workout => (
                          <WorkoutListItem 
                            key={workout.id} 
                            workout={workout} 
                            onClick={() => setViewingWorkoutId(workout.id)}
                            onDelete={(e) => deleteWorkout(workout.id, e)}
                          />
                        ))}
                      </div>
                    )}
                  </section>
                </motion.div>
              ) : (
                <motion.div
                  key="detail"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                >
                  {currentlyViewing && (
                    <div className="space-y-12">
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatCard label="Distance" value={currentlyViewing.totalDistance} unit="mi" />
                        <StatCard label="Steps" value={currentlyViewing.steps.length} />
                        <StatCard label="Pace Target" value={currentlyViewing.steps.find(s => s.pace)?.pace || '--'} unit={currentlyViewing.steps.find(s => s.pace) ? '/mi' : ''} />
                        <StatCard label="Created" value={new Date(currentlyViewing.date).toLocaleDateString()} isSmall />
                      </div>

                      <div className="space-y-8">
                        <p className="nav-group-label px-2">Anatomy of the Run</p>
                        {currentlyViewing.steps.map((step, idx) => (
                          <div key={step.id} className="relative flex gap-8 px-4 items-start translate-z-0 group">
                            <div className="flex flex-col items-center">
                              <div className={`
                                w-14 h-14 rounded-3xl flex items-center justify-center 
                                bg-white shadow-xl shadow-black/5 border border-black/5 
                                group-hover:scale-110 transition-transform
                                ${RUN_TYPES.find(t => t.type === step.type)?.color}
                              `}>
                                {(() => {
                                  const TypeIcon = RUN_TYPES.find(t => t.type === step.type)?.icon || Activity;
                                  return <TypeIcon size={28} />;
                                })()}
                              </div>
                              {idx !== currentlyViewing.steps.length - 1 && (
                                <div className="flex-1 w-0.5 bg-black/5 my-4 h-24" />
                              )}
                            </div>
                            <div className="pt-2 flex-1 pb-16">
                              <div className="flex justify-between items-center">
                                <h4 className="font-bold text-2xl tracking-tight">{step.isIntervalSet ? `${step.reps}x ` : ''}{step.type}</h4>
                                {step.pace && (
                                  <div className="bg-apple-blue/10 text-apple-blue px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1.5">
                                    <Gauge size={14} />
                                    {step.pace} /mi
                                  </div>
                                )}
                              </div>
                              <p className="text-text-secondary font-bold text-lg mt-1 tracking-tight">
                                {step.distance} miles 
                                {step.isIntervalSet && step.recoveryDistance && (
                                  <span className="text-sm font-medium opacity-60"> + {step.recoveryDistance}mi recovery</span>
                                )}
                              </p>
                              {step.notes && <p className="mt-5 text-apple-text bg-white/40 backdrop-blur-md p-5 rounded-3xl italic border border-white/50 shadow-sm leading-relaxed">"{step.notes}"</p>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        {/* Inspector Panel (Responsive: Hidden on mobile unless viewing lib) */}
        <aside className="hidden lg:flex w-72 border-l border-black/5 p-8 flex-col bg-white/20 backdrop-blur-md">
           <section className="bg-apple-text rounded-[32px] p-8 text-white mb-10 shadow-2xl shadow-black/20">
              <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-3">Athletic Status</p>
              <h3 className="text-2xl font-bold mb-8">Weekly View</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] uppercase font-bold opacity-30 mb-1">Volume</p>
                  <p className="text-3xl font-bold tracking-tighter">24.5 <span className="text-sm font-normal opacity-50">mi</span></p>
                </div>
                <div>
                   <p className="text-[10px] uppercase font-bold opacity-30 mb-1">Consistency</p>
                   <div className="flex gap-1.5 mt-2">
                     {[true, true, false, true, true, false, false].map((active, i) => (
                       <div key={i} className={`flex-1 h-1.5 rounded-full ${active ? 'bg-apple-green shadow-sm' : 'bg-white/10'}`} />
                     ))}
                   </div>
                </div>
                <div>
                   <p className="text-[10px] uppercase font-bold opacity-30 mb-2">Distance Goal</p>
                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-apple-blue w-[70%] shadow-lg shadow-apple-blue/50" />
                   </div>
                   <p className="text-[11px] mt-3 font-medium opacity-60">70% of weekly target reached</p>
                </div>
              </div>
           </section>

           <section className="flex-1 overflow-hidden">
              <p className="nav-group-label mb-5 px-1">Upcoming Missions</p>
              <div className="space-y-4 overflow-y-auto no-scrollbar max-h-48">
                 {[
                   { day: 'Mon', dist: '5.0', type: 'Recovery' },
                   { day: 'Tue', dist: '12.0', type: 'Tempo' },
                   { day: 'Wed', dist: '4.0', type: 'Easy' }
                 ].map(plan => (
                   <div key={plan.day} className="flex items-center justify-between p-4 rounded-2xl bg-white/40 border border-white/40 shadow-sm">
                      <div className="flex flex-col">
                        <span className="font-bold text-[10px] uppercase opacity-40 leading-none mb-1">{plan.day}</span>
                        <span className="text-sm font-bold text-apple-text leading-none">{plan.type}</span>
                      </div>
                      <span className="font-bold text-lg tracking-tight">{plan.dist}</span>
                   </div>
                 ))}
              </div>
           </section>

           <button className="w-full btn-primary !rounded-3xl !py-4 flex items-center justify-center gap-3 group mt-10 hover:shadow-apple-blue/40">
              Export to Garmin <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
           </button>
        </aside>
      </div>
    </div>
  );
}

function StatCard({ label, value, unit, isSmall }: { label: string, value: string | number, unit?: string, isSmall?: boolean }) {
  return (
    <div className="apple-card flex-1 !bg-white/40 backdrop-blur-sm shadow-sm ring-1 ring-black/5">
      <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-2">{label}</p>
      <p className={`font-bold tracking-tighter text-apple-text ${isSmall ? 'text-xl mt-1' : 'text-3xl'}`}>
        {value} <span className="text-sm font-medium opacity-40">{unit}</span>
      </p>
    </div>
  );
}

interface WorkoutListItemProps {
  workout: Workout;
  onClick: () => void;
  onDelete: (e: MouseEvent) => void;
  key?: string | number;
}

function WorkoutListItem({ workout, onClick, onDelete }: WorkoutListItemProps) {
  return (
    <div 
      onClick={onClick}
      className="apple-card cursor-pointer group flex items-center justify-between !bg-white/50 backdrop-blur-sm border-white/60 hover:border-apple-blue/30"
    >
      <div className="flex items-center gap-6">
        <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-apple-blue group-hover:scale-110 transition-transform shadow-xl shadow-black/5 border border-black/5">
          <Route size={32} />
        </div>
        <div>
          <h3 className="font-bold text-2xl tracking-tight text-apple-text leading-none">{workout.title}</h3>
          <div className="flex items-center gap-4 text-sm text-text-secondary mt-2.5 font-bold">
            <div className="flex items-center gap-1.5 text-apple-blue">
               <Zap size={12} fill="currentColor" />
               <span>{workout.totalDistance} mi</span>
            </div>
            <span className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
            <div className="flex items-center gap-1.5">
               <CalendarIcon size={12} />
               <span>{new Date(workout.date).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button 
          onClick={onDelete}
          className="p-4 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={22} />
        </button>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-apple-blue/5 text-apple-blue opacity-0 group-hover:opacity-100 transition-all">
          <ChevronRight size={20} />
        </div>
      </div>
    </div>
  );
}

function WorkoutCreatorView({ onSave, onCancel }: { onSave: (w: Workout) => void, onCancel: () => void }) {
  const [steps, setSteps] = useState<Partial<WorkoutStep>[]>([]);
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);

  const addStep = (type: RunType = 'Easy') => {
    const newStep: Partial<WorkoutStep> = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      distance: 1,
      pace: '',
      isIntervalSet: false,
      reps: 1,
      recoveryDistance: 0.25,
    };
    setSteps([...steps, newStep]);
    setActiveStepIndex(steps.length);
  };

  const removeStep = (id: string | undefined) => {
    setSteps(steps.filter(s => s.id !== id));
    if (activeStepIndex === steps.length - 1) {
      setActiveStepIndex(steps.length - 2 >= 0 ? steps.length - 2 : null);
    }
  };

  const updateStep = (index: number, updates: Partial<WorkoutStep>) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], ...updates };
    setSteps(newSteps);
  };

  const totalDist = steps.reduce((acc, curr) => {
    const base = curr.distance || 0;
    if (curr.isIntervalSet && curr.reps && curr.reps > 1) {
      const recoveryTotal = (curr.recoveryDistance || 0) * (curr.reps - 1);
      return acc + (base * curr.reps) + recoveryTotal;
    }
    return acc + base;
  }, 0);

  const handleSave = () => {
    if (steps.length === 0) return;
    const finalSteps = steps as WorkoutStep[];
    const title = generateTitle(finalSteps, totalDist);
    
    const finalWorkout: Workout = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      date: new Date().toISOString(),
      steps: finalSteps,
      totalDistance: Number(totalDist.toFixed(2)),
    };
    onSave(finalWorkout);
  };

  return (
    <div className="space-y-12">
      <section>
        <div className="flex items-center justify-between mb-8 px-2">
          <label className="nav-group-label font-black scale-110">Blueprint Layout</label>
          <div className="text-lg font-black text-apple-blue bg-white px-6 py-2 rounded-full shadow-2xl shadow-apple-blue/10 border border-black/5 tracking-tighter animate-pulse">{totalDist.toFixed(2)} mi total</div>
        </div>

        <div className="grid gap-8">
          {steps.map((step, idx) => (
            <div key={step.id}>
              {idx === activeStepIndex ? (
                <motion.div 
                  layoutId="active-step"
                  className="apple-card !p-0 !bg-white shadow-2xl ring-1 ring-black/5 overflow-hidden"
                >
                  {/* Step Persona */}
                  <div className="flex overflow-x-auto gap-3 px-8 py-6 no-scrollbar border-b border-black/5 bg-gray-50/50">
                    {RUN_TYPES.map(rt => (
                      <button
                        key={rt.type}
                        onClick={() => updateStep(idx, { type: rt.type })}
                        className={`group flex flex-col items-center gap-1.5 shrink-0 p-4 rounded-[24px] transition-all min-w-[70px] ${step.type === rt.type ? 'bg-apple-text text-white scale-105 shadow-xl' : 'bg-white text-text-secondary hover:text-apple-text border border-black/5'}`}
                      >
                        <rt.icon size={22} />
                        <span className="text-[10px] font-black uppercase tracking-tight">{rt.type}</span>
                      </button>
                    ))}
                  </div>
                  
                  <div className="p-10 space-y-10">
                    <div className="grid md:grid-cols-2 gap-10">
                      {/* Distance & Pace Section */}
                      <div className="space-y-8">
                          <div>
                            <p className="nav-group-label !mb-3">Segment Length</p>
                            <div className="flex items-end gap-2 group">
                              <input 
                                  type="number"
                                  step="0.1"
                                  value={step.distance}
                                  onChange={e => updateStep(idx, { distance: parseFloat(e.target.value) || 0 })}
                                  className="text-7xl font-bold bg-transparent outline-none w-36 text-apple-text tracking-tighter"
                              />
                              <span className="text-2xl font-bold text-text-secondary pb-4 group-focus-within:text-apple-blue transition-colors">mi</span>
                            </div>
                            <div className="flex gap-2.5 mt-6">
                              {[0.1, 0.5, 1, 5].map(v => (
                                <button key={v} onClick={() => updateStep(idx, { distance: Number(((step.distance || 0) + v).toFixed(2)) })} className="flex-1 py-3 bg-gray-50 border border-black/5 rounded-2xl text-xs font-bold hover:bg-white hover:border-apple-blue transition-all">+ {v}</button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="nav-group-label !mb-3">Target Pace</p>
                            <div className="flex items-center gap-3 bg-gray-50 p-6 rounded-3xl border border-black/5 group-focus-within:border-apple-blue transition-colors">
                               <Gauge className="text-text-secondary" size={28} />
                               <input 
                                 placeholder="7:30"
                                 value={step.pace}
                                 onChange={e => updateStep(idx, { pace: e.target.value })}
                                 className="text-3xl font-black bg-transparent outline-none w-full placeholder:text-gray-200 tracking-tighter text-apple-text"
                               />
                               <span className="text-xl font-bold text-text-secondary">/mi</span>
                            </div>
                          </div>
                      </div>

                      {/* Intervals & Complex Controls */}
                      <div className="space-y-8 p-10 bg-gray-50/50 rounded-[40px] border border-black/5">
                         <div className="flex items-center justify-between">
                            <label className="flex flex-col">
                               <span className="text-base font-black tracking-tight">Intervals Mode</span>
                               <span className="text-[11px] text-text-secondary font-bold uppercase tracking-widest">Repeat this segment</span>
                            </label>
                            <button 
                              onClick={() => updateStep(idx, { isIntervalSet: !step.isIntervalSet })}
                              className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 ${step.isIntervalSet ? 'bg-apple-blue' : 'bg-gray-200'}`}
                            >
                               <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${step.isIntervalSet ? 'translate-x-6' : 'translate-x-0'}`} />
                            </button>
                         </div>

                         {step.isIntervalSet && (
                           <motion.div 
                             initial={{ opacity: 0, height: 0 }}
                             animate={{ opacity: 1, height: 'auto' }}
                             className="space-y-8"
                           >
                              <div>
                                <div className="flex justify-between items-center mb-4">
                                   <p className="text-xs font-black uppercase text-text-secondary tracking-widest">Repeats</p>
                                   <span className="text-2xl font-black text-apple-blue">{step.reps}x</span>
                                </div>
                                <input 
                                  type="range" min="1" max="20" step="1"
                                  value={step.reps}
                                  onChange={e => updateStep(idx, { reps: parseInt(e.target.value) })}
                                  className="w-full accent-apple-blue h-2 rounded-full cursor-pointer appearance-none bg-white border border-black/5"
                                />
                              </div>

                              <div>
                                <div className="flex justify-between items-center mb-4">
                                   <p className="text-xs font-black uppercase text-text-secondary tracking-widest">Recovery</p>
                                   <span className="text-2xl font-black text-apple-orange">{step.recoveryDistance}mi</span>
                                </div>
                                <input 
                                  type="range" min="0" max="2" step="0.05"
                                  value={step.recoveryDistance}
                                  onChange={e => updateStep(idx, { recoveryDistance: parseFloat(e.target.value) })}
                                  className="w-full accent-apple-orange h-2 rounded-full cursor-pointer appearance-none bg-white border border-black/5"
                                />
                              </div>
                           </motion.div>
                         )}

                         <div>
                            <p className="text-xs font-black uppercase text-text-secondary tracking-widest mb-3">Segment Intent</p>
                            <input 
                              placeholder="Notes for the athlete..."
                              value={step.notes || ''}
                              onChange={e => updateStep(idx, { notes: e.target.value })}
                              className="w-full p-5 bg-white border border-black/5 rounded-2xl outline-none text-sm font-medium focus:ring-2 ring-apple-blue/10 transition-all italic text-text-secondary"
                            />
                         </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-8 border-t border-black/5">
                       <button 
                         onClick={() => removeStep(step.id)}
                         className="flex items-center gap-2 text-red-500 font-bold hover:scale-105 transition-transform"
                       >
                         <Trash2 size={20} />
                         <span className="text-sm">Discard Segment</span>
                       </button>
                       <button 
                         onClick={() => setActiveStepIndex(null)}
                         className="bg-apple-text text-white px-12 py-5 rounded-[24px] font-black text-lg shadow-2xl shadow-black/10 active:scale-95 transition-all"
                       >
                         Save Step
                       </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div 
                  onClick={() => setActiveStepIndex(idx)}
                  className="p-8 bg-white/50 backdrop-blur-md border border-white/60 rounded-[32px] flex items-center justify-between cursor-pointer hover:bg-white hover:border-apple-blue/20 transition-all group shadow-sm ring-1 ring-black/5"
                >
                  <div className="flex items-center gap-8">
                    <div className={`p-4 rounded-[24px] bg-white shadow-xl shadow-black/5 border border-black/5 ${RUN_TYPES.find(t => t.type === step.type)?.color}`}>
                      {(() => {
                        const Icon = RUN_TYPES.find(t => t.type === step.type)?.icon || Activity;
                        return <Icon size={32} />;
                      })()}
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <p className="font-black text-3xl tracking-tighter text-apple-text">{step.isIntervalSet ? `${step.reps}x ` : ''}{step.type}</p>
                        {step.pace && <span className="text-xs font-black px-2.5 py-1 bg-apple-blue text-white rounded-lg uppercase tracking-widest">{step.pace}</span>}
                      </div>
                      <p className="text-base text-text-secondary font-bold mt-1 tracking-tight">
                        {step.distance} miles 
                        {step.isIntervalSet && step.recoveryDistance && (
                          <span className="opacity-50"> + {step.recoveryDistance}mi recovery</span>
                        )}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="text-gray-200 group-hover:text-apple-blue group-hover:translate-x-2 transition-all" size={32} />
                </div>
              )}
            </div>
          ))}
        </div>

        <section className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
           {['Warmup', 'Easy', 'Intervals', 'Cooldown'].map((t) => (
             <button
                key={t}
                onClick={() => addStep(t as RunType)}
                className="flex flex-col items-center gap-3 py-8 bg-white/40 border-2 border-dashed border-black/10 rounded-[32px] text-text-secondary font-black hover:text-apple-blue hover:border-apple-blue/40 hover:bg-white transition-all scale-100 active:scale-95"
             >
                <Plus size={24} />
                <span className="text-[10px] uppercase tracking-widest">{t}</span>
             </button>
           ))}
        </section>
      </section>

      <footer className="pt-16 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left">
            <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] mb-2 opacity-50">Architectural Summary</p>
            <p className="text-5xl font-black tracking-tighter text-apple-text">{totalDist.toFixed(2)} <span className="text-2xl font-normal text-text-secondary">mi</span></p>
          </div>
          <button 
            disabled={steps.length === 0}
            onClick={handleSave}
            className="w-full md:w-auto bg-apple-blue text-white px-16 py-6 rounded-[32px] text-2xl font-black shadow-2xl shadow-apple-blue/20 hover:scale-105 active:scale-95 disabled:opacity-30 disabled:grayscale transition-all"
           >
             Commit Session
           </button>
      </footer>
    </div>
  );
}

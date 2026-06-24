import { useState, useEffect, FormEvent } from "react";
import initialTasks from "./tasks";
import { calculateFeasibility } from "./engine";
import { Task } from "./types";
import { 
  Sparkles, 
  RotateCcw, 
  Plus, 
  X, 
  Check, 
  Copy, 
  Mail, 
  TrendingDown, 
  Clock, 
  Sliders,
  Play,
  AlertTriangle,
  FileText
} from "lucide-react";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [totalVirtualDaysPassed, setTotalVirtualDaysPassed] = useState(0);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedTone, setSelectedTone] = useState("Manager");
  const [categoryFilter, setCategoryFilter] = useState("All");
  
  // AI rescue execution states
  const [isGenerating, setIsGenerating] = useState(false);
  const [scopeCutOutput, setScopeCutOutput] = useState("");
  const [commsDraftOutput, setCommsDraftOutput] = useState("");
  
  // Toast notifications state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal create task state
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newCategory, setNewCategory] = useState("Work");
  const [newSize, setNewSize] = useState<"S" | "M" | "L">("M");
  const [newTotalDays, setNewTotalDays] = useState(5);
  const [newDaysElapsed, setNewDaysElapsed] = useState(0);
  const [newProgress, setNewProgress] = useState(0);

  // Initialize tasks
  useEffect(() => {
    setTasks(initialTasks);
  }, []);

  // Display custom toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Fast forward simulator
  const handleFastForward = () => {
    setTotalVirtualDaysPassed(prev => prev + 1.0);
    showToast("Advanced simulator by 24 hours (+1.0 day)");
  };

  // Reset simulator
  const handleResetSimulator = () => {
    setTotalVirtualDaysPassed(0);
    setTasks(initialTasks);
    showToast("Simulator reset to Day 0.0");
  };

  // Update a task's progress percent directly
  const handleUpdateProgress = (id: number, percent: number) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, progressPercent: Math.min(100, Math.max(0, percent)) };
      }
      return t;
    }));
  };

  // Trigger AI agent calculations
  const handleTriggerAgent = async () => {
    if (!selectedTask) return;

    setIsGenerating(true);
    setScopeCutOutput("Analyzing task requirements and parsing minimum viable dependencies...");
    setCommsDraftOutput("Drafting tone-optimized crisis correspondence layers...");

    try {
      const response = await fetch("/api/rescue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task: selectedTask,
          tone: selectedTone
        })
      });

      if (!response.ok) {
        throw new Error("Proxy response not ok");
      }

      const data = await response.json();
      setScopeCutOutput(data.scopeCut || "");
      setCommsDraftOutput(data.commsDraft || "");
      showToast("Tactical interventions generated successfully!");
    } catch (error) {
      console.error("Failed to generate with AI backend proxy:", error);
      // Premium fallback
      setScopeCutOutput(`- Focus purely on shipping the fundamental components of "${selectedTask.title}".\n- Eliminate nice-to-have visual elements, secondary features, and detailed documentation.\n- Postpone secondary integrations or minor optimizations to save vital time.`);
      setCommsDraftOutput(`Subject: Operational Timeline Update: ${selectedTask.title}\n\nHi ${selectedTone},\n\nI want to flag a slight delay regarding the delivery of ${selectedTask.title} as we approach our scheduled release window.\n\nI am updating the scope parameters to focus exclusively on primary deliverables first. This adjustment will ensure a high-quality, functional release under current timelines. Let me know your thoughts.`);
      showToast("Generated fallback rescue plan successfully");
    } finally {
      setIsGenerating(false);
    }
  };

  // Add task handler
  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      showToast("Please enter a task title");
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: newTitle,
      category: newCategory,
      size: newSize,
      totalDaysAllocated: Number(newTotalDays),
      daysElapsed: Number(newDaysElapsed),
      progressPercent: Number(newProgress),
      historicalSuccessRate: 0.75, // Default moderate track record
      description: newDescription.trim() || undefined
    };

    setTasks(prev => [newTask, ...prev]);
    setShowAddTaskModal(false);
    
    // Reset fields
    setNewTitle("");
    setNewDescription("");
    setNewCategory("Work");
    setNewSize("M");
    setNewTotalDays(5);
    setNewDaysElapsed(0);
    setNewProgress(0);

    showToast(`Added task: "${newTask.title}"`);
  };

  // Copy helpers
  const handleCopyText = (text: string, label: string) => {
    try {
      navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard!`);
    } catch (err) {
      showToast("Copy failed, please select and copy manually");
    }
  };

  // Mailto helper
  const handleOpenEmail = () => {
    if (!commsDraftOutput) return;
    const textLines = commsDraftOutput.split('\n');
    let subject = `Update on Task`;
    let bodyLines = commsDraftOutput;

    if (textLines[0] && textLines[0].startsWith('Subject:')) {
      subject = textLines[0].replace('Subject:', '').trim();
      bodyLines = textLines.slice(1).join('\n').trim();
    }

    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
  };

  // Open modal
  const handleOpenRescueModal = (task: Task) => {
    setSelectedTask(task);
    setScopeCutOutput("Click generate to activate agent analysis...");
    setCommsDraftOutput("Click generate to activate tone matching...");
  };

  // Categories list
  const categories = ["All", "School", "Work", "Personal"];

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (categoryFilter === "All") return true;
    return task.category.toLowerCase() === categoryFilter.toLowerCase();
  });

  return (
    <div className="min-h-screen bg-[#e7e1d3] text-[#111111] font-sans antialiased relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#111111] text-[#e7e1d3] px-6 py-3 rounded-md shadow-lg border border-[#b19547] text-sm font-semibold flex items-center gap-2 animate-bounce">
          <Check size={16} className="text-[#2e7d32]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* App Header */}
      <header className="border-b border-[#b19547] pb-6 mb-10 flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="brand-title">Verity</h1>
            <span className="text-[10px] bg-[#111111] text-[#e7e1d3] px-2 py-0.5 rounded font-mono tracking-widest uppercase">
              V1.2 Live
            </span>
          </div>
          <p className="brand-subtitle font-mono uppercase tracking-tight text-xs">
            Predictive continuous deadline feasibility analyzer
          </p>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <div className="simulator-control">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#4e4c46]" />
              <span className="text-[#4e4c46] font-mono">Clock:</span>
              <span className="font-bold text-[#111111] font-mono">
                Day {totalVirtualDaysPassed.toFixed(1)}
              </span>
            </div>
            
            <button 
              onClick={handleFastForward}
              className="btn flex items-center gap-1 text-xs"
              title="Fast Forward 24 Hours"
            >
              <Play size={12} className="fill-current" />
              <span>+24H</span>
            </button>
          </div>

          <button
            onClick={handleResetSimulator}
            className="p-3 rounded-md bg-[#d4cdb9] border border-[#b19547] hover:bg-neutral-300 transition-colors text-[#111111]"
            title="Reset Simulator"
          >
            <RotateCcw size={16} />
          </button>

          <button
            onClick={() => setShowAddTaskModal(true)}
            className="btn flex items-center gap-1 bg-[#111111] text-[#e7e1d3]"
          >
            <Plus size={16} />
            <span>Add Task</span>
          </button>
        </div>
      </header>

      {/* Dashboard Subheader & Categories */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-4 border-b border-[#b19547] pb-2 w-full md:w-auto">
          <Sliders size={18} className="text-[#111111]" />
          <h2 className="text-sm font-bold uppercase tracking-wider font-mono">
            Pipeline Dashboard
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 text-xs font-mono uppercase border transition-all ${
                categoryFilter === cat
                  ? "bg-[#111111] text-[#e7e1d3] border-[#111111]"
                  : "bg-[#d4cdb9] text-[#111111] border-[#b19547] hover:bg-neutral-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid View */}
      <main>
        {filteredTasks.length === 0 ? (
          <div className="bg-[#d4cdb9] border border-[#b19547] rounded-lg p-12 text-center my-8">
            <FileText className="mx-auto mb-4 text-[#4e4c46]" size={48} />
            <h3 className="font-bold text-lg uppercase mb-2">No Active Feasibility Targets</h3>
            <p className="text-xs text-[#4e4c46]">
              Add a new task or adjust your filter presets to track potential deadline risks.
            </p>
          </div>
        ) : (
          <div className="grid">
            {filteredTasks.map(task => {
              const currentScore = calculateFeasibility(task, totalVirtualDaysPassed);
              const originalElapsed = task.daysElapsed + totalVirtualDaysPassed;
              const currentDaysRemaining = Math.max(0, (task.totalDaysAllocated - originalElapsed)).toFixed(1);

              let statusClass = "status-green";
              let scoreColor = "var(--status-green)";
              let isHighRisk = false;

              if (currentScore <= 70 && currentScore >= 40) {
                statusClass = "status-yellow";
                scoreColor = "var(--status-yellow)";
              } else if (currentScore < 40) {
                statusClass = "status-red";
                scoreColor = "var(--status-red)";
                isHighRisk = true;
              }

              return (
                <div key={task.id} className={`task-card ${statusClass}`}>
                  <div>
                    {/* Top Row: Category and Status Indicator */}
                    <div className="card-top-row">
                      <span className="category-badge">{task.category}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] tracking-tight text-[#4e4c46]">
                          SIZE {task.size}
                        </span>
                        <span className="status-dot"></span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="task-title line-clamp-1 min-h-[1.5rem] mb-1">
                      {task.title}
                    </h3>
                    <div className="mb-4">
                      {task.description ? (
                        <p className="text-xs font-mono text-[#4e4c46] line-clamp-2 min-h-[2.5rem] leading-relaxed bg-[#dfd9c9] p-2 rounded border border-[#c5beae]">
                          {task.description}
                        </p>
                      ) : (
                        <p className="text-xs font-mono text-[#4e4c46] italic line-clamp-2 min-h-[2.5rem] leading-relaxed p-2 opacity-50 bg-[#dfd9c9]/30 rounded border border-[#c5beae]/30">
                          No extra technical context provided.
                        </p>
                      )}
                    </div>

                    {/* Deadline Stats */}
                    <div className="metric-row">
                      <span>Days Left</span>
                      <span className="metric-value font-mono">
                        {currentDaysRemaining} / {task.totalDaysAllocated} days
                      </span>
                    </div>

                    {/* Interactive Log Progress Slider */}
                    <div className="mt-4 mb-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#4e4c46]">Log Progress</span>
                        <span className="font-bold font-mono text-[#111111]">
                          {task.progressPercent}%
                        </span>
                      </div>
                      
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={task.progressPercent}
                        onChange={(e) => handleUpdateProgress(task.id, Number(e.target.value))}
                        className="w-full h-1.5 accent-[#111111] rounded-lg appearance-none cursor-pointer bg-[#d4cdb9] border border-[#b19547]"
                      />
                    </div>
                  </div>

                  {/* Feasibility Summary Section */}
                  <div>
                    <div className="feasibility-section">
                      <span className="feasibility-label">Feasibility Rate</span>
                      <span className="feasibility-gauge font-mono" style={{ color: scoreColor }}>
                        {currentScore}%
                      </span>
                    </div>

                    {/* Rescue CTA */}
                    {isHighRisk ? (
                      <button 
                        onClick={() => handleOpenRescueModal(task)}
                        className="btn-rescue btn flex items-center justify-center gap-1.5"
                      >
                        <AlertTriangle size={14} />
                        <span>Take Rescue Action</span>
                      </button>
                    ) : (
                      <div className="h-[46px] mt-4 border border-[#b19547] border-dashed rounded flex items-center justify-center text-[10px] text-[#4e4c46] uppercase font-mono bg-transparent">
                        Status Operational
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Modal: Rescue Intervention Agent Panel */}
      {selectedTask && (
        <div className="modal-backdrop">
          <div className="modal-content animate-fade-in">
            <div className="modal-header">
              <h2 className="font-mono uppercase font-extrabold text-sm tracking-widest flex items-center gap-2">
                <Sparkles size={16} className="text-[#b19547]" />
                <span>Rescue Panel: {selectedTask.title}</span>
              </h2>
              <button 
                onClick={() => setSelectedTask(null)}
                className="close-modal"
              >
                <X size={20} />
              </button>
            </div>

            {selectedTask.description && (
              <div className="mb-4 bg-[#dfd9c9] border border-[#b19547] p-3 rounded font-mono text-xs text-[#111111]">
                <strong className="uppercase text-[10px] tracking-wider text-[#4e4c46] block mb-1">Scope Spec details:</strong>
                {selectedTask.description}
              </div>
            )}

            {/* Selector Option */}
            <div className="mb-4">
              <label 
                htmlFor="tone-select" 
                className="block font-mono text-xs uppercase tracking-wider font-semibold mb-1"
              >
                Recipient Context Tone
              </label>
              <select 
                id="tone-select"
                value={selectedTone}
                onChange={(e) => setSelectedTone(e.target.value)}
                className="font-mono text-sm bg-[#d4cdb9]"
              >
                <option value="Professor">Academic / Professor</option>
                <option value="Manager">Corporate / Manager</option>
                <option value="Client">Professional / Client</option>
                <option value="Friend">Casual / Friend</option>
              </select>
            </div>

            {/* Generate Action Button */}
            <div className="mt-6 mb-6">
              <button 
                onClick={handleTriggerAgent}
                disabled={isGenerating}
                className="btn w-full py-4 text-xs font-mono uppercase tracking-widest font-bold flex items-center justify-center gap-2 bg-[#111111] text-[#e7e1d3] hover:bg-neutral-800 disabled:bg-[#4e4c46]"
              >
                {isGenerating ? "🤖 Analyzing Dependencies..." : "🤖 Generate Tactical Interventions"}
              </button>
            </div>

            {/* Scope Cut card */}
            <div className="rescue-card">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111]">
                1. AI Proposed Scope Cut (MVQ)
              </h4>
              <textarea 
                rows={3}
                value={scopeCutOutput}
                readOnly
                className="w-full mt-2 p-3 font-mono text-xs bg-[#e7e1d3] border border-[#b19547]"
              />
              <div className="action-bar">
                <button 
                  onClick={() => handleCopyText(scopeCutOutput, "Scope Plan")}
                  disabled={!scopeCutOutput || scopeCutOutput.startsWith("Click")}
                  className="btn-action btn flex items-center gap-1.5 text-xs font-mono"
                >
                  <Copy size={12} />
                  <span>Copy Scope</span>
                </button>
              </div>
            </div>

            {/* Comms Draft Card */}
            <div className="rescue-card mt-6">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111]">
                2. Automated Communications Draft
              </h4>
              <textarea 
                rows={5}
                value={commsDraftOutput}
                readOnly
                className="w-full mt-2 p-3 font-mono text-xs bg-[#e7e1d3] border border-[#b19547]"
              />
              <div className="action-bar">
                <button 
                  onClick={() => handleCopyText(commsDraftOutput, "Communications Draft")}
                  disabled={!commsDraftOutput || commsDraftOutput.startsWith("Click")}
                  className="btn-action btn flex items-center gap-1.5 text-xs font-mono"
                >
                  <Copy size={12} />
                  <span>Copy Draft</span>
                </button>
                <button 
                  onClick={handleOpenEmail}
                  disabled={!commsDraftOutput || commsDraftOutput.startsWith("Click")}
                  className="btn-email btn flex items-center gap-1.5 text-xs font-mono"
                >
                  <Mail size={12} />
                  <span>Open Email</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add Task Panel */}
      {showAddTaskModal && (
        <div className="modal-backdrop">
          <div className="modal-content animate-fade-in">
            <div className="modal-header">
              <h2 className="font-mono uppercase font-bold text-sm tracking-wider">
                Create Feasibility Target
              </h2>
              <button 
                onClick={() => setShowAddTaskModal(false)}
                className="close-modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddTask} className="flex flex-col gap-4">
              <div>
                <label className="block font-mono text-[10px] uppercase font-semibold text-[#4e4c46] mb-1">
                  Task Title
                </label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Read Philosophy Chapter 3"
                  className="w-full p-3 font-mono text-xs bg-[#d4cdb9] border border-[#b19547] rounded text-[#111111] placeholder:text-[#4e4c46]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase font-semibold text-[#4e4c46] mb-1">
                  Task Scope Description / Details (For Customized AI Rescue Plans)
                </label>
                <textarea 
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="e.g. Focus on Kantian ethics chapters 1-3, prepare a 500-word critique essay on moral imperatives"
                  rows={2}
                  className="w-full p-3 font-mono text-xs bg-[#d4cdb9] border border-[#b19547] rounded text-[#111111] placeholder:text-[#4e4c46] resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase font-semibold text-[#4e4c46] mb-1">
                    Category
                  </label>
                  <select 
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full p-3 font-mono text-xs bg-[#d4cdb9] border border-[#b19547] rounded"
                  >
                    <option value="Work">Work</option>
                    <option value="School">School</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase font-semibold text-[#4e4c46] mb-1">
                    Complexity Size
                  </label>
                  <select 
                    value={newSize}
                    onChange={(e) => setNewSize(e.target.value as "S" | "M" | "L")}
                    className="w-full p-3 font-mono text-xs bg-[#d4cdb9] border border-[#b19547] rounded"
                  >
                    <option value="S">Small (S)</option>
                    <option value="M">Medium (M)</option>
                    <option value="L">Large (L)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase font-semibold text-[#4e4c46] mb-1">
                    Days Allocated
                  </label>
                  <input 
                    type="number" 
                    min={1}
                    value={newTotalDays}
                    onChange={(e) => setNewTotalDays(Math.max(1, Number(e.target.value)))}
                    className="w-full p-3 font-mono text-xs bg-[#d4cdb9] border border-[#b19547] rounded"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase font-semibold text-[#4e4c46] mb-1">
                    Days Elapsed
                  </label>
                  <input 
                    type="number" 
                    min={0}
                    step={0.1}
                    value={newDaysElapsed}
                    onChange={(e) => setNewDaysElapsed(Math.max(0, Number(e.target.value)))}
                    className="w-full p-3 font-mono text-xs bg-[#d4cdb9] border border-[#b19547] rounded"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase font-semibold text-[#4e4c46] mb-1">
                  Initial Progress Percent ({newProgress}%)
                </label>
                <input 
                  type="range" 
                  min={0}
                  max={100}
                  value={newProgress}
                  onChange={(e) => setNewProgress(Number(e.target.value))}
                  className="w-full h-1.5 accent-[#111111] rounded-lg appearance-none cursor-pointer bg-[#d4cdb9] border border-[#b19547]"
                />
              </div>

              <button 
                type="submit"
                className="btn w-full py-4 text-xs font-mono uppercase tracking-widest font-bold bg-[#111111] text-[#e7e1d3] mt-4"
              >
                Deploy Feasibility Target
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

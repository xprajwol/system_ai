"use client";

import { useEffect, useState } from "react";
import { systemApi, tasksApi } from "@/lib/api";
import { Modal } from "@/components/Modal";
import { TaskForm, TaskFormData } from "@/components/TaskForm";
import { MetricsChart } from "@/components/MetricsChart";
import { AIChat } from "@/components/AIChat";

const statusPalette = {
  ok: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30",
  warn: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30",
  bad: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/30",
};

export default function Home() {
  const [systemStatus, setSystemStatus] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [taskLoading, setTaskLoading] = useState(false);
  const [metricsHistory, setMetricsHistory] = useState<{ cpu: number[]; memory: number[]; disk: number[] }>({
    cpu: [],
    memory: [],
    disk: [],
  });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statusRes, tasksRes] = await Promise.all([
          systemApi.getStatus(),
          tasksApi.list(),
        ]);
        setSystemStatus(statusRes.data);
        setTasks(tasksRes.data);

        setMetricsHistory((prev) => ({
          cpu: [...prev.cpu.slice(-19), statusRes.data.cpu_usage],
          memory: [...prev.memory.slice(-19), statusRes.data.memory_usage],
          disk: [...prev.disk.slice(-19), statusRes.data.disk_usage],
        }));
      } catch (err) {
        setError("Failed to fetch data from server");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleCreateTask = async (formData: TaskFormData) => {
    setTaskLoading(true);
    try {
      const res = await tasksApi.create(formData);
      setTasks((prev) => [...prev, res.data]);
      setShowTaskModal(false);
      setSuccessMessage("Task created successfully!");
      setTimeout(() => setSuccessMessage(null), 3000);
    } finally {
      setTaskLoading(false);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      await tasksApi.delete(taskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      setSuccessMessage("Task deleted successfully!");
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleTask = async (taskId: string, enabled: boolean) => {
    try {
      const res = await tasksApi.update(taskId, { enabled: !enabled });
      setTasks((prev) => prev.map((t) => (t.id === taskId ? res.data : t)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleExecuteTask = async (taskId: string, taskName: string) => {
    try {
      await tasksApi.execute(taskId);
      setSuccessMessage(`Task "${taskName}" executed!`);
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const cpuHealth = systemStatus?.cpu_usage >= 80 ? "warn" : "ok";
  const memoryHealth = systemStatus?.memory_usage >= 80 ? "warn" : "ok";
  const diskHealth = systemStatus?.disk_usage >= 80 ? "warn" : "ok";

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center p-8">
        <div className="rounded-2xl border border-slate-700 bg-slate-900/70 px-8 py-6 shadow-2xl shadow-slate-950/30">
          <p className="text-lg font-medium text-slate-200">Loading system dashboard...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center p-8">
        <div className="w-full max-w-xl rounded-2xl border border-rose-500/40 bg-slate-900/80 p-8 text-center shadow-xl">
          <p className="text-xl font-semibold text-rose-300">{error}</p>
          <p className="mt-3 text-sm text-slate-400">
            Make sure the backend is running on http://localhost:8000
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="space-y-8 p-6 md:p-8">
      {successMessage && (
        <div className="fixed top-6 right-6 z-40 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-emerald-300 shadow-lg">
          {successMessage}
        </div>
      )}

      <section className="rounded-3xl border border-slate-700 bg-slate-900/60 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-sm">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-blue-300">Overview</p>
            <h2 className="mt-2 text-3xl font-bold text-white">Laptop automation dashboard</h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm text-emerald-300">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            System online
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "CPU Usage",
              value: `${systemStatus?.cpu_usage?.toFixed(1) ?? 0}%`,
              hint: "Current workload",
              tone: statusPalette[cpuHealth],
              bar: systemStatus?.cpu_usage ?? 0,
              barColor: "bg-blue-500",
            },
            {
              label: "Memory Usage",
              value: `${systemStatus?.memory_usage?.toFixed(1) ?? 0}%`,
              hint: `${systemStatus?.memory_available?.toFixed(1) ?? 0} GB free`,
              tone: statusPalette[memoryHealth],
              bar: systemStatus?.memory_usage ?? 0,
              barColor: "bg-emerald-500",
            },
            {
              label: "Disk Usage",
              value: `${systemStatus?.disk_usage?.toFixed(1) ?? 0}%`,
              hint: "Storage status",
              tone: statusPalette[diskHealth],
              bar: systemStatus?.disk_usage ?? 0,
              barColor: "bg-amber-500",
            },
            {
              label: "Processes",
              value: `${systemStatus?.process_count ?? 0}`,
              hint: `Uptime ${(systemStatus?.uptime / 3600).toFixed(1) ?? 0}h`,
              tone: statusPalette.ok,
              bar: Math.min((systemStatus?.process_count ?? 0) / 15, 1) * 100,
              barColor: "bg-violet-500",
            },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-700 bg-slate-800/80 p-5">
              <div className="mb-4 flex items-center justify-between text-sm text-slate-400">
                <span>{item.label}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs ${item.tone}`}>{item.hint}</span>
              </div>
              <div className="text-3xl font-bold text-white">{item.value}</div>
              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-700">
                <div
                  className={`h-full rounded-full ${item.barColor}`}
                  style={{ width: `${Math.min(item.bar, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="rounded-3xl border border-slate-700 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/20">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Automation</p>
              <h3 className="mt-2 text-2xl font-bold text-white">Task queue</h3>
            </div>
            <button
              onClick={() => setShowTaskModal(true)}
              className="rounded-xl border border-blue-500/40 bg-blue-500/10 px-3 py-2 text-sm font-medium text-blue-300 transition hover:bg-blue-500/20"
            >
              + Add task
            </button>
          </div>

          {tasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-600 bg-slate-800/50 p-8 text-center">
              <p className="text-lg font-medium text-slate-200">No automation tasks yet</p>
              <p className="mt-2 text-sm text-slate-400">Create a task using the API or add a new one in the app.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => (
                <div key={task.id} className="rounded-2xl border border-slate-700 bg-slate-800/70 p-4 transition hover:border-slate-500">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h4 className="text-lg font-semibold text-white">{task.name}</h4>
                          <span
                            className={`rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-wide cursor-pointer transition ${
                              task.enabled ? "bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25" : "bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                            }`}
                            onClick={() => handleToggleTask(task.id, task.enabled)}
                          >
                            {task.enabled ? "Enabled" : "Disabled"}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-slate-400">{task.description || "No description provided"}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleExecuteTask(task.id, task.name)}
                          className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 transition hover:bg-blue-500/20"
                        >
                          Run
                        </button>
                        <button
                          onClick={() => handleDeleteTask(task.id)}
                          className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                      <span className="rounded-full bg-slate-700 px-2.5 py-1">{task.type}</span>
                      <span className="rounded-full bg-slate-700 px-2.5 py-1">{task.schedule || "Manual"}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex h-full flex-col">
          <AIChat />
        </div>
      </section>

      <section className="rounded-3xl border border-slate-700 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/20">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Monitoring</p>
            <h3 className="mt-2 text-2xl font-bold text-white">Performance trends</h3>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <MetricsChart label="CPU Load" data={metricsHistory.cpu} color="blue" />
          <MetricsChart label="Memory Load" data={metricsHistory.memory} color="emerald" />
          <MetricsChart label="Disk Load" data={metricsHistory.disk} color="amber" />
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-700 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">System</p>
          <h3 className="mt-2 text-2xl font-bold text-white">Status</h3>
          <div className="mt-5 space-y-4 text-sm">
            <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-3 py-2">
              <span className="text-slate-400">Power</span>
              <span className="text-emerald-300">Stable</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-3 py-2">
              <span className="text-slate-400">Battery</span>
              <span className="text-blue-300">94%</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-3 py-2">
              <span className="text-slate-400">Network</span>
              <span className="text-emerald-300">Connected</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-700 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Quick actions</p>
          <div className="mt-5 space-y-3">
            {["Run health check", "Sync automation", "Clean temp files", "Refresh metrics"].map((action) => (
              <button
                key={action}
                className="flex w-full items-center justify-between rounded-xl border border-slate-700 bg-slate-800/70 px-3 py-2 text-left text-slate-200 transition hover:border-blue-500/50 hover:bg-slate-800"
              >
                <span>{action}</span>
                <span className="text-slate-500">→</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Modal isOpen={showTaskModal} onClose={() => setShowTaskModal(false)} title="Create new task">
        <TaskForm onSubmit={handleCreateTask} isLoading={taskLoading} />
      </Modal>
    </main>
  );
}

import React, { useState, FormEvent } from "react";

interface TaskFormProps {
  onSubmit: (data: TaskFormData) => Promise<void>;
  isLoading?: boolean;
  initialData?: Partial<TaskFormData>;
}

export interface TaskFormData {
  name: string;
  description: string;
  type: "file_operation" | "system_command" | "data_processing" | "scheduled_job" | "monitoring";
  schedule: string;
  enabled: boolean;
}

export function TaskForm({ onSubmit, isLoading = false, initialData }: TaskFormProps) {
  const defaultData: TaskFormData = {
    name: "",
    description: "",
    type: "system_command",
    schedule: "",
    enabled: true,
  };

  const [formData, setFormData] = useState<TaskFormData>(
    initialData ? { ...defaultData, ...initialData } : defaultData
  );

  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError("Task name is required");
      return;
    }

    try {
      await onSubmit(formData);
    } catch (err: any) {
      setError(err.message || "Failed to save task");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-200 mb-2">
          Task name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., Daily backup"
          className="w-full rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder-slate-500 transition focus:border-blue-500/50 focus:bg-slate-800 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-200 mb-2">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="What does this task do?"
          rows={3}
          className="w-full rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder-slate-500 transition focus:border-blue-500/50 focus:bg-slate-800 focus:outline-none resize-none"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-slate-200 mb-2">
            Task type
          </label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white transition focus:border-blue-500/50 focus:outline-none"
          >
            <option value="system_command">System command</option>
            <option value="file_operation">File operation</option>
            <option value="data_processing">Data processing</option>
            <option value="scheduled_job">Scheduled job</option>
            <option value="monitoring">Monitoring</option>
          </select>
        </div>

        <div>
          <label htmlFor="schedule" className="block text-sm font-medium text-slate-200 mb-2">
            Schedule (cron)
          </label>
          <input
            id="schedule"
            name="schedule"
            type="text"
            value={formData.schedule}
            onChange={handleChange}
            placeholder="0 * * * * (every hour)"
            className="w-full rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder-slate-500 transition focus:border-blue-500/50 focus:bg-slate-800 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-3">
        <input
          id="enabled"
          name="enabled"
          type="checkbox"
          checked={formData.enabled}
          onChange={handleChange}
          className="h-4 w-4 rounded border-slate-600 bg-slate-700 text-blue-500 accent-blue-500"
        />
        <label htmlFor="enabled" className="flex-1 text-sm font-medium text-slate-200">
          Enable this task
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-3 font-medium text-blue-300 transition hover:bg-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Saving..." : "Create task"}
      </button>
    </form>
  );
}

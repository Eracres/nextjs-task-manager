"use client";

import { useEffect, useMemo, useState } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import AppSidebar from "@/components/AppSidebar";
import ConfirmDialog from "@/components/ConfirmDialog";
import MetricsDashboard from "@/components/MetricsDashboard";
import TaskForm from "@/components/TaskForm";
import TaskFilters, { type TaskFilter } from "@/components/TaskFilters";
import TaskList from "@/components/TaskList";
import Toast from "@/components/Toast";
import type { Task } from "@/types/task";

const TASKS_STORAGE_KEY = "task-manager-demo-tasks-v1";
const THEME_STORAGE_KEY = "task-manager-theme";

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function createSeedTasks(): Task[] {
  const now = new Date().toISOString();

  return [
    {
      id: createId(),
      title: "Explorar la demo de Task Manager Pro",
      completed: true,
      createdAt: now,
      position: 0,
    },
    {
      id: createId(),
      title: "Crear una tarea nueva",
      completed: false,
      createdAt: now,
      position: 1,
    },
    {
      id: createId(),
      title: "Arrastrar tareas para reordenarlas",
      completed: false,
      createdAt: now,
      position: 2,
    },
    {
      id: createId(),
      title: "Probar el tema claro y oscuro",
      completed: false,
      createdAt: now,
      position: 3,
    },
  ];
}

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== "object") return false;

  const task = value as Partial<Task>;
  return (
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    typeof task.completed === "boolean" &&
    typeof task.createdAt === "string"
  );
}

export default function TasksClientPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [toastMessage, setToastMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [confirmClearCompleted, setConfirmClearCompleted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }

    try {
      const savedTasks = localStorage.getItem(TASKS_STORAGE_KEY);

      if (savedTasks) {
        const parsed: unknown = JSON.parse(savedTasks);
        setTasks(Array.isArray(parsed) ? parsed.filter(isTask) : createSeedTasks());
      } else {
        setTasks(createSeedTasks());
      }
    } catch (error) {
      console.error("LOAD LOCAL TASKS ERROR:", error);
      setTasks(createSeedTasks());
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  }, [isLoading, tasks]);

  useEffect(() => {
    if (!toastMessage) return;

    const timeout = setTimeout(() => setToastMessage(""), 2200);
    return () => clearTimeout(timeout);
  }, [toastMessage]);

  function toggleTheme() {
    setTheme((previous) => (previous === "dark" ? "light" : "dark"));
  }

  function handleAddTask(title: string) {
    setTasks((previous) => [
      ...previous,
      {
        id: createId(),
        title,
        completed: false,
        createdAt: new Date().toISOString(),
        position: previous.length,
      },
    ]);
    setToastMessage("Tarea creada correctamente");
  }

  function handleToggleTask(id: string) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function performDeleteTask(id: string) {
    setTasks((previous) =>
      previous
        .filter((task) => task.id !== id)
        .map((task, index) => ({ ...task, position: index }))
    );
    setToastMessage("Tarea eliminada");
  }

  function handleEditTask(id: string, newTitle: string) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
    setToastMessage("Tarea actualizada");
  }

  function performClearCompleted() {
    setTasks((previous) =>
      previous
        .filter((task) => !task.completed)
        .map((task, index) => ({ ...task, position: index }))
    );
    setToastMessage("Tareas completadas eliminadas");
  }

  function handleReorderTasks(activeId: string, overId: string) {
    setTasks((previous) => {
      const oldIndex = previous.findIndex((task) => task.id === activeId);
      const newIndex = previous.findIndex((task) => task.id === overId);

      if (oldIndex === -1 || newIndex === -1) return previous;

      return arrayMove(previous, oldIndex, newIndex).map((task, index) => ({
        ...task,
        position: index,
      }));
    });
  }

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "pending":
        return tasks.filter((task) => !task.completed);
      case "completed":
        return tasks.filter((task) => task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const completedTasks = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );

  const pendingTasks = tasks.length - completedTasks;
  const isDark = theme === "dark";

  return (
    <>
      <div
        className={
          isDark
            ? "min-h-screen bg-black text-white"
            : "min-h-screen bg-zinc-100 text-zinc-900"
        }
      >
        <div className="grid min-h-screen md:grid-cols-[260px_1fr]">
          <AppSidebar theme={theme} onToggleTheme={toggleTheme} />

          <main className="px-4 py-8 md:px-8">
            <div className="mx-auto max-w-5xl space-y-8">
              <section id="dashboard" className="scroll-mt-24">
                <p
                  className={
                    isDark
                      ? "inline-flex rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200"
                      : "inline-flex rounded-full border border-emerald-600/25 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
                  }
                >
                  Demo local · Sin registro
                </p>
                <h1 className="mt-4 text-4xl font-bold tracking-tight">
                  Task Manager Pro
                </h1>

                <p
                  className={
                    isDark
                      ? "mt-3 text-sm text-white/60"
                      : "mt-3 text-sm text-zinc-600"
                  }
                >
                  Gestiona tus tareas, analiza tu progreso y trabaja con una
                  interfaz más profesional. Tus cambios se guardan en este
                  navegador.
                </p>
              </section>

              <MetricsDashboard
                total={tasks.length}
                completed={completedTasks}
                pending={pendingTasks}
                theme={theme}
              />

              <section id="tasks" className="scroll-mt-24 space-y-6">
                <TaskForm onAddTask={handleAddTask} theme={theme} />

                <TaskFilters
                  currentFilter={filter}
                  onChangeFilter={setFilter}
                  onClearCompleted={() => setConfirmClearCompleted(true)}
                  hasCompletedTasks={completedTasks > 0}
                  theme={theme}
                />

                {isLoading ? (
                  <div
                    className={
                      isDark
                        ? "rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-white/50"
                        : "rounded-2xl border border-zinc-300 bg-white p-10 text-center text-zinc-500 shadow-sm"
                    }
                  >
                    Cargando tareas...
                  </div>
                ) : (
                  <TaskList
                    tasks={filteredTasks}
                    onToggleTask={handleToggleTask}
                    onDeleteTask={setPendingDeleteId}
                    onEditTask={handleEditTask}
                    onReorderTasks={handleReorderTasks}
                    theme={theme}
                  />
                )}
              </section>
            </div>
          </main>
        </div>
      </div>

      {pendingDeleteId ? (
        <ConfirmDialog
          title="Eliminar tarea"
          description="Esta acción no se puede deshacer. ¿Quieres eliminar esta tarea?"
          confirmText="Eliminar"
          onCancel={() => setPendingDeleteId(null)}
          onConfirm={() => {
            const id = pendingDeleteId;
            setPendingDeleteId(null);
            performDeleteTask(id);
          }}
        />
      ) : null}

      {confirmClearCompleted ? (
        <ConfirmDialog
          title="Vaciar completadas"
          description="Se eliminarán todas tus tareas completadas. Esta acción no se puede deshacer."
          confirmText="Vaciar"
          onCancel={() => setConfirmClearCompleted(false)}
          onConfirm={() => {
            setConfirmClearCompleted(false);
            performClearCompleted();
          }}
        />
      ) : null}

      <Toast message={toastMessage} isVisible={Boolean(toastMessage)} />
    </>
  );
}

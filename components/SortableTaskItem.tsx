"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import TaskItem from "@/components/TaskItem";
import type { Task } from "@/types/task";

type SortableTaskItemProps = {
  task: Task;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (id: string, newTitle: string) => void;
  theme: "dark" | "light";
};

export default function SortableTaskItem({
  task,
  onToggleTask,
  onDeleteTask,
  onEditTask,
  theme,
}: SortableTaskItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isDark = theme === "dark";

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={isDragging ? "opacity-70" : ""}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Reordenar "${task.title}"`}
        className={
          isDark
            ? "mb-2 flex cursor-grab items-center gap-2 rounded-lg border border-dashed border-white/10 px-3 py-2 text-xs text-white/40 transition hover:text-white/70 active:cursor-grabbing"
            : "mb-2 flex cursor-grab items-center gap-2 rounded-lg border border-dashed border-zinc-300 px-3 py-2 text-xs text-zinc-500 transition hover:text-zinc-700 active:cursor-grabbing"
        }
      >
        <GripVertical size={14} aria-hidden="true" />
        Arrastra para reordenar
      </button>

      <TaskItem
        task={task}
        onToggleTask={onToggleTask}
        onDeleteTask={onDeleteTask}
        onEditTask={onEditTask}
        theme={theme}
      />
    </li>
  );
}

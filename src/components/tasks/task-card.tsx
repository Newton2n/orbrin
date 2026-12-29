"use client";

import { CalendarDays, CircleDot, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Task } from "@/actions/task.action";
import { deleteTask } from "@/actions/task.action";
import { PriorityBadge } from "@/components/badge-priority";
import { StatusBadge } from "@/components/badge-status";
import { DeleteConfirmDialog } from "@/components/delete-confirm-dialog";
import { Button } from "@/components/ui/button";

type TaskCardProps = {
  task: Task;
  canDelete?: boolean;
  onClick: () => void;
  onDeleted: (taskId: string) => void;
};

export function TaskCard({
  task,
  canDelete = false,
  onClick,
  onDeleted,
}: TaskCardProps) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function handleCardClick() {
    if (deleting) return;
    onClick();
  }

  function handleDeleteClick(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    setDeleteOpen(true);
  }

  async function handleConfirmDelete() {
    if (!task.id || deleting) return;

    setDeleting(true);

    try {
      const result = await deleteTask(task.id);

      if (!result.success) {
        toast.error(result.message ?? "Unable to delete task.");
        return;
      }

      toast.success("Task deleted successfully.");
      setDeleteOpen(false);
      onDeleted(task.id);
    } catch {
      toast.error("Unable to delete task.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={handleCardClick}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleCardClick();
          }
        }}
        className="glass-surface group w-full cursor-pointer rounded-2xl p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-(--glass-border-strong) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge value={task.status} />
              <PriorityBadge value={task.priority} />
            </div>

            <h2 className="mt-3 truncate font-heading text-base font-semibold text-foreground">
              {task.title}
            </h2>

            {task.description && (
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                {task.description}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
              {task.project && (
                <span>
                  Project:{" "}
                  <span className="font-medium text-foreground">
                    {task.project.name}
                  </span>
                </span>
              )}

              {task.assignee && (
                <span>
                  Assigned to:{" "}
                  <span className="font-medium text-foreground">
                    {task.assignee.fullName}
                  </span>
                </span>
              )}

              {task.dueDate && (
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="size-3.5" />
                  {new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <CircleDot className="size-4 text-muted-foreground" />

            {canDelete && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={handleDeleteClick}
                aria-label="Delete task"
              >
                <Trash2 className="size-4 text-destructive" />
              </Button>
            )}
          </div>
        </div>
      </div>

      <DeleteConfirmDialog
        title="Delete task?"
        description={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmLabel="Delete task"
        loading={deleting}
        open={deleteOpen}
        onOpenChange={(open) => {
          if (!deleting) {
            setDeleteOpen(open);
          }
        }}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </>
  );
}

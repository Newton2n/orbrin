import { ListTodo } from "lucide-react";
import { PriorityBadge } from "@/components/badge-priority";

export interface DashboardTask {
  title: string;
  project: string;
  priority: string;
  due: string;
  assignee: string;
}

export function TaskList({ tasks }: { tasks: DashboardTask[] }) {
  return (
    <div className="flex flex-col divide-y divide-border">
      {tasks.map((task) => (
        <div
          key={task.title}
          className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
        >
          <div className="grid size-8 shrink-0 place-items-center rounded-lg border border-border bg-muted/40">
            <ListTodo className="size-4 text-muted-foreground" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {task.title}
            </p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {task.project}
            </p>
          </div>
          <div className="hidden text-right sm:block">
            <PriorityBadge value={task.priority} />
            <p className="mt-1 text-[11px] text-muted-foreground">{task.due}</p>
          </div>
          <div className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
            {task.assignee}
          </div>
        </div>
      ))}
    </div>
  );
}

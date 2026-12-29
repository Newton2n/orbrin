import { MoreHorizontal } from "lucide-react";
import { StatusBadge } from "@/components/badge-status";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export interface DashboardProject {
  name: string;
  team: string;
  progress: number;
  status: string;
  tasks: string;
}

export function ProjectTable({
  projects,
  compact = false,
}: {
  projects: DashboardProject[];
  compact?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <Table className="min-w-[520px]">
        <TableHeader>
          <TableRow>
            <TableHead>Project</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Tasks</TableHead>
            {!compact && <TableHead className="text-right" />}
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project) => (
            <TableRow key={project.name}>
              <TableCell>
                <p className="font-medium text-foreground">{project.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {project.team} team
                </p>
              </TableCell>
              <TableCell>
                <div className="flex min-w-28 items-center gap-3">
                  <Progress value={project.progress} className="h-1.5" />
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {project.progress}%
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <StatusBadge value={project.status} />
              </TableCell>
              <TableCell className="text-xs text-muted-foreground">
                {project.tasks}
              </TableCell>
              {!compact && (
                <TableCell className="text-right">
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    aria-label={`More actions for ${project.name}`}
                  >
                    <MoreHorizontal />
                  </Button>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

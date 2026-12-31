"use client";

import { Eye, Pencil, Plus, Trash2, Users } from "lucide-react";

import { useEffect, useState } from "react";

import { toast } from "sonner";

import {
  deleteTeam,
  type Team,
  type TeamListParams,
} from "@/actions/team.action";
import { AvatarWithFallback } from "@/components/avatar-with-fallback";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTeamMembers, useTeams } from "@/hooks/queries/use-bff-queries";
import { useUrlQueryState } from "@/hooks/use-url-query-state";
import { resolveUserImageUrl } from "@/utils/avatar";

import { DeleteConfirmDialog } from "./delete-confirm-dialog";
import { TeamDetailsDialog } from "./team-details-dialog";
import { TeamFormDialog } from "./team-form-dialog";
import { TeamMembersDialog } from "./team-members-dialog";

export type Role = "ADMIN" | "MANAGER" | "MEMBER";

export type TeamListProps = {
  role: Role;
  canCreate?: boolean;
  canEdit?: boolean;
  canDelete?: boolean;
  canManageMembers?: boolean;
  canViewDetails?: boolean;
};

type FormState = { mode: "create" } | { mode: "edit"; team: Team } | null;

function TeamMembersCell({ team }: { team: Team }) {
  const membersQuery = useTeamMembers(team.id);
  const members = membersQuery.data ?? [];
  const memberCount =
    members.length > 0 ? members.length : (team.teamMembers?.length ?? 0);
  const visibleMembers = members.slice(0, 4);
  const extraCount = Math.max(0, memberCount - visibleMembers.length);

  return (
    <div className="flex items-center gap-2">
      {visibleMembers.length > 0 ? (
        <div className="flex -space-x-2">
          {visibleMembers.map((member) => (
            <AvatarWithFallback
              key={member.user.id}
              name={member.user.fullName}
              imageUrl={resolveUserImageUrl(member.user)}
              className="size-7 ring-2 ring-background"
              fallbackClassName="bg-primary/10 text-[10px] font-semibold text-primary"
            />
          ))}
          {extraCount > 0 ? (
            <span className="grid size-7 place-items-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground ring-2 ring-background">
              +{extraCount}
            </span>
          ) : null}
        </div>
      ) : null}

      <span className="whitespace-nowrap">
        <span className="font-medium">{memberCount}</span>
        <span className="ml-1 text-muted-foreground">
          {memberCount === 1 ? "member" : "members"}
        </span>
      </span>
    </div>
  );
}

export function TeamList({
  role,
  canCreate = false,
  canEdit = false,
  canDelete = false,
  canManageMembers = false,
  canViewDetails = false,
}: TeamListProps) {
  const { searchParams, updateQuery } = useUrlQueryState();
  const [page, setPage] = useState(() => {
    const value = Number(searchParams.get("page"));
    return Number.isInteger(value) && value > 0 ? value : 1;
  });

  const [search, setSearch] = useState(() => searchParams.get("search") ?? "");
  const [searchInput, setSearchInput] = useState(
    () => searchParams.get("search") ?? "",
  );

  const [sortBy, setSortBy] = useState<TeamListParams["sortBy"]>(() =>
    (["name", "createdAt", "updatedAt"] as const).includes(
      searchParams.get("sortBy") as "name" | "createdAt" | "updatedAt",
    )
      ? (searchParams.get("sortBy") as TeamListParams["sortBy"])
      : "createdAt",
  );

  const [form, setForm] = useState<FormState>(null);

  const [details, setDetails] = useState<Team | null>(null);

  const [membersTeam, setMembersTeam] = useState<Team | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Team | null>(null);

  const [deleting, setDeleting] = useState(false);

  const query = useTeams({
    page,
    limit: 10,
    search: search || undefined,
    sortBy,
    sortOrder: "desc",
  });
  const result = query.data;
  const loading = query.isLoading;
  const error = query.error instanceof Error ? query.error.message : undefined;
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
      updateQuery({ search: searchInput.trim() || null, page: null });
    }, 550);

    return () => window.clearTimeout(timer);
  }, [searchInput, updateQuery]);

  useEffect(() => {
    const nextPage = Number(searchParams.get("page"));
    const nextSortBy = searchParams.get("sortBy");
    setPage(Number.isInteger(nextPage) && nextPage > 0 ? nextPage : 1);
    setSearchInput(searchParams.get("search") ?? "");
    setSearch(searchParams.get("search") ?? "");
    setSortBy(
      nextSortBy === "name" ||
        nextSortBy === "createdAt" ||
        nextSortBy === "updatedAt"
        ? nextSortBy
        : "createdAt",
    );
  }, [searchParams]);

  async function handleDelete() {
    if (!deleteTarget) return;

    setDeleting(true);

    const response = await deleteTeam(deleteTarget.id);

    if (!response.ok) {
      toast.error(response.message ?? "Unable to delete team.");
      setDeleting(false);
      return;
    }

    toast.success(response.message ?? "Team deleted.");

    setDeleteTarget(null);
    setDeleting(false);

    await query.refetch();
  }

  const actionsVisible =
    canViewDetails || canEdit || canManageMembers || canDelete;

  const roleLabel = role.charAt(0) + role.slice(1).toLowerCase();

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center">
          <Input
            className="md:max-w-sm"
            placeholder="Search teams"
            value={searchInput}
            onChange={(event) => {
              setSearchInput(event.target.value);
            }}
          />

          <Select
            value={sortBy}
            onValueChange={(value) => {
              setSortBy((value as TeamListParams["sortBy"]) ?? "createdAt");
              setPage(1);
              updateQuery({
                sortBy: value === "createdAt" ? null : value,
                page: null,
              });
            }}
          >
            <SelectTrigger className="md:w-44">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="createdAt">Newest</SelectItem>

              <SelectItem value="updatedAt">Recently updated</SelectItem>

              <SelectItem value="name">Name</SelectItem>
            </SelectContent>
          </Select>

          {canCreate && (
            <Button
              className="md:ml-auto"
              onClick={() =>
                setForm({
                  mode: "create",
                })
              }
            >
              <Plus />
              New team
            </Button>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{roleLabel} teams</CardTitle>
        </CardHeader>

        <CardContent>
          {loading && (
            <p className="py-8 text-center text-muted-foreground">
              Loading teams...
            </p>
          )}

          {error && (
            <p className="rounded-md border border-destructive/30 p-4 text-destructive">
              {error}
            </p>
          )}

          {!loading && !error && !result?.items.length && (
            <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
              No teams found.
            </p>
          )}

          {!loading && !error && result?.items.length ? (
            <>
              <div className="overflow-x-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Team</TableHead>

                      <TableHead>Description</TableHead>

                      <TableHead>Members</TableHead>

                      <TableHead>Created</TableHead>

                      {actionsVisible && (
                        <TableHead className="text-right">Actions</TableHead>
                      )}
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {result.items.map((team) => {
                      return (
                        <TableRow
                          key={team.id}
                          className="h-14 cursor-pointer transition-colors hover:bg-muted/40"
                          onClick={() => setMembersTeam(team)}
                        >
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                                <Users className="size-4" />
                              </div>

                              <div className="min-w-0">
                                <p className="truncate font-medium">
                                  {team.name}
                                </p>

                                <Badge
                                  variant="secondary"
                                  className="mt-1 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                >
                                  Active
                                </Badge>
                              </div>
                            </div>
                          </TableCell>

                          <TableCell className="max-w-sm">
                            <p className="truncate text-muted-foreground">
                              {team.description || "No description"}
                            </p>
                          </TableCell>

                          <TableCell>
                            <TeamMembersCell team={team} />
                          </TableCell>

                          <TableCell className="text-xs text-muted-foreground">
                            {team.createdAt
                              ? new Date(team.createdAt).toLocaleDateString()
                              : "Unknown"}
                          </TableCell>

                          {actionsVisible && (
                            <TableCell onClick={(event) => event.stopPropagation()}>
                              <div className="flex justify-end gap-1">
                                {canViewDetails && (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    title="View team details"
                                    onClick={() => setDetails(team)}
                                  >
                                    <Eye />
                                  </Button>
                                )}

                                {canEdit && (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    title="Edit team"
                                    onClick={() =>
                                      setForm({
                                        mode: "edit",
                                        team,
                                      })
                                    }
                                  >
                                    <Pencil />
                                  </Button>
                                )}

                                {canManageMembers && (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    title="Manage members"
                                    onClick={() => setMembersTeam(team)}
                                  >
                                    <Users />
                                  </Button>
                                )}

                                {canDelete && (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    title="Delete team"
                                    className="text-destructive hover:text-destructive"
                                    onClick={() => setDeleteTarget(team)}
                                  >
                                    <Trash2 />
                                  </Button>
                                )}
                              </div>
                            </TableCell>
                          )}
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              <div className="flex items-center justify-between pt-4 text-xs text-muted-foreground">
                <span>
                  Page {result.page} of {result.totalPages}
                </span>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={result.page <= 1 || loading}
                    onClick={() => {
                      setPage(result.page - 1);
                      updateQuery(
                        {
                          page: result.page - 1 === 1 ? null : result.page - 1,
                        },
                        "push",
                      );
                    }}
                  >
                    Previous
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    disabled={result.page >= result.totalPages || loading}
                    onClick={() => {
                      setPage(result.page + 1);
                      updateQuery({ page: result.page + 1 }, "push");
                    }}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </CardContent>
      </Card>

      {form && (
        <TeamFormDialog
          open
          onOpenChange={(open) => {
            if (!open) {
              setForm(null);
            }
          }}
          {...form}
        />
      )}

      <TeamDetailsDialog
        open={Boolean(details)}
        onOpenChange={(open) => {
          if (!open) {
            setDetails(null);
          }
        }}
        team={details}
        canManageMembers={canManageMembers}
        canEdit={canEdit}
        canDelete={canDelete}
        onEdit={() => {
          if (details) {
            setDetails(null);
            setForm({
              mode: "edit",
              team: details,
            });
          }
        }}
        onDelete={() => {
          if (details) {
            setDetails(null);
            setDeleteTarget(details);
          }
        }}
      />

      <TeamMembersDialog
        open={Boolean(membersTeam)}
        onOpenChange={(open) => {
          if (!open) {
            setMembersTeam(null);
          }
        }}
        teamId={membersTeam?.id ?? ""}
        canManageMembers={canManageMembers}
      />

      <DeleteConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open && !deleting) {
            setDeleteTarget(null);
          }
        }}
        onCancel={() => {
          if (!deleting) {
            setDeleteTarget(null);
          }
        }}
        onConfirm={() => void handleDelete()}
        title="Delete team"
        description={`Delete ${
          deleteTarget?.name ?? "this team"
        }? This cannot be undone.`}
      />
    </div>
  );
}

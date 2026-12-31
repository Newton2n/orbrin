"use client";

import { Eye, MoreHorizontal, Pencil, Search, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type {
  OrganizationMember,
  OrganizationMembershipStatus,
  OrganizationRole,
} from "@/actions/organization.action";
import { AvatarWithFallback } from "@/components/avatar-with-fallback";
import { ErrorState } from "@/components/shared/error-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import {
  useOrganizationMembers,
  useOrganizationProfileImageMap,
} from "@/hooks/queries/use-bff-queries";
import { useUrlQueryState } from "@/hooks/use-url-query-state";
import { resolveUserImageUrl } from "@/utils/avatar";

import { MemberDetailsDialog } from "./member-details-dialog";
import { MemberRoleDialog } from "./member-role-dialog";
import { MemberStatusDialog } from "./member-status-dialog";
import { RemoveMemberDialog } from "./remove-member-dialog";

type SortBy = "createdAt" | "updatedAt" | "role";
type SortOrder = "asc" | "desc";
type SortValue = `${SortBy}-${SortOrder}`;

const VALID_ROLES: OrganizationRole[] = ["ADMIN", "MANAGER", "MEMBER"];

const VALID_STATUSES: OrganizationMembershipStatus[] = [
  "ACTIVE",
  "INACTIVE",
  "SUSPENDED",
];

const VALID_SORT_BY: SortBy[] = ["createdAt", "updatedAt", "role"];

function parsePage(value: string | null) {
  const page = Number(value);

  return Number.isInteger(page) && page > 0 ? page : 1;
}

function parseSortBy(value: string | null): SortBy {
  return VALID_SORT_BY.includes(value as SortBy)
    ? (value as SortBy)
    : "createdAt";
}

function parseSortOrder(value: string | null): SortOrder {
  return value === "asc" ? "asc" : "desc";
}

function parseRole(value: string | null): OrganizationRole | undefined {
  return VALID_ROLES.includes(value as OrganizationRole)
    ? (value as OrganizationRole)
    : undefined;
}

function parseStatus(
  value: string | null,
): OrganizationMembershipStatus | undefined {
  return VALID_STATUSES.includes(value as OrganizationMembershipStatus)
    ? (value as OrganizationMembershipStatus)
    : undefined;
}

export function OrganizationMembersTable({
  currentUserRole,
  currentUserMemberId,
  currentUserId,
  currentUserImageUrl,
  canManageMembers,
  canRemoveMembers,
}: {
  currentUserRole: OrganizationRole;
  currentUserMemberId?: string;
  currentUserId?: string;
  currentUserImageUrl?: string | null;
  canManageMembers: boolean;
  canRemoveMembers: boolean;
}) {
  const { searchParams, updateQuery } = useUrlQueryState();

  const urlSearch = searchParams.get("search") ?? "";
  const roleFilter = parseRole(searchParams.get("role"));
  const statusFilter = parseStatus(searchParams.get("status"));
  const sortBy = parseSortBy(searchParams.get("sortBy"));
  const sortOrder = parseSortOrder(searchParams.get("sortOrder"));
  const page = parsePage(searchParams.get("page"));

  const sortValue: SortValue = `${sortBy}-${sortOrder}`;

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [details, setDetails] = useState<{
    id: string;
    imageUrl: string | null;
  } | null>(null);
  const [roleMember, setRoleMember] = useState<OrganizationMember | null>(null);
  const [statusMember, setStatusMember] = useState<OrganizationMember | null>(
    null,
  );
  const [removeMember, setRemoveMember] = useState<OrganizationMember | null>(
    null,
  );

  const searchTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        window.clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  const query = useOrganizationMembers({
    page,
    limit: 10,
    search: urlSearch.trim() || undefined,
    role: roleFilter,
    status: statusFilter,
    sortBy,
    sortOrder,
  });
  const profileImageByUserId = useOrganizationProfileImageMap();

  function getMemberImageUrl(member: OrganizationMember) {
    const userId = member.user?.id;

    return (
      resolveUserImageUrl(member.user) ??
      resolveUserImageUrl(member) ??
      (userId ? profileImageByUserId.get(userId) : undefined) ??
      (userId && currentUserImageUrl && userId === currentUserId
        ? currentUserImageUrl
        : null) ??
      null
    );
  }

  const members = query.data?.items ?? [];
  const totalPages = query.data?.totalPages ?? 0;
  const loading = query.isLoading;
  const fetching = query.isFetching;
  const error = query.error instanceof Error ? query.error.message : null;

  function updateFilters({
    nextSearch = urlSearch,
    nextRole = roleFilter,
    nextStatus = statusFilter,
    nextSortBy = sortBy,
    nextSortOrder = sortOrder,
  }: {
    nextSearch?: string;
    nextRole?: OrganizationRole | undefined;
    nextStatus?: OrganizationMembershipStatus | undefined;
    nextSortBy?: SortBy;
    nextSortOrder?: SortOrder;
  }) {
    updateQuery({
      search: nextSearch.trim() || undefined,
      role: nextRole,
      status: nextStatus,
      sortBy: nextSortBy === "createdAt" ? undefined : nextSortBy,
      sortOrder:
        nextSortBy === "createdAt" && nextSortOrder === "desc"
          ? undefined
          : nextSortOrder,
      page: undefined,
    });
  }

  function handleSearchChange(value: string) {
    setSearchInput(value);

    if (searchTimeoutRef.current) {
      window.clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = window.setTimeout(() => {
      updateFilters({
        nextSearch: value,
      });
    }, 400);
  }

  function handleRoleChange(value: string | null) {
    if (!value) return;
    updateFilters({
      nextRole: value === "ALL" ? undefined : (value as OrganizationRole),
    });
  }

  function handleStatusChange(value: string | null) {
    if (!value) return;
    updateFilters({
      nextStatus:
        value === "ALL" ? undefined : (value as OrganizationMembershipStatus),
    });
  }

  function handleSortChange(value: string | null) {
    if (!value) return;
    const [nextSortBy, nextSortOrder] = value.split("-") as [SortBy, SortOrder];

    updateFilters({
      nextSortBy,
      nextSortOrder,
    });
  }

  function goToPage(nextPage: number) {
    updateQuery(
      {
        page: nextPage === 1 ? null : nextPage,
      },
      "push",
    );
  }

  function refresh() {
    void query.refetch();
  }

  const mayEdit = (member: OrganizationMember) =>
    canManageMembers &&
    member.role !== "ADMIN" &&
    member.id !== currentUserMemberId;

  return (
    <>
      <Card className="border-border/70 shadow-none">
        <CardContent className="space-y-3 p-4">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                className="pl-9"
                placeholder="Search by name or email"
                value={searchInput}
                onChange={(event) => handleSearchChange(event.target.value)}
              />
            </div>

            <Select
              value={roleFilter ?? "ALL"}
              onValueChange={handleRoleChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="All roles" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="ALL">All roles</SelectItem>
                <SelectItem value="ADMIN">Admin</SelectItem>
                <SelectItem value="MANAGER">Manager</SelectItem>
                <SelectItem value="MEMBER">Member</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={statusFilter ?? "ALL"}
              onValueChange={handleStatusChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="ALL">All statuses</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="INACTIVE">Inactive</SelectItem>
                <SelectItem value="SUSPENDED">Suspended</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortValue} onValueChange={handleSortChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="createdAt-desc">Newest</SelectItem>
                <SelectItem value="createdAt-asc">Oldest</SelectItem>
                <SelectItem value="updatedAt-desc">Recently updated</SelectItem>
                <SelectItem value="role-asc">Role</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/70 shadow-none">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Membership</TableHead>
                <TableHead>User status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-24 text-center text-muted-foreground"
                  >
                    Loading members...
                  </TableCell>
                </TableRow>
              ) : error ? (
                <TableRow>
                  <TableCell colSpan={6} className="p-4">
                    <ErrorState
                      compact
                      description={error}
                      onRetry={() => void query.refetch()}
                    />
                  </TableCell>
                </TableRow>
              ) : members.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No members match these filters.
                  </TableCell>
                </TableRow>
              ) : (
                members.map((member) => {
                  const user = member.user;
                  const editable = mayEdit(member);

                  return (
                    <TableRow
                      key={member.id}
                      className="cursor-pointer"
                      onClick={() =>
                        setDetails({
                          id: member.id,
                          imageUrl: getMemberImageUrl(member),
                        })
                      }
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <AvatarWithFallback
                            name={user?.fullName}
                            imageUrl={getMemberImageUrl(member)}
                            size="lg"
                            className="ring-2 ring-background"
                          />

                          <div className="min-w-0">
                            <p className="truncate font-medium">
                              {user?.fullName || "Unknown member"}
                            </p>

                            <p className="truncate text-muted-foreground">
                              {user?.email || "No email"}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline">{member.role}</Badge>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline">{member.status}</Badge>
                      </TableCell>

                      <TableCell>
                        {user?.status ?? "Unknown"}

                        {user?.emailVerified ? (
                          <span className="ml-2 text-emerald-600">
                            Verified
                          </span>
                        ) : null}
                      </TableCell>

                      <TableCell>
                        {member.createdAt
                          ? new Date(member.createdAt).toLocaleDateString()
                          : "-"}
                      </TableCell>

                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="View member"
                            onClick={(event) => {
                              event.stopPropagation();
                              setDetails({
                                id: member.id,
                                imageUrl: getMemberImageUrl(member),
                              });
                            }}
                          >
                            <Eye />
                            <span className="sr-only">View member</span>
                          </Button>

                          {editable && (
                            <>
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Change role"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setRoleMember(member);
                                }}
                              >
                                <Pencil />
                                <span className="sr-only">Change role</span>
                              </Button>

                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Change status"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setStatusMember(member);
                                }}
                              >
                                <MoreHorizontal />
                                <span className="sr-only">Change status</span>
                              </Button>
                            </>
                          )}

                          {canRemoveMembers &&
                            member.role !== "ADMIN" &&
                            member.id !== currentUserMemberId && (
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Remove member"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setRemoveMember(member);
                                }}
                              >
                                <Trash2 />
                                <span className="sr-only">Remove member</span>
                              </Button>
                            )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>

          <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
            <span>
              Page {page} of {Math.max(totalPages, 1)}
            </span>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={fetching || page <= 1}
                onClick={() => goToPage(page - 1)}
              >
                Previous
              </Button>

              <Button
                variant="outline"
                size="sm"
                disabled={fetching || page >= totalPages}
                onClick={() => goToPage(page + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <MemberDetailsDialog
        open={Boolean(details)}
        onOpenChange={(open) => {
          if (!open) setDetails(null);
        }}
        memberId={details?.id ?? null}
        initialImageUrl={details?.imageUrl ?? null}
        currentUserRole={currentUserRole}
        canManageMembers={canManageMembers}
        canRemoveMembers={canRemoveMembers}
        onMemberChanged={refresh}
      />

      <MemberRoleDialog
        open={Boolean(roleMember)}
        onOpenChange={(open) => {
          if (!open) setRoleMember(null);
        }}
        member={roleMember}
        onUpdated={refresh}
      />

      <MemberStatusDialog
        open={Boolean(statusMember)}
        onOpenChange={(open) => {
          if (!open) setStatusMember(null);
        }}
        member={statusMember}
        onUpdated={refresh}
      />

      <RemoveMemberDialog
        open={Boolean(removeMember)}
        onOpenChange={(open) => {
          if (!open) setRemoveMember(null);
        }}
        member={removeMember}
        onRemoved={refresh}
      />
    </>
  );
}

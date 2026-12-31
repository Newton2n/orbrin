"use client";

import Image from "next/image";
import { useState } from "react";
import { XIcon } from "lucide-react";
import {
  type OrganizationMember,
  type OrganizationRole,
} from "@/actions/organization.action";
import { useOrganizationMember } from "@/hooks/queries/use-bff-queries";
import { resolveUserImageUrl } from "@/utils/avatar";
import { DialogErrorState } from "@/components/shared/dialog-error-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MemberRoleDialog } from "./member-role-dialog";
import { MemberStatusDialog } from "./member-status-dialog";
import { RemoveMemberDialog } from "./remove-member-dialog";

export function MemberDetailsDialog({
  open,
  onOpenChange,
  memberId,
  initialImageUrl,
  currentUserRole,
  canManageMembers,
  canRemoveMembers,
  onMemberChanged,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  memberId: string | null;
  initialImageUrl?: string | null;
  currentUserRole: OrganizationRole;
  canManageMembers: boolean;
  canRemoveMembers: boolean;
  onMemberChanged?: () => void;
}) {
  const [roleOpen, setRoleOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);
  const query = useOrganizationMember(open ? memberId : null);
  const member = query.data ?? null;
  const loading = query.isLoading;
  const error = query.error instanceof Error ? query.error.message : null;
  const load = () => void query.refetch();
  const user = member?.user;
  const memberImageUrl =
    resolveUserImageUrl(member) ??
    resolveUserImageUrl(member?.user) ??
    initialImageUrl ??
    null;
  const changed = () => {
    void query.refetch();
    onMemberChanged?.();
  };
  const canEdit =
    canManageMembers &&
    currentUserRole !== "MEMBER" &&
    member?.role !== "ADMIN";
  const memberName = user?.fullName || "Unknown member";
  const memberEmail = user?.email || "No email available";

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          showCloseButton={false}
          className="overflow-hidden p-0 sm:max-w-md"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>Member details</DialogTitle>
            <DialogDescription>
              Review organization access and membership information.
            </DialogDescription>
          </DialogHeader>

          {member && memberImageUrl ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src={memberImageUrl}
                alt=""
                fill
                priority
                sizes="(max-width: 640px) 100vw, 448px"
                referrerPolicy="no-referrer"
                className="object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-popover/85 via-popover/70 to-popover/90" />
            </div>
          ) : null}

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="absolute top-3 right-3 z-30 rounded-full bg-background/50 text-foreground backdrop-blur-md hover:bg-background/75"
            aria-label="Close member details"
            onClick={() => onOpenChange(false)}
          >
            <XIcon />
          </Button>

          {loading ? (
            <p className="relative z-10 px-6 py-16 text-center text-muted-foreground">
              Loading member...
            </p>
          ) : error ? (
            <div className="relative z-10 p-6 pt-14">
              <DialogErrorState
                message={error}
                onRetry={() => void load()}
                onClose={() => onOpenChange(false)}
              />
            </div>
          ) : !member ? (
            <p className="relative z-10 px-6 py-16 text-center text-muted-foreground">
              Member not found.
            </p>
          ) : (
            <div className="relative z-10 space-y-5 p-6">
              <div className="space-y-1 pr-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                  Member details
                </p>
                <p className="text-xs text-muted-foreground">
                  Review organization access and membership information.
                </p>
              </div>

              <div className="rounded-2xl border border-border/60 bg-background/35 p-4 backdrop-blur-md">
                <p className="truncate font-heading text-xl font-semibold tracking-[-0.02em]">
                  {memberName}
                </p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {memberEmail}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <Badge variant="outline" className="bg-background/50">
                    {member.role}
                  </Badge>
                  <Badge variant="outline" className="bg-background/50">
                    {member.status}
                  </Badge>
                  {user?.emailVerified ? (
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    >
                      Verified
                    </Badge>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-border/60 bg-background/35 p-3 backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    User status
                  </p>
                  <p className="mt-1.5 font-medium">
                    {user?.status ?? "Unknown"}
                  </p>
                </div>
                <div className="rounded-xl border border-border/60 bg-background/35 p-3 backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Email verification
                  </p>
                  <p className="mt-1.5 font-medium">
                    {user?.emailVerified ? "Verified" : "Not verified"}
                  </p>
                </div>
                <div className="rounded-xl border border-border/60 bg-background/35 p-3 backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Joined
                  </p>
                  <p className="mt-1.5 font-medium">
                    {member.createdAt
                      ? new Date(member.createdAt).toLocaleDateString()
                      : "Unknown"}
                  </p>
                </div>
                <div className="rounded-xl border border-border/60 bg-background/35 p-3 backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Last updated
                  </p>
                  <p className="mt-1.5 font-medium">
                    {member.updatedAt
                      ? new Date(member.updatedAt).toLocaleDateString()
                      : "Unknown"}
                  </p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="relative z-10 flex-row flex-wrap justify-end gap-2 border-t border-border/60 bg-background/25 px-6 py-4 backdrop-blur-md">
            {member && canEdit && (
              <>
                <Button variant="outline" onClick={() => setRoleOpen(true)}>
                  Change role
                </Button>
                <Button variant="outline" onClick={() => setStatusOpen(true)}>
                  Change status
                </Button>
              </>
            )}
            {member && canRemoveMembers && member.role !== "ADMIN" && (
              <Button variant="destructive" onClick={() => setRemoveOpen(true)}>
                Remove
              </Button>
            )}
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <MemberRoleDialog
        open={roleOpen}
        onOpenChange={setRoleOpen}
        member={member}
        onUpdated={changed}
      />
      <MemberStatusDialog
        open={statusOpen}
        onOpenChange={setStatusOpen}
        member={member}
        onUpdated={changed}
      />
      <RemoveMemberDialog
        open={removeOpen}
        onOpenChange={setRemoveOpen}
        member={member}
        onRemoved={() => {
          onOpenChange(false);
          onMemberChanged?.();
        }}
      />
    </>
  );
}

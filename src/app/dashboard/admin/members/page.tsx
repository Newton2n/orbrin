import { getCurrentUser } from "@/actions/auth.action";
import { OrganizationMembersTable } from "@/components/organization/organization-members-table";
import { resolveUserImageUrl } from "@/utils/avatar";

export default async function AdminMembersPage() {
  const result = await getCurrentUser();
  if (!result.success || !result.data) return null;
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          People
        </p>
        <h1 className="mt-2 font-heading text-3xl font-semibold tracking-[-0.04em]">
          Organization members
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage roles, access, and membership status across the organization.
        </p>
      </div>
      <OrganizationMembersTable
        currentUserRole="ADMIN"
        currentUserId={result.data.id}
        currentUserImageUrl={resolveUserImageUrl(result.data)}
        canManageMembers
        canRemoveMembers
      />
    </div>
  );
}

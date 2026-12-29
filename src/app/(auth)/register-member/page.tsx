"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AuthForm } from "../../../components/auth-form";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";

export default function RegisterMemberPage() {
  const searchParams = useSearchParams();
  const organizationId = searchParams.get("organizationId");

  if (!organizationId) {
    return (
      <div className="w-full max-w-md">
        <Card className="bg-background/60 text-center">
          <CardHeader>
            <CardTitle className="font-display text-xl">
              Invitation required
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-6 text-muted-foreground">
              You need a valid team invitation link to create a member account.
            </p>
            <Button variant="outline" asChild>
              <Link href="/login">Back to sign in</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <AuthForm mode="member" organizationId={organizationId} />;
}

import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile — Samaaj" },
      { name: "description", content: "Manage your Samaaj community profile." },
    ],
  }),
  component: ProfilePage,
});

type Profile = {
  id: string;
  full_name: string;
  community: string | null;
  city: string | null;
  phone: string | null;
  bio: string | null;
  roles: string[];
};

function ProfilePage() {
  const { user, loading: authLoading, signOut, refreshUser, updateUser } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) navigate({ to: "/auth" });
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!user) return;
    setProfile({
      id: user.id,
      full_name: user.full_name || "",
      community: user.community,
      city: user.city,
      phone: user.phone,
      bio: user.bio,
      roles: user.roles,
    });
  }, [user]);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    const update = {
      full_name: String(fd.get("full_name") || "").slice(0, 120),
      community: String(fd.get("community") || "").slice(0, 80),
      city: String(fd.get("city") || "").slice(0, 80),
      phone: String(fd.get("phone") || "").slice(0, 30),
      bio: String(fd.get("bio") || "").slice(0, 500),
    };
    setSaving(true);
    try {
      const { user: updatedUser } = await api.patch<{ user: Profile & { email?: string } }>("/profile/me", update);
      updateUser({
        id: user.id,
        email: user.email,
        full_name: updatedUser.full_name,
        community: updatedUser.community,
        city: updatedUser.city,
        phone: updatedUser.phone,
        bio: updatedUser.bio,
        roles: updatedUser.roles,
      });
      setProfile(updatedUser);
      toast.success("Profile updated");
      await refreshUser();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save profile");
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out");
    navigate({ to: "/" });
  };

  if (authLoading || !profile) {
    return (
      <PageShell>
        <div className="container mx-auto px-4 py-20 text-center text-muted-foreground">Loading…</div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <section className="container mx-auto max-w-3xl px-4 py-12">
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft md:flex-row md:items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-saffron">Member dashboard</p>
            <h1 className="mt-2 font-display text-4xl">My Profile</h1>
            <p className="mt-1 text-muted-foreground">{user?.email}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.roles.map((role) => (
                <Badge key={role} variant="secondary" className="capitalize">
                  {role}
                </Badge>
              ))}
            </div>
          </div>
          <Button variant="outline" onClick={handleSignOut}>
            Sign Out
          </Button>
        </div>

        <Card className="border-border/70 shadow-lg">
          <CardHeader>
            <CardTitle>Community details</CardTitle>
            <CardDescription>Visible to other Samaaj members</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="full_name">Full name</Label>
                <Input id="full_name" name="full_name" defaultValue={profile.full_name ?? ""} required />
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="community">Community</Label>
                  <Input id="community" name="community" defaultValue={profile.community ?? ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" defaultValue={profile.city ?? ""} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" defaultValue={profile.phone ?? ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Short bio</Label>
                <Textarea id="bio" name="bio" rows={4} defaultValue={profile.bio ?? ""} maxLength={500} />
              </div>
              <Button type="submit" disabled={saving} className="bg-gradient-gold text-gold-foreground hover:opacity-90">
                {saving ? "Saving…" : "Save Changes"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}

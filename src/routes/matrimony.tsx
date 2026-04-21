import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell, PageHero } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Heart, Loader2, MapPin, GraduationCap, Briefcase } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { SignInRequiredDialog } from "@/components/AuthGate";
import matrimonyImg from "@/assets/matrimony.jpg";

export const Route = createFileRoute("/matrimony")({
  head: () => ({
    meta: [
      { title: "Matrimony — Samaaj" },
      { name: "description", content: "Community matrimony — verified profiles, family details, education and secure contact." },
      { property: "og:title", content: "Community Matrimony — Samaaj" },
      { property: "og:description", content: "Find a life partner from within your own community. Trusted, verified, respectful." },
      { property: "og:image", content: matrimonyImg },
    ],
  }),
  component: MatrimonyPage,
});

type MProfile = { id: string; user_id: string; full_name: string; gender: string; date_of_birth: string | null; community: string | null; city: string | null; education: string | null; occupation: string | null; family_details: string | null; about: string | null; horoscope: string | null };

function MatrimonyPage() {
  const { user } = useAuth();
  const [profiles, setProfiles] = useState<MProfile[]>([]);
  const [myProfile, setMyProfile] = useState<MProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [authAction, setAuthAction] = useState("continue");
  const [createOpen, setCreateOpen] = useState(false);
  const [interestProfile, setInterestProfile] = useState<MProfile | null>(null);
  const [interestSent, setInterestSent] = useState<Set<string>>(new Set());

  const load = async () => {
    setLoading(true);
    try {
      const profilesRes = await api.get<{ profiles: MProfile[] }>("/matrimony/profiles");
      setProfiles(profilesRes.profiles);
      if (user) {
        const mine = profilesRes.profiles.find((p) => p.user_id === user.id) || null;
        setMyProfile(mine);
        const interestsRes = await api.get<{ interests: Array<{ to_profile_id: string }> }>("/matrimony/interests/mine");
        setInterestSent(new Set(interestsRes.interests.map((i) => i.to_profile_id)));
      } else {
        setMyProfile(null);
        setInterestSent(new Set());
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load matrimony profiles");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, [user]);

  const requireAuth = (a: string) => { setAuthAction(a); setAuthOpen(true); };

  const sendInterest = async (profile: MProfile, message: string) => {
    if (!user) return;
    try {
      await api.post("/matrimony/interests", { to_profile_id: profile.id, message });
      toast.success("Interest sent!");
      setInterestProfile(null);
      void load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to send interest");
    }
  };

  const otherProfiles = profiles.filter(p => p.user_id !== user?.id);

  return (
    <PageShell>
      <PageHero eyebrow="Module 05 · Matrimony" title="A community matrimony, made for families." subtitle="Find a life partner from within your community — verified profiles, family-friendly experience, complete privacy." image={matrimonyImg} />

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-card border border-border rounded-3xl p-8 md:p-10 flex flex-wrap items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold">{myProfile ? "Your matrimony profile is live" : "Create your matrimony profile"}</h2>
              <p className="text-muted-foreground mt-2">{myProfile ? "Edit anytime to keep details fresh." : "Verified profiles. Family-friendly. Complete privacy."}</p>
            </div>
            <Button size="lg" className="bg-gradient-gold text-gold-foreground shadow-gold" onClick={() => user ? setCreateOpen(true) : requireAuth("create a matrimony profile")}>
              {myProfile ? "Edit Profile" : "Create Profile"}
            </Button>
          </div>

          <div className="flex justify-between items-end mb-8 flex-wrap gap-4">
            <div>
              <div className="ornament-divider mb-4 max-w-[180px]"><span className="text-xs uppercase tracking-[0.25em] font-semibold">Browse</span></div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">Community Profiles</h2>
            </div>
          </div>

          {loading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div> :
            !user ? <Empty msg="Sign in to browse matrimony profiles." onAuth={() => requireAuth("browse profiles")} /> :
            otherProfiles.length === 0 ? <Empty msg="No profiles yet. Be the first to create one!" /> :
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {otherProfiles.map(p => {
                const age = p.date_of_birth ? Math.floor((Date.now() - new Date(p.date_of_birth).getTime()) / 31557600000) : null;
                return (
                  <div key={p.id} className="bg-card border border-border rounded-2xl p-6 hover:shadow-elegant transition-all">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold">{p.full_name}</h3>
                        <p className="text-xs text-muted-foreground capitalize">{p.gender}{age ? ` · ${age}` : ""}{p.community ? ` · ${p.community}` : ""}</p>
                      </div>
                      <Heart className="h-5 w-5 text-saffron" />
                    </div>
                    <div className="space-y-1.5 text-xs text-muted-foreground">
                      {p.city && <div className="flex items-center gap-1.5"><MapPin className="h-3 w-3" /> {p.city}</div>}
                      {p.education && <div className="flex items-center gap-1.5"><GraduationCap className="h-3 w-3" /> {p.education}</div>}
                      {p.occupation && <div className="flex items-center gap-1.5"><Briefcase className="h-3 w-3" /> {p.occupation}</div>}
                    </div>
                    {p.about && <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{p.about}</p>}
                    <div className="mt-4">
                      {interestSent.has(p.id) ? <Button size="sm" variant="outline" disabled>✓ Interest Sent</Button> :
                        <Button size="sm" className="bg-primary" onClick={() => setInterestProfile(p)}>Express Interest</Button>}
                    </div>
                  </div>
                );
              })}
            </div>
          }
        </div>
      </section>

      {createOpen && <ProfileDialog existing={myProfile} onClose={() => setCreateOpen(false)} onSaved={() => { setCreateOpen(false); load(); }} />}
      {interestProfile && <InterestDialog profile={interestProfile} onClose={() => setInterestProfile(null)} onSend={sendInterest} />}
      <SignInRequiredDialog open={authOpen} onOpenChange={setAuthOpen} action={authAction} />
    </PageShell>
  );
}

function ProfileDialog({ existing, onClose, onSaved }: { existing: MProfile | null; onClose: () => void; onSaved: () => void }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    full_name: existing?.full_name || "", gender: existing?.gender || "male", date_of_birth: existing?.date_of_birth || "",
    community: existing?.community || "", city: existing?.city || "", education: existing?.education || "",
    occupation: existing?.occupation || "", family_details: existing?.family_details || "", about: existing?.about || "", horoscope: existing?.horoscope || "",
  });
  const [saving, setSaving] = useState(false);
  const submit = async () => {
    if (!user || !form.full_name.trim()) return;
    setSaving(true);
    const payload = { ...form, date_of_birth: form.date_of_birth || null };
    try {
      if (existing) {
        await api.patch(`/matrimony/profiles/${existing.id}`, payload);
      } else {
        await api.post("/matrimony/profiles", payload);
      }
    } catch (error) {
      setSaving(false);
      toast.error(error instanceof Error ? error.message : "Unable to save profile");
      return;
    }
    setSaving(false);
    toast.success(existing ? "Profile updated!" : "Profile created!");
    onSaved();
  };
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>{existing ? "Edit" : "Create"} matrimony profile</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <F label="Full name *"><Input value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} /></F>
          <div className="grid grid-cols-2 gap-3">
            <F label="Gender *">
              <select className="h-10 rounded-md border border-input bg-background px-3 text-sm w-full" value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                <option value="male">Male</option><option value="female">Female</option><option value="other">Other</option>
              </select>
            </F>
            <F label="Date of birth"><Input type="date" value={form.date_of_birth} onChange={e => setForm({ ...form, date_of_birth: e.target.value })} /></F>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <F label="Community"><Input value={form.community} onChange={e => setForm({ ...form, community: e.target.value })} /></F>
            <F label="City"><Input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} /></F>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <F label="Education"><Input value={form.education} onChange={e => setForm({ ...form, education: e.target.value })} /></F>
            <F label="Occupation"><Input value={form.occupation} onChange={e => setForm({ ...form, occupation: e.target.value })} /></F>
          </div>
          <F label="Family details"><Textarea value={form.family_details} onChange={e => setForm({ ...form, family_details: e.target.value })} rows={2} /></F>
          <F label="About yourself"><Textarea value={form.about} onChange={e => setForm({ ...form, about: e.target.value })} rows={3} /></F>
          <F label="Horoscope (optional)"><Input value={form.horoscope} onChange={e => setForm({ ...form, horoscope: e.target.value })} /></F>
        </div>
        <DialogFooter><Button onClick={submit} disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}{existing ? "Save" : "Create"}</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function InterestDialog({ profile, onClose, onSend }: { profile: MProfile; onClose: () => void; onSend: (p: MProfile, m: string) => void }) {
  const [msg, setMsg] = useState("");
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader><DialogTitle>Express interest in {profile.full_name}</DialogTitle></DialogHeader>
        <F label="Message (optional)"><Textarea value={msg} onChange={e => setMsg(e.target.value)} rows={4} placeholder="Introduce yourself..." /></F>
        <DialogFooter><Button onClick={() => onSend(profile, msg)}>Send Interest</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Empty({ msg, onAuth }: { msg: string; onAuth?: () => void }) {
  return <div className="text-center py-12 bg-card border border-dashed border-border rounded-2xl">
    <p className="text-muted-foreground">{msg}</p>
    {onAuth && <Button className="mt-4 bg-gradient-gold text-gold-foreground" onClick={onAuth}>Sign In</Button>}
  </div>;
}
function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label className="text-xs uppercase tracking-wider">{label}</Label>{children}</div>;
}

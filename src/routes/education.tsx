import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell, PageHero } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GraduationCap, BookOpen, Globe2, Users, Award, Lightbulb, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { SignInRequiredDialog } from "@/components/AuthGate";
import educationImg from "@/assets/education.jpg";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education Support — Samaaj" },
      { name: "description", content: "Scholarships, mentorship, study-abroad guidance and alumni network within your community." },
      { property: "og:title", content: "Education Support — Samaaj" },
      { property: "og:description", content: "Empower the next generation with scholarships, mentorship and an alumni network." },
      { property: "og:image", content: educationImg },
    ],
  }),
  component: EducationPage,
});

const programs = [
  { Icon: Award, t: "Scholarships", d: "Apply for community-funded scholarships." },
  { Icon: Users, t: "Mentorship", d: "1:1 guidance from senior professionals." },
  { Icon: Globe2, t: "Study Abroad", d: "End-to-end guidance for applications and visas." },
  { Icon: Lightbulb, t: "Career Webinars", d: "Live sessions with industry leaders." },
  { Icon: BookOpen, t: "Notes & Resources", d: "Curated study material and past papers." },
  { Icon: GraduationCap, t: "Alumni Network", d: "Connect with seniors who give back." },
];

type Scholarship = { id: string; title: string; description: string | null; amount: string | null; eligibility: string | null; deadline: string | null };
type Mentor = { id: string; user_id: string; expertise: string; bio: string | null; years_experience: number | null; available: boolean };

function EducationPage() {
  const { user } = useAuth();
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [appliedSch, setAppliedSch] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [authAction, setAuthAction] = useState("continue");
  const [applySch, setApplySch] = useState<Scholarship | null>(null);
  const [mentorOpen, setMentorOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [schRes, mentorRes] = await Promise.all([
        api.get<{ scholarships: Scholarship[] }>("/education/scholarships"),
        api.get<{ mentors: Mentor[] }>("/education/mentors"),
      ]);
      setScholarships(schRes.scholarships);
      setMentors(mentorRes.mentors);
      if (user) {
        const appsRes = await api.get<{ applications: Array<{ scholarship_id: string }> }>("/education/scholarship-applications/mine");
        setAppliedSch(new Set(appsRes.applications.map((a) => a.scholarship_id)));
      } else {
        setAppliedSch(new Set());
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load education data");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, [user]);

  const requireAuth = (a: string) => { setAuthAction(a); setAuthOpen(true); };

  return (
    <PageShell>
      <PageHero eyebrow="Module 04 · Education" title="Lift the next generation." subtitle="Scholarships, mentorship, study-abroad guidance and a powerful alumni network." image={educationImg} />

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {programs.map((p) => (
              <div key={p.t} className="bg-card border border-border rounded-2xl p-7 hover:shadow-elegant hover:border-accent/40 transition-all hover:-translate-y-1">
                <div className="h-14 w-14 rounded-2xl bg-gradient-gold flex items-center justify-center shadow-gold mb-5">
                  <p.Icon className="h-6 w-6 text-gold-foreground" />
                </div>
                <h3 className="font-display text-2xl font-semibold">{p.t}</h3>
                <p className="text-muted-foreground mt-3 leading-relaxed text-sm">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/40">
        <div className="container mx-auto px-4 lg:px-8">
          <Tabs defaultValue="scholarships">
            <TabsList className="mb-8">
              <TabsTrigger value="scholarships">Scholarships</TabsTrigger>
              <TabsTrigger value="mentors">Mentors</TabsTrigger>
            </TabsList>

            <TabsContent value="scholarships">
              {loading ? <Spinner /> :
                scholarships.length === 0 ? <Empty msg="No scholarships available yet. Check back soon!" /> :
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {scholarships.map(s => (
                    <div key={s.id} className="bg-card border border-border rounded-2xl p-6">
                      <div className="text-xs uppercase tracking-wider text-saffron font-semibold">Scholarship</div>
                      <h3 className="font-display text-xl font-semibold mt-1">{s.title}</h3>
                      {s.amount && <p className="text-2xl font-bold text-primary mt-2">{s.amount}</p>}
                      {s.description && <p className="text-sm text-muted-foreground mt-2 line-clamp-3">{s.description}</p>}
                      {s.deadline && <p className="text-xs text-muted-foreground mt-3">Deadline: {new Date(s.deadline).toLocaleDateString()}</p>}
                      <div className="mt-4">
                        {appliedSch.has(s.id) ? <Button size="sm" variant="outline" disabled>✓ Applied</Button> :
                          <Button size="sm" className="bg-primary" onClick={() => user ? setApplySch(s) : requireAuth("apply for scholarships")}>Apply</Button>}
                      </div>
                    </div>
                  ))}
                </div>}
            </TabsContent>

            <TabsContent value="mentors">
              <div className="flex justify-end mb-6">
                <Button className="bg-gradient-gold text-gold-foreground" onClick={() => user ? setMentorOpen(true) : requireAuth("become a mentor")}>Become a Mentor</Button>
              </div>
              {loading ? <Spinner /> :
                mentors.length === 0 ? <Empty msg="No mentors registered yet. Be the first!" /> :
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {mentors.map(m => (
                    <div key={m.id} className="bg-card border border-border rounded-2xl p-6">
                      <div className="text-xs uppercase tracking-wider text-saffron font-semibold">Mentor</div>
                      <h3 className="font-display text-lg font-semibold mt-1">{m.expertise}</h3>
                      {m.years_experience && <p className="text-xs text-muted-foreground mt-1">{m.years_experience}+ years experience</p>}
                      {m.bio && <p className="text-sm text-muted-foreground mt-3 line-clamp-3">{m.bio}</p>}
                    </div>
                  ))}
                </div>}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {applySch && <ApplySchDialog scholarship={applySch} onClose={() => setApplySch(null)} onApplied={() => { setApplySch(null); load(); }} />}
      {mentorOpen && <BecomeMentorDialog onClose={() => setMentorOpen(false)} onSaved={() => { setMentorOpen(false); load(); }} />}
      <SignInRequiredDialog open={authOpen} onOpenChange={setAuthOpen} action={authAction} />
    </PageShell>
  );
}

function ApplySchDialog({ scholarship, onClose, onApplied }: { scholarship: Scholarship; onClose: () => void; onApplied: () => void }) {
  const { user } = useAuth();
  const [details, setDetails] = useState("");
  const [saving, setSaving] = useState(false);
  const submit = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await api.post("/education/scholarship-applications", { scholarship_id: scholarship.id, details });
    } catch (error) {
      setSaving(false);
      toast.error(error instanceof Error ? error.message : "Unable to submit application");
      return;
    }
    setSaving(false);
    toast.success("Application submitted!");
    onApplied();
  };
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader><DialogTitle>Apply: {scholarship.title}</DialogTitle></DialogHeader>
        <F label="Why do you deserve this scholarship?"><Textarea value={details} onChange={e => setDetails(e.target.value)} rows={5} /></F>
        <DialogFooter><Button onClick={submit} disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Submit Application</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function BecomeMentorDialog({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ expertise: "", bio: "", years_experience: "" });
  const [saving, setSaving] = useState(false);
  const submit = async () => {
    if (!user || !form.expertise.trim()) return;
    setSaving(true);
    try {
      await api.post("/education/mentors", {
        expertise: form.expertise,
        bio: form.bio,
        years_experience: form.years_experience ? parseInt(form.years_experience) : null,
      });
    } catch (error) {
      setSaving(false);
      toast.error(error instanceof Error ? error.message : "Unable to save mentor profile");
      return;
    }
    setSaving(false);
    toast.success("You're now a mentor!");
    onSaved();
  };
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader><DialogTitle>Become a mentor</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <F label="Expertise *"><Input value={form.expertise} onChange={e => setForm({ ...form, expertise: e.target.value })} placeholder="e.g. Software Engineering, Finance" /></F>
          <F label="Years of experience"><Input type="number" value={form.years_experience} onChange={e => setForm({ ...form, years_experience: e.target.value })} /></F>
          <F label="Bio"><Textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} rows={4} /></F>
        </div>
        <DialogFooter><Button onClick={submit} disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Register</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Spinner() { return <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>; }
function Empty({ msg }: { msg: string }) { return <div className="text-center py-12 bg-card border border-dashed border-border rounded-2xl text-muted-foreground">{msg}</div>; }
function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label className="text-xs uppercase tracking-wider">{label}</Label>{children}</div>;
}

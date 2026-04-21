import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell, PageHero } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Briefcase, MapPin, Clock, Plus, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { SignInRequiredDialog } from "@/components/AuthGate";
import jobsImg from "@/assets/jobs.jpg";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Job Opportunities — Samaaj" },
      { name: "description", content: "Find jobs, internships and referrals from companies owned by community members." },
      { property: "og:title", content: "Community Job Portal — Samaaj" },
      { property: "og:description", content: "Post jobs, upload resumes, get referrals — within your community." },
      { property: "og:image", content: jobsImg },
    ],
  }),
  component: JobsPage,
});

type Job = { id: string; user_id: string; title: string; company: string; description: string | null; location: string | null; job_type: string | null; salary_range: string | null; contact_email: string | null; created_at: string };

function JobsPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [authAction, setAuthAction] = useState("continue");
  const [postOpen, setPostOpen] = useState(false);
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [appliedIds, setAppliedIds] = useState<Set<string>>(new Set());

  const load = async () => {
    setLoading(true);
    try {
      const jobsRes = await api.get<{ jobs: Job[] }>("/jobs");
      setJobs(jobsRes.jobs);
      if (user) {
        const appsRes = await api.get<{ applications: Array<{ job_id: string }> }>("/jobs/applications/mine");
        setAppliedIds(new Set(appsRes.applications.map((a) => a.job_id)));
      } else {
        setAppliedIds(new Set());
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load jobs");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, [user]);

  const requireAuth = (action: string) => { setAuthAction(action); setAuthOpen(true); };

  return (
    <PageShell>
      <PageHero eyebrow="Module 02 · Jobs" title="Jobs from people who get you." subtitle="Discover roles, internships and referrals from companies owned by members of your own community." image={jobsImg} />

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">Open Roles</h2>
              <p className="text-muted-foreground mt-2">{jobs.length} active opening{jobs.length === 1 ? "" : "s"} from community businesses.</p>
            </div>
            <Dialog open={postOpen} onOpenChange={(o) => user ? setPostOpen(o) : (o && requireAuth("post a job"))}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-gold text-gold-foreground"><Plus className="h-4 w-4 mr-1" /> Post a Job</Button>
              </DialogTrigger>
              <PostJobDialog onSaved={() => { setPostOpen(false); load(); }} />
            </Dialog>
          </div>

          {loading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div> :
            jobs.length === 0 ? <Empty msg="No jobs posted yet. Be the first to post!" /> :
            <div className="grid md:grid-cols-2 gap-5">
              {jobs.map(j => (
                <div key={j.id} className="bg-card border border-border rounded-2xl p-6 hover:shadow-elegant hover:border-accent/40 transition-all">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-saffron font-semibold">{j.company}</p>
                      <h3 className="font-display text-xl font-semibold mt-1">{j.title}</h3>
                    </div>
                    {j.job_type && <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent/20 text-accent-foreground font-bold whitespace-nowrap">{j.job_type}</span>}
                  </div>
                  <div className="flex gap-4 text-xs text-muted-foreground mt-3 flex-wrap">
                    {j.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {j.location}</span>}
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {new Date(j.created_at).toLocaleDateString()}</span>
                    {j.salary_range && <span>💰 {j.salary_range}</span>}
                  </div>
                  {j.description && <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{j.description}</p>}
                  <div className="mt-5">
                    {appliedIds.has(j.id)
                      ? <Button size="sm" variant="outline" disabled>✓ Applied</Button>
                      : <Button size="sm" className="bg-primary" onClick={() => user ? setApplyJob(j) : requireAuth("apply for jobs")}>Apply Now</Button>}
                  </div>
                </div>
              ))}
            </div>
          }
        </div>
      </section>

      {applyJob && <ApplyDialog job={applyJob} onClose={() => setApplyJob(null)} onApplied={() => { setApplyJob(null); load(); }} />}
      <SignInRequiredDialog open={authOpen} onOpenChange={setAuthOpen} action={authAction} />
    </PageShell>
  );
}

function Empty({ msg }: { msg: string }) { return <div className="text-center py-12 bg-card border border-dashed border-border rounded-2xl text-muted-foreground">{msg}</div>; }

function PostJobDialog({ onSaved }: { onSaved: () => void }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ title: "", company: "", description: "", location: "", job_type: "Full-time", salary_range: "", contact_email: "" });
  const [saving, setSaving] = useState(false);
  const submit = async () => {
    if (!user || !form.title.trim() || !form.company.trim()) return;
    setSaving(true);
    try {
      await api.post("/jobs", form);
    } catch (error) {
      setSaving(false);
      toast.error(error instanceof Error ? error.message : "Unable to post job");
      return;
    }
    setSaving(false);
    toast.success("Job posted!");
    onSaved();
  };
  return (
    <DialogContent className="max-h-[90vh] overflow-y-auto">
      <DialogHeader><DialogTitle>Post a job</DialogTitle></DialogHeader>
      <div className="space-y-3">
        <F label="Job title *"><Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></F>
        <F label="Company *"><Input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} /></F>
        <F label="Description"><Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={4} /></F>
        <div className="grid grid-cols-2 gap-3">
          <F label="Location"><Input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} /></F>
          <F label="Type"><Input value={form.job_type} onChange={e => setForm({ ...form, job_type: e.target.value })} placeholder="Full-time / Internship / Remote" /></F>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <F label="Salary range"><Input value={form.salary_range} onChange={e => setForm({ ...form, salary_range: e.target.value })} /></F>
          <F label="Contact email"><Input type="email" value={form.contact_email} onChange={e => setForm({ ...form, contact_email: e.target.value })} /></F>
        </div>
      </div>
      <DialogFooter><Button onClick={submit} disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Post Job</Button></DialogFooter>
    </DialogContent>
  );
}

function ApplyDialog({ job, onClose, onApplied }: { job: Job; onClose: () => void; onApplied: () => void }) {
  const { user } = useAuth();
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const submit = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await api.post("/jobs/applications", { job_id: job.id, cover_note: note });
    } catch (error) {
      setSaving(false);
      toast.error(error instanceof Error ? error.message : "Unable to submit application");
      return;
    }
    setSaving(false);
    toast.success("Application sent!");
    onApplied();
  };
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader><DialogTitle>Apply for {job.title}</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">at <strong>{job.company}</strong></p>
          <F label="Cover note"><Textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Tell the employer why you're a great fit..." /></F>
        </div>
        <DialogFooter><Button onClick={submit} disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Submit Application</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label className="text-xs uppercase tracking-wider">{label}</Label>{children}</div>;
}

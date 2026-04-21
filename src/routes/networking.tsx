import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell, PageHero } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Users, TrendingUp, Briefcase, MapPin, Plus, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { SignInRequiredDialog } from "@/components/AuthGate";
import networkingImg from "@/assets/networking.jpg";

export const Route = createFileRoute("/networking")({
  head: () => ({
    meta: [
      { title: "Business Networking — Samaaj" },
      { name: "description", content: "List your business, find suppliers, investors and partners within your community." },
      { property: "og:title", content: "Business Networking — Samaaj" },
      { property: "og:description", content: "Community business directory, supplier discovery, partnerships and investor connections." },
      { property: "og:image", content: networkingImg },
    ],
  }),
  component: NetworkingPage,
});

const features = [
  { Icon: Building2, t: "List your business", d: "Showcase your company in the community business directory." },
  { Icon: Users, t: "Find suppliers", d: "Source from trusted businesses within your community." },
  { Icon: TrendingUp, t: "Find investors", d: "Connect with community investors who back their own." },
  { Icon: Briefcase, t: "Find partners", d: "Co-founders, distributors, franchise partners and more." },
];

type Business = { id: string; user_id: string; name: string; category: string | null; description: string | null; city: string | null; community: string | null; contact_email: string | null; contact_phone: string | null; website: string | null };
type Requirement = { id: string; user_id: string; title: string; description: string | null; category: string | null; city: string | null; community: string | null; created_at: string };

function NetworkingPage() {
  const { user } = useAuth();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [loading, setLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [authAction, setAuthAction] = useState("continue");
  const [bizOpen, setBizOpen] = useState(false);
  const [reqOpen, setReqOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const [bizRes, reqRes] = await Promise.all([
        api.get<{ businesses: Business[] }>("/networking/businesses"),
        api.get<{ requirements: Requirement[] }>("/networking/business-requirements"),
      ]);
      setBusinesses(bizRes.businesses);
      setRequirements(reqRes.requirements);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load directory");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, [user]);

  const requireAuth = (action: string) => { setAuthAction(action); setAuthOpen(true); };

  const filtered = businesses.filter(b => {
    const s = search.toLowerCase();
    return (!s || b.name.toLowerCase().includes(s) || b.category?.toLowerCase().includes(s) || b.description?.toLowerCase().includes(s)) &&
      (!city || b.city?.toLowerCase().includes(city.toLowerCase()));
  });

  return (
    <PageShell>
      <PageHero eyebrow="Module 01 · Networking" title="Your community business directory." subtitle="List your business, discover suppliers, raise capital, find partners — all within a trusted community network." image={networkingImg} />

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-card rounded-2xl shadow-elegant p-6 md:p-8 -mt-32 relative z-10 border border-border">
            <div className="flex flex-col md:flex-row gap-3">
              <Input className="flex-1 h-12" placeholder="Search businesses, services, professionals..." value={search} onChange={e => setSearch(e.target.value)} />
              <Input className="md:w-56 h-12" placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
              <Button size="lg" className="bg-primary h-12 px-7" onClick={() => user ? load() : requireAuth("search the directory")}>Search</Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
            {features.map((f) => (
              <div key={f.t} className="bg-card border border-border rounded-2xl p-6 hover:shadow-soft transition-all hover:-translate-y-0.5">
                <div className="h-12 w-12 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold mb-4">
                  <f.Icon className="h-5 w-5 text-gold-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold">{f.t}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{f.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-between items-end flex-wrap gap-4 mb-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold">Community Directory</h2>
            <Dialog open={bizOpen} onOpenChange={(o) => user ? setBizOpen(o) : (o && requireAuth("list your business"))}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-gold text-gold-foreground"><Plus className="h-4 w-4 mr-1" /> List your business</Button>
              </DialogTrigger>
              <BusinessDialog onSaved={() => { setBizOpen(false); load(); }} />
            </Dialog>
          </div>

          {loading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div> :
            !user ? <EmptyState message="Sign in to browse community businesses." onAuth={() => requireAuth("browse businesses")} /> :
            filtered.length === 0 ? <EmptyState message="No businesses listed yet. Be the first!" /> :
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(b => (
                <div key={b.id} className="bg-card border border-border rounded-2xl p-6 hover:shadow-elegant transition-all">
                  <div className="text-xs uppercase tracking-wider text-saffron font-semibold">{b.category || "Business"}</div>
                  <h3 className="font-display text-xl font-semibold mt-1">{b.name}</h3>
                  {b.city && <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2"><MapPin className="h-3 w-3" /> {b.city}</div>}
                  {b.description && <p className="text-sm text-muted-foreground mt-3 line-clamp-3">{b.description}</p>}
                  <div className="flex flex-wrap gap-2 mt-4 text-xs">
                    {b.contact_email && <a href={`mailto:${b.contact_email}`} className="text-primary hover:underline">Email</a>}
                    {b.contact_phone && <a href={`tel:${b.contact_phone}`} className="text-primary hover:underline">Call</a>}
                    {b.website && <a href={b.website} target="_blank" rel="noreferrer" className="text-primary hover:underline">Website</a>}
                  </div>
                </div>
              ))}
            </div>
          }
        </div>
      </section>

      <section className="py-20 bg-secondary/40">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-end flex-wrap gap-4 mb-10">
            <div>
              <div className="ornament-divider mb-5 max-w-[180px]"><span className="text-xs uppercase tracking-[0.25em] font-semibold">Live Posts</span></div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">Real requirements from real members.</h2>
            </div>
            <Dialog open={reqOpen} onOpenChange={(o) => user ? setReqOpen(o) : (o && requireAuth("post a requirement"))}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-gold text-gold-foreground"><Plus className="h-4 w-4 mr-1" /> Post Requirement</Button>
              </DialogTrigger>
              <RequirementDialog onSaved={() => { setReqOpen(false); load(); }} />
            </Dialog>
          </div>

          {!user ? <EmptyState message="Sign in to view community requirements." onAuth={() => requireAuth("view requirements")} /> :
            requirements.length === 0 ? <EmptyState message="No requirements posted yet." /> :
            <div className="grid md:grid-cols-2 gap-4">
              {requirements.map(r => (
                <div key={r.id} className="bg-card rounded-2xl p-6 border border-border hover:shadow-soft transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent/20 text-accent-foreground font-semibold">{r.category || "Need"}</span>
                    {r.city && <span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" /> {r.city}</span>}
                  </div>
                  <p className="font-display text-lg leading-snug">{r.title}</p>
                  {r.description && <p className="text-sm text-muted-foreground mt-2">{r.description}</p>}
                </div>
              ))}
            </div>
          }
        </div>
      </section>

      <SignInRequiredDialog open={authOpen} onOpenChange={setAuthOpen} action={authAction} />
    </PageShell>
  );
}

function EmptyState({ message, onAuth }: { message: string; onAuth?: () => void }) {
  return (
    <div className="text-center py-12 bg-card border border-dashed border-border rounded-2xl">
      <p className="text-muted-foreground">{message}</p>
      {onAuth && <Button className="mt-4 bg-gradient-gold text-gold-foreground" onClick={onAuth}>Sign In</Button>}
    </div>
  );
}

function BusinessDialog({ onSaved }: { onSaved: () => void }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: "", category: "", description: "", city: "", community: "", contact_email: "", contact_phone: "", website: "" });
  const [saving, setSaving] = useState(false);
  const submit = async () => {
    if (!user || !form.name.trim()) return;
    setSaving(true);
    try {
      await api.post("/networking/businesses", form);
    } catch (error) {
      setSaving(false);
      toast.error(error instanceof Error ? error.message : "Unable to list business");
      return;
    }
    setSaving(false);
    toast.success("Business listed!");
    onSaved();
  };
  return (
    <DialogContent className="max-h-[90vh] overflow-y-auto">
      <DialogHeader><DialogTitle>List your business</DialogTitle></DialogHeader>
      <div className="space-y-3">
        <Field label="Business name *"><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></Field>
        <Field label="Category"><Input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="e.g. Textiles, IT Services" /></Field>
        <Field label="Description"><Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="City"><Input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} /></Field>
          <Field label="Community"><Input value={form.community} onChange={e => setForm({ ...form, community: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Contact email"><Input type="email" value={form.contact_email} onChange={e => setForm({ ...form, contact_email: e.target.value })} /></Field>
          <Field label="Contact phone"><Input value={form.contact_phone} onChange={e => setForm({ ...form, contact_phone: e.target.value })} /></Field>
        </div>
        <Field label="Website"><Input value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} placeholder="https://..." /></Field>
      </div>
      <DialogFooter><Button onClick={submit} disabled={saving || !form.name.trim()}>{saving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}List Business</Button></DialogFooter>
    </DialogContent>
  );
}

function RequirementDialog({ onSaved }: { onSaved: () => void }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ title: "", description: "", category: "", city: "", community: "" });
  const [saving, setSaving] = useState(false);
  const submit = async () => {
    if (!user || !form.title.trim()) return;
    setSaving(true);
    try {
      await api.post("/networking/business-requirements", form);
    } catch (error) {
      setSaving(false);
      toast.error(error instanceof Error ? error.message : "Unable to post requirement");
      return;
    }
    setSaving(false);
    toast.success("Requirement posted!");
    onSaved();
  };
  return (
    <DialogContent>
      <DialogHeader><DialogTitle>Post a requirement</DialogTitle></DialogHeader>
      <div className="space-y-3">
        <Field label="What are you looking for? *"><Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Looking for a CA from Jain community" /></Field>
        <Field label="Details"><Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} /></Field>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Category"><Input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} /></Field>
          <Field label="City"><Input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} /></Field>
          <Field label="Community"><Input value={form.community} onChange={e => setForm({ ...form, community: e.target.value })} /></Field>
        </div>
      </div>
      <DialogFooter><Button onClick={submit} disabled={saving || !form.title.trim()}>{saving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Post</Button></DialogFooter>
    </DialogContent>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label className="text-xs uppercase tracking-wider">{label}</Label>{children}</div>;
}

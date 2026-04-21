import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell, PageHero } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Calendar, MapPin, Plus, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { SignInRequiredDialog } from "@/components/AuthGate";
import eventsImg from "@/assets/events.jpg";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Community Events — Samaaj" },
      { name: "description", content: "Business meetups, cultural festivals, charity drives and workshops in your community." },
      { property: "og:title", content: "Community Events — Samaaj" },
      { property: "og:description", content: "Discover and register for community events near you." },
      { property: "og:image", content: eventsImg },
    ],
  }),
  component: EventsPage,
});

type Event = { id: string; user_id: string; title: string; description: string | null; event_date: string; location: string | null; category: string | null; capacity: number | null };

function EventsPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [registered, setRegistered] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [authAction, setAuthAction] = useState("continue");
  const [submitOpen, setSubmitOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const eventsRes = await api.get<{ events: Event[] }>("/events");
      setEvents(eventsRes.events);
      if (user) {
        const regsRes = await api.get<{ registrations: Array<{ event_id: string }> }>("/events/registrations/mine");
        setRegistered(new Set(regsRes.registrations.map((r) => r.event_id)));
      } else {
        setRegistered(new Set());
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to load events");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, [user]);

  const requireAuth = (a: string) => { setAuthAction(a); setAuthOpen(true); };

  const register = async (eventId: string) => {
    if (!user) return requireAuth("register for events");
    try {
      await api.post("/events/registrations", { event_id: eventId });
      toast.success("Registered!");
      void load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to register");
    }
  };

  const showcase = events.length === 0 ? [
    { id: "x1", title: "Annual Community Business Summit", category: "Business", location: "Mumbai · BKC", event_date: "2026-05-12", description: null, capacity: null, user_id: "" },
    { id: "x2", title: "Diwali Charity Drive & Cultural Night", category: "Cultural", location: "Bengaluru · Palace Grounds", event_date: "2026-05-24", description: null, capacity: null, user_id: "" },
    { id: "x3", title: "Founders Networking Brunch", category: "Networking", location: "Hyderabad · Hitec City", event_date: "2026-06-07", description: null, capacity: null, user_id: "" },
    { id: "x4", title: "Women in Business Workshop", category: "Workshop", location: "Chennai · Online + Offline", event_date: "2026-06-19", description: null, capacity: null, user_id: "" },
  ] as Event[] : events;

  return (
    <PageShell>
      <PageHero eyebrow="Module 03 · Events" title="Where the community gathers." subtitle="Business summits, cultural celebrations, charity drives, workshops and meetups — all in one calendar." image={eventsImg} />

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="ornament-divider mb-4 max-w-[200px]"><span className="text-xs uppercase tracking-[0.25em] font-semibold">Upcoming</span></div>
              <h2 className="font-display text-3xl md:text-5xl font-bold">Mark your calendar.</h2>
            </div>
            <Dialog open={submitOpen} onOpenChange={(o) => user ? setSubmitOpen(o) : (o && requireAuth("submit an event"))}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-gold text-gold-foreground"><Plus className="h-4 w-4 mr-1" /> Submit an Event</Button>
              </DialogTrigger>
              <SubmitEventDialog onSaved={() => { setSubmitOpen(false); load(); }} />
            </Dialog>
          </div>

          {loading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div> :
            <div className="grid md:grid-cols-2 gap-6">
              {showcase.map((e) => {
                const d = new Date(e.event_date);
                const isReal = events.some(ev => ev.id === e.id);
                return (
                  <article key={e.id} className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-elegant transition-all">
                    <div className="relative h-56 overflow-hidden">
                      <img src={eventsImg} alt={e.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
                      <div className="absolute top-4 left-4 bg-gradient-gold rounded-xl p-3 text-center shadow-gold min-w-[60px]">
                        <div className="font-display text-2xl font-bold text-gold-foreground leading-none">{d.getDate()}</div>
                        <div className="text-[10px] uppercase tracking-wider text-gold-foreground/80 font-semibold">{d.toLocaleString("en", { month: "short" })}</div>
                      </div>
                      {e.category && <span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-card/90 backdrop-blur text-foreground font-semibold">{e.category}</span>}
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-2xl font-semibold leading-tight">{e.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-3">
                        {e.location && <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {e.location}</span>}
                      </div>
                      {e.description && <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{e.description}</p>}
                      <div className="mt-5">
                        {!isReal ? <Button variant="outline" disabled>Sample Event</Button> :
                          registered.has(e.id) ? <Button variant="outline" disabled>✓ Registered</Button> :
                          <Button className="bg-primary" onClick={() => register(e.id)}>Register</Button>}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          }
        </div>
      </section>

      <section className="py-20 bg-secondary/40">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <Calendar className="h-12 w-12 text-saffron mx-auto mb-5" />
          <h2 className="font-display text-3xl md:text-4xl font-bold max-w-2xl mx-auto text-balance">Hosting an event for your community?</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">List it on Samaaj and reach thousands of community members ready to attend.</p>
          <Button size="lg" className="mt-7 bg-gradient-gold text-gold-foreground shadow-gold" onClick={() => user ? setSubmitOpen(true) : requireAuth("submit an event")}>Submit an Event</Button>
        </div>
      </section>

      <SignInRequiredDialog open={authOpen} onOpenChange={setAuthOpen} action={authAction} />
    </PageShell>
  );
}

function SubmitEventDialog({ onSaved }: { onSaved: () => void }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ title: "", description: "", event_date: "", location: "", category: "", capacity: "" });
  const [saving, setSaving] = useState(false);
  const submit = async () => {
    if (!user || !form.title.trim() || !form.event_date) return;
    setSaving(true);
    try {
      await api.post("/events", {
        title: form.title,
        description: form.description,
        event_date: new Date(form.event_date).toISOString(),
        location: form.location,
        category: form.category,
        capacity: form.capacity ? parseInt(form.capacity) : null,
      });
    } catch (error) {
      setSaving(false);
      toast.error(error instanceof Error ? error.message : "Unable to submit event");
      return;
    }
    setSaving(false);
    toast.success("Event submitted!");
    onSaved();
  };
  return (
    <DialogContent className="max-h-[90vh] overflow-y-auto">
      <DialogHeader><DialogTitle>Submit an event</DialogTitle></DialogHeader>
      <div className="space-y-3">
        <F label="Event title *"><Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></F>
        <F label="Description"><Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} /></F>
        <div className="grid grid-cols-2 gap-3">
          <F label="Date & time *"><Input type="datetime-local" value={form.event_date} onChange={e => setForm({ ...form, event_date: e.target.value })} /></F>
          <F label="Category"><Input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="Business / Cultural / Charity" /></F>
        </div>
        <F label="Location"><Input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} /></F>
        <F label="Capacity"><Input type="number" value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })} /></F>
      </div>
      <DialogFooter><Button onClick={submit} disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Submit</Button></DialogFooter>
    </DialogContent>
  );
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label className="text-xs uppercase tracking-wider">{label}</Label>{children}</div>;
}

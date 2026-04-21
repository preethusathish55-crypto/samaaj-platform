import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, Calendar, GraduationCap, Heart, Network, Shield, Sparkles, TrendingUp, Users } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImg from "@/assets/hero-community.jpg";
import networkingImg from "@/assets/networking.jpg";
import jobsImg from "@/assets/jobs.jpg";
import eventsImg from "@/assets/events.jpg";
import educationImg from "@/assets/education.jpg";
import matrimonyImg from "@/assets/matrimony.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samaaj — Community-First Networking, Jobs, Events & Matrimony" },
      { name: "description", content: "Connect with your community for business networking, jobs, events, education and matrimony — all in one trusted platform." },
      { property: "og:title", content: "Samaaj — Where Community Becomes Opportunity" },
      { property: "og:description", content: "Business directory, jobs, events, scholarships and matrimony for your community." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

const modules = [
  { to: "/networking", title: "Business Networking", description: "Suppliers, partners, investors and customers within a trusted circle.", image: networkingImg, Icon: Network },
  { to: "/jobs", title: "Job Opportunities", description: "Roles, internships and referrals shared by your own community.", image: jobsImg, Icon: Briefcase },
  { to: "/events", title: "Community Events", description: "Meetups, summits, festivals and charity drives that bring people together.", image: eventsImg, Icon: Calendar },
  { to: "/education", title: "Education Support", description: "Scholarships, mentors, study-abroad support and alumni access.", image: educationImg, Icon: GraduationCap },
  { to: "/matrimony", title: "Matrimony", description: "Thoughtful, verified introductions rooted in trust and compatibility.", image: matrimonyImg, Icon: Heart },
] as const;

const benefits = [
  { Icon: Shield, title: "Verified members", text: "Profiles are designed for trust-first introductions and credible discovery." },
  { Icon: Users, title: "Community-first", text: "Shared context, warm introductions and familiarity help conversations move faster." },
  { Icon: TrendingUp, title: "Real outcomes", text: "Better business discovery, stronger referrals, meaningful events and long-term relationships." },
];

function Home() {
  return (
    <PageShell>
      <section className="relative overflow-hidden border-b border-border/50 bg-primary text-primary-foreground">
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${heroImg})` }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,230,180,0.22),transparent_32%),linear-gradient(135deg,rgba(61,17,26,0.96),rgba(87,28,38,0.92)_42%,rgba(132,58,37,0.85))]" />

        <div className="relative mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-7xl items-center gap-14 px-4 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              Community-first platform
            </div>
            <h1 className="mt-7 font-display text-5xl leading-[0.98] font-semibold text-balance md:text-7xl">
              Where community becomes opportunity.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/82 md:text-xl">
              Samaaj brings business, careers, events, education and matrimony together in a single, polished ecosystem designed for belonging, trust and meaningful growth.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full bg-gradient-gold px-7 text-base text-gold-foreground hover:opacity-90">
                <Link to="/auth">
                  Become a Member
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-primary-foreground/20 bg-primary-foreground/6 px-7 text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link to="/networking">Explore Platform</Link>
              </Button>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 rounded-[28px] border border-primary-foreground/12 bg-primary-foreground/7 p-5 shadow-2xl shadow-black/15 backdrop-blur-sm">
              {[
                ["120K+", "Members"],
                ["8.5K", "Businesses"],
                ["240+", "Cities"],
              ].map(([value, label]) => (
                <div key={label}>
                  <div className="font-display text-3xl font-semibold text-gold md:text-4xl">{value}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-primary-foreground/58">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[32px] border border-primary-foreground/12 bg-primary-foreground/8 p-3 shadow-2xl shadow-black/25 backdrop-blur-md">
              <div className="overflow-hidden rounded-[24px] border border-primary-foreground/10 bg-card/10 p-5">
                <div className="grid gap-4 md:grid-cols-2">
                  {modules.slice(0, 4).map((item, index) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`group relative overflow-hidden rounded-[24px] border border-primary-foreground/10 bg-primary-foreground/6 p-4 transition hover:-translate-y-1 hover:bg-primary-foreground/10 ${index === 0 ? "md:col-span-2" : ""}`}
                    >
                      <div className="absolute inset-0 opacity-20">
                        <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                      </div>
                      <div className="relative">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-gold text-gold-foreground shadow-gold">
                          <item.Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-10 font-display text-2xl font-semibold text-primary-foreground">{item.title}</h3>
                        <p className="mt-2 max-w-sm text-sm leading-6 text-primary-foreground/76">{item.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-warm py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="ornament-divider mx-auto mb-5 max-w-xs"><span className="text-xs font-semibold uppercase tracking-[0.25em]">Explore Samaaj</span></div>
            <h2 className="font-display text-4xl font-semibold text-balance md:text-5xl">Five pillars, one unified community journey.</h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">Move from discovery to trust to action across networking, jobs, events, education and matrimony.</p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-5">
            {modules.map((item) => (
              <Card key={item.to} className="group overflow-hidden rounded-[28px] border-border/70 bg-card/95 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-elegant">
                <div className="relative h-52 overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                  <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-gold text-gold-foreground shadow-gold">
                    <item.Icon className="h-5 w-5" />
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                  <Button asChild variant="ghost" className="mt-4 h-auto px-0 text-primary hover:bg-transparent hover:text-primary/80">
                    <Link to={item.to}>
                      Explore
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 lg:grid-cols-[1fr_0.95fr] lg:px-8">
          <div>
            <div className="ornament-divider mb-5 max-w-[220px]"><span className="text-xs font-semibold uppercase tracking-[0.25em]">Why it feels different</span></div>
            <h2 className="font-display text-4xl font-semibold text-balance md:text-5xl">Built on trust, designed for warm introductions and real outcomes.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              Samaaj is for people who value a polished experience without losing cultural warmth. Whether the goal is opportunity, support or lifelong companionship, the platform stays grounded in trust.
            </p>

            <div className="mt-8 grid gap-5">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4 rounded-[24px] border border-border/70 bg-card p-5 shadow-soft">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <benefit.Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{benefit.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-border/70 bg-card p-6 shadow-elegant">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[24px] bg-secondary p-5">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-saffron">Included from day one</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
                  <li>• Premium light and dark mode experience</li>
                  <li>• Guided onboarding and profile completion</li>
                  <li>• Module-aware assistant for navigation</li>
                  <li>• Responsive pages built for trust and clarity</li>
                </ul>
              </div>
              <div className="rounded-[24px] bg-primary p-5 text-primary-foreground">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">Best for</p>
                <p className="mt-4 font-display text-2xl font-semibold">Families, founders, students, professionals and organisers.</p>
              </div>
              <div className="rounded-[24px] border border-border/70 p-5 md:col-span-2">
                <p className="text-sm uppercase tracking-[0.2em] text-saffron">Member path</p>
                <div className="mt-4 grid gap-3 md:grid-cols-4">
                  {["Join", "Complete profile", "Explore modules", "Build trusted outcomes"].map((step, index) => (
                    <div key={step} className="rounded-2xl bg-secondary p-4 text-sm font-medium text-foreground">
                      <div className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">Step {index + 1}</div>
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

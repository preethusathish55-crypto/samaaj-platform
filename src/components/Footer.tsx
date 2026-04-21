import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { Logo } from "./Logo";

const platformLinks = [
  { to: "/networking", label: "Business Networking" },
  { to: "/jobs", label: "Job Opportunities" },
  { to: "/events", label: "Community Events" },
  { to: "/education", label: "Education Support" },
  { to: "/matrimony", label: "Matrimony" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-md text-sm leading-7 text-primary-foreground/78">
              Samaaj is a premium community-first platform connecting trusted people through networking, jobs, events, education and matrimony — with a modern experience rooted in warmth and belonging.
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm text-primary-foreground/78">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/8 px-3 py-2">
                <ShieldCheck className="h-4 w-4 text-gold" /> Verified profiles
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/8 px-3 py-2">
                <Sparkles className="h-4 w-4 text-gold" /> Five integrated modules
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl">Platform</h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/78">
              {platformLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl">Company</h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/78">
              <li><Link to="/terms" className="transition hover:text-gold">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="transition hover:text-gold">Privacy Policy</Link></li>
              <li><a href="#" className="transition hover:text-gold">About Us</a></li>
              <li><a href="#" className="transition hover:text-gold">Contact</a></li>
              <li><a href="#" className="transition hover:text-gold">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl">Reach Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/78">
              <li className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> hello@samaaj.community</li>
              <li className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> +91 80 4567 8900</li>
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> Bengaluru, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/12 pt-5 text-xs text-primary-foreground/58">
          © {new Date().getFullYear()} Samaaj. Community-first by design.
        </div>
      </div>
    </footer>
  );
}

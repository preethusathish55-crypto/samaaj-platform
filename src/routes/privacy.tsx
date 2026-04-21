import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Samaaj" },
      { name: "description", content: "How Samaaj collects, uses and protects your personal information." },
      { property: "og:title", content: "Privacy Policy — Samaaj" },
      { property: "og:description", content: "Our commitment to your privacy on the Samaaj community platform." },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  { t: "1. Information We Collect", d: "We collect information you provide (name, contact details, community, profession, family details, photos, horoscope where applicable) and information collected automatically (device info, usage analytics, IP address)." },
  { t: "2. How We Use Your Information", d: "To provide and improve services, verify member identity, match you with relevant business, job, education and matrimony opportunities, send important communications, and ensure community safety." },
  { t: "3. Profile Visibility", d: "You control who sees your profile. Matrimony profiles can be hidden, shown only to verified members of the same community, or restricted by family settings." },
  { t: "4. Sharing of Information", d: "We do not sell your personal data. We share data only with: (a) other members as you direct, (b) trusted service providers under strict confidentiality, (c) authorities when legally required." },
  { t: "5. Cookies & Tracking", d: "We use cookies and similar technologies to remember preferences, analyze platform use and improve experience. You can manage cookies in your browser settings." },
  { t: "6. Data Security", d: "We use industry-standard encryption, secure servers and access controls. No system is 100% secure — please use a strong password and report suspicious activity." },
  { t: "7. Data Retention", d: "We retain your data while your account is active and as required by law. You may request deletion at any time by writing to privacy@samaaj.community." },
  { t: "8. Your Rights", d: "You have the right to access, correct, export or delete your personal data, and to object to certain processing. Contact us to exercise these rights." },
  { t: "9. Children's Privacy", d: "Samaaj is not intended for users under 18. We do not knowingly collect data from minors." },
  { t: "10. Third-Party Links", d: "Our platform may link to third-party sites. We are not responsible for their privacy practices — please review their policies separately." },
  { t: "11. International Transfers", d: "Your data may be processed in countries other than your own. We ensure appropriate safeguards are in place." },
  { t: "12. Updates to this Policy", d: "We may update this Privacy Policy. Material changes will be communicated via email or in-app notification." },
  { t: "13. Contact Our DPO", d: "For privacy questions, contact our Data Protection Officer at privacy@samaaj.community." },
];

function PrivacyPage() {
  return (
    <PageShell>
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <p className="text-xs uppercase tracking-[0.25em] text-accent mb-4">Legal</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold">Privacy Policy</h1>
          <p className="mt-4 text-primary-foreground/70">Last updated: April 2026</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Your trust is the foundation of Samaaj. This policy explains what we collect, why, and how you stay in control.
          </p>
          <div className="space-y-8">
            {sections.map((s) => (
              <div key={s.t}>
                <h2 className="font-display text-2xl font-semibold text-primary">{s.t}</h2>
                <p className="text-muted-foreground mt-3 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Samaaj" },
      { name: "description", content: "Read the Terms & Conditions for using the Samaaj community platform." },
      { property: "og:title", content: "Terms & Conditions — Samaaj" },
      { property: "og:description", content: "Terms governing use of Samaaj community platform." },
    ],
  }),
  component: TermsPage,
});

const sections = [
  { t: "1. Acceptance of Terms", d: "By accessing or using the Samaaj platform, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree, please do not use our services." },
  { t: "2. Eligibility", d: "You must be at least 18 years old (or the age of legal majority in your jurisdiction) to create an account. You agree to provide accurate, current and complete information during registration." },
  { t: "3. Community Conduct", d: "Members must engage respectfully. Discrimination, harassment, hate speech, fraudulent business listings, and any unlawful activity are strictly prohibited and will result in account termination." },
  { t: "4. Profile Verification", d: "Samaaj verifies profiles to maintain trust. Misrepresentation of identity, community, marital status, education or business credentials is grounds for permanent ban." },
  { t: "5. Business & Job Listings", d: "Users posting business listings or job openings are responsible for the accuracy of the information. Samaaj does not guarantee employment, business outcomes, investment returns, or matrimony matches." },
  { t: "6. Matrimony Module", d: "The matrimony service is provided to facilitate introductions only. All decisions and meetings are at the sole discretion and responsibility of users and their families." },
  { t: "7. Intellectual Property", d: "All content, branding, software and design on Samaaj is owned by Samaaj or its licensors. You may not copy, distribute or reverse-engineer any part of the platform without permission." },
  { t: "8. User Content", d: "You retain ownership of content you post but grant Samaaj a worldwide, royalty-free license to display, distribute and promote it on the platform." },
  { t: "9. Payments & Subscriptions", d: "Premium memberships are billed as disclosed at checkout. Refunds are governed by the refund policy in effect at time of purchase." },
  { t: "10. Limitation of Liability", d: "Samaaj is provided 'as-is'. To the maximum extent permitted by law, we are not liable for any indirect, incidental or consequential damages arising from use of the platform." },
  { t: "11. Termination", d: "We reserve the right to suspend or terminate any account that violates these Terms or harms the community." },
  { t: "12. Changes to Terms", d: "We may update these Terms from time to time. Continued use after changes constitutes acceptance of the updated Terms." },
  { t: "13. Governing Law", d: "These Terms are governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of the courts of Bengaluru, Karnataka." },
  { t: "14. Contact", d: "For any questions about these Terms, write to legal@samaaj.community." },
];

function TermsPage() {
  return (
    <PageShell>
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <p className="text-xs uppercase tracking-[0.25em] text-accent mb-4">Legal</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold">Terms & Conditions</h1>
          <p className="mt-4 text-primary-foreground/70">Last updated: April 2026</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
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

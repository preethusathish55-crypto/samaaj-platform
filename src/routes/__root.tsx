import { Outlet, Link, createRootRoute } from "@tanstack/react-router";
import { AuthProvider } from "@/hooks/useAuth";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Samaaj — Community-First Networking, Jobs, Events & Matrimony" },
      {
        name: "description",
        content:
          "Connect with your community for business networking, jobs, events, education and matrimony — all in one trusted ecosystem.",
      },
      { name: "author", content: "Samaaj" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Samaaj — Community-First Networking, Jobs, Events & Matrimony" },
      { name: "twitter:title", content: "Samaaj — Community-First Networking, Jobs, Events & Matrimony" },
      {
        property: "og:description",
        content:
          "Connect with your community for business networking, jobs, events, education and matrimony — all in one trusted ecosystem.",
      },
      {
        name: "twitter:description",
        content:
          "Connect with your community for business networking, jobs, events, education and matrimony — all in one trusted ecosystem.",
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
      <Toaster richColors position="top-right" />
    </AuthProvider>
  );
}

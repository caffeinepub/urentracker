import { Skeleton } from "@/components/ui/skeleton";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { createRootRoute, createRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-loaded pages
const HomePage = lazy(() => import("./pages/Home"));
const UrenstaatPage = lazy(() => import("./pages/Urenstaat"));
const DashboardPage = lazy(() => import("./pages/Dashboard"));
const UitnodigenPage = lazy(() => import("./pages/Uitnodigen"));
const RegistrerenPage = lazy(() => import("./pages/Registreren"));
const LoginPage = lazy(() => import("./pages/Login"));

function PageLoader() {
  return (
    <div className="flex-1 p-8 space-y-4">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
}

// Root route
const rootRoute = createRootRoute();

// Child routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const urenstaatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/urenstaat",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <UrenstaatPage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DashboardPage />
    </Suspense>
  ),
});

const uitnodigenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/uitnodigen",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <UitnodigenPage />
    </Suspense>
  ),
});

const registrerenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/registreren",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <RegistrerenPage />
    </Suspense>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  urenstaatRoute,
  dashboardRoute,
  uitnodigenRoute,
  registrerenRoute,
  loginRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

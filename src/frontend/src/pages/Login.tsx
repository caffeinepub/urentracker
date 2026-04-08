import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Navigate, useNavigate } from "@tanstack/react-router";
import { LogIn, ShieldCheck } from "lucide-react";
import { useEffect } from "react";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const {
    isAuthenticated,
    isInitializing,
    isProjectLeader,
    isEmployee,
    login,
    loginStatus,
  } = useAuth();
  const navigate = useNavigate();

  // Redirect based on role after authentication
  useEffect(() => {
    if (!isInitializing && isAuthenticated) {
      if (isProjectLeader) {
        navigate({ to: "/dashboard" });
      } else if (isEmployee) {
        navigate({ to: "/urenstaat" });
      }
    }
  }, [isAuthenticated, isProjectLeader, isEmployee, isInitializing, navigate]);

  if (isInitializing) {
    return (
      <Layout>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-sm w-full space-y-4">
            <Skeleton className="h-14 w-14 rounded-full mx-auto" />
            <Skeleton className="h-8 w-48 mx-auto" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </Layout>
    );
  }

  if (isAuthenticated && !isInitializing) {
    // While waiting for role data, show loading
    return (
      <Layout>
        <div className="flex-1 flex items-center justify-center p-8">
          <Skeleton className="h-48 w-80" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div
          className="bg-card border border-border rounded-xl p-10 shadow-sm max-w-sm w-full text-center"
          data-ocid="login-card"
        >
          <div className="flex justify-center mb-6">
            <img
              src="/assets/logo.png"
              alt="PMA Schilders Vriezenveen"
              className="h-14 w-auto object-contain"
            />
          </div>

          <div className="mb-8">
            <h1 className="font-display font-bold text-2xl text-foreground mb-2">
              Inloggen
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Log in met uw Internet Identity om uw urenstaat bij te houden.
            </p>
          </div>

          <Button
            onClick={login}
            className="w-full gap-2"
            size="lg"
            disabled={loginStatus === "logging-in"}
            data-ocid="btn-login"
          >
            <LogIn className="h-4 w-4" />
            {loginStatus === "logging-in"
              ? "Bezig met inloggen..."
              : "Inloggen met Internet Identity"}
          </Button>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
              <span>Beveiligd via Internet Identity</span>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Nog geen account?{" "}
              <span className="text-foreground">
                Vraag uw projectleider om een inloglink.
              </span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { CheckCircle, LogIn, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/useAuth";
import { Role } from "../types";

export default function RegistrerenPage() {
  const {
    isAuthenticated,
    isInitializing,
    user,
    registerUser,
    isRegistering,
    login,
    loginStatus,
  } = useAuth();
  const navigate = useNavigate();

  // Read ?naam= param from URL for pre-filled name from invite link
  const search = useSearch({ strict: false }) as Record<string, string>;
  const inviteNaam = (search?.naam ?? "").trim();
  const hasInviteNaam = inviteNaam.length > 0;

  const [naam, setNaam] = useState(inviteNaam);

  useEffect(() => {
    if (inviteNaam) setNaam(inviteNaam);
  }, [inviteNaam]);

  // If already registered, redirect to urenstaat
  useEffect(() => {
    if (user) {
      navigate({ to: "/urenstaat" });
    }
  }, [user, navigate]);

  if (isInitializing) {
    return (
      <Layout>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-md w-full space-y-4">
            <Skeleton className="h-14 w-14 rounded-full mx-auto" />
            <Skeleton className="h-8 w-64 mx-auto" />
            <Skeleton className="h-48 w-full" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="flex-1 flex items-center justify-center px-4 py-16">
          <div
            className="bg-card border border-border rounded-xl p-10 max-w-sm w-full text-center shadow-sm"
            data-ocid="registreren-login-prompt"
          >
            <div className="flex justify-center mb-6">
              <img
                src="/assets/logo.png"
                alt="PMA Schilders Vriezenveen"
                className="h-12 w-auto object-contain"
              />
            </div>

            {hasInviteNaam && (
              <div className="bg-accent/10 border border-accent/20 rounded-lg px-4 py-3 mb-6">
                <p className="text-sm font-medium text-foreground">
                  Welkom, <span className="text-accent">{inviteNaam}</span>!
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Log eerst in om uw account aan te maken.
                </p>
              </div>
            )}

            <h1 className="font-display font-bold text-2xl text-foreground mb-3">
              Inloggen vereist
            </h1>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              Log in met Internet Identity om uw UrenTracker-account aan te
              maken.
            </p>
            <Button
              onClick={login}
              className="w-full gap-2"
              size="lg"
              disabled={loginStatus === "logging-in"}
              data-ocid="registreren-login-btn"
            >
              <LogIn className="h-4 w-4" />
              {loginStatus === "logging-in"
                ? "Bezig met inloggen..."
                : "Inloggen met Internet Identity"}
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!naam.trim()) {
      toast.error("Vul uw naam in");
      return;
    }
    try {
      await registerUser({ name: naam.trim(), role: Role.employee });
      toast.success("Account aangemaakt! Welkom bij UrenTracker.");
      navigate({ to: "/urenstaat" });
    } catch {
      toast.error("Registratie mislukt. Probeer het opnieuw.");
    }
  }

  return (
    <Layout>
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div
          className="bg-card border border-border rounded-xl p-8 max-w-md w-full shadow-sm"
          data-ocid="register-form"
        >
          <div className="text-center mb-8">
            <img
              src="/assets/logo.png"
              alt="PMA Schilders Vriezenveen"
              className="h-12 w-auto object-contain mx-auto mb-4"
            />
            <h1 className="font-display font-bold text-2xl text-foreground">
              Account aanmaken
            </h1>
            <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
              {hasInviteNaam
                ? "Uw naam is al ingevuld via de inloglink."
                : "Vul uw naam in om uw UrenTracker-account aan te maken."}
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <Label htmlFor="naam" className="text-sm font-medium">
                Uw naam
              </Label>
              {hasInviteNaam ? (
                <div className="mt-1 relative">
                  <div
                    className="flex items-center gap-2 px-3 py-2 bg-muted/60 border border-border rounded-md"
                    data-ocid="register-naam-readonly"
                  >
                    <User className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="text-sm font-medium text-foreground flex-1">
                      {naam}
                    </span>
                    <CheckCircle className="h-4 w-4 text-accent shrink-0" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Naam ingevuld via uw persoonlijke inloglink.
                  </p>
                </div>
              ) : (
                <Input
                  id="naam"
                  type="text"
                  value={naam}
                  onChange={(e) => setNaam(e.target.value)}
                  placeholder="Bijv. Jan Jansen"
                  required
                  className="mt-1"
                  data-ocid="register-naam-input"
                />
              )}
            </div>

            <div>
              <Label className="text-sm font-medium">Rol</Label>
              <div className="mt-1 px-3 py-2 bg-muted/60 border border-border rounded-md text-sm text-muted-foreground">
                Werknemer
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Neem contact op met uw projectleider om de rol te wijzigen.
              </p>
            </div>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isRegistering || !naam.trim()}
              data-ocid="btn-register"
            >
              {isRegistering ? "Bezig met aanmaken..." : "Account aanmaken"}
            </Button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

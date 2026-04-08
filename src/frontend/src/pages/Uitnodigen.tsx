import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Navigate } from "@tanstack/react-router";
import { CheckCircle2, Copy, Link2, UserPlus, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/useAuth";
import { generateInviteLink, useAllUsers } from "../hooks/useEmployees";

export default function UitnodigenPage() {
  const { isAuthenticated, isProjectLeader, isInitializing } = useAuth();
  const { data: users, isLoading } = useAllUsers();
  const [naam, setNaam] = useState("");
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (isInitializing) {
    return (
      <Layout>
        <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated || !isProjectLeader) {
    return <Navigate to="/" />;
  }

  function handleGenerate() {
    if (!naam.trim()) {
      toast.error("Voer een naam in voor de werknemer");
      return;
    }
    const link = generateInviteLink(naam.trim());
    setGeneratedLink(link);
    setCopied(false);
  }

  async function handleCopy() {
    if (!generatedLink) return;
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      toast.success("Link gekopieerd naar klembord");
      setTimeout(() => setCopied(false), 3000);
    } catch {
      toast.error("Kopiëren mislukt. Selecteer de link handmatig.");
    }
  }

  const employees = users?.filter((u) => u.role !== "project_leader") ?? [];
  const leaders = users?.filter((u) => u.role === "project_leader") ?? [];

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-2xl text-foreground mb-2">
            Werknemers Uitnodigen
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Genereer een persoonlijke inloglink voor een nieuwe werknemer. De
            naam wordt automatisch ingevuld bij registratie.
          </p>
        </div>

        {/* Invite form */}
        <div
          className="bg-card border border-border rounded-xl p-6 mb-8"
          data-ocid="invite-form"
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="p-1.5 bg-primary/10 rounded-lg">
              <Link2 className="h-4 w-4 text-primary" />
            </div>
            <h2 className="font-display font-semibold text-foreground">
              Inloglink genereren
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="naam-input" className="text-sm font-medium">
                Naam werknemer
              </Label>
              <div className="flex gap-2 mt-1">
                <Input
                  id="naam-input"
                  type="text"
                  value={naam}
                  onChange={(e) => {
                    setNaam(e.target.value);
                    setGeneratedLink(null);
                    setCopied(false);
                  }}
                  placeholder="Bijv. Jan Jansen"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleGenerate();
                  }}
                  data-ocid="invite-naam-input"
                />
                <Button
                  onClick={handleGenerate}
                  disabled={!naam.trim()}
                  className="gap-2 shrink-0"
                  data-ocid="btn-generate-link"
                >
                  <UserPlus className="h-4 w-4" />
                  Genereer
                </Button>
              </div>
            </div>

            {generatedLink && (
              <div
                className="space-y-3 pt-2 animate-in fade-in slide-in-from-top-2 duration-300"
                data-ocid="invite-link-result"
              >
                <Separator />
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                  <Label className="text-sm font-medium text-accent">
                    Inloglink voor {naam}
                  </Label>
                </div>
                <div className="flex gap-2">
                  <Input
                    readOnly
                    value={generatedLink}
                    className="text-xs font-mono bg-muted/60 cursor-text"
                    onClick={(e) => (e.target as HTMLInputElement).select()}
                    data-ocid="invite-link-field"
                  />
                  <Button
                    variant={copied ? "secondary" : "outline"}
                    size="icon"
                    onClick={handleCopy}
                    aria-label="Kopieer link"
                    className="shrink-0 transition-smooth"
                    data-ocid="btn-copy-link"
                  >
                    {copied ? (
                      <CheckCircle2 className="h-4 w-4 text-accent" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Deel deze link met de werknemer. Na inloggen met Internet
                  Identity wordt het account automatisch aangemaakt met de
                  voornaam al ingevuld.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Employee list */}
        <div data-ocid="users-list">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 bg-muted rounded-lg">
              <Users className="h-4 w-4 text-muted-foreground" />
            </div>
            <h2 className="font-display font-semibold text-lg text-foreground">
              Geregistreerde gebruikers
            </h2>
            {users && (
              <Badge variant="secondary" className="ml-auto">
                {users.length}
              </Badge>
            )}
          </div>

          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-14 w-full rounded-lg" />
              ))}
            </div>
          ) : !users || users.length === 0 ? (
            <div
              className="text-center py-12 text-muted-foreground border border-dashed border-border rounded-xl bg-muted/20"
              data-ocid="users-empty"
            >
              <Users className="h-8 w-8 mx-auto mb-3 opacity-40" />
              <p className="text-sm font-medium">
                Nog geen werknemers geregistreerd
              </p>
              <p className="text-xs mt-1">
                Genereer een inloglink hierboven om te beginnen.
              </p>
            </div>
          ) : (
            <div className="border border-border rounded-xl overflow-hidden">
              {employees.length > 0 && (
                <div>
                  <div className="px-4 py-2 bg-muted/40 border-b border-border">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Werknemers ({employees.length})
                    </span>
                  </div>
                  {employees.map((u, idx) => (
                    <div
                      key={u.id.toString()}
                      className={`flex items-center justify-between px-4 py-3.5 ${
                        idx !== employees.length - 1
                          ? "border-b border-border"
                          : ""
                      } ${idx % 2 === 0 ? "bg-background" : "bg-muted/20"}`}
                      data-ocid={`user-row-${u.id.toString()}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="text-xs font-bold text-primary">
                            {u.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium text-sm text-foreground">
                          {u.name}
                        </span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Werknemer
                      </Badge>
                    </div>
                  ))}
                </div>
              )}

              {leaders.length > 0 && (
                <div
                  className={
                    employees.length > 0 ? "border-t border-border" : ""
                  }
                >
                  <div className="px-4 py-2 bg-muted/40 border-b border-border">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Projectleiders ({leaders.length})
                    </span>
                  </div>
                  {leaders.map((u, idx) => (
                    <div
                      key={u.id.toString()}
                      className={`flex items-center justify-between px-4 py-3.5 ${
                        idx !== leaders.length - 1
                          ? "border-b border-border"
                          : ""
                      } ${idx % 2 === 0 ? "bg-background" : "bg-muted/20"}`}
                      data-ocid={`leader-row-${u.id.toString()}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                          <span className="text-xs font-bold text-accent">
                            {u.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium text-sm text-foreground">
                          {u.name}
                        </span>
                      </div>
                      <Badge className="text-xs bg-accent/10 text-accent border-accent/20 hover:bg-accent/20">
                        Projectleider
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

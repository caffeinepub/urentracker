import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ClipboardList,
  LayoutDashboard,
  LogIn,
  Shield,
  UserPlus,
} from "lucide-react";
import { useEffect } from "react";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/useAuth";

const FEATURES = [
  {
    icon: <ClipboardList className="h-6 w-6" />,
    title: "Weekstaten Invullen",
    desc: "Vul per dag uw werkadres, uren en bijzonderheden in. Twee rijen per dag voor meerdere projecten.",
  },
  {
    icon: <LayoutDashboard className="h-6 w-6" />,
    title: "Overzicht Projectleider",
    desc: "Bekijk alle ingediende urenstaten per week. Corrigeer indien nodig met volledige audittrail.",
  },
  {
    icon: <UserPlus className="h-6 w-6" />,
    title: "Werknemers Uitnodigen",
    desc: "Nodig werknemers uit via een persoonlijke inloglink. Naam wordt automatisch ingevuld.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Ontvang inloglink",
    desc: "De projectleider stuurt u een persoonlijke link. Klik erop om uw account aan te maken.",
  },
  {
    step: "2",
    title: "Vul uw uren in",
    desc: "Registreer dagelijks uw werkadres, uren, reiskilometers en eventueel verlof.",
  },
  {
    step: "3",
    title: "Dien in op vrijdag",
    desc: "Dien uw urenstaat in voor vrijdag 17:00. Na indiening is de urenstaat definitief.",
  },
];

export default function HomePage() {
  const {
    isAuthenticated,
    isProjectLeader,
    isEmployee,
    isInitializing,
    login,
  } = useAuth();
  const navigate = useNavigate();

  // Redirect authenticated users to the right page
  useEffect(() => {
    if (!isInitializing && isAuthenticated) {
      if (isProjectLeader) {
        navigate({ to: "/dashboard" });
      } else if (isEmployee) {
        navigate({ to: "/urenstaat" });
      }
    }
  }, [isAuthenticated, isProjectLeader, isEmployee, isInitializing, navigate]);

  return (
    <Layout>
      <div className="flex-1 flex flex-col">
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-4 py-1.5 mb-6">
              <Shield className="h-3.5 w-3.5" />
              <span className="text-xs font-medium">
                PMA Schilders Vriezenveen
              </span>
            </div>
            <h1 className="font-display text-5xl font-bold mb-4 tracking-tight">
              UrenTracker
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Registreer uw werkuren, reiskilometers en verlof eenvoudig per
              week. Veilig, overzichtelijk en altijd toegankelijk.
            </p>

            {isAuthenticated ? (
              <div className="flex flex-wrap justify-center gap-3">
                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  data-ocid="hero-cta-urenstaat"
                >
                  <Link to="/urenstaat">
                    <ClipboardList className="h-4 w-4 mr-2" />
                    Mijn Urenstaat
                  </Link>
                </Button>
                {isProjectLeader && (
                  <Button
                    asChild
                    size="lg"
                    className="bg-primary-foreground/15 hover:bg-primary-foreground/25 border border-primary-foreground/30 text-primary-foreground transition-smooth"
                    data-ocid="hero-cta-dashboard"
                  >
                    <Link to="/dashboard">
                      <LayoutDashboard className="h-4 w-4 mr-2" />
                      Dashboard
                    </Link>
                  </Button>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={login}
                  className="gap-2 px-8"
                  data-ocid="hero-cta-login"
                >
                  <LogIn className="h-4 w-4" />
                  Inloggen met Internet Identity
                </Button>
                <p className="text-xs text-primary-foreground/60">
                  Nog geen account? Vraag uw projectleider om een inloglink.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Features */}
        <section className="bg-background py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display font-bold text-2xl text-foreground text-center mb-10">
              Alles wat u nodig heeft
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-smooth"
                >
                  <div className="text-accent mb-3 p-2 bg-accent/10 rounded-lg w-fit">
                    {f.icon}
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-muted/40 py-16 px-4 border-t border-border">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-bold text-2xl text-foreground text-center mb-10">
              Hoe het werkt
            </h2>
            <div className="grid sm:grid-cols-3 gap-8">
              {HOW_IT_WORKS.map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground font-display font-bold text-lg flex items-center justify-center mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA bottom */}
        {!isAuthenticated && (
          <section className="bg-card border-t border-border py-12 px-4">
            <div className="max-w-xl mx-auto text-center">
              <h2 className="font-display font-bold text-xl text-foreground mb-3">
                Klaar om te beginnen?
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                Log in met Internet Identity om uw urenstaat bij te houden.
              </p>
              <Button
                size="lg"
                onClick={login}
                className="gap-2"
                data-ocid="bottom-cta-login"
              >
                <LogIn className="h-4 w-4" />
                Inloggen met Internet Identity
              </Button>
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}

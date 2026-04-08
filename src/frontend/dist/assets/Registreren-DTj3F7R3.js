import { u as useNavigate, b as useSearch, r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-P5vys335.js";
import { c as createLucideIcon, u as useAuth, L as Layout, B as Button, a as LogIn, R as Role } from "./Layout-C35LtcMI.js";
import { I as Input, u as ue } from "./index-D_C9ss-F.js";
import { L as Label } from "./label-BT5k46Md.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function RegistrerenPage() {
  const {
    isAuthenticated,
    isInitializing,
    user,
    registerUser,
    isRegistering,
    login,
    loginStatus
  } = useAuth();
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const inviteNaam = ((search == null ? void 0 : search.naam) ?? "").trim();
  const hasInviteNaam = inviteNaam.length > 0;
  const [naam, setNaam] = reactExports.useState(inviteNaam);
  reactExports.useEffect(() => {
    if (inviteNaam) setNaam(inviteNaam);
  }, [inviteNaam]);
  reactExports.useEffect(() => {
    if (user) {
      navigate({ to: "/urenstaat" });
    }
  }, [user, navigate]);
  if (isInitializing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md w-full space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-14 rounded-full mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-64 mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" })
    ] }) }) });
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center px-4 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl p-10 max-w-sm w-full text-center shadow-sm",
        "data-ocid": "registreren-login-prompt",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/logo.png",
              alt: "PMA Schilders Vriezenveen",
              className: "h-12 w-auto object-contain"
            }
          ) }),
          hasInviteNaam && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/10 border border-accent/20 rounded-lg px-4 py-3 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
              "Welkom, ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: inviteNaam }),
              "!"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Log eerst in om uw account aan te maken." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground mb-3", children: "Inloggen vereist" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 text-sm leading-relaxed", children: "Log in met Internet Identity om uw UrenTracker-account aan te maken." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: login,
              className: "w-full gap-2",
              size: "lg",
              disabled: loginStatus === "logging-in",
              "data-ocid": "registreren-login-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-4 w-4" }),
                loginStatus === "logging-in" ? "Bezig met inloggen..." : "Inloggen met Internet Identity"
              ]
            }
          )
        ]
      }
    ) }) });
  }
  async function handleRegister(e) {
    e.preventDefault();
    if (!naam.trim()) {
      ue.error("Vul uw naam in");
      return;
    }
    try {
      await registerUser({ name: naam.trim(), role: Role.employee });
      ue.success("Account aangemaakt! Welkom bij UrenTracker.");
      navigate({ to: "/urenstaat" });
    } catch {
      ue.error("Registratie mislukt. Probeer het opnieuw.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-xl p-8 max-w-md w-full shadow-sm",
      "data-ocid": "register-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/logo.png",
              alt: "PMA Schilders Vriezenveen",
              className: "h-12 w-auto object-contain mx-auto mb-4"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Account aanmaken" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2 leading-relaxed", children: hasInviteNaam ? "Uw naam is al ingevuld via de inloglink." : "Vul uw naam in om uw UrenTracker-account aan te maken." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleRegister, className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "naam", className: "text-sm font-medium", children: "Uw naam" }),
            hasInviteNaam ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 px-3 py-2 bg-muted/60 border border-border rounded-md",
                  "data-ocid": "register-naam-readonly",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-muted-foreground shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground flex-1", children: naam }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 text-accent shrink-0" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Naam ingevuld via uw persoonlijke inloglink." })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "naam",
                type: "text",
                value: naam,
                onChange: (e) => setNaam(e.target.value),
                placeholder: "Bijv. Jan Jansen",
                required: true,
                className: "mt-1",
                "data-ocid": "register-naam-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Rol" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 px-3 py-2 bg-muted/60 border border-border rounded-md text-sm text-muted-foreground", children: "Werknemer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Neem contact op met uw projectleider om de rol te wijzigen." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              className: "w-full",
              size: "lg",
              disabled: isRegistering || !naam.trim(),
              "data-ocid": "btn-register",
              children: isRegistering ? "Bezig met aanmaken..." : "Account aanmaken"
            }
          )
        ] })
      ]
    }
  ) }) });
}
export {
  RegistrerenPage as default
};

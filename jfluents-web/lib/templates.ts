import type { JsonValue } from "./types";

export interface JsonTemplate {
  id: string;
  label: string;
  description: string;
  data: JsonValue;
}

export const JSON_TEMPLATES: JsonTemplate[] = [
  {
    id: "ecommerce",
    label: "E-commerce Config",
    description: "Store settings, catalog, and checkout options",
    data: {
      store: {
        name: "jfluents Market",
        currency: "USD",
        taxRate: 0.0825,
        isLive: true,
      },
      catalog: {
        categories: ["Electronics", "Books", "Home"],
        featuredProduct: {
          sku: "SKU-1001",
          title: "Wireless Headphones",
          price: 149.99,
          inStock: true,
        },
      },
      checkout: {
        allowGuestCheckout: true,
        shippingMethods: ["Standard", "Express", "Pickup"],
        paymentProviders: {
          stripe: { enabled: true, publishableKey: "pk_test_..." },
          paypal: { enabled: false, clientId: null },
        },
      },
    },
  },
  {
    id: "user-profile",
    label: "User Profile",
    description: "Account details, preferences, and notifications",
    data: {
      user: {
        id: "usr_8f3a2b",
        email: "example@example.com",
        displayName: "Edvard Hovhannisyan",
        isVerified: true,
        role: "editor",
      },
      preferences: {
        theme: "light",
        language: "en-US",
        timezone: "America/New_York",
        newsletter: false,
      },
      notifications: {
        channels: ["email", "push"],
        quietHours: {
          enabled: true,
          start: "22:00",
          end: "07:00",
        },
      },
      metadata: {
        lastLogin: "2026-06-24T18:30:00Z",
        loginCount: 42,
      },
    },
  },
  {
    id: "api-settings",
    label: "API Settings",
    description: "Endpoints, rate limits, and security configuration",
    data: {
      api: {
        name: "jfluents Public API",
        version: "v1",
        baseUrl: "https://api.jfluents.dev",
        isPublic: true,
      },
      rateLimit: {
        requestsPerMinute: 120,
        burst: 30,
        enabled: true,
      },
      security: {
        requireApiKey: true,
        allowedOrigins: ["https://app.jfluents.dev", "http://localhost:3000"],
        cors: {
          credentials: true,
          maxAge: 3600,
        },
      },
      webhooks: [
        {
          event: "schema.updated",
          url: "https://hooks.example.com/schema",
          active: true,
        },
        {
          event: "export.completed",
          url: "https://hooks.example.com/export",
          active: false,
        },
      ],
    },
  },
  {
    id: "form-controls",
    label: "Advanced Controls ($ui)",
    description: "Full Fluent UI control palette via $ui directives",
    data: {
      inputs: {
        name: {
          $ui: "input",
          value: "Edvard Hovhannisyan",
          label: "Display name",
        },
        email: {
          $ui: "email",
          value: "example@example.com",
          placeholder: "Work email",
          label: "Email",
        },
        search: {
          $ui: "search",
          value: "",
          placeholder: "Search team members",
          label: "Search",
        },
        phone: { $ui: "tel", value: "+1 555 0100", label: "Phone" },
        website: { $ui: "url", value: "https://example.com", label: "Website" },
        password: { $ui: "password", value: "", label: "Password" },
        bio: {
          $ui: "textarea",
          value:
            "Software engineer focused on accessible Fluent UI experiences.",
          placeholder: "Short bio",
          label: "Bio",
        },
      },
      choices: {
        role: {
          $ui: "dropdown",
          value: "editor",
          options: ["viewer", "editor", "admin"],
          label: "Role",
        },
        theme: {
          $ui: "radio",
          value: "light",
          options: ["light", "dark", "system"],
          label: "Theme",
        },
        framework: {
          $ui: "combobox",
          value: "React",
          options: ["React", "Vue", "Angular", "Svelte"],
          label: "Preferred framework",
        },
        tier: {
          $ui: "select",
          value: "pro",
          options: ["free", "pro", "enterprise"],
          label: "Plan tier",
        },
      },
      numbers: {
        volume: {
          $ui: "slider",
          value: 65,
          min: 0,
          max: 100,
          step: 5,
          label: "Notification volume",
        },
        seats: {
          $ui: "spinbutton",
          value: 10,
          min: 1,
          max: 100,
          step: 1,
          label: "Seat count",
        },
        score: { $ui: "rating", value: 4, max: 5, label: "Satisfaction" },
        completion: {
          $ui: "progress",
          value: 72,
          max: 100,
          color: "success",
          label: "Onboarding progress",
        },
      },
      toggles: {
        newsletter: {
          $ui: "checkbox",
          value: true,
          label: "Subscribe to product updates",
        },
        active: {
          $ui: "switch",
          value: true,
          label: "Account active",
        },
      },
      dates: {
        launchDate: { $ui: "date", value: "2026-06-25", label: "Launch date" },
        standup: { $ui: "time", value: "09:30", label: "Daily standup" },
        eventAt: {
          $ui: "datetime",
          value: "2026-06-25T14:30",
          label: "Event start",
        },
      },
      colors: {
        accent: {
          $ui: "color",
          value: "#10b981",
          label: "Accent (native picker)",
        },
        brand: {
          $ui: "swatch",
          value: "#0078d4",
          options: ["#10b981", "#0078d4", "#d13438", "#8764b8"],
          label: "Brand swatch",
        },
        themeColor: {
          $ui: "colorpicker",
          value: "#10b981",
          label: "Theme color (full picker)",
        },
      },
      collections: {
        skills: {
          $ui: "tagpicker",
          value: ["React", "TypeScript"],
          options: ["React", "Vue", "TypeScript", "Python", "Fluent UI"],
          label: "Skills",
        },
        labels: {
          $ui: "tags",
          value: ["draft", "needs-review"],
          placeholder: "Add label",
          label: "Labels",
        },
      },
      display: {
        status: {
          $ui: "badge",
          value: "Active",
          color: "success",
          label: "Status",
        },
        owner: {
          $ui: "avatar",
          value: "Edvard Hovhannisyan",
          size: "large",
          label: "Owner",
        },
        assignee: {
          $ui: "persona",
          value: {
            name: "Edvard Hovhannisyan",
            secondaryText: "Software Engineer",
            presence: "available",
          },
          label: "Assignee",
        },
        summary: {
          $ui: "text",
          value:
            "This workspace uses Fluent UI v9 components generated from JSON.",
          weight: "semibold",
          label: "Summary",
        },
        plan: {
          $ui: "infolabel",
          value: "Enterprise",
          label: "Plan",
          info: "Includes SSO, audit logs, and priority support.",
        },
      },
    },
  },
  {
    id: "layout-controls",
    label: "Layout & Navigation ($ui)",
    description:
      "Tabs, nav, tables, dialogs, and other layout Fluent UI components",
    data: {
      navigation: {
        sectionNav: {
          $ui: "nav",
          value: "dashboard",
          label: "Section navigation",
          items: [
            { value: "dashboard", label: "Dashboard" },
            { value: "projects", label: "Projects" },
            { value: "settings", label: "Settings" },
          ],
        },
        trail: {
          $ui: "breadcrumb",
          value: "settings",
          label: "Breadcrumb",
          items: [
            { value: "home", label: "Home" },
            { value: "workspace", label: "Workspace" },
            { value: "settings", label: "Settings" },
          ],
        },
        workspaceTabs: {
          $ui: "tabs",
          value: "general",
          label: "Workspace tabs",
          items: [
            {
              value: "general",
              label: "General",
              content: {
                workspaceName: {
                  $ui: "input",
                  value: "jfluents",
                  label: "Workspace name",
                },
                visibility: {
                  $ui: "switch",
                  value: true,
                  label: "Public workspace",
                },
              },
            },
            {
              value: "members",
              label: "Members",
              content: {
                inviteEmail: {
                  $ui: "email",
                  value: "teammate@example.com",
                  label: "Invite by email",
                },
              },
            },
          ],
        },
      },
      actions: {
        primaryAction: {
          $ui: "button",
          value: 0,
          label: "Deploy",
        },
        saveMenu: {
          $ui: "splitbutton",
          value: "Save",
          label: "Save",
          options: ["Save", "Save as draft", "Save and close"],
        },
        overflowMenu: {
          $ui: "menu",
          value: "Export",
          triggerLabel: "More actions",
          items: ["Export", "Duplicate", "Archive"],
          label: "Actions menu",
        },
        formatBar: {
          $ui: "toolbar",
          value: "bold",
          label: "Formatting toolbar",
          items: [
            { value: "bold", label: "Bold" },
            { value: "italic", label: "Italic" },
            { value: "underline", label: "Underline" },
          ],
        },
        docsLink: {
          $ui: "link",
          value: "https://react.fluentui.dev/",
          label: "Fluent UI docs",
        },
      },
      dataViews: {
        usersTable: {
          $ui: "table",
          label: "Users table",
          columns: ["Name", "Role", "Status"],
          rows: [
            ["Edvard Hovhannisyan", "Editor", "Active"],
            ["Sam Chen", "Viewer", "Invited"],
            ["Jordan Lee", "Admin", "Active"],
          ],
        },
        projectsGrid: {
          $ui: "datagrid",
          value: ["0"],
          label: "Projects grid",
          columns: [
            { key: "name", label: "Project" },
            { key: "owner", label: "Owner" },
            { key: "status", label: "Status" },
          ],
          items: [
            { name: "Website refresh", owner: "Edvard", status: "In progress" },
            { name: "Mobile app", owner: "Sam", status: "Planning" },
            { name: "API gateway", owner: "Jordan", status: "Done" },
          ],
        },
        fileTree: {
          $ui: "tree",
          value: "readme",
          openItems: ["src", "components"],
          label: "Project tree",
          items: [
            {
              value: "src",
              label: "src",
              children: [
                {
                  value: "components",
                  label: "components",
                  children: [{ value: "App.tsx", label: "App.tsx" }],
                },
              ],
            },
            { value: "readme", label: "README.md" },
          ],
        },
      },
      overlays: {
        confirmDialog: {
          $ui: "dialog",
          value: false,
          title: "Delete project?",
          body: "This action cannot be undone.",
          triggerLabel: "Delete project",
          confirmLabel: "Confirm",
          label: "Confirmation dialog",
        },
        detailsDrawer: {
          $ui: "drawer",
          value: false,
          title: "Activity log",
          body: "3 deployments in the last 24 hours.",
          triggerLabel: "View activity",
          label: "Side drawer",
        },
        notifyToast: {
          $ui: "toast",
          value: "",
          title: "Saved",
          body: "Your workspace settings were updated.",
          intent: "success",
          triggerLabel: "Show notification",
          label: "Toast",
        },
      },
      chrome: {
        sectionDivider: {
          $ui: "divider",
          value: null,
          label: "Section divider",
        },
        banner: {
          $ui: "messagebar",
          value: "Maintenance scheduled tonight at 11 PM UTC.",
          intent: "warning",
          label: "Banner",
        },
        loadingPlaceholder: {
          $ui: "skeleton",
          value: null,
          rows: 4,
          label: "Loading skeleton",
        },
      },
    },
  },
];

export const DEFAULT_TEMPLATE = JSON_TEMPLATES[0];

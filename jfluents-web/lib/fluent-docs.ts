import type { UiControlType } from "./types";

export interface FluentDocLink {
  label: string;
  href: string;
  description?: string;
}

export const FLUENT_UI_GALLERY: FluentDocLink = {
  label: "Fluent UI React v9 Gallery",
  href: "https://react.fluentui.dev/",
  description: "Browse all components, props, and live examples",
};

export const FLUENT_UI_REPO: FluentDocLink = {
  label: "Fluent UI on GitHub",
  href: "https://github.com/microsoft/fluentui",
  description: "Source, issues, and contribution guide",
};

export const FLUENT_UI_GETTING_STARTED: FluentDocLink = {
  label: "Getting Started",
  href: "https://react.fluentui.dev/?path=/docs/concepts-introduction--docs",
  description: "Concepts, theming, and composition",
};

export const FLUENT_UI_DOC_LINKS: FluentDocLink[] = [
  FLUENT_UI_GALLERY,
  FLUENT_UI_GETTING_STARTED,
  FLUENT_UI_REPO,
];

export interface UiCheatSheetEntry {
  control: UiControlType;
  fluentComponent: string;
  docHref: string;
  example: string;
}

export const UI_CHEAT_SHEET: UiCheatSheetEntry[] = [
  {
    control: "input",
    fluentComponent: "Input",
    docHref: "https://react.fluentui.dev/?path=/docs/components-input--docs",
    example:
      '{ "$ui": "input", "value": "Hello", "placeholder": "Enter text" }',
  },
  {
    control: "textarea",
    fluentComponent: "Textarea",
    docHref: "https://react.fluentui.dev/?path=/docs/components-textarea--docs",
    example:
      '{ "$ui": "textarea", "value": "Long text...", "placeholder": "Enter details" }',
  },
  {
    control: "search",
    fluentComponent: "SearchBox",
    docHref:
      "https://react.fluentui.dev/?path=/docs/components-searchbox--docs",
    example:
      '{ "$ui": "search", "value": "", "placeholder": "Search products" }',
  },
  {
    control: "email",
    fluentComponent: "Input (type=email)",
    docHref: "https://react.fluentui.dev/?path=/docs/components-input--docs",
    example:
      '{ "$ui": "email", "value": "user@example.com", "placeholder": "Email address" }',
  },
  {
    control: "password",
    fluentComponent: "Input (type=password)",
    docHref: "https://react.fluentui.dev/?path=/docs/components-input--docs",
    example: '{ "$ui": "password", "value": "", "placeholder": "Password" }',
  },
  {
    control: "url",
    fluentComponent: "Input (type=url)",
    docHref: "https://react.fluentui.dev/?path=/docs/components-input--docs",
    example: '{ "$ui": "url", "value": "https://example.com" }',
  },
  {
    control: "tel",
    fluentComponent: "Input (type=tel)",
    docHref: "https://react.fluentui.dev/?path=/docs/components-input--docs",
    example: '{ "$ui": "tel", "value": "+1 555 0100" }',
  },
  {
    control: "date",
    fluentComponent: "Input (type=date)",
    docHref: "https://react.fluentui.dev/?path=/docs/components-input--docs",
    example: '{ "$ui": "date", "value": "2026-06-25" }',
  },
  {
    control: "time",
    fluentComponent: "Input (type=time)",
    docHref: "https://react.fluentui.dev/?path=/docs/components-input--docs",
    example: '{ "$ui": "time", "value": "14:30" }',
  },
  {
    control: "datetime",
    fluentComponent: "Input (type=datetime-local)",
    docHref: "https://react.fluentui.dev/?path=/docs/components-input--docs",
    example: '{ "$ui": "datetime", "value": "2026-06-25T14:30" }',
  },
  {
    control: "number",
    fluentComponent: "Input (type=number)",
    docHref: "https://react.fluentui.dev/?path=/docs/components-input--docs",
    example:
      '{ "$ui": "number", "value": 42, "min": 0, "max": 100, "step": 1 }',
  },
  {
    control: "spinbutton",
    fluentComponent: "SpinButton",
    docHref:
      "https://react.fluentui.dev/?path=/docs/components-spinbutton--docs",
    example:
      '{ "$ui": "spinbutton", "value": 10, "min": 0, "max": 100, "step": 1 }',
  },
  {
    control: "switch",
    fluentComponent: "Switch",
    docHref: "https://react.fluentui.dev/?path=/docs/components-switch--docs",
    example:
      '{ "$ui": "switch", "value": true, "label": "Enable notifications" }',
  },
  {
    control: "checkbox",
    fluentComponent: "Checkbox",
    docHref: "https://react.fluentui.dev/?path=/docs/components-checkbox--docs",
    example:
      '{ "$ui": "checkbox", "value": true, "label": "Subscribe to newsletter" }',
  },
  {
    control: "select",
    fluentComponent: "Select",
    docHref: "https://react.fluentui.dev/?path=/docs/components-select--docs",
    example:
      '{ "$ui": "select", "value": "editor", "options": ["viewer", "editor", "admin"] }',
  },
  {
    control: "dropdown",
    fluentComponent: "Dropdown",
    docHref: "https://react.fluentui.dev/?path=/docs/components-dropdown--docs",
    example:
      '{ "$ui": "dropdown", "value": "editor", "options": ["viewer", "editor", "admin"] }',
  },
  {
    control: "combobox",
    fluentComponent: "Combobox",
    docHref: "https://react.fluentui.dev/?path=/docs/components-combobox--docs",
    example:
      '{ "$ui": "combobox", "value": "React", "options": ["React", "Vue", "Angular"] }',
  },
  {
    control: "radio",
    fluentComponent: "RadioGroup",
    docHref: "https://react.fluentui.dev/?path=/docs/components-radio--docs",
    example:
      '{ "$ui": "radio", "value": "light", "options": ["light", "dark", "system"] }',
  },
  {
    control: "slider",
    fluentComponent: "Slider",
    docHref: "https://react.fluentui.dev/?path=/docs/components-slider--docs",
    example:
      '{ "$ui": "slider", "value": 50, "min": 0, "max": 100, "step": 1 }',
  },
  {
    control: "rating",
    fluentComponent: "Rating",
    docHref: "https://react.fluentui.dev/?path=/docs/components-rating--docs",
    example: '{ "$ui": "rating", "value": 4, "max": 5 }',
  },
  {
    control: "color",
    fluentComponent: "Input (type=color) + hex",
    docHref: "https://react.fluentui.dev/?path=/docs/components-input--docs",
    example: '{ "$ui": "color", "value": "#10b981" }',
  },
  {
    control: "colorpicker",
    fluentComponent: "ColorPicker",
    docHref:
      "https://react.fluentui.dev/?path=/docs/components-colorpicker--docs",
    example: '{ "$ui": "colorpicker", "value": "#10b981" }',
  },
  {
    control: "swatch",
    fluentComponent: "SwatchPicker",
    docHref:
      "https://react.fluentui.dev/?path=/docs/components-swatchpicker--docs",
    example:
      '{ "$ui": "swatch", "value": "#10b981", "options": ["#10b981", "#0078d4", "#d13438"] }',
  },
  {
    control: "tagpicker",
    fluentComponent: "TagPicker",
    docHref:
      "https://react.fluentui.dev/?path=/docs/components-tagpicker--docs",
    example:
      '{ "$ui": "tagpicker", "value": ["React", "TypeScript"], "options": ["React", "Vue", "TypeScript"] }',
  },
  {
    control: "tags",
    fluentComponent: "TagGroup",
    docHref: "https://react.fluentui.dev/?path=/docs/components-tag--docs",
    example:
      '{ "$ui": "tags", "value": ["draft", "review"], "placeholder": "Add tag" }',
  },
  {
    control: "badge",
    fluentComponent: "Badge",
    docHref: "https://react.fluentui.dev/?path=/docs/components-badge--docs",
    example:
      '{ "$ui": "badge", "value": "Active", "color": "success", "appearance": "filled" }',
  },
  {
    control: "avatar",
    fluentComponent: "Avatar",
    docHref: "https://react.fluentui.dev/?path=/docs/components-avatar--docs",
    example:
      '{ "$ui": "avatar", "value": "Edvard Hovhannisyan", "size": "medium" }',
  },
  {
    control: "persona",
    fluentComponent: "Persona",
    docHref: "https://react.fluentui.dev/?path=/docs/components-persona--docs",
    example:
      '{ "$ui": "persona", "value": { "name": "Edvard Hovhannisyan", "secondaryText": "Editor", "presence": "available" } }',
  },
  {
    control: "text",
    fluentComponent: "Text",
    docHref: "https://react.fluentui.dev/?path=/docs/components-text--docs",
    example:
      '{ "$ui": "text", "value": "Read-only summary text", "weight": "semibold" }',
  },
  {
    control: "progress",
    fluentComponent: "ProgressBar",
    docHref:
      "https://react.fluentui.dev/?path=/docs/components-progressbar--docs",
    example: '{ "$ui": "progress", "value": 72, "max": 100, "color": "brand" }',
  },
  {
    control: "infolabel",
    fluentComponent: "InfoLabel",
    docHref:
      "https://react.fluentui.dev/?path=/docs/components-infolabel--docs",
    example:
      '{ "$ui": "infolabel", "value": "Enterprise", "label": "Plan", "info": "Includes SSO and audit logs" }',
  },
  {
    control: "tabs",
    fluentComponent: "TabList",
    docHref: "https://react.fluentui.dev/?path=/docs/components-tablist--docs",
    example:
      '{ "$ui": "tabs", "value": "general", "items": [{ "value": "general", "label": "General", "content": {} }] }',
  },
  {
    control: "nav",
    fluentComponent: "Nav",
    docHref: "https://react.fluentui.dev/?path=/docs/components-nav--docs",
    example:
      '{ "$ui": "nav", "value": "home", "items": [{ "value": "home", "label": "Home" }] }',
  },
  {
    control: "breadcrumb",
    fluentComponent: "Breadcrumb",
    docHref:
      "https://react.fluentui.dev/?path=/docs/components-breadcrumb--docs",
    example:
      '{ "$ui": "breadcrumb", "value": "settings", "items": ["Home", "Settings"] }',
  },
  {
    control: "menu",
    fluentComponent: "Menu",
    docHref: "https://react.fluentui.dev/?path=/docs/components-menu--docs",
    example:
      '{ "$ui": "menu", "value": "Edit", "triggerLabel": "Actions", "items": ["Edit", "Delete"] }',
  },
  {
    control: "toolbar",
    fluentComponent: "Toolbar",
    docHref: "https://react.fluentui.dev/?path=/docs/components-toolbar--docs",
    example:
      '{ "$ui": "toolbar", "value": "bold", "items": [{ "value": "bold", "label": "Bold" }] }',
  },
  {
    control: "button",
    fluentComponent: "Button",
    docHref: "https://react.fluentui.dev/?path=/docs/components-button--docs",
    example: '{ "$ui": "button", "value": 0, "label": "Click me" }',
  },
  {
    control: "splitbutton",
    fluentComponent: "SplitButton",
    docHref:
      "https://react.fluentui.dev/?path=/docs/components-splitbutton--docs",
    example:
      '{ "$ui": "splitbutton", "value": "Save", "label": "Save", "options": ["Save", "Save as draft"] }',
  },
  {
    control: "link",
    fluentComponent: "Link",
    docHref: "https://react.fluentui.dev/?path=/docs/components-link--docs",
    example:
      '{ "$ui": "link", "value": "https://example.com", "label": "Documentation" }',
  },
  {
    control: "divider",
    fluentComponent: "Divider",
    docHref: "https://react.fluentui.dev/?path=/docs/components-divider--docs",
    example: '{ "$ui": "divider", "value": null }',
  },
  {
    control: "messagebar",
    fluentComponent: "MessageBar",
    docHref:
      "https://react.fluentui.dev/?path=/docs/components-messagebar--docs",
    example:
      '{ "$ui": "messagebar", "value": "Something went wrong", "intent": "error" }',
  },
  {
    control: "table",
    fluentComponent: "Table",
    docHref: "https://react.fluentui.dev/?path=/docs/components-table--docs",
    example:
      '{ "$ui": "table", "columns": ["Name", "Role"], "rows": [["Alex", "Editor"]] }',
  },
  {
    control: "datagrid",
    fluentComponent: "DataGrid",
    docHref: "https://react.fluentui.dev/?path=/docs/components-datagrid--docs",
    example:
      '{ "$ui": "datagrid", "value": ["0"], "columns": [{ "key": "name", "label": "Name" }], "items": [{ "name": "Alex" }] }',
  },
  {
    control: "tree",
    fluentComponent: "Tree",
    docHref: "https://react.fluentui.dev/?path=/docs/components-tree--docs",
    example:
      '{ "$ui": "tree", "value": "readme", "items": [{ "value": "src", "label": "src", "children": [] }] }',
  },
  {
    control: "dialog",
    fluentComponent: "Dialog",
    docHref: "https://react.fluentui.dev/?path=/docs/components-dialog--docs",
    example:
      '{ "$ui": "dialog", "value": false, "title": "Confirm", "body": "Are you sure?", "triggerLabel": "Open" }',
  },
  {
    control: "drawer",
    fluentComponent: "Drawer",
    docHref: "https://react.fluentui.dev/?path=/docs/components-drawer--docs",
    example:
      '{ "$ui": "drawer", "value": false, "title": "Details", "body": "More info", "triggerLabel": "Open drawer" }',
  },
  {
    control: "toast",
    fluentComponent: "Toast + Toaster",
    docHref: "https://react.fluentui.dev/?path=/docs/components-toast--docs",
    example:
      '{ "$ui": "toast", "title": "Saved", "body": "Changes saved.", "intent": "success", "triggerLabel": "Notify" }',
  },
  {
    control: "skeleton",
    fluentComponent: "Skeleton",
    docHref: "https://react.fluentui.dev/?path=/docs/components-skeleton--docs",
    example: '{ "$ui": "skeleton", "value": null, "rows": 3 }',
  },
];

export function getDocLinkForControl(
  control: UiControlType,
): string | undefined {
  return UI_CHEAT_SHEET.find((entry) => entry.control === control)?.docHref;
}

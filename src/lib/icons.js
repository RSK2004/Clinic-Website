// Small helpers shared by all sections.

// Icons are imported from the "lucide" package. Vite treeshakes the bundle
// so only the icons we import here are included in the final build.
import {
  Ear,
  Activity,
  Heart,
  Brain,
  Menu,
  X,
  Phone,
  MessageCircle,
  CalendarCheck,
  ShieldCheck,
  Clock,
  Stethoscope,
  Sparkles,
  ShieldPlus,
  Syringe,
  Smile,
  Baby,
  Microscope,
  HeartHandshake,
  ClipboardList,
  Users,
  MapPin,
  Star,
  ExternalLink,
} from "lucide";

const ICONS = {
  ear: Ear,
  activity: Activity,
  menu: Menu,
  x: X,
  heart: Heart,
  brain: Brain,
  phone: Phone,
  "message-circle": MessageCircle,
  "calendar-check": CalendarCheck,
  "shield-check": ShieldCheck,
  clock: Clock,
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  "shield-plus": ShieldPlus,
  syringe: Syringe,
  smile: Smile,
  baby: Baby,
  microscope: Microscope,
  "heart-handshake": HeartHandshake,
  "clipboard-list": ClipboardList,
  users: Users,
  "map-pin": MapPin,
  star: Star,
  "external-link": ExternalLink,
};

// Turns a Lucide icon node into an inline <svg> string with the classes and
// aria attributes we pass in. Unknown names fall back to an empty span.
export function icon(name, classes = "h-5 w-5", extra = "") {
  const node = ICONS[name];
  if (!node) {
    return `<span class="${classes}" aria-hidden="true"></span>`;
  }
  const [tag, attrs, children] = node;
  const base = { ...attrs };
  // Remove fixed dimensions so Tailwind classes can control size.
  delete base.width;
  delete base.height;

  const attrText = Object.entries(base)
    .map(([key, value]) => `${key}="${value}"`)
    .join(" ");

  const inner = children ? children.map(toHtml).join("") : "";
  return `<${tag} ${attrText} class="${classes}" ${extra}>${inner}</${tag}>`;
}

// Recursively converts Lucide's child nodes into HTML.
function toHtml(child) {
  if (!Array.isArray(child)) return child;
  const [tag, attrs, kids] = child;
  const attrText = Object.entries(attrs)
    .map(([key, value]) => `${key}="${value}"`)
    .join(" ");
  const inner = Array.isArray(kids) ? kids.map(toHtml).join("") : "";
  return `<${tag} ${attrText}>${inner}</${tag}>`;
}

// Escapes text before it is placed inside an HTML string.
export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}


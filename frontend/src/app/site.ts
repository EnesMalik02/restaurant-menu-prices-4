import type { Locale } from "@/lib/i18n";

export const site: {
  name: string;
  locale: Locale;
  takesOrders: boolean;
  stack: readonly string[];
} = {
  name: "Olive & Ember",
  locale: "en",
  takesOrders: false,
  stack: ["React + TypeScript", "Node.js + Express"],
};

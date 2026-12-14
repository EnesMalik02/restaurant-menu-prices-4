import { ADMIN_PATH } from "@/features/admin";
import { LegalPage, legalSlugFromPath } from "@/features/legal";
import { routeRest, usePathname } from "@/lib/navigation";
import { AdminPage } from "./admin-page";
import { HomePage } from "./home-page";
import { MenuPage } from "./menu-page";
import { StoryPage } from "./story-page";
import { VisitPage } from "./visit-page";

export function AppRoutes() {
  const pathname = usePathname();
  if (routeRest(pathname, ADMIN_PATH) !== undefined) return <AdminPage />;
  const legalSlug = legalSlugFromPath(pathname);
  if (legalSlug) return <LegalPage slug={legalSlug} />;
  const path = pathname.replace(/\/+$/, "");
  if (path === "/menu") return <MenuPage />;
  if (path === "/story") return <StoryPage />;
  if (path === "/visit") return <VisitPage />;
  return <HomePage />;
}

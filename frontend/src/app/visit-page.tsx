import { AppShell } from "@/components/layout/app-shell";
import { HoursList } from "@/components/site/hours-list";
import { PageHeader } from "@/components/site/page-header";
import { restaurant } from "./content";

export function VisitPage() {
  const hasContact = Boolean(restaurant.phone || restaurant.address || restaurant.instagram || restaurant.email);
  const mapSrc = restaurant.address
    ? `https://www.google.com/maps?q=${encodeURIComponent(restaurant.address)}&output=embed`
    : "";
  return (
    <AppShell>
      <PageHeader title="Hours & location">
        <p>Come by for lunch, stay for the fire. Here is when we are open and how to find us.</p>
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-20 md:py-24">
        <section aria-labelledby="hours-title">
          <h2 id="hours-title" className="font-display text-4xl font-light tracking-tight">
            Opening hours
          </h2>
          <HoursList className="mt-8" />
        </section>
        <section aria-labelledby="find-title">
          <h2 id="find-title" className="font-display text-4xl font-light tracking-tight">
            Find us
          </h2>
          {hasContact ? (
            <dl className="mt-8 space-y-6">
              {restaurant.address && (
                <div>
                  <dt className="text-sm text-[#66554a]">Address</dt>
                  <dd className="font-display mt-1 text-2xl">{restaurant.address}</dd>
                </div>
              )}
              {restaurant.phone && (
                <div>
                  <dt className="text-sm text-[#66554a]">Phone</dt>
                  <dd className="mt-1 text-xl">
                    <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`tel:${restaurant.phone}`}>
                      {restaurant.phone}
                    </a>
                  </dd>
                </div>
              )}
              {restaurant.email && (
                <div>
                  <dt className="text-sm text-[#66554a]">E-mail</dt>
                  <dd className="mt-1 text-xl">
                    <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`mailto:${restaurant.email}`}>
                      {restaurant.email}
                    </a>
                  </dd>
                </div>
              )}
              {restaurant.instagram && (
                <div>
                  <dt className="text-sm text-[#66554a]">Instagram</dt>
                  <dd className="mt-1 text-xl">
                    <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={restaurant.instagram}>
                      Follow us
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          ) : (
            <p className="mt-8 max-w-sm text-lg leading-relaxed text-[#4a3a30]">
              Our address and phone number will appear here soon. The opening hours on this page are always up to date.
            </p>
          )}
          {mapSrc && (
            <iframe
              title={`Map showing ${restaurant.name}`}
              src={mapSrc}
              loading="lazy"
              className="mt-8 aspect-[4/3] w-full rounded-md border border-[#d9c9ad]"
            />
          )}
        </section>
      </div>
    </AppShell>
  );
}

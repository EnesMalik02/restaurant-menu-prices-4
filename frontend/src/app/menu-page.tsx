import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/site/page-header";
import { formatPrice, menu } from "./content";
import { photos } from "./photos";

export function MenuPage() {
  const categories = menu.filter((category) => category.dishes.length > 0);
  return (
    <AppShell>
      <PageHeader title="The menu">
        <p>Cooked over the fire and made to share. Prices are per dish.</p>
        <nav aria-label="Menu categories" className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="inline-flex min-h-11 items-center rounded-full border border-[#f6efe3]/35 px-5 text-sm transition hover:bg-white/10 active:scale-[0.97]"
            >
              {category.name}
            </a>
          ))}
        </nav>
      </PageHeader>
      <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
        {categories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-title`}
            className="grid scroll-mt-6 gap-8 border-b border-[#d9c9ad] py-14 last:border-b-0 md:grid-cols-[1fr_2fr] md:gap-16"
          >
            <div>
              <h2
                id={`${category.id}-title`}
                className="font-display text-4xl font-light leading-tight tracking-tight md:sticky md:top-8 md:text-5xl"
              >
                {category.name}
              </h2>
              {category.note && <p className="mt-3 text-[#66554a]">{category.note}</p>}
            </div>
            <ul className="space-y-9">
              {category.dishes.map((dish) => {
                const photo = dish.photoKey ? photos[dish.photoKey] : undefined;
                return (
                  <li key={dish.id} className={photo ? "grid gap-4 sm:grid-cols-[9rem_1fr]" : ""}>
                    {photo && (
                      <figure>
                        <img
                          src={photo.url}
                          alt={photo.alt}
                          loading="lazy"
                          className="aspect-[4/3] w-full rounded-md object-cover sm:aspect-square"
                        />
                        <figcaption className="mt-1 text-xs text-[#66554a]">
                          <a className="underline underline-offset-2" href={photo.pageUrl}>
                            {photo.photographer}
                          </a>
                        </figcaption>
                      </figure>
                    )}
                    <div>
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-2xl">{dish.name}</h3>
                        <span aria-hidden className="mb-1.5 min-w-6 flex-1 border-b-2 border-dotted border-[#b9a583]" />
                        <span className="font-display text-2xl tabular-nums text-[#8a3515]">
                          {formatPrice(dish.price)}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-lg leading-relaxed text-[#66554a]">{dish.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </AppShell>
  );
}

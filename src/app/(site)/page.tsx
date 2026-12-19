import Link from "next/link";
import { connection } from "next/server";
import type { CSSProperties, ReactNode } from "react";
import { Countdown } from "@/components/countdown";
import { FramePlaceholder } from "@/components/frame-placeholder";
import { CalendarIcon, ChevronIcon, HangerIcon, PinIcon } from "@/components/icons";
import { PhotoStrip } from "@/components/photo-strip";
import { Reveal } from "@/components/reveal";
import { calendarUrl, mapsUrl, site } from "@/content/site";
import { getSettings, isDayOf } from "@/lib/data";
import { getPhotosById, getSitePhotos, photoUrl } from "@/lib/photos";

const tiles = [
  { href: "/story", title: "Our story" },
  { href: "/details", title: "The day" },
  { href: "/travel", title: "Travel & stay" },
  { href: "/party", title: "Wedding party" },
  { href: "/registry", title: "Registry" },
  { href: "/photos", title: "Photos" },
];

const ceremonyTime = new Date(site.ceremonyStart).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Detroit" });

// The essentials at a glance, each one a tap away from doing something with it.
const facts = [
  { Icon: CalendarIcon, title: site.dateLabel.replace(", 2027", ""), sub: `${ceremonyTime} ceremony · Add to calendar`, href: calendarUrl },
  { Icon: PinIcon, title: site.venue.name, sub: "Lake Isabella, Michigan · Directions", href: mapsUrl() },
  { Icon: HangerIcon, title: site.dressCode.name, sub: "What to wear", href: "/details#wear" },
];

// Internal pages use the router; the calendar file and maps are plain links.
function FactLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  if (href.startsWith("/") && !href.endsWith(".ics")) return <Link href={href} className={className}>{children}</Link>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

const at = (s: number) => ({ "--at": `${s}s` }) as CSSProperties;

export default async function Home() {
  await connection();
  const settings = await getSettings();
  const [byId, library] = await Promise.all([getPhotosById(settings.heroPhotoIds), getSitePhotos()]);
  // The strip uses the photos picked in Admin first, then fills any empty
  // frames with the newest of the couple's photos.
  const picked = settings.heroPhotoIds.map((id) => byId.get(id)).filter((p) => !!p && !p.hidden);
  const stripRows = [...picked, ...library.filter((p) => !picked.some((q) => q?.id === p.id))].slice(0, 4);
  const strip = stripRows.map((p) => ({ src: photoUrl(p!.id), alt: p!.caption ?? "Jaden and Wyat" }));
  // Tiles get photos the strip isn't already showing, when there are enough.
  const spare = library.filter((p) => !stripRows.some((q) => q?.id === p.id));
  const tilePool = spare.length ? spare : library;

  return (
    <>
      {isDayOf(settings) && (
        <Link href="/today" className="print rise mt-5 block px-5 py-4 text-center" style={{ rotate: "-1deg" }}>
          <span className="block font-serif text-[1.7rem] italic leading-none text-foxglove-dark">It&rsquo;s today!</span>
          <span className="mt-1 block text-sm text-moss-soft">See what&rsquo;s happening and find your table</span>
        </Link>
      )}
      <section className="relative pt-5">
        <PhotoStrip
          animate
          photos={strip}
          className="relative mx-auto w-[11.75rem]"
          caption={
            <>
              <span className="block font-serif text-[1.85rem] leading-none text-moss">
                Jaden <span className="italic text-foxglove-dark">&amp;</span> Wyat
              </span>
              <span className="mt-1.5 block text-[0.7rem] tracking-[0.3em] text-moss-soft">05 · 22 · 2027</span>
            </>
          }
        />
      </section>

      <section className="mt-9 text-center">
        <div className="rise" style={at(3.4)}>
          <Countdown to={site.ceremonyStart} />
        </div>
        <ul className="rise mt-5 overflow-hidden rounded-2xl bg-card text-left shadow-[inset_0_0_0_1px_var(--color-lichen)]" style={at(3.55)}>
          {facts.map((f) => (
            <li key={f.title} className="border-b border-lichen last:border-b-0">
              <FactLink href={f.href} className="flex min-h-[4.25rem] items-center gap-3.5 px-4 py-3 transition-colors active:bg-paper-deep">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper-deep text-fern-dark">
                  <f.Icon />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-[1.3rem] leading-tight">{f.title}</span>
                  <span className="block text-sm text-moss-soft">{f.sub}</span>
                </span>
                <ChevronIcon className="h-4 w-4 shrink-0 text-sage" />
              </FactLink>
            </li>
          ))}
        </ul>
        <div className="rise" style={at(3.7)}>
          <Link href="/rsvp" className="btn btn-primary mt-7 w-full max-w-xs">
            RSVP
          </Link>
        </div>
      </section>

      <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-6">
        {tiles.map((t, i) => {
          const tilt = [-2, 1.5, 1, -1.5, -1, 2][i];
          return (
            <Reveal as="li" key={t.href} tilt={tilt} delay={(i % 2) * 0.08}>
              <Link href={t.href} className="print block transition-transform active:scale-[0.97]" style={{ "--tilt": `${tilt}deg` } as CSSProperties}>
                <span className="block aspect-[4/3] overflow-hidden">
                  {tilePool.length ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photoUrl(tilePool[i % tilePool.length].id, "sm")} alt="" className="h-full w-full object-cover" loading="lazy" />
                  ) : (
                    <FramePlaceholder />
                  )}
                </span>
                <span className="block pt-2.5 pb-0.5 text-center font-serif text-xl leading-tight">{t.title}</span>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </>
  );
}

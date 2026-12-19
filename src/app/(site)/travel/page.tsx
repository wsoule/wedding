import type { Metadata } from "next";
import { connection } from "next/server";
import { FramePlaceholder } from "@/components/frame-placeholder";
import { CopyCode } from "@/components/copy-code";
import { PageHeader, SectionTitle } from "@/components/page-header";
import { Print } from "@/components/print";
import { site } from "@/content/site";
import { getHotels } from "@/lib/data";
import { getPhotosById, photoUrl } from "@/lib/photos";

export const metadata: Metadata = { title: "Travel & stay" };

export default async function TravelPage() {
  await connection();
  const hotels = await getHotels();
  const photos = await getPhotosById(hotels.map((h) => h.photoId));

  return (
    <>
      <PageHeader title="Travel & stay" intro="Lake Isabella is right in the middle of Michigan's mitten." />

      <SectionTitle>Where to stay</SectionTitle>
      {hotels.length === 0 ? (
        <p className="text-center text-moss-soft">Hotel recommendations are coming soon.</p>
      ) : (
        // One hotel fills the width; more than one scroll sideways, each card
        // peeking past the edge so it's clear there are more.
        <ul className={hotels.length > 1 ? "-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none]" : ""}>
          {hotels.map((h) => {
            const photo = h.photoId ? photos.get(h.photoId) : undefined;
            return (
              <li key={h.id} className={hotels.length > 1 ? "w-[82%] max-w-[20rem] shrink-0 snap-start" : ""}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-[inset_0_0_0_1px_var(--color-lichen)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={photoUrl(photo.id, "sm")} alt={h.name} className="h-full w-full object-cover" loading="lazy" />
                    ) : (
                      <FramePlaceholder />
                    )}
                    {h.distance && (
                      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-print/90 px-3 py-1 text-xs font-medium text-moss backdrop-blur-sm">
                        {h.distance} to the barn
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col px-4 pt-3.5 pb-4">
                    <h3 className="font-serif text-[1.55rem] leading-tight">{h.name}</h3>
                    {h.address && <p className="mt-0.5 text-sm text-moss-soft">{h.address}</p>}
                    {h.bookBy && <p className="mt-2 font-serif text-lg italic leading-tight text-foxglove-dark">Book by {h.bookBy}</p>}
                    {h.notes && <p className="mt-2 text-[0.95rem]">{h.notes}</p>}
                    {h.blockCode && <CopyCode label="Group code" code={h.blockCode} />}
                    <div className="flex-1" />
                    {h.url && (
                      <a href={h.url} target="_blank" rel="noreferrer" className="btn btn-primary mt-4 w-full">
                        Book a room
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}

      <SectionTitle>Flying in</SectionTitle>
      <ul className="border-t border-lichen">
        {site.airports.map((a) => (
          <li key={a.code} className="flex items-baseline gap-4 border-b border-lichen py-4">
            <span className="w-14 font-serif text-[1.7rem] italic leading-none text-foxglove-dark">{a.code}</span>
            <span className="flex-1">
              {a.name}
              <span className="block text-sm text-moss-soft">{a.drive} drive</span>
            </span>
          </li>
        ))}
      </ul>

      <SectionTitle>Driving</SectionTitle>
      <p className="text-center">{site.venue.parking}</p>
      <Print tilt={-1} className="mt-6" innerClassName="bg-[color-mix(in_srgb,var(--color-buttercup)_18%,var(--color-print))] px-5 py-4 text-center">
        {site.driving}
      </Print>
    </>
  );
}

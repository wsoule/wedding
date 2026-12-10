import type { Metadata } from "next";
import { connection } from "next/server";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { getGuestPhotos } from "@/lib/data";
import { photoUrl } from "@/lib/photos";
import { PROMPTS } from "./prompts";
import { Uploader } from "./uploader";

export const metadata: Metadata = { title: "Photos" };

export default async function PhotosPage() {
  await connection();
  const photos = await getGuestPhotos();
  const people = new Set(photos.map((p) => p.uploader?.trim().toLowerCase()).filter(Boolean)).size;
  const found = PROMPTS.filter((prompt) => photos.some((p) => p.caption === prompt));

  return (
    <>
      <PageHeader title="Photos" intro="Share what you see. Everything lands in one album for everyone to enjoy." />
      <Uploader photos={photos.length} people={people} found={found} cover={photos[0] ? photoUrl(photos[0].id) : null} />

      <h2 className="mt-16 mb-6 text-center text-[2rem] text-fern-dark">The album</h2>
      {photos.length === 0 ? (
        <p className="text-center text-moss-soft">No photos yet. Be the first!</p>
      ) : (
        <ul className="columns-2 gap-3">
          {photos.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 0.06} className="mb-3 break-inside-avoid">
              <a href={photoUrl(p.id)} target="_blank" rel="noreferrer" className="relative block overflow-hidden rounded-xl bg-paper-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photoUrl(p.id, "sm")} alt={p.caption ?? "Guest photo"} width={p.width} height={p.height} loading="lazy" className="block h-auto w-full" />
                {p.caption && (
                  <span className="absolute top-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-print/85 px-2.5 py-1 text-[0.7rem] leading-none text-moss backdrop-blur-sm">
                    {p.caption}
                  </span>
                )}
                {p.uploader && (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-moss/75 to-transparent px-3 pt-8 pb-2 font-serif text-lg italic leading-none text-print">
                    {p.uploader}
                  </span>
                )}
              </a>
            </Reveal>
          ))}
        </ul>
      )}
    </>
  );
}

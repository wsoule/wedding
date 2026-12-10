"use client";

import { useEffect, useRef, useState } from "react";
import { CameraIcon } from "@/components/icons";
import { uploadGuestPhoto } from "./actions";
import { PROMPTS } from "./prompts";

const NAME_KEY = "wedding-photo-name";

type Stats = { photos: number; people: number; found: string[]; cover: string | null };

// The album's front cover (counts, your name, one big camera button), then
// the photo hunt. Tapping a prompt opens the phone's photo picker (which also
// offers the camera), and the photo is saved with the prompt as its caption.
export function Uploader({ photos, people, found, cover }: Stats) {
  const nameInput = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ key: string; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Remember the guest's name between visits so they only type it once.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(NAME_KEY);
      if (saved && nameInput.current && !nameInput.current.value) nameInput.current.value = saved;
    } catch {}
  }, []);

  async function upload(files: FileList | null, caption: string, key: string) {
    if (!files?.length) return;
    const name = nameInput.current?.value.trim() ?? "";
    try {
      localStorage.setItem(NAME_KEY, name);
    } catch {}
    setBusy(true);
    let done = 0;
    // One at a time, so a weak signal at the barn only loses the photo in flight.
    for (const file of Array.from(files)) {
      setStatus({ key, text: `Adding ${done + 1} of ${files.length}…` });
      const form = new FormData();
      form.set("photo", file);
      form.set("name", name);
      if (caption) form.set("caption", caption);
      const res = await uploadGuestPhoto(form);
      if (!res.ok) {
        setStatus({ key, text: res.error });
        setBusy(false);
        return;
      }
      done++;
    }
    setStatus({ key, text: done === 1 ? "Added. Thank you!" : `Added ${done} photos. Thank you!` });
    setBusy(false);
  }

  const picker = (caption: string, key: string) => (
    <input
      type="file"
      accept="image/*"
      multiple
      className="sr-only"
      disabled={busy}
      onChange={(e) => {
        void upload(e.target.files, caption, key);
        e.target.value = "";
      }}
    />
  );

  return (
    <div>
      <section className="relative overflow-hidden rounded-[1.25rem] bg-moss text-print shadow-[0_18px_40px_-20px_rgb(33_53_40/0.6)]">
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-moss/10 via-moss/55 to-moss" aria-hidden="true" />
        <div className={`relative px-5 pb-5 ${cover ? "pt-28" : "pt-7"}`}>
          <dl className="grid grid-cols-3 text-center">
            {[
              [photos, photos === 1 ? "photo" : "photos"],
              [people, people === 1 ? "guest sharing" : "guests sharing"],
              [`${found.length}/${PROMPTS.length}`, "hunt found"],
            ].map(([n, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-xs tracking-wide text-print/75">{label}</dt>
                <dd className="font-serif text-[2rem] italic leading-none">{n}</dd>
              </div>
            ))}
          </dl>
          <input
            ref={nameInput}
            className="field mt-6 border-print/25 bg-print/10 text-print placeholder:text-print/60 focus:border-print/70"
            placeholder="Your name (optional)"
            aria-label="Your name"
            autoComplete="name"
          />
          <label className={`btn mt-2 w-full cursor-pointer bg-print text-moss hover:bg-paper ${busy ? "pointer-events-none opacity-50" : ""}`}>
            <CameraIcon />
            Add photos
            {picker("", "any")}
          </label>
          <p className="mt-2 min-h-5 text-center text-sm text-print/80" aria-live="polite">
            {status?.key === "any" ? status.text : ""}
          </p>
        </div>
      </section>

      <h2 className="mt-14 text-center text-[2rem] text-fern-dark">Photo hunt</h2>
      <p className="mx-auto mt-1 max-w-[30ch] text-center text-moss-soft">Need ideas? Tap one, snap it, and it lands in the album.</p>
      <ul className="mt-6 grid grid-cols-2 gap-3">
        {PROMPTS.map((prompt, i) => (
          <li key={prompt}>
            <label
              className={`print flex h-full min-h-28 cursor-pointer flex-col justify-between p-3 transition active:scale-[0.97] ${busy ? "pointer-events-none opacity-60" : ""}`}
              style={{ rotate: `${[-1.5, 1, 1.5, -1][i % 4]}deg` }}
            >
              <span className="font-serif text-[1.2rem] leading-snug">{prompt}</span>
              <span className={`mt-2 text-sm ${found.includes(prompt) ? "text-foxglove-dark" : "text-fern-dark"}`}>
                {status?.key === prompt ? status.text : found.includes(prompt) ? "Found! Add another" : "Add a photo"}
              </span>
              {picker(prompt, prompt)}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

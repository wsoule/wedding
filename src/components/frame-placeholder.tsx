// Stands in for a photo that hasn't been added yet: a plain paper tone with
// the couple's monogram, so empty frames read as "photo coming", not as art.
export function FramePlaceholder() {
  return (
    <div className="grid h-full w-full place-items-center bg-paper-deep">
      <span className="font-serif text-[1.6rem] italic leading-none text-sage">J&amp;W</span>
    </div>
  );
}

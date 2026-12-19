// RSVP progress: one bar per step. Finished steps fill in, the current one
// is half full, and everything fills when the RSVP is sent.
export function Progress({ step, total, done }: { step: number; total: number; done: boolean }) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done ? total : step}
      aria-label={done ? "RSVP sent" : `Step ${step + 1} of ${total}`}
      className="flex w-full max-w-[16rem] gap-1.5"
    >
      {Array.from({ length: total }, (_, i) => {
        const fill = done || i < step ? "100%" : i === step ? "45%" : "0%";
        return (
          <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-lichen">
            <span className="block h-full rounded-full bg-fern-dark transition-[width] duration-500 ease-out" style={{ width: fill }} />
          </span>
        );
      })}
    </div>
  );
}

import Image from "next/image";
import type { Material } from "@/data/materials";

/** Okładka materiału: podgląd strony albo kartka z tytułem, gdy podglądu jeszcze nie ma. */
export default function MaterialCover({ material }: { material: Material }) {
  return (
    <div
      className="relative aspect-[4/3] overflow-hidden rounded-2xl flex items-center justify-center"
      style={{ background: "var(--gradient-magenta)" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1.5px, transparent 1.5px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative h-[84%] aspect-[1/1.414]">
        <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 rotate-2 rounded-lg bg-white/40" />
        {material.preview ? (
          <Image
            src={material.preview}
            alt={`Podgląd materiału: ${material.title}`}
            fill
            className="rounded-lg object-cover object-top shadow-lg"
          />
        ) : (
          <div aria-hidden className="absolute inset-0 flex flex-col rounded-lg bg-white p-[9%] shadow-lg [container-type:inline-size]">
            <p className="text-[9cqw] font-extrabold leading-tight text-brand-text">{material.title}</p>
            <div className="mt-[9%] space-y-[6cqw]">
              {[92, 78, 85].map((w) => (
                <div key={w} className="h-1.5 rounded-full bg-brand-border" style={{ width: `${w}%` }} />
              ))}
            </div>
            {[0, 1].map((i) => (
              <div key={i} className="mt-[9%] flex-1 rounded-md border border-magenta/30 bg-magenta/[0.04]" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

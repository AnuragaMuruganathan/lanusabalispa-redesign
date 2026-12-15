import type { Img } from "@/lib/content";
import Pic from "./Pic";

/** Decorative background photo for a section. The section's own colour washes over it (see .sec__bg in globals.css). */
export default function SecBg({ img, pos }: { img: Img; pos?: string }) {
  return (
    <div className="sec__bg" aria-hidden>
      <Pic img={img} alt="" sizes="(min-width: 1024px) 100vw, 300vw" pos={pos} />
    </div>
  );
}

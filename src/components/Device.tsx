import Image from "next/image";
import { LoopVideo } from "./LoopVideo";

type Shot = { src: string; width: number; height: number; alt: string; video?: string };

/** A generic laptop frame around a real screen capture, or a muted loop of the product in use (`shot.video`). */
export function Laptop({ shot, sizes, eager = false }: { shot: Shot; sizes: string; eager?: boolean }) {
  return (
    <figure className="laptop">
      <div className="laptop__tela">
        {shot.video ? (
          <LoopVideo src={shot.video} poster={shot.src} width={shot.width} height={shot.height} label={shot.alt} />
        ) : (
          <Image
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt}
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
          />
        )}
      </div>
      <div className="laptop__base" aria-hidden="true" />
    </figure>
  );
}

/** A generic phone frame; the status strip keeps the camera island off the captured site. */
export function Phone({ shot, sizes }: { shot: Shot; sizes: string }) {
  return (
    <figure className="celular">
      <span className="celular__tela">
        <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes={sizes} />
      </span>
    </figure>
  );
}

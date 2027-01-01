import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

type Props = { id: string; title: string; playing: boolean; onPlay: () => void };

// Vertical YouTube Short. The thumbnail loads only when it is about to be seen, and
// YouTube's player loads only after a click, so neither slows the page down.
const ReelPlayer = ({ id, title, playing, onPlay }: Props) => {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px" });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="relative aspect-[9/16] w-full overflow-hidden rounded-3xl border border-border bg-foreground">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={onPlay} aria-label={`Play video: ${title}`} className="group absolute inset-0 h-full w-full">
          {near && <img src={`https://i.ytimg.com/vi_webp/${id}/oardefault.webp`} alt="" width={405} height={720} decoding="async" className="h-full w-full object-cover" />}
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-110">
            <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
};

export default ReelPlayer;

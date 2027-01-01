import { useState } from "react";
import { Play } from "lucide-react";

type Props = { id: string; title: string; vertical?: boolean };

// Shows only a thumbnail until someone presses play, so YouTube's player never slows the page down.
const YouTubeVideo = ({ id, title, vertical }: Props) => {
  const [playing, setPlaying] = useState(false);
  const thumbnail = `https://i.ytimg.com/vi_webp/${id}/${vertical ? "oardefault" : "maxresdefault"}.webp`;
  return (
    <div className={`relative w-full overflow-hidden rounded-3xl border border-border bg-foreground ${vertical ? "aspect-[9/16] max-w-[300px]" : "aspect-video"}`}>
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
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 h-full w-full">
          <img src={thumbnail} alt="" width={vertical ? 405 : 1280} height={720} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-110">
            <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
};

export default YouTubeVideo;

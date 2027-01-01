import { useState } from "react";
import ReelPlayer from "@/components/ReelPlayer";
import { homeVideos } from "@/data/homeVideos";

const HomeReelsSection = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <section className="border-y border-border/60 bg-secondary/40 py-14 md:py-20" aria-label="Videos by Hitesh Jaganiya">
      <div className="container-custom">
        <ul className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 [justify-content:safe_center] md:mx-0 md:gap-7 md:px-0">
          {homeVideos.map((video) => (
            <li key={video.id} className="w-[240px] shrink-0 snap-center md:w-[270px]">
              <ReelPlayer id={video.id} title={video.title} playing={playingId === video.id} onPlay={() => setPlayingId(video.id)} />
              <h3 className="mt-4 text-base font-semibold leading-snug text-foreground md:text-lg">{video.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HomeReelsSection;

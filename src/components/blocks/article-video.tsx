import type { ArticleVideo } from "@/data/articles";
import { ConsentEmbed } from "@/components/privacy/consent-embed";

export function ArticleVideo({ video }: { video: ArticleVideo }) {
  return (
    <section className="my-10 overflow-hidden rounded-[1.75rem] border border-line bg-white p-3 shadow-[0_12px_30px_rgba(0,93,115,0.07)] sm:p-4">
      <ConsentEmbed
        kind="video"
        className="aspect-video w-full overflow-hidden rounded-[1.25rem]"
        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
        title={video.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
      {video.caption ? <p className="px-2 pb-1 pt-4 text-sm leading-6 text-ink-soft">{video.caption}</p> : null}
    </section>
  );
}

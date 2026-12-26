import Video from "./Video";
import { asset } from "@/lib/asset";

export default function Media({ slug, item, first }) {
  if (item.youtube) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${item.youtube}?rel=0`}
        title={item.alt}
        width="1600"
        height="900"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }
  if (item.video) return <Video slug={slug} item={item} first={first} />;
  return (
    <img
      src={asset(`work/${slug}/${item.src}`)}
      alt={item.alt}
      width={item.w}
      height={item.h}
      loading={first ? "eager" : "lazy"}
    />
  );
}

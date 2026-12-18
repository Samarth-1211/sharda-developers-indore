import type { IntroVideo as IntroVideoInfo } from '../../../content/projects';

/** The project's YouTube film in the intro box, the same 16:9 size as the old picture. */
export function IntroVideo({ video }: { video: IntroVideoInfo }) {
  return (
    <div className="pl-intro__media pl-intro__media--video">
      <iframe
        src={video.src}
        title={video.title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

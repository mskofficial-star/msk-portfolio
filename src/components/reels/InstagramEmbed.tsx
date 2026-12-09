export default function InstagramEmbed({
  embedUrl,
  title,
}: {
  embedUrl: string;
  title: string;
}) {
  return (
    <iframe
      src={embedUrl}
      title={title}
      className="h-full w-full border-0 bg-[#0e0e13]"
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

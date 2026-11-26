"use client";
import { party } from "@/config/party";
import { useInView } from "@/lib/useInView";
export default function GoogleMapEmbed() {
  const [ref, seen] = useInView<HTMLDivElement>("400px", true); // starts loading shortly before it scrolls in
  return <div ref={ref} className="map">{seen && <iframe src={party.mapEmbedUrl} title="Party venue map" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />}</div>;
}

"use client";
import { party } from "@/config/party";
import { useInView } from "@/lib/useInView";
export default function GoogleMapEmbed() {
  const [ref, seen] = useInView<HTMLDivElement>("400px", true); // starts loading shortly before it scrolls in
  return <div ref={ref} className="map">{seen && (<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2057.6997700176926!2d57.88736772893322!3d23.67258429069016!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e8dc50000c48c99%3A0xdce6d535f6a94816!2sAl%20Bustan%20Quick%20Shopping!5e1!3m2!1sen!2sin!4v1795706399963!5m2!1sen!2sin" width="600" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>)}</div>;
}

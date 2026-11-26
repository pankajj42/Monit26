// Add, remove or reorder memories here. Videos stream only when their slide is active.
export type Memory = { type: "image" | "video"; src: string; poster?: string; alt?: string };
export const memories: Memory[] = [
  { type: "video", src: "/videos/memory-video-01.mp4", poster: "/images/memories/memory-video-01.png" },
  { type: "image", src: "/images/memories/memory-01.jpeg" },
  { type: "image", src: "/images/memories/memory-02.jpeg" },
  { type: "image", src: "/images/memories/memory-03.jpeg" },
  { type: "image", src: "/images/memories/memory-04.jpeg" },
  { type: "image", src: "/images/memories/memory-05.jpeg" },
  { type: "image", src: "/images/memories/memory-06.jpeg" },
];

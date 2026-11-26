// ONE place to edit every detail of the invitation.
export const party = {
  name: "Monit Jangid",
  firstName: "Monit",
  age: 5,
  // Oman is UTC+4 all year (no DST). The +04:00 offset makes every check device-independent.
  start: "2026-11-28T17:00:00+04:00",
  end: "2026-11-28T20:00:00+04:00",
  dateLabel: "28 NOVEMBER 2026",
  timeLabel: "5 PM – 8 PM Oman time",
  venue: "Barka, Oman",
  mapsUrl: "https://maps.app.goo.gl/7iiAg9GNimunFGw1A",
  mapEmbedUrl: "https://www.google.com/maps?q=Big+Beatz+Barka+Oman&output=embed",
  group: "Netani Group",
  year: 2026,
  creator: "Pankaj Jangid",
  tapsToOpen: 15,
  assets: {
    monit: "/images/monit-caricature.png",
    monitCaricature: "/images/monit-caricature.png",
    song: "/audio/birthday-song.mp3",
  },
} as const;

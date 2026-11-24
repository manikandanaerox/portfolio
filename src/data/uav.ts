/*
  Photos for the drone chapter's roulette (components/UavRoulette): our own
  flight-test and build photos (the same web copies as data/gallery), no stock images.
*/
export type UavPhoto = { src: string; caption: string };

export const uavPhotos: UavPhoto[] = [
  { src: "/gallery/photo-14.webp", caption: "Field day with the team and the VTOL" },
  { src: "/gallery/photo-13.webp", caption: "Field test of the VTOL" },
  { src: "/gallery/photo-16.webp", caption: "Pre-flight checks on the VTOL" },
  { src: "/gallery/photo-12.webp", caption: "VTOL integration and ground checks" },
  { src: "/gallery/photo-09.webp", caption: "Flight test of a quadcopter" },
  { src: "/gallery/photo-10.webp", caption: "Building the airframe" },
];

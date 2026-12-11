// Photo slots. A slot shows a woven placeholder while `src` is unset.
// To add or swap a photo: drop the file in /public/photos/ and point src at it.
// Current photos: Unsplash, free under the Unsplash License (no attribution required).
// The trailing comment on each entry is its Unsplash image id, for tracing the source.
export type Photo = { alt: string; src?: string };

/** Hero slider. The first slide is always the wau illustration; these follow it. */
export const heroPhotos: (Photo & { title: string; text: string })[] = [
  {
    alt: "People relaxing on the grassy hill of Greenwich Park, with the London skyline beyond",
    src: "/photos/hero-picnic.jpg", // photo-1658048529412-516a8b24c623
    title: "Makan-makan in the park",
    text: "Weekend picnics, the London way",
  },
  {
    alt: "A night market street strung with red lanterns, crowds walking between the stalls",
    src: "/photos/hero-night-market.jpg", // photo-1526139334526-f591a54b477c
    title: "Festival Rantau after dark",
    text: "7,400 visitors in 2026",
  },
  {
    alt: "Travellers with suitcases walking through a busy airport terminal",
    src: "/photos/hero-arrivals.jpg", // photo-1653795163859-9ee39ecc6d62
    title: "Arrival Buddies",
    text: "Someone waiting for every new student",
  },
];

/** One per regional chapter, in content.json order. */
export const chapterPhotos: Photo[] = [
  { alt: "People walking along the Thames path beside Tower Bridge", src: "/photos/chapter-london.jpg" }, // photo-1559304822-d83aa9ad66da
  { alt: "Friends sharing dinner at a long table under string lights", src: "/photos/chapter-midlands.jpg" }, // photo-1528605248644-14dd04022da1
  { alt: "A city street corner at night, lit by streetlights and a glowing advertising column", src: "/photos/chapter-north-west.jpg" }, // photo-1613744716804-69cf47e76223
  { alt: "A local football match on a grass pitch", src: "/photos/chapter-yorkshire.jpg" }, // photo-1621998014874-a6edfb5f9bc7
  { alt: "The Dugald Stewart Monument on Calton Hill, overlooking Edinburgh at golden hour", src: "/photos/chapter-scotland.jpg" }, // photo-1595599014147-a419c147bdc0
  { alt: "Cardiff Bay boardwalk and the Pierhead Building under a pink sunset", src: "/photos/chapter-wales.jpg" }, // photo-1580987502658-6b7345783e6f
  { alt: "Bicycles by the harbourside in Bristol at dusk, boats moored in the dock", src: "/photos/chapter-south-west.jpg" }, // photo-1553713821-897179833050
];

/** One per festival zone, in content.json highlights order. */
export const zonePhotos: Photo[] = [
  { alt: "Skewers of marinated meat grilling over charcoal", src: "/photos/zone-food.jpg" }, // photo-1599487488170-d11ec9c172f0
  { alt: "A crowd facing a brightly lit outdoor stage at night", src: "/photos/zone-stage.jpg" }, // photo-1470229722913-7c0e2dbbafd3
  { alt: "Two children colouring pictures with felt-tip pens at a craft table", src: "/photos/zone-kids.jpg" }, // photo-1617117206620-b01f2919ff86
  { alt: "An audience seated in a darkened hall, listening to a talk", src: "/photos/zone-talks.jpg" }, // photo-1540575467063-178a50c2df87
  { alt: "Night market food stalls glowing under shop signs and lamps", src: "/photos/zone-night-market.jpg" }, // photo-1535898331935-2d274aff0fbc
];

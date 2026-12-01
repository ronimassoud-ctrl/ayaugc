// Aya's own photos and sample videos, converted for the web into public/media/ (see scripts/make-media.cjs).
// Videos: 720x1280 H.264 MP4 with a cover image (.jpg) and a small tile (-sm.jpg). Labels are "Category · format".
// Brand footage needs the brand's written permission before it goes public (CLAUDE.md, Photography).
const base = `${import.meta.env.BASE_URL}media/`;

export type Sample = { id: string; label: string; video: string; loop: string; poster: string; thumb: string };

const sample = (n: string, label: string): Sample => ({
  id: n,
  label,
  video: `${base}work/work-${n}.mp4`,
  /** Silent 8 s 360x640 loop (about 250 KB) for the turning ring on Home. */
  loop: `${base}work/work-${n}-loop.mp4`,
  poster: `${base}work/work-${n}.jpg`,
  thumb: `${base}work/work-${n}-sm.jpg`,
});

/** Every sample, in the order the For brands page shows them (the first six). */
export const samples: Sample[] = [
  sample("1274", "Skincare · Product demo"),
  sample("1264", "Tech · Product demo"),
  sample("1258", "Hotel · Staycation"),
  sample("1261", "Food · Product review"),
  sample("1275", "Fashion · Get ready with me"),
  sample("1256", "Home · Bedding"),
  sample("1257", "Beauty · Salon visit"),
  sample("1266", "Wellness · Experience"),
  sample("1265", "Travel · Resort"),
  sample("1260", "Home · Cosy routine"),
  sample("1263", "Food · Talking to camera"),
  sample("1262", "Lifestyle · Voiceover"),
];

export type Photo = { src: string; alt: string };
const photo = (name: string, alt: string): Photo => ({ src: `${base}photos/${name}.jpg`, alt });

/** 4:5 portraits (720x900) for the "Meet Aya" section on Home and the About hero. */
export const portraits = {
  home: photo("aya-portrait-home", "Aya slipping her phone into her pocket, a portrait of her on the screen"),
  about: photo("aya-portrait-about", "Aya in window light, a purple shirt, tucking her hair behind her ear"),
};

/** 9:16 photos of Aya (360x640 tiles; the two newest portraits are 540x960). */
export const photos = {
  smile: photo("photo-smile", "Aya smiling, resting her chin on her hand"),
  window: photo("photo-window", "Aya in window light, a purple shirt, tucking her hair behind her ear"),
  phone: photo("photo-phone", "Aya holding up her phone with a portrait on screen"),
  product: photo("photo-product", "Aya holding a skincare jar up to the camera"),
  chair: photo("photo-chair", "Aya on a rattan chair, scrolling her phone"),
  chair2: photo("photo-chair-2", "Aya on a rattan chair, reading her phone"),
  selfie: photo("photo-selfie", "Aya smiling at the camera"),
  cafe: photo("photo-cafe", "Aya working on her laptop in a cafe with an iced matcha"),
};

export type BrandLogo = { name: string; src: string; /** Height multiplier so tall or square marks look as big as wide ones. */ scale?: number };
const logo = (file: string, name: string, scale?: number): BrandLogo => ({ name, src: `${base}logos/${file}.webp`, scale });

/**
 * Brands Aya has made content for, shown as a drifting strip on For brands (needs each brand's permission, like the
 * footage). Transparent WebP, 120 px tall at most; drawn as one-colour marks by LogoMarquee.
 */
export const brandLogos: BrandLogo[] = [
  logo("amazon", "Amazon", 1.3),
  logo("noon", "noon", 1.3),
  logo("volkswagen", "Volkswagen", 1.3),
  logo("panasonic", "Panasonic", 0.7),
  logo("dubai-mall-emaar", "The Dubai Mall by Emaar"),
  logo("tabby", "tabby", 1.4),
  logo("acer", "Acer", 0.8),
  logo("herbal-essences", "Herbal Essences", 1.9),
  logo("canva", "Canva"),
  logo("skoda-green", "Skoda", 1.3),
  logo("trip-com", "Trip.com", 0.9),
  logo("holland-and-barrett", "Holland & Barrett", 1.2),
  logo("kitopi", "Kitopi", 0.8),
  logo("brands-for-less", "Brands For Less", 1.7),
  logo("ecovacs", "Ecovacs", 0.9),
  logo("grenade", "Grenade", 1.5),
  logo("urban-company", "Urban Company"),
  logo("aiza", "Aiza", 1.1),
];

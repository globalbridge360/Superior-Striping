// Póster del video del hero de la home. Es el elemento LCP de la home (el <video> con póster), así que la home
// lo precarga con fetchpriority="high"; Hero.astro y src/pages/index.astro piden aquí el mismo archivo.
import { getImage } from 'astro:assets';
import { images } from './images';

export const getHeroPoster = () => getImage({ src: images.heroPoster.src, width: 1600, format: 'webp', quality: 72 });

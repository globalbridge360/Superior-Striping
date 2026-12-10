// Miniaturas para el header (mega menús y menú móvil). Astro emite, junto a cada tamaño pedido, un <img src>
// de respaldo con las dimensiones del original; en el header ese respaldo era un PNG de 3 a 14 MB por foto.
// Estas copias (JPEG de 1000 px de ancho, 320 px las de ciudad, en src/assets/img/menu/) cubren el mayor
// tamaño que pide el header (800 px). Las fotos originales siguen intactas para el resto del sitio. Si una
// foto nueva entra al menú y no está aquí, se usa tal cual (sin miniatura).
import type { ImageMetadata } from 'astro';
import type { SiteImage } from './images';
import s0 from '../assets/img/svc-sealcoating.webp';
import t0 from '../assets/img/menu/svc-sealcoating.jpg';
import s1 from '../assets/img/hero-poster-sealcoating-crew.jpg';
import t1 from '../assets/img/menu/hero-poster-sealcoating-crew.jpg';
import s2 from '../assets/img/boise-lot-line-striping-arrow-stencil.webp';
import t2 from '../assets/img/menu/boise-lot-line-striping-arrow-stencil.jpg';
import s3 from '../assets/img/svc-crack-filling.webp';
import t3 from '../assets/img/menu/svc-crack-filling.jpg';
import s4 from '../assets/img/svc-patching.jpeg';
import t4 from '../assets/img/menu/svc-patching.jpg';
import s5 from '../assets/img/svc-bollards.webp';
import t5 from '../assets/img/menu/svc-bollards.jpg';
import s6 from '../assets/img/treasure-valley-rock-hauling-dump-truck.webp';
import t6 from '../assets/img/menu/treasure-valley-rock-hauling-dump-truck.jpg';
import s7 from '../assets/img/meridian-driveway-gravel-despues.webp';
import t7 from '../assets/img/menu/meridian-driveway-gravel-despues.jpg';
import s8 from '../assets/img/seg-retail-striping-boise.webp';
import t8 from '../assets/img/menu/seg-retail-striping-boise.jpg';
import s9 from '../assets/img/season-lot-stall-lines.webp';
import t9 from '../assets/img/menu/season-lot-stall-lines.jpg';
import s10 from '../assets/img/nampa-idaho-lake-lowell-deer-flat.webp';
import t10 from '../assets/img/menu/nampa-idaho-lake-lowell-deer-flat.jpg';
import s11 from '../assets/img/boise-idaho-downtown-from-foothills.webp';
import t11 from '../assets/img/menu/boise-idaho-downtown-from-foothills.jpg';
import s12 from '../assets/img/meridian-idaho-kleiner-park-pond.webp';
import t12 from '../assets/img/menu/meridian-idaho-kleiner-park-pond.jpg';
import s13 from '../assets/img/caldwell-idaho-indian-creek-plaza.webp';
import t13 from '../assets/img/menu/caldwell-idaho-indian-creek-plaza.jpg';
import s14 from '../assets/img/eagle-idaho-downtown-arch.webp';
import t14 from '../assets/img/menu/eagle-idaho-downtown-arch.jpg';
import s15 from '../assets/img/kuna-idaho-swan-falls-snake-river-canyon.webp';
import t15 from '../assets/img/menu/kuna-idaho-swan-falls-snake-river-canyon.jpg';
import s16 from '../assets/img/star-idaho-star-mercantile.webp';
import t16 from '../assets/img/menu/star-idaho-star-mercantile.jpg';
import s17 from '../assets/img/nampa-industrial-lot-sealcoating-squeegee.webp';
import t17 from '../assets/img/menu/nampa-industrial-lot-sealcoating-squeegee.jpg';
import s18 from '../assets/img/case-maverik-boise.webp';
import t18 from '../assets/img/menu/case-maverik-boise.jpg';
import s19 from '../assets/img/seg-industrial-eagle.webp';
import t19 from '../assets/img/menu/seg-industrial-eagle.jpg';
import s20 from '../assets/img/boise-commercial-lot-line-striping.webp';
import t20 from '../assets/img/menu/boise-commercial-lot-line-striping.jpg';
import s21 from '../assets/img/blog-line-striper-wheel.webp';
import t21 from '../assets/img/menu/blog-line-striper-wheel.jpg';
import s22 from '../assets/img/case-eagle-forest-products.webp';
import t22 from '../assets/img/menu/case-eagle-forest-products.jpg';
import s23 from '../assets/img/caldwell-driveway-asphalt-paving-grading.webp';
// Original vertical: la miniatura va recortada a 4:3 (encuadre al 40 % de alto, como su tarjeta en la home)
import t23 from '../assets/img/menu/caldwell-driveway-asphalt-paving-grading.jpg';

// Se compara por identidad del import: leer `.src` de la foto original la copiaría a dist/.
const thumbs = new Map<ImageMetadata, ImageMetadata>([
  [s0, t0],
  [s1, t1],
  [s2, t2],
  [s3, t3],
  [s4, t4],
  [s5, t5],
  [s6, t6],
  [s7, t7],
  [s8, t8],
  [s9, t9],
  [s10, t10],
  [s11, t11],
  [s12, t12],
  [s13, t13],
  [s14, t14],
  [s15, t15],
  [s16, t16],
  [s17, t17],
  [s18, t18],
  [s19, t19],
  [s20, t20],
  [s21, t21],
  [s22, t22],
  [s23, t23],
]);

/** La misma entrada del catálogo con la miniatura en lugar de la foto grande */
export function thumb<T extends SiteImage | undefined>(image: T): T {
  if (!image) return image;
  const t = thumbs.get(image.src);
  return (t ? { ...image, src: t } : image) as T;
}

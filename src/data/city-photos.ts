// Fotos de paisaje de cada ciudad para el hero de su página (PageHero con `scenic`) y la miniatura del menú Areas.
// No son trabajos de Superior Striping: son fotos reales del lugar con licencia libre, recortadas a 16:9 y con
// acabado de luz (atardecer y nitidez HD) hecho con Codex sin cambiar la escena. Originales y versiones intermedias
// en ../sitio-assets/fotos-ciudades/.
// `credit` es obligatorio en pantalla cuando la licencia es CC BY o CC BY-SA (pie pequeño en el hero).
import type { SiteImage } from './images';
import nampa from '../assets/img/nampa-idaho-lake-lowell-deer-flat.webp';
import boise from '../assets/img/boise-idaho-downtown-from-foothills.webp';
import meridian from '../assets/img/meridian-idaho-kleiner-park-pond.webp';
import caldwell from '../assets/img/caldwell-idaho-indian-creek-plaza.webp';
import eagle from '../assets/img/eagle-idaho-downtown-arch.webp';
import kuna from '../assets/img/kuna-idaho-swan-falls-snake-river-canyon.webp';
import star from '../assets/img/star-idaho-star-mercantile.webp';

export interface CityPhoto {
  image: SiteImage;
  /** Texto del pie cuando la licencia pide atribución; null si no hace falta */
  credit: string | null;
  license: string;
  source: string;
}

export const cityPhotos: Record<string, CityPhoto> = {
  Nampa: {
    image: {
      src: nampa,
      alt: 'Lake Lowell at Deer Flat National Wildlife Refuge near Nampa, Idaho, at sunset',
      description: 'Lake Lowell, at the Deer Flat National Wildlife Refuge on the southwest edge of Nampa.',
      location: 'Nampa, ID',
    },
    credit: null,
    license: 'Public domain (USFWS)',
    source: 'https://commons.wikimedia.org/wiki/File:Deer_Flat_National_Wildlife_Refuge_(52456513744).jpg',
  },
  Boise: {
    image: {
      src: boise,
      alt: 'Downtown Boise and the Idaho State Capitol seen from the foothills at sunset',
      description: 'Downtown Boise and the Idaho State Capitol from the Boise foothills.',
      location: 'Boise, ID',
    },
    credit: 'Photo: Ac530, CC BY 4.0',
    license: 'CC BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Downtown_Boise_from_foothills_panorama.jpg',
  },
  Meridian: {
    image: {
      src: meridian,
      alt: 'Pond and walkway at Julius M. Kleiner Memorial Park in Meridian, Idaho, at sunset',
      description: 'The pond at Julius M. Kleiner Memorial Park in Meridian.',
      location: 'Meridian, ID',
    },
    credit: null,
    license: 'Unsplash License (Ryan Fish)',
    source: 'https://unsplash.com/photos/mBIVF4eC5og',
  },
  Caldwell: {
    image: {
      src: caldwell,
      alt: 'Indian Creek Plaza in downtown Caldwell, Idaho, with brick buildings and red umbrellas',
      description: 'Indian Creek Plaza in downtown Caldwell.',
      location: 'Caldwell, ID',
    },
    credit: 'Photo: Tamanoeconomico, CC BY-SA 4.0',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Indian_Creek_Plaza_(3).jpg',
  },
  Eagle: {
    image: {
      src: eagle,
      alt: 'Welcome arch with an eagle emblem over the main street in downtown Eagle, Idaho',
      description: 'The welcome arch over the main street in downtown Eagle.',
      location: 'Eagle, ID',
    },
    credit: 'Photo: Rickmouser45, CC BY-SA 3.0',
    license: 'CC BY-SA 3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Eagle_(2).jpg',
  },
  Kuna: {
    image: {
      src: kuna,
      alt: 'The Snake River canyon at Swan Falls, south of Kuna, Idaho',
      description: 'The Snake River canyon at Swan Falls, about 20 miles south of Kuna.',
      location: 'Kuna, ID',
    },
    credit: null,
    license: 'Public domain (BLM Idaho)',
    source: 'https://commons.wikimedia.org/wiki/File:Swan_Falls_Dam_(35427006436).jpg',
  },
  Star: {
    image: {
      src: star,
      alt: 'Star Mercantile and Lumber store on the main road in Star, Idaho',
      description: 'Star Mercantile & Lumber, in business in Star since 1908.',
      location: 'Star, ID',
    },
    credit: 'Photo: Tamanoeconomico, CC BY-SA 4.0',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Star_Merc.jpg',
  },
};

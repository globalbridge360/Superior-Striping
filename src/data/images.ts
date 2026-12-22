// Catálogo de imágenes del sitio. Cada una lleva:
//  - alt: qué se ve (≤ ~125 caracteres)
//  - description: contexto para <figcaption> y schema ImageObject (trabajo, ciudad)
// Las fotos son trabajos reales de Superior Striping tomados de su librería de medios.
import type { ImageMetadata } from 'astro';

import heroPoster from '../assets/img/hero-poster-new-striped-lot.jpg';
import owner from '../assets/img/owner-scott-mitchell.webp';
import crewTeam from '../assets/img/crew-team-trailer.webp';
import blogAda from '../assets/img/blog-ada-stencil-striping.webp';
import blogCrack from '../assets/img/blog-crack-filler-pour.webp';
import blogStriper from '../assets/img/blog-line-striper-wheel.webp';
import contactStriping from '../assets/img/contact-crew-striping-arrow.webp';
import sealcoatCrew from '../assets/img/sealcoat-crew-nampa-lot.webp';
import sealcoatEdge from '../assets/img/sealcoat-edge-curb-nampa.webp';
import lotRestriped from '../assets/img/sealcoated-lot-restriped-boise.webp';
import svcSealcoating from '../assets/img/svc-sealcoating-wand.jpg';
import sealcoatFresh from '../assets/img/svc-sealcoating.webp';
import svcStriping from '../assets/img/svc-striping.webp';
import svcCrack from '../assets/img/svc-crack-filling.webp';
import svcPatching from '../assets/img/svc-patching.jpeg';
import svcBollards from '../assets/img/svc-bollards.webp';
import seasonLot from '../assets/img/season-lot-stall-lines.webp';
import segRetail from '../assets/img/seg-retail-striping-boise.webp';
import segIndustrial from '../assets/img/seg-industrial-eagle.webp';
import segChurch from '../assets/img/seg-church-crosswalk-boise.webp';
import segHoa from '../assets/img/seg-hoa-development.webp';
import caseEagle from '../assets/img/case-eagle-forest-products.webp';
import caseChurch from '../assets/img/case-church-boise.webp';
import caseMaverik from '../assets/img/case-maverik-boise.webp';
import footerLine from '../assets/img/footer-fresh-line.webp';
import sealcoatHose from '../assets/img/hero-poster-sealcoating-crew.jpg';
// Galería (/gallery/): fotos de trabajos tomadas de la galería del sitio anterior
import galSealCrewLot from '../assets/img/nampa-commercial-lot-sealcoating-crew-2.webp';
import galSealWarehouse from '../assets/img/nampa-warehouse-lot-sealcoating.webp';
import galSealProgress from '../assets/img/nampa-commercial-lot-sealcoating-antes.webp';
import galSealAutozone from '../assets/img/caldwell-retail-lot-sealcoating.webp';
import galSealCampingWorld from '../assets/img/caldwell-retail-lot-sealcoating-layout.webp';
import galSealHeritage from '../assets/img/boise-club-lot-sealcoating-striping-despues.webp';
import galSealDriveway from '../assets/img/boise-driveway-sealcoating-despues.webp';
import galSealVisionSqueegee from '../assets/img/nampa-industrial-lot-sealcoating-squeegee.webp';
import galSealVisionSpray from '../assets/img/nampa-industrial-lot-sealcoating-spray.webp';
import galStripeLargeLot from '../assets/img/boise-commercial-lot-line-striping.webp';
import galStripeArrow from '../assets/img/boise-lot-line-striping-arrow-stencil.webp';
import galStripeSpeedBump from '../assets/img/boise-lot-speed-bump-painting.webp';
import galStripeHeritage from '../assets/img/boise-club-lot-line-striping-despues.webp';
import galAdaStencil2 from '../assets/img/treasure-valley-lot-ada-symbol-stencil-2.webp';
import galAdaStall from '../assets/img/treasure-valley-lot-ada-stall-striping.webp';
import galAdaSymbolStriper from '../assets/img/treasure-valley-lot-ada-symbol-despues.webp';
import galEvStalls from '../assets/img/treasure-valley-lot-ev-charging-stall-striping.webp';
import galWarehouseFloor from '../assets/img/treasure-valley-warehouse-floor-line-striping.webp';
import galGarageArrows from '../assets/img/treasure-valley-parking-garage-line-striping.webp';
import galCrackLoading from '../assets/img/treasure-valley-lot-crack-filling.webp';
import galCrackVision from '../assets/img/nampa-industrial-lot-crack-filling.webp';
import galCrackVisionLot from '../assets/img/nampa-industrial-lot-crack-filling-2.webp';
import galCrackDriveway from '../assets/img/driveway-crack-filling-walk-behind.jpeg';
import galPatchRake from '../assets/img/lot-asphalt-patching-rake-hot-mix.jpeg';
import galPatchAlley from '../assets/img/boise-lot-asphalt-patching.webp';
import galPatchSawCut from '../assets/img/boise-lot-asphalt-patching-saw-cut-antes.webp';
import galPatchMaverikSkid from '../assets/img/boise-gas-station-asphalt-patching-excavation.webp';
import galPatchMaverikBase from '../assets/img/boise-gas-station-asphalt-patching-base.webp';
import galPatchMaverikDone from '../assets/img/boise-gas-station-asphalt-patching-despues.webp';
import galPatchTwinFalls from '../assets/img/twin-falls-commercial-lot-asphalt-patching.webp';
import galPaveCaldwellRoller from '../assets/img/caldwell-driveway-asphalt-paving.jpg';
import galPaveCaldwellGrading from '../assets/img/caldwell-driveway-asphalt-paving-grading.webp';
import galPaveCaldwellLoading from '../assets/img/caldwell-driveway-asphalt-paving-loading.webp';
import galPaveCaldwellPlate from '../assets/img/caldwell-driveway-asphalt-paving-compaction.webp';
import galPaveTwinFallsWarehouse from '../assets/img/twin-falls-warehouse-lot-asphalt-paving.webp';
import galPaveTwinFallsReplaced from '../assets/img/twin-falls-lot-asphalt-paving-despues.webp';
import galPavePaver from '../assets/img/treasure-valley-commercial-lot-asphalt-paving-paver.webp';
import galPaveSkidHopper from '../assets/img/commercial-lot-asphalt-paving-paver-hopper.webp';
import galPaveOpenHopper from '../assets/img/commercial-lot-asphalt-paving-paver-open-hopper.webp';
import galPaveCrew from '../assets/img/treasure-valley-lot-asphalt-paving-crew.webp';
import galPaveMat from '../assets/img/lot-asphalt-paving-mat-gravel-base.webp';
import galBollardsTank from '../assets/img/treasure-valley-industrial-building-bollards.webp';
import galBollardsWall from '../assets/img/commercial-building-bollards-row-wall.webp';
import galBollardsFence from '../assets/img/lot-bollards-row-fence-line.webp';
import galBollardsRed from '../assets/img/storefront-bollards-parking-blocks-striping.webp';
import galParkingBlocks from '../assets/img/treasure-valley-lot-parking-blocks.webp';
import galParkingBlocksRow from '../assets/img/treasure-valley-lot-parking-blocks-2.webp';
import galParkingSign from '../assets/img/treasure-valley-lot-parking-sign.webp';
import galAdaBollardsBlocks from '../assets/img/treasure-valley-lot-ada-stall-bollards-blocks.webp';
import galGravelDriveway from '../assets/img/meridian-driveway-gravel-despues.webp';
import galGravelYard from '../assets/img/nampa-driveway-rock-hauling.webp';
import galDumpTruck from '../assets/img/treasure-valley-rock-hauling-dump-truck.webp';
import rapKunaHero from '../assets/img/recycled-asphalt-lot-kuna-hero.jpg';
import rapKunaRolling from '../assets/img/cases/zamzows-recycled-asphalt-lot-kuna-3.jpg';
import rapCaldwellPad from '../assets/img/cases/recycled-asphalt-shop-pad-caldwell-1.jpg';
import gravelNampaWide from '../assets/img/cases/crushed-gravel-driveway-nampa-1.jpg';
import galGravelHouse from '../assets/img/driveway-crushed-rock-house.webp';
import galGravelCarport from '../assets/img/gravel-parking-area-carport.webp';
import galGravelLoop from '../assets/img/gravel-driveway-loop-island.webp';
import galGravelSidePath from '../assets/img/gravel-side-path-house.webp';
import galTruckLoading from '../assets/img/rock-hauling-dump-truck-loading.webp';
import caseMavGrading from '../assets/img/boise-gas-station-asphalt-patching-base-grading.webp';
import caseMavRoller from '../assets/img/boise-gas-station-asphalt-patching-roller.webp';
import caseCalLute from '../assets/img/caldwell-driveway-asphalt-paving-lute.jpg';
import caseChuPrep from '../assets/img/boise-church-lot-striping-prep-blower.webp';
import caseChuIsland from '../assets/img/boise-church-lot-striping-island.webp';
import caseVisPrep from '../assets/img/nampa-industrial-lot-crack-prep.webp';
import caseVisPrimer from '../assets/img/nampa-industrial-lot-joint-primer.webp';

export interface SiteImage {
  src: ImageMetadata;
  alt: string;
  description: string;
  location?: string;
}

export const images = {
  contactStriping: {
    src: contactStriping,
    alt: 'Superior Striping crew member bent over a fresh parking lot, guiding the line striper next to a new yellow and white arrow',
    description: 'Painting new stall lines and a directional arrow on a freshly paved lot in the Treasure Valley, Idaho.',
    location: 'Treasure Valley, Idaho',
  },
  blogAda: {
    src: blogAda,
    alt: 'Crew member spraying a blue and white ADA accessible parking symbol through a stencil',
    description: 'Painting an ADA parking symbol through a stencil on fresh asphalt in the Treasure Valley, Idaho.',
    location: 'Treasure Valley, Idaho',
  },
  blogCrack: {
    src: blogCrack,
    alt: 'Hot rubberized crack filler being poured into an asphalt crack from a pour pot',
    description: 'Hot-pour crack filler going into a cleaned crack on a parking lot in the Treasure Valley, Idaho.',
    location: 'Treasure Valley, Idaho',
  },
  blogStriper: {
    src: blogStriper,
    alt: 'Line striping machine painting a white stall line on a parking lot',
    description: 'A walk-behind line striper laying down a fresh stall line in the Treasure Valley, Idaho.',
    location: 'Treasure Valley, Idaho',
  },
  heroPoster: {
    src: heroPoster,
    alt: 'Freshly paved parking lot with new white stall lines beside a concrete sidewalk at sunset',
    description: 'A new lot paved and striped by Superior Striping in the Treasure Valley, Idaho.',
    location: 'Treasure Valley, Idaho',
  },
  owner: {
    src: owner,
    alt: 'Scott Mitchell, owner of Superior Striping, on a job site',
    description: 'Scott Mitchell, U.S. veteran and owner of Superior Striping.',
    location: 'Nampa, Idaho',
  },
  crewTeam: {
    src: crewTeam,
    alt: 'Five Superior Striping crew members and their dog in front of the black company trailer',
    description: 'The Superior Striping crew in orange and yellow shirts with the trailer they bring to every job.',
    location: 'Nampa, Idaho',
  },
  sealcoatCrew: {
    src: sealcoatCrew,
    alt: 'Two crew members spreading black sealcoat with squeegees on a commercial lot',
    description: 'Sealcoat being spread by hand along a commercial lot in Nampa.',
    location: 'Nampa, Idaho',
  },
  sealcoatFresh: {
    src: sealcoatFresh,
    alt: 'Fresh black sealcoat on an asphalt lot, seen from ground level in morning light',
    description: 'A lot the same day it was sealed: the surface is uniform and deep black.',
    location: 'Treasure Valley, Idaho',
  },
  sealcoatEdge: {
    src: sealcoatEdge,
    alt: 'Wet black sealcoat brushed up to the edge of a concrete curb',
    description: 'Edges are cut in by brush so no sealer lands on the concrete. Nampa, Idaho.',
    location: 'Nampa, Idaho',
  },
  lotRestriped: {
    src: lotRestriped,
    alt: 'Freshly sealcoated commercial lot with new white stall lines in Boise',
    description: 'Sealcoated and restriped commercial parking lot in Boise, Idaho.',
    location: 'Boise, Idaho',
  },
  svcSealcoating: {
    src: svcSealcoating,
    alt: 'Superior Striping crew member spraying sealcoat across a commercial parking lot with a long wand',
    description: 'Spraying sealer across the body of a commercial lot after the cracks are filled.',
    location: 'Treasure Valley, Idaho',
  },
  svcStriping: {
    src: svcStriping,
    alt: 'Line striping machine spraying a fresh yellow line on black asphalt',
    description: 'Painting a fresh yellow line on a newly sealed lot in the Treasure Valley.',
    location: 'Boise, Idaho',
  },
  svcCrack: {
    src: svcCrack,
    alt: 'Line of hot rubber crack sealant across a clean asphalt surface',
    description: 'Hot rubber crack fill, applied after the crack is cleaned and blown out.',
    location: 'Boise, Idaho',
  },
  svcPatching: {
    src: svcPatching,
    alt: 'Two crew members raking and setting fresh hot-mix asphalt in a patch',
    description: 'Fresh hot-mix asphalt patch being raked and set in Boise, Idaho.',
    location: 'Boise, Idaho',
  },
  svcBollards: {
    src: svcBollards,
    alt: 'Four yellow steel safety bollards installed along a metal building wall',
    description: 'Steel safety bollards installed to protect a commercial building in the Treasure Valley.',
    location: 'Treasure Valley, Idaho',
  },
  seasonLot: {
    src: seasonLot,
    alt: 'Wide parking lot lined with trees and crisp white stall lines',
    description: 'A sealed and striped lot, ready for the season.',
    location: 'Treasure Valley, Idaho',
  },
  segRetail: {
    src: segRetail,
    alt: 'Crew member on a ride-on striper painting stall lines in front of a retail store',
    description: 'Restriping a retail strip mall lot in Boise.',
    location: 'Boise, Idaho',
  },
  segIndustrial: {
    src: segIndustrial,
    alt: 'Freshly sealcoated commercial lot with new stall lines at an industrial business',
    description: 'Eagle Forest Products: 11,022 sq ft sealcoated with two coats and restriped.',
    location: 'Eagle, Idaho',
  },
  segChurch: {
    src: segChurch,
    alt: 'Yellow hatched crosswalk leading to a church entrance with blue accessible stalls',
    description: 'Crosswalk and stall striping at a church parking lot in Boise.',
    location: 'Boise, Idaho',
  },
  segHoa: {
    src: segHoa,
    alt: 'Aerial view of a new residential development with sealed and striped parking areas',
    description: 'Sealcoating and striping for a new residential development in Idaho.',
    location: 'Treasure Valley, Idaho',
  },
  caseEagle: {
    src: caseEagle,
    alt: 'Sealcoated and restriped commercial parking lot at Eagle Forest Products',
    description: 'Eagle Forest Products, Eagle: two coats of sealer and a full restripe.',
    location: 'Eagle, Idaho',
  },
  caseChurch: {
    src: caseChurch,
    alt: 'Church parking lot with crisp white stall lines and a landscaped island',
    description: 'Church parking lot restriped in Boise, Idaho.',
    location: 'Boise, Idaho',
  },
  caseMaverik: {
    src: caseMaverik,
    alt: 'Roller compacting a fresh asphalt patch next to the fuel pumps at a gas station',
    description: 'Asphalt patch repair at a Maverik gas station in Boise.',
    location: 'Boise, Idaho',
  },
  footerLine: {
    src: footerLine,
    alt: 'Fresh yellow line painted across newly sealed asphalt',
    description: 'A fresh yellow line on newly sealed asphalt.',
    location: 'Treasure Valley, Idaho',
  },
  sealcoatHose: {
    src: sealcoatHose,
    alt: 'Superior Striping crew pulling spray hoses across a commercial parking lot as the sealcoat goes down',
    description: 'The crew spraying sealer across a commercial lot in the Treasure Valley, with the cracks already filled.',
    location: 'Treasure Valley, Idaho',
  },
  // Galería (/gallery/). `location` solo donde la ciudad consta en el contenido o en un caso publicado
  galSealCrewLot: {
    src: galSealCrewLot,
    alt: 'Crew member spreading sealcoat with a squeegee on a large lot beside a warehouse, with more crew behind',
    description: 'The crew sealcoating a large asphalt lot.',
  },
  galSealWarehouse: {
    src: galSealWarehouse,
    alt: 'Crew member brushing sealcoat along the concrete edge of a lot beside a warehouse',
    description: 'A sealcoated lot beside a warehouse.',
  },
  galSealProgress: {
    src: galSealProgress,
    alt: 'Squeegee pulling black sealcoat across a commercial lot, with the unsealed section still gray',
    description: 'A commercial lot partway through sealcoating. The gray section has not been sealed yet.',
  },
  galSealAutozone: {
    src: galSealAutozone,
    alt: 'Crew sealcoating a large commercial parking lot under a cloudy sky',
    description: 'AutoZone parking lot in Caldwell.',
    location: 'Caldwell, Idaho',
  },
  galSealCampingWorld: {
    src: galSealCampingWorld,
    alt: 'Freshly sealed lot under a large American flag, with chalk layout lines ready for striping',
    description: 'Camping World lot in Caldwell.',
    location: 'Caldwell, Idaho',
  },
  galSealHeritage: {
    src: galSealHeritage,
    alt: 'Sealcoated and striped parking lot with a blue accessible stall in front of a single-story building',
    description: 'Heritage Social Club parking lot in Boise.',
    location: 'Boise, Idaho',
  },
  galSealDriveway: {
    src: galSealDriveway,
    alt: 'Long curved asphalt driveway with fresh sealcoat, winding past a lawn and willow trees',
    description: 'A freshly sealed asphalt driveway.',
  },
  galSealVisionSqueegee: {
    src: galSealVisionSqueegee,
    alt: 'Squeegee spreading wet sealcoat over gray asphalt beside a building',
    description: 'Sealcoat going down at Vision Bioenergy Oilseeds in Nampa, part of a 66,413 sq ft job.',
    location: 'Nampa, Idaho',
  },
  galSealVisionSpray: {
    src: galSealVisionSpray,
    alt: 'Crew member spraying sealcoat with a hose and wand across a striped lot',
    description: 'Spraying sealer at Vision Bioenergy Oilseeds in Nampa.',
    location: 'Nampa, Idaho',
  },
  galStripeLargeLot: {
    src: galStripeLargeLot,
    alt: 'Large commercial parking lot with fresh white stall lines and a crew member striping in the distance',
    description: 'Fresh stall lines on a large commercial lot.',
  },
  galStripeArrow: {
    src: galStripeArrow,
    alt: 'Crew member spraying a yellow directional arrow through a stencil on black asphalt',
    description: 'Painting a directional arrow through a stencil.',
  },
  galStripeSpeedBump: {
    src: galStripeSpeedBump,
    alt: 'Crew member spraying a speed bump with yellow paint',
    description: 'Spraying a speed bump yellow.',
  },
  galStripeHeritage: {
    src: galStripeHeritage,
    alt: 'Restriped parking lot with white stall lines in front of a single-story building',
    description: 'Heritage Social Club parking lot in Boise.',
    location: 'Boise, Idaho',
  },
  galAdaStencil2: {
    src: galAdaStencil2,
    alt: 'Crew member spraying a blue accessible parking symbol through a white stencil',
    description: 'Painting an accessible parking symbol through a stencil.',
  },
  galAdaStall: {
    src: galAdaStall,
    alt: 'Crew member spraying the blue border of an accessible parking stall inside a wooden frame',
    description: 'An ADA accessible stall painted on a sealcoated lot.',
  },
  galAdaSymbolStriper: {
    src: galAdaSymbolStriper,
    alt: 'Fresh blue accessible parking symbol on sealed asphalt with a line striping machine behind it',
    description: 'A freshly painted accessible parking symbol, with the striper behind it.',
  },
  galEvStalls: {
    src: galEvStalls,
    alt: 'Blue accessible parking symbol, hatched access aisle and green EV stall markings at a charging station',
    description: 'EV charging stall markings.',
  },
  galWarehouseFloor: {
    src: galWarehouseFloor,
    alt: 'Yellow painted floor lines across a concrete warehouse floor',
    description: 'Warehouse floor line striping.',
  },
  galGarageArrows: {
    src: galGarageArrows,
    alt: 'Yellow directional arrows painted on the concrete floor of a covered parking entrance',
    description: 'Directional markings in an indoor parking garage.',
  },
  galCrackLoading: {
    src: galCrackLoading,
    alt: 'Crew member loading a block of crack sealant into the melter kettle',
    description: 'Loading a block of rubber crack sealant into the melter.',
  },
  galCrackVision: {
    src: galCrackVision,
    alt: 'Crew member applying hot rubber crack sealer with a walk-behind applicator on an industrial parking lot',
    description: 'Hot rubber crack filling at Vision Bioenergy Oilseeds in Nampa, part of a 66,413 sq ft sealcoating job.',
    location: 'Nampa, Idaho',
  },
  galCrackVisionLot: {
    src: galCrackVisionLot,
    alt: 'Crew member filling cracks with a walk-behind applicator across an industrial lot',
    description: 'Crack filling across the lot at Vision Bioenergy Oilseeds in Nampa.',
    location: 'Nampa, Idaho',
  },
  galCrackDriveway: {
    src: galCrackDriveway,
    alt: 'Crew member pushing a walk-behind machine along the cracks of a long residential driveway',
    description: 'Crack filling on a residential driveway.',
  },
  galPatchRake: {
    src: galPatchRake,
    alt: 'Crew member raking fresh hot-mix asphalt level in front of the paver in an apartment parking lot',
    description: 'Raking hot-mix level during a parking lot patch repair.',
  },
  galPatchAlley: {
    src: galPatchAlley,
    alt: 'Long strip of fresh black asphalt down an alley between buildings, marked with orange delineators',
    description: 'A long asphalt patch down a commercial alley.',
  },
  galPatchSawCut: {
    src: galPatchSawCut,
    alt: 'Worker saw-cutting the edge of a damaged asphalt section with a walk-behind saw',
    description: 'Saw-cutting the edge of a damaged section before it is removed.',
  },
  galPatchMaverikSkid: {
    src: galPatchMaverikSkid,
    alt: 'Skid steer clearing out a section of damaged pavement in front of gas station fuel pumps',
    description: 'Removing the damaged section at the Maverik gas station in Boise.',
    location: 'Boise, Idaho',
  },
  galPatchMaverikBase: {
    src: galPatchMaverikBase,
    alt: 'Saw-cut rectangle with a compacted gravel base, ready for asphalt',
    description: 'The saw-cut area with its base rebuilt and compacted, at the Maverik job in Boise.',
    location: 'Boise, Idaho',
  },
  galPatchMaverikDone: {
    src: galPatchMaverikDone,
    alt: 'Finished rectangular asphalt patch marked off with orange cones in a gas station lot',
    description: 'Saw-cut patch at a Maverik gas station in Boise, compacted flush with the lot around it.',
    location: 'Boise, Idaho',
  },
  galPatchTwinFalls: {
    src: galPatchTwinFalls,
    alt: 'Panoramic view of a large area of new asphalt on a commercial lot, with a roller at the far side',
    description: 'A large commercial asphalt repair in Twin Falls, Idaho.',
    location: 'Twin Falls, Idaho',
  },
  galPaveCaldwellRoller: {
    src: galPaveCaldwellRoller,
    alt: 'Operator on a double-drum roller compacting a freshly paved asphalt driveway',
    description: 'Asphalt driveway paving in Caldwell: about 2,500 sq ft with a 2.5 to 3 inch hot-mix mat.',
    location: 'Caldwell, Idaho',
  },
  galPaveCaldwellGrading: {
    src: galPaveCaldwellGrading,
    alt: 'Compact track loader grading the gravel base for a new driveway',
    description: 'Grading the base before paving on the Caldwell driveway job.',
    location: 'Caldwell, Idaho',
  },
  galPaveCaldwellLoading: {
    src: galPaveCaldwellLoading,
    alt: 'Loader bucket tipping steaming hot-mix asphalt into the paver hopper',
    description: 'Loading hot-mix into the paver on the Caldwell driveway job.',
    location: 'Caldwell, Idaho',
  },
  galPaveCaldwellPlate: {
    src: galPaveCaldwellPlate,
    alt: 'Plate compactor working the edge of fresh asphalt next to a chain-link fence',
    description: 'Compacting the edge by hand along the fence on the Caldwell driveway job.',
    location: 'Caldwell, Idaho',
  },
  galPaveTwinFallsWarehouse: {
    src: galPaveTwinFallsWarehouse,
    alt: 'Fresh asphalt paving in front of a white commercial warehouse',
    description: 'Asphalt paving at a commercial warehouse in Twin Falls, Idaho.',
    location: 'Twin Falls, Idaho',
  },
  galPaveTwinFallsReplaced: {
    src: galPaveTwinFallsReplaced,
    alt: 'New asphalt surface where the old pavement was removed and replaced',
    description: 'Old pavement removed and replaced with new asphalt in Twin Falls, Idaho.',
    location: 'Twin Falls, Idaho',
  },
  galPavePaver: {
    src: galPavePaver,
    alt: 'Crew member on a paver laying hot-mix asphalt on a commercial parking lot',
    description: 'Our paver laying new asphalt on a commercial lot.',
  },
  galPaveSkidHopper: {
    src: galPaveSkidHopper,
    alt: 'Skid steer bucket dumping hot-mix asphalt into the paver hopper',
    description: 'Feeding hot-mix into the paver hopper.',
  },
  galPaveOpenHopper: {
    src: galPaveOpenHopper,
    alt: 'Two crew members running a paver with its hopper wings open on a parking lot',
    description: 'Two of the crew running the paver on a parking lot.',
  },
  galPaveCrew: {
    src: galPaveCrew,
    alt: 'Two crew members working a paver and a hand tool on fresh asphalt over a gravel base',
    description: 'The paving crew at work.',
  },
  galPaveMat: {
    src: galPaveMat,
    alt: 'Paver laying a mat of fresh asphalt over a prepared gravel base',
    description: 'Fresh asphalt going down over a prepared gravel base.',
  },
  galBollardsTank: {
    src: galBollardsTank,
    alt: 'Yellow safety bollards around a fuel tank beside a metal industrial building',
    description: 'Safety bollards protecting an industrial building.',
  },
  galBollardsWall: {
    src: galBollardsWall,
    alt: 'Row of yellow steel bollards along the wall of a metal commercial building',
    description: 'A row of steel bollards along a building wall.',
  },
  galBollardsFence: {
    src: galBollardsFence,
    alt: 'Row of yellow bollards installed along a chain-link fence beside a road',
    description: 'Bollards set along a fence line.',
  },
  galBollardsRed: {
    src: galBollardsRed,
    alt: 'Red bollards and concrete parking blocks along a storefront with fresh yellow stall lines',
    description: 'Bollards, parking blocks and new stall lines along a storefront.',
  },
  galParkingBlocks: {
    src: galParkingBlocks,
    alt: 'Concrete parking blocks set at the head of freshly striped stalls',
    description: 'Parking blocks set at the head of freshly striped stalls.',
  },
  galParkingBlocksRow: {
    src: galParkingBlocksRow,
    alt: 'Long row of new concrete parking blocks and white stall lines on fresh asphalt',
    description: 'A long row of parking blocks on a newly striped lot.',
  },
  galParkingSign: {
    src: galParkingSign,
    alt: 'Crew member bolting a reserved accessible parking sign to a post on a truck tailgate',
    description: 'Installing a reserved accessible parking sign on a post.',
  },
  galAdaBollardsBlocks: {
    src: galAdaBollardsBlocks,
    alt: 'Storefront parking with yellow stall lines, blue accessible stalls, parking blocks and bollards',
    description: 'An accessible stall with bollards and parking blocks.',
  },
  galGravelDriveway: {
    src: galGravelDriveway,
    alt: 'Wide gravel driveway with fresh rock spread and leveled',
    description: 'A gravel driveway with fresh rock spread and leveled.',
  },
  galGravelYard: {
    src: galGravelYard,
    alt: 'Fresh gravel spread across a fenced backyard',
    description: 'Gravel delivered and spread at a residential property.',
  },
  galDumpTruck: {
    src: galDumpTruck,
    alt: 'White Superior Striping dump truck parked on a gravel lot',
    description: 'The dump truck we haul rock with.',
  },
  galGravelHouse: {
    src: galGravelHouse,
    alt: 'Crushed rock spread around a gray house and outbuildings with white fences',
    description: 'Crushed rock spread across a driveway and yard.',
  },
  galGravelCarport: {
    src: galGravelCarport,
    alt: 'Crushed rock parking area around a metal carport beside a white fence',
    description: 'A gravel parking area around a carport.',
  },
  galGravelLoop: {
    src: galGravelLoop,
    alt: 'Gravel driveway looping around a planted island toward a red shed',
    description: 'A gravel driveway spread and leveled around a planted island.',
  },
  galGravelSidePath: {
    src: galGravelSidePath,
    alt: 'Gravel side path running along a house toward the street',
    description: 'A gravel path along the side of a house.',
  },
  galTruckLoading: {
    src: galTruckLoading,
    alt: 'Loader tipping aggregate into the Superior Striping dump truck at a gravel pit',
    description: 'Loading the dump truck with aggregate.',
  },
  // Fotos de los casos de estudio, tomadas de las páginas de caso del sitio anterior (2026-12-01)
  caseMavGrading: {
    src: caseMavGrading,
    alt: 'Two crew members shoveling and grading gravel base inside a saw-cut patch next to a curb',
    description: 'Clearing broken asphalt and grading the base at the Maverik patch job in Boise.',
    location: 'Boise, Idaho',
  },
  caseMavRoller: {
    src: caseMavRoller,
    alt: 'Operator on a yellow double drum roller compacting a fresh asphalt patch along a curb',
    description: 'Rolling the new hot-mix patch at the Maverik job in Boise.',
    location: 'Boise, Idaho',
  },
  caseCalLute: {
    src: caseCalLute,
    alt: 'Crew member leveling fresh asphalt with a lute right behind the paver screed',
    description: 'Hand leveling the 2.5 to 3 inch mat on the Caldwell driveway job.',
    location: 'Caldwell, Idaho',
  },
  caseChuPrep: {
    src: caseChuPrep,
    alt: 'Crew member with a backpack blower clearing debris off parking stall lines by a fence',
    description: 'Blowing the stalls clean before painting at the church lot in Boise.',
    location: 'Boise, Idaho',
  },
  caseChuIsland: {
    src: caseChuIsland,
    alt: 'Fresh white stall lines around a curbed grass island with a shade tree',
    description: 'Restriped stalls around the tree island at the church lot in Boise.',
    location: 'Boise, Idaho',
  },
  caseVisPrep: {
    src: caseVisPrep,
    alt: 'Crew member cleaning out cracks on a gray industrial parking lot in front of a building',
    description: 'Prepping cracks before hot rubber at Vision Bioenergy Oilseeds in Nampa.',
    location: 'Nampa, Idaho',
  },
  caseVisPrimer: {
    src: caseVisPrimer,
    alt: 'Crew member spreading white primer with a squeegee along a joint between asphalt and concrete',
    description: 'Priming the pavement transition joint before sealcoating at Vision Bioenergy Oilseeds in Nampa.',
    location: 'Nampa, Idaho',
  },
  rapKunaHero: {
    src: rapKunaHero,
    alt: 'Finished recycled asphalt parking lot in Kuna with rows of white concrete parking blocks',
    description: 'A recycled asphalt lot we built in Kuna, rolled flat with parking blocks pinned in place.',
    location: 'Kuna, Idaho',
  },
  rapKunaRolling: {
    src: rapKunaRolling,
    alt: 'Double drum roller compacting dark recycled asphalt over a graded yard in Kuna',
    description: 'Rolling the first strip of recycled asphalt on a store yard in Kuna.',
    location: 'Kuna, Idaho',
  },
  rapCaldwellPad: {
    src: rapCaldwellPad,
    alt: 'Recycled asphalt pad around a metal shop with two roll-up doors in Caldwell',
    description: 'A recycled asphalt pad around a shop in Caldwell, about 4 inches over a new base.',
    location: 'Caldwell, Idaho',
  },
  gravelNampaWide: {
    src: gravelNampaWide,
    alt: 'Fresh crushed gravel driveway in Nampa running back to a red shed, with a white rail fence',
    description: 'A Nampa driveway after the 3/4-inch chip was spread and rolled.',
    location: 'Nampa, Idaho',
  },
} satisfies Record<string, SiteImage>;

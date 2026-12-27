import { buildingUseChange, majorRepair, neighborhoodFacility, penaltyCharge } from './existing';
import { hostelData } from './hostelData';
import { farmShelter, hostelConversion, multiHousehold, warehousePermit } from './newBuild';
import { floorAreaRatio, sunlightSetback } from './scale';
import { legalizationCost, penaltyOrLegalization, rooftopBalcony, shopVillaParking } from './legalizationQuestions';
import { retroactivePermit } from './retroactivePermit';
import type { PostBody } from './types';

/** 글 주소(slug)별 본문. 글 화면에서만 불러온다. */
export const postBodies: Record<string, PostBody> = {
  'sunlight-setback-2026': sunlightSetback,
  'multi-household-housing-types': multiHousehold,
  'retroactive-building-permit': retroactivePermit,
  'legalization-cost': legalizationCost,
  'rooftop-balcony-legalization': rooftopBalcony,
  'shop-villa-legalization-parking': shopVillaParking,
  'penalty-or-legalization': penaltyOrLegalization,
  'building-penalty-charge': penaltyCharge,
  'building-use-change': buildingUseChange,
  'floor-area-ratio-calculator': floorAreaRatio,
  'neighborhood-facility-types': neighborhoodFacility,
  'major-repair-scope': majorRepair,
  'warehouse-building-permit': warehousePermit,
  'seoul-hostel-conversion-data': hostelData,
  'hostel-hotel-conversion': hostelConversion,
  'farm-hut-rural-shelter': farmShelter,
};

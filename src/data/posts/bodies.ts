import { aiArchitectureTools } from './aiArchitectureTools';
import { buildingAct2027 } from './buildingAct2027';
import { buildingAgreement } from './buildingAgreement';
import { buildingUseChangeCost } from './buildingUseChangeCost';
import { cafeRestaurantConversion } from './cafeRestaurantConversion';
import { clinicHospitalConversion } from './clinicHospitalConversion';
import { constructionDeliveryCm } from './constructionDeliveryCm';
import { constructionSupervision } from './constructionSupervision';
import { dataCenterPermit } from './dataCenterPermit';
import { demolitionPermit } from './demolitionPermit';
import { designFeeContract } from './designFeeContract';
import { buildingUseChange, majorRepair, neighborhoodFacility, penaltyCharge } from './existing';
import { existingBuildingElevator } from './existingBuildingElevator';
import { feasibilityStudy } from './feasibilityStudy';
import { greenRemodelingZeb } from './greenRemodelingZeb';
import { hostelData } from './hostelData';
import { mechanicalParking } from './mechanicalParking';
import { farmShelter, hostelConversion, multiHousehold, warehousePermit } from './newBuild';
import { oldBuildingRemodel } from './oldBuildingRemodel';
import { publicArchitectureRenewal } from './publicArchitectureRenewal';
import { redevelopmentLegalization } from './redevelopmentLegalization';
import { floorAreaRatio, sunlightSetback } from './scale';
import { legalizationCost, penaltyOrLegalization, rooftopBalcony, shopVillaParking } from './legalizationQuestions';
import { legalizationCases } from './legalizationCases';
import { retroactivePermit } from './retroactivePermit';
import { seniorResidenceDaycare } from './seniorResidenceDaycare';
import { seoulLodgingFinancing } from './seoulLodgingFinancing';
import { servicedResidenceConversion } from './servicedResidenceConversion';
import { smallBuildingValueAdd } from './smallBuildingValueAdd';
import { smallScaleRedevelopment } from './smallScaleRedevelopment';
import { violationRelease } from './violationRelease';
import type { PostBody } from './types';

/** 글 주소(slug)별 본문. 글 화면에서만 불러온다. */
export const postBodies: Record<string, PostBody> = {
  'building-use-change-cost': buildingUseChangeCost,
  'redevelopment-violation-legalization-guide': redevelopmentLegalization,
  'senior-residence-daycare-guide': seniorResidenceDaycare,
  'small-scale-redevelopment-old-newtown': smallScaleRedevelopment,
  'clinic-hospital-building-conversion': clinicHospitalConversion,
  'green-remodeling-zeb-guide': greenRemodelingZeb,
  'small-building-value-add-remodeling': smallBuildingValueAdd,
  'public-architecture-renewal-competition': publicArchitectureRenewal,
  'data-center-building-permit-guide': dataCenterPermit,
  'construction-delivery-turnkey-cm-guide': constructionDeliveryCm,
  'ai-architecture-feasibility-tools-comparison': aiArchitectureTools,
  'architect-design-fee-contract-checklist': designFeeContract,
  'house-to-cafe-restaurant-conversion': cafeRestaurantConversion,
  'construction-supervision-types-guide': constructionSupervision,
  'building-act-changes-2027': buildingAct2027,
  'feasibility-study-before-buying-land': feasibilityStudy,
  'old-building-remodel-vs-rebuild': oldBuildingRemodel,
  'sunlight-setback-2026': sunlightSetback,
  'building-agreement-narrow-lot': buildingAgreement,
  'multi-household-housing-types': multiHousehold,
  'legalization-examples': legalizationCases,
  'violation-building-removal-release': violationRelease,
  'retroactive-building-permit': retroactivePermit,
  'legalization-cost': legalizationCost,
  'rooftop-balcony-legalization': rooftopBalcony,
  'shop-villa-legalization-parking': shopVillaParking,
  'penalty-or-legalization': penaltyOrLegalization,
  'building-penalty-charge': penaltyCharge,
  'mechanical-parking-removal': mechanicalParking,
  'existing-building-elevator': existingBuildingElevator,
  'building-use-change': buildingUseChange,
  'floor-area-ratio-calculator': floorAreaRatio,
  'neighborhood-facility-types': neighborhoodFacility,
  'major-repair-scope': majorRepair,
  'building-demolition-permit-supervision': demolitionPermit,
  'warehouse-building-permit': warehousePermit,
  'serviced-residence-officetel-conversion': servicedResidenceConversion,
  'seoul-lodging-remodeling-financing': seoulLodgingFinancing,
  'seoul-hostel-conversion-data': hostelData,
  'hostel-hotel-conversion': hostelConversion,
  'farm-hut-rural-shelter': farmShelter,
};

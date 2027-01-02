import { academyUseChange } from './academyUseChange';
import { aiArchitectureTools } from './aiArchitectureTools';
import { balconyAtticPiloti } from './balconyAtticPiloti';
import { buildingAct2027 } from './buildingAct2027';
import { buildingAgreement } from './buildingAgreement';
import { buildingExtension } from './buildingExtension';
import { buildingUseChangeCost } from './buildingUseChangeCost';
import { cafeRestaurantConversion } from './cafeRestaurantConversion';
import { clinicHospitalConversion } from './clinicHospitalConversion';
import { constructionDeliveryCm } from './constructionDeliveryCm';
import { constructionLoanDocs } from './constructionLoanDocs';
import { constructionSupervision } from './constructionSupervision';
import { dataCenterPermit } from './dataCenterPermit';
import { demolitionPermit } from './demolitionPermit';
import { developmentPermit } from './developmentPermit';
import { designContractDispute } from './designContractDispute';
import { designFeeContract } from './designFeeContract';
import { designVeCost } from './designVeCost';
import { detachedHouseRemodeling } from './detachedHouseRemodeling';
import { buildingUseChange, majorRepair, neighborhoodFacility, penaltyCharge } from './existing';
import { existingBuildingElevator } from './existingBuildingElevator';
import { feasibilityStudy } from './feasibilityStudy';
import { finalInspectionChecklist } from './finalInspectionChecklist';
import { gangnamLegalization } from './gangnamLegalization';
import { gangnamViolationCost } from './gangnamViolationCost';
import { gangnamYeoksamRooftopSimulation } from './gangnamYeoksamRooftopSimulation';
import { greenRemodelingZeb } from './greenRemodelingZeb';
import { hostelData } from './hostelData';
import { hostelGosiwonProfitability } from './hostelGosiwonProfitability';
import { mechanicalParking } from './mechanicalParking';
import { mixedUseHouseTax } from './mixedUseHouseTax';
import { narrowRoadBlindLand } from './narrowRoadBlindLand';
import { farmShelter, hostelConversion, multiHousehold, warehousePermit } from './newBuild';
import { oldBuildingRemodel } from './oldBuildingRemodel';
import { permitVsNotification } from './permitVsNotification';
import { publicArchitectureRenewal } from './publicArchitectureRenewal';
import { rcExteriorInsulation } from './rcExteriorInsulation';
import { redevelopmentLegalization } from './redevelopmentLegalization';
import { floorAreaRatio, sunlightSetback } from './scale';
import { legalizationCost, penaltyOrLegalization, rooftopBalcony, shopVillaParking } from './legalizationQuestions';
import { legalizationCases } from './legalizationCases';
import { legalizationCompletionProof } from './legalizationCompletionProof';
import { legalizationTaxOrdinance } from './legalizationTaxOrdinance';
import { retroactivePermit } from './retroactivePermit';
import { seismicStructural } from './seismicStructural';
import { seniorResidenceDaycare } from './seniorResidenceDaycare';
import { seoulLodgingFinancing } from './seoulLodgingFinancing';
import { servicedResidenceConversion } from './servicedResidenceConversion';
import { shopHouseParking } from './shopHouseParking';
import { slopeSiteRetainingWall } from './slopeSiteRetainingWall';
import { smallBuildingValueAdd } from './smallBuildingValueAdd';
import { smallScaleRedevelopment } from './smallScaleRedevelopment';
import { useChangeDocumentsProcedure } from './useChangeDocumentsProcedure';
import { useChangeSelfFiling } from './useChangeSelfFiling';
import { villaCommonAreaConsent } from './villaCommonAreaConsent';
import { violationBuyingLease } from './violationBuyingLease';
import { violationCorrectiveTimeline } from './violationCorrectiveTimeline';
import { violationRelease } from './violationRelease';
import type { PostBody } from './types';

/** 글 주소(slug)별 본문. 글 화면에서만 불러온다. */
export const postBodies: Record<string, PostBody> = {
  'gangnam-yeoksam-rooftop-legalization-simulation': gangnamYeoksamRooftopSimulation,
  'hostel-vs-gosiwon-conversion-profitability': hostelGosiwonProfitability,
  'gangnam-violation-cost-comparison': gangnamViolationCost,
  'building-use-change-documents-procedure': useChangeDocumentsProcedure,
  'legalization-completion-date-proof': legalizationCompletionProof,
  'villa-common-area-legalization-consent': villaCommonAreaConsent,
  'violation-corrective-order-penalty-timeline': violationCorrectiveTimeline,
  'violation-legalization-tax-ordinance': legalizationTaxOrdinance,
  'development-permit-guide': developmentPermit,
  'balcony-attic-piloti-area-exclusion': balconyAtticPiloti,
  'mixed-use-house-capital-gains-tax-design': mixedUseHouseTax,
  'academy-use-change-500sqm-checklist': academyUseChange,
  'narrow-road-blind-land-building-permit': narrowRoadBlindLand,
  'building-approval-final-inspection-checklist': finalInspectionChecklist,
  'seismic-structural-engineer-requirements': seismicStructural,
  'building-permit-vs-notification-seumter': permitVsNotification,
  'shop-house-parking-circulation-planning': shopHouseParking,
  'rc-exterior-insulation-thermal-bridge-condensation': rcExteriorInsulation,
  'design-ve-cost-reduction-without-quality-loss': designVeCost,
  'construction-loan-progress-documents': constructionLoanDocs,
  'design-contract-termination-copyright-dispute': designContractDispute,
  'slope-site-retaining-wall-soil-survey': slopeSiteRetainingWall,
  'gangnam-violation-building-legalization': gangnamLegalization,
  'building-extension-permit-vs-notification': buildingExtension,
  'detached-house-remodeling-permit-guide': detachedHouseRemodeling,
  'use-change-without-architect-self-filing': useChangeSelfFiling,
  'violation-building-buying-lease-checklist': violationBuyingLease,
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

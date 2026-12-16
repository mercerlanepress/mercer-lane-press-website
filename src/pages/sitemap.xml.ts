import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { books } from '../data/books';
import { authors } from '../data/authors';

export const GET: APIRoute = async () => {
  const guides = await getCollection('guides');
  const localBusinessAiGuides = await getCollection('localBusinessAiGuides');
  const aiScamDefenceGuides = await getCollection('aiScamDefenceGuides');
  const reactiveDogWalkingGuides = await getCollection('reactiveDogWalkingGuides');
  const dogEnrichmentGuides = await getCollection('dogEnrichmentGuides');
  const cooperativeCareGuides = await getCollection('cooperativeCareGuides');
  const rescueDogFirst90DaysGuides = await getCollection('rescueDogFirst90DaysGuides');
  const overArousedDogGuides = await getCollection('overArousedDogGuides');
  const familyAdminGuides = await getCollection('familyAdminGuides');
  const heatPumpOwnerGuides = await getCollection('heatPumpOwnerGuides');
  const solarPanelOwnerGuides = await getCollection('solarPanelOwnerGuides');
  const underfloorHeatingOwnerGuides = await getCollection('underfloorHeatingOwnerGuides');
  const localAiGuides = await getCollection('localAiGuides');
  const beginnerTelescopeObservingGuides = await getCollection('beginnerTelescopeObservingGuides');
  const deepSkyAstrophotographyGuides = await getCollection('deepSkyAstrophotographyGuides');
  const constructionEstimatingGuides = await getCollection('constructionEstimatingGuides');
  const landscapeContractorEstimatingGuides = await getCollection('landscapeContractorEstimatingGuides');
  const homeAssistantMatterThreadGuides = await getCollection('homeAssistantMatterThreadGuides');
  const genealogyBrickWallGuides = await getCollection('genealogyBrickWallGuides');
  const powerAutomateGuides = await getCollection('powerAutomateGuides');
  const pickleballDoublesGuides = await getCollection('pickleballDoublesGuides');
  const youthSoccerCoachingGuides = await getCollection('youthSoccerCoachingGuides');
  const hamRadioTechnicianExamGuides = await getCollection('hamRadioTechnicianExamGuides');
  const epa608UniversalExamGuides = await getCollection('epa608UniversalExamGuides');
  const firstYearHomeownerGuides = await getCollection('firstYearHomeownerGuides');
  const propertyManagerAiGuides = await getCollection('propertyManagerAiGuides');
  const bookkeeperAiGuides = await getCollection('bookkeeperAiGuides');
  const maintenancePlanningGuides = await getCollection('maintenancePlanningGuides');
  const aquariumTroubleshootingGuides = await getCollection('aquariumTroubleshootingGuides');
  const homeInspectionReportingGuides = await getCollection('homeInspectionReportingGuides');
  const vendingMachineRouteGuides = await getCollection('vendingMachineRouteGuides');
  const poolTroubleshootingGuides = await getCollection('poolTroubleshootingGuides');
  const manufacturingSupervisionGuides = await getCollection('manufacturingSupervisionGuides');
  const hotelHousekeepingSupervisionGuides = await getCollection('hotelHousekeepingSupervisionGuides');
  const hrAiGuides = await getCollection('hrAiGuides');
  const executiveAssistantAiGuides = await getCollection('executiveAssistantAiGuides');
  const reliableRecallGuides = await getCollection('reliableRecallGuides');
  const smallFleetMaintenanceGuides = await getCollection('smallFleetMaintenanceGuides');
  const paths = [
    '/tools/landscape-bid-readiness-checklist/',
    '/tools/landscape-estimating-job-costing-system/',
    '/tools/construction-labor-cost-reference/', '/tools/us-heat-pump-running-cost-by-state/',
    '/tools/5g-disconnection-evidence-builder/',
    '/tools/housekeeping-workload-balancer/',
    '/tools/heat-pump-bill-increase-analyser/',
    '/tools/heat-pump-running-cost-calculator/',
    '/tools/fleet-maintenance-due-calculator/', '/tools/small-fleet-maintenance-system/',
    '/tools/family-admin-reset-planner/', '/tools/family-admin-operating-system/', '/books/stop-drowning-in-family-admin/', '/family-admin/',
    '/books/the-small-fleet-maintenance-operating-manual/', '/small-fleet-maintenance/',
    '/construction-job-costing/', '/tools/construction-job-profit-calculator/', '/free-tools/performance-review-template-excel/', '/tools/pto-accrual-calculator/', '/tools/hr-manager-toolkit/',
    '/', '/books/', '/authors/', '/guides/', '/tools/', '/tools/contractor-markup-margin-calculator/', '/tools/construction-estimating-system-pro/', '/terms/', '/digital-products/', '/dog-guides/', '/5g-home-internet/', '/local-business-ai/', '/ai-scam-defence/', '/reactive-dog-walking/', '/dog-enrichment/', '/cooperative-care/', '/rescue-dog-first-90-days/', '/over-aroused-dog/', '/reliable-recall/', '/heat-pump-owners/', '/solar-panel-owners/', '/underfloor-heating-owners/', '/local-ai/', '/beginner-telescope-observing/', '/deep-sky-astrophotography/', '/construction-estimating/', '/landscape-contractor-estimating/', '/home-assistant-matter-thread/', '/genealogy-brick-walls/', '/power-automate/', '/pickleball-doubles/', '/youth-soccer-coaching/', '/ham-radio-technician-exam/', '/epa-608-universal-exam/', '/first-year-homeowner/', '/property-manager-ai/', '/bookkeeper-ai/', '/maintenance-planning/', '/aquarium-troubleshooting/', '/home-inspection-reporting/', '/vending-machine-route/', '/pool-troubleshooting/', '/manufacturing-supervision/', '/hotel-housekeeping-supervision/', '/hr-ai/', '/executive-assistant-ai/', '/about/', '/contact/', '/privacy/',
    ...books.map(({ slug }) => '/books/' + slug + '/'),
    ...authors.map(({ slug }) => '/authors/' + slug + '/'),
    ...guides.map(({ id }) => '/5g-home-internet/' + id + '/'),
    ...localBusinessAiGuides.map(({ id }) => '/local-business-ai/' + id + '/'),
    ...aiScamDefenceGuides.map(({ id }) => '/ai-scam-defence/' + id + '/'),
    ...reactiveDogWalkingGuides.map(({ id }) => '/reactive-dog-walking/' + id + '/'),
    ...dogEnrichmentGuides.map(({ id }) => '/dog-enrichment/' + id + '/'),
    ...cooperativeCareGuides.map(({ id }) => '/cooperative-care/' + id + '/'),
    ...rescueDogFirst90DaysGuides.map(({ id }) => '/rescue-dog-first-90-days/' + id + '/'),
    ...overArousedDogGuides.map(({ id }) => '/over-aroused-dog/' + id + '/'),
    ...reliableRecallGuides.map(({ id }) => '/reliable-recall/' + id + '/'),
    ...familyAdminGuides.map(({ id }) => '/family-admin/' + id + '/'),
    ...heatPumpOwnerGuides.map(({ id }) => '/heat-pump-owners/' + id + '/'),
    ...solarPanelOwnerGuides.map(({ id }) => '/solar-panel-owners/' + id + '/'),
    ...underfloorHeatingOwnerGuides.map(({ id }) => '/underfloor-heating-owners/' + id + '/'),
    ...localAiGuides.map(({ id }) => '/local-ai/' + id + '/'),
    ...beginnerTelescopeObservingGuides.map(({ id }) => '/beginner-telescope-observing/' + id + '/'),
    ...deepSkyAstrophotographyGuides.map(({ id }) => '/deep-sky-astrophotography/' + id + '/'),
    ...constructionEstimatingGuides.map(({ id }) => '/construction-estimating/' + id + '/'),
    ...landscapeContractorEstimatingGuides.map(({ id }) => '/landscape-contractor-estimating/' + id + '/'),
    ...homeAssistantMatterThreadGuides.map(({ id }) => '/home-assistant-matter-thread/' + id + '/'),
    ...genealogyBrickWallGuides.map(({ id }) => '/genealogy-brick-walls/' + id + '/'),
    ...powerAutomateGuides.map(({ id }) => '/power-automate/' + id + '/'),
    ...pickleballDoublesGuides.map(({ id }) => '/pickleball-doubles/' + id + '/'),
    ...youthSoccerCoachingGuides.map(({ id }) => '/youth-soccer-coaching/' + id + '/'),
    ...hamRadioTechnicianExamGuides.map(({ id }) => '/ham-radio-technician-exam/' + id + '/'),
    ...epa608UniversalExamGuides.map(({ id }) => '/epa-608-universal-exam/' + id + '/'),
    ...firstYearHomeownerGuides.map(({ id }) => '/first-year-homeowner/' + id + '/'),
    ...propertyManagerAiGuides.map(({ id }) => '/property-manager-ai/' + id + '/'),
    ...bookkeeperAiGuides.map(({ id }) => '/bookkeeper-ai/' + id + '/'),
    ...maintenancePlanningGuides.map(({ id }) => '/maintenance-planning/' + id + '/'),
    ...aquariumTroubleshootingGuides.map(({ id }) => '/aquarium-troubleshooting/' + id + '/'),
    ...homeInspectionReportingGuides.map(({ id }) => '/home-inspection-reporting/' + id + '/'),
    ...vendingMachineRouteGuides.map(({ id }) => '/vending-machine-route/' + id + '/'),
    ...poolTroubleshootingGuides.map(({ id }) => '/pool-troubleshooting/' + id + '/'),
    ...manufacturingSupervisionGuides.map(({ id }) => '/manufacturing-supervision/' + id + '/'),
    ...hotelHousekeepingSupervisionGuides.map(({ id }) => '/hotel-housekeeping-supervision/' + id + '/'),
    ...hrAiGuides.map(({ id }) => '/hr-ai/' + id + '/'),
    ...executiveAssistantAiGuides.map(({ id }) => '/executive-assistant-ai/' + id + '/'),
    ...smallFleetMaintenanceGuides.map(({ id }) => '/small-fleet-maintenance/' + id + '/')
  ];
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + paths.map(path => '\n  <url><loc>https://mercerlanepress.com' + path + '</loc></url>').join('') + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};

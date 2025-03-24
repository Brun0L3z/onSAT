import { caseStudies } from '@/lib/constants';
import CaseStudyTemplate from './CaseStudyTemplate';

export default function CityTransitOptimizationPage() {
  const caseStudy = caseStudies.find(cs => cs.id === 'city-transit-optimization');
  return <CaseStudyTemplate caseStudy={caseStudy} />;
}
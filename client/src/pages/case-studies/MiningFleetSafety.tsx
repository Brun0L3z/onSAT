import { caseStudies } from '@/lib/constants';
import CaseStudyTemplate from './CaseStudyTemplate';

export default function MiningFleetSafetyPage() {
  const caseStudy = caseStudies.find(cs => cs.id === 'mining-fleet-safety');
  return <CaseStudyTemplate caseStudy={caseStudy} />;
}
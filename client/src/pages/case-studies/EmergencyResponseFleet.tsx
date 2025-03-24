import { caseStudies } from '@/lib/constants';
import CaseStudyTemplate from './CaseStudyTemplate';

export default function EmergencyResponseFleetPage() {
  const caseStudy = caseStudies.find(cs => cs.id === 'emergency-response-fleet');
  return <CaseStudyTemplate caseStudy={caseStudy} />;
}
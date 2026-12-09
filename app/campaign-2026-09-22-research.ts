import type { ResearchPost } from './fleet-data';
import { buildResearchSections, type ResearchStudyTopic } from './campaign-2026-09-18-research';

export const september22ResearchDate = '2026-09-23';
const sources = [
  {name:'NIST: Cybersecurity Framework 2.0',url:'https://www.nist.gov/cyberframework'},
  {name:'NIST: SP 800-53 Rev. 5 Security and Privacy Controls',url:'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final'},
  {name:'NIST: SP 800-171 Rev. 3',url:'https://csrc.nist.gov/pubs/sp/800/171/r3/final'},
  {name:'Philippine National Privacy Commission: Data Privacy Act',url:'https://privacy.gov.ph/data-privacy-act/'},
  {name:'Philippine National Privacy Commission: Implementing Rules',url:'https://privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012/'},
  {name:'Philippine Statistics Authority: Labor Force Survey',url:'https://psa.gov.ph/statistics/labor-force-survey'},
  {name:'World Bank: Philippines Digital Economy Report',url:'https://documents1.worldbank.org/curated/en/796871601650398190/pdf/Philippines-Digital-Economy-Report-2020-A-Better-Normal-Under-COVID-19-Digitalizing-the-Philippine-Economy-Now.pdf'},
  {name:'ISO: ISO 9001 Quality Management Systems',url:'https://www.iso.org/iso-9001-quality-management.html'},
  {name:'FTC: CAN-SPAM Act Compliance Guide',url:'https://www.ftc.gov/business-guidance/privacy-security/can-spam-act-compliance-guide-business'},
  {name:'UK ICO: Right to Erasure',url:'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/'}
] as const;

const topics: readonly ResearchStudyTopic[] = [

];

export const september22ResearchPosts: readonly ResearchPost[] = topics.map((topic) => ({
  slug: topic.slug,
  title: topic.title,
  excerpt: topic.excerpt,
  published: september22ResearchDate,
  thumbnail: '/research/research-default.svg',
  cluster: topic.subject.includes('authority') || topic.subject.includes('retention') ? 'Hiring Controls' : 'Workflow Design',
  stats: ['Evidence-complete, boundary-correct disposition is the primary measure', 'Sources and operating assumptions checked September 22, 2026'],
  sections: buildResearchSections(topic),
  sources,
  serviceHandoff: {href:topic.service,label:topic.label,body:`Turn the findings on ${topic.subject} into a bounded Philippines-based role brief with documented access, examples, review, and escalation.`}
}));

import type { ResearchPost } from './fleet-data';
import { buildResearchSections, type ResearchStudyTopic } from './campaign-2026-09-18-research';

export const september25ResearchDate = '2026-09-25';

const sources = [
  {name:'NIST: Cybersecurity Framework 2.0',url:'https://www.nist.gov/cyberframework'},
  {name:'NIST: CSF 2.0 Quick-Start Guides',url:'https://www.nist.gov/cyberframework/quick-start-guides'},
  {name:'NIST: SP 800-53 Rev. 5 Security and Privacy Controls',url:'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final'},
  {name:'NIST: SP 800-171 Rev. 3',url:'https://csrc.nist.gov/pubs/sp/800/171/r3/final'},
  {name:'CISA: Cybersecurity Performance Goals',url:'https://www.cisa.gov/cyber-guidance/cybersecurity-performance-goals'},
  {name:'Philippine National Privacy Commission: Data Privacy Act',url:'https://privacy.gov.ph/data-privacy-act/'},
  {name:'Philippine National Privacy Commission: Implementing Rules and Regulations',url:'https://privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012/'},
  {name:'Philippine National Privacy Commission: Advisories and Circulars',url:'https://privacy.gov.ph/pips-and-pics/advisories-circulars/'},
  {name:'U.S. GAO: Standards for Internal Control in the Federal Government',url:'https://www.gao.gov/products/gao-14-704g'},
  {name:'U.S. Department of Labor: Protecting Temporary Workers',url:'https://www.osha.gov/temporaryworkers'}
] as const;

const topics: readonly ResearchStudyTopic[] = [

];

export const september25ResearchPosts: readonly ResearchPost[] = topics.map((topic, index) => ({
  slug: topic.slug,
  title: topic.title,
  excerpt: topic.excerpt,
  published: september25ResearchDate,
  thumbnail: '/research/research-default.svg',
  cluster: index === 0 || index === 3 ? 'Hiring Controls' : index === 2 ? 'Scope Benchmarks' : 'Workflow Design',
  stats: ['Primary measure: evidence-complete, boundary-correct disposition', 'Sources and operating assumptions checked September 25, 2026'],
  sections: buildResearchSections(topic),
  sources,
  serviceHandoff: {href:topic.service,label:topic.label,body:`Turn the findings on ${topic.subject} into a bounded Philippines-based role brief with documented access, examples, review, and escalation.`}
}));

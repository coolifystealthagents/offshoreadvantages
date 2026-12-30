import { december30BlogDetails, december30BlogPosts } from './campaign-2026-12-30-blog';
import { december29BlogDetails, december29BlogPosts } from './campaign-2026-12-29-blog';
import { december18BlogDetails, december18BlogPosts } from './campaign-2026-12-18-blog';
import { december17BlogDetails, december17BlogPosts } from './campaign-2026-12-17-blog';
import { december16BlogDetails, december16BlogPosts } from './campaign-2026-12-16-blog';
import { october22BlogDetails, october22BlogPosts } from './campaign-2026-10-22';
import { october26BlogDetails, october26BlogPosts } from './campaign-2026-10-26-blog';
import { october27BlogDetails, october27BlogPosts } from './campaign-2026-10-27-blog';
import { november03BlogDetails, november03BlogPosts } from './campaign-2026-11-03-blog';
import { november06BlogDetails, november06BlogPosts } from './campaign-2026-11-06-blog';
import { november11BlogDetails, november11BlogPosts } from './campaign-2026-11-11-blog';
import { november10BlogDetails, november10BlogPosts } from './campaign-2026-11-10-blog';
import { november09BlogDetails, november09BlogPosts } from './campaign-2026-11-09-blog';
import { november08BlogDetails, november08BlogPosts } from './campaign-2026-11-08-blog';
import { november07BlogDetails, november07BlogPosts } from './campaign-2026-11-07-blog';
import { november05BlogDetails, november05BlogPosts } from './campaign-2026-11-05-blog';
import { november04BlogDetails, november04BlogPosts } from './campaign-2026-11-04-blog';
import { november02BlogDetails, november02BlogPosts } from './campaign-2026-11-02-blog';
import { october25BlogDetails, october25BlogPosts } from './campaign-2026-10-25-blog';
import { october8BlogDetails, october8BlogPosts } from './campaign-2026-10-08';
import { october5BlogDetails, october5BlogPosts } from './campaign-2026-10-05';
import { october2BlogDetails, october2BlogPosts } from './campaign-2026-10-02';
import { september28BlogDetails, september28BlogPosts } from './campaign-2026-09-28';
import { september25BlogDetails, september25BlogPosts } from './campaign-2026-09-25';
import { september24BlogDetails, september24BlogPosts } from './campaign-2026-09-24';
import { september23Run2BlogDetails, september23Run2BlogPosts } from './campaign-2026-09-23-run2';
import { september23BlogDetails, september23BlogPosts } from './campaign-2026-09-23';
import { september19BlogDetails, september19BlogPosts } from './campaign-2026-09-19';
import { september18BlogDetails, september18BlogPosts } from './campaign-2026-09-18';
import { september10BlogDetails, september10BlogPosts } from './campaign-2026-09-10';
import { september9BlogDetails, september9BlogPosts } from './campaign-2026-09-09';
import { september8BlogDetails, september8BlogPosts } from './campaign-2026-09-08';
import { september7BlogDetails, september7BlogPosts } from './campaign-2026-09-07';
import { september4BlogDetails, september4BlogPosts } from './campaign-2026-09-04';
import { september3BlogDetails, september3BlogPosts } from './campaign-2026-09-03';
import { september2BlogDetails, september2BlogPosts } from './campaign-2026-09-02';
import { september1BlogDetails, september1BlogPosts } from './campaign-2026-09-01';
import { august31BlogDetails, august31BlogPosts } from './campaign-2026-08-31';
import { batchBlogPosts } from './blog-batch-2026-08-10';
import { run2BlogPosts } from './blog-batch-2026-08-10-run2';
import { august11BlogPosts } from './blog-batch-2026-08-11';
import { august13BlogPosts } from './blog-batch-2026-08-13';
import { august14BlogPosts } from './blog-batch-2026-08-14';
import { august17BlogPosts } from './blog-batch-2026-08-17';
import { august18BlogPosts } from './blog-batch-2026-08-18';
import { august19BlogPosts } from './blog-batch-2026-08-19';
import { august20RepairBlogPosts } from './aug20-repair-batch';
import { august21BlogPosts } from './blog-batch-2026-08-21';
import { august23BlogPosts } from './blog-batch-2026-08-23';

export const site = {
  domain: 'OffshoreAdvantages.com',
  slug: 'offshoreadvantages',
  brand: 'Offshore Advantages',
  primary: 'Philippines staffing planning',
  audience: 'leaders deciding whether Filipino talent fits a defined role',
  angle: 'role fit, coverage, handoffs, access, and quality control',
  dark: '#071f2b',
  color: '#15c8d1',
  accent: '#ff6b6b',
  heroImage: '/philippines-team.jpg',
  serviceImage: '/philippines-team.jpg',
  alt: 'Colleagues working through a planning session around a table',
} as const;

export const services = [
  { slug: 'operations-support', title: 'Operations support', desc: 'Build a Filipino operations role around recurring reports, handoffs, vendor follow-up, and documented checks.' },
  { slug: 'customer-support', title: 'Customer support', desc: 'Plan Philippines-based inbox, chat, or ticket support with clear tone, escalation, and review rules.' },
  { slug: 'admin-support', title: 'Admin support', desc: 'Move calendar, inbox, research, and coordination work to Filipino talent without losing approval control.' },
  { slug: 'reporting-and-qa', title: 'Reporting and QA', desc: 'Give a Philippines-based reporting specialist defined source data, deadlines, exception rules, and a named reviewer.' },
] as const;

export const blogPosts = [] as const;

// Daily production batch for 2026-08-07. The explicit records make the audit count committed routes.
export const todayBlogPosts = [
  ['offshore-outsourcing-benefits-scorecard', 'Offshore Outsourcing Benefits Scorecard: What to Measure First'],
  ['offshore-outsourcing-cost-planning', 'Offshore Outsourcing Cost Planning: A Manager Checklist'],
  ['philippines-outsourcing-role-brief', 'Philippines Outsourcing Role Brief: Define the Work Before Hiring'],
  ['offshore-team-handoff-workflow', 'Offshore Team Handoff Workflow: Keep Context With the Work'],
  ['offshore-outsourcing-access-control', 'Offshore Outsourcing Access Control: Start With Least Privilege'],
  ['philippines-remote-team-onboarding', 'Philippines Remote Team Onboarding: A Practical First Week'],
  ['offshore-customer-support-quality', 'Offshore Customer Support Quality: Build a Reviewable Scorecard'],
  ['outsourcing-operations-reporting', 'Outsourcing Operations Reporting: Choose Evidence Over Activity'],
  ['offshore-outsourcing-sop-template', 'Offshore Outsourcing SOP Template: Make Recurring Work Inspectable'],
  ['philippines-staffing-escalation-rules', 'Philippines Staffing Escalation Rules: Protect Decisions and Customers'],
  ['offshore-outsourcing-vendor-questions', 'Offshore Outsourcing Vendor Questions: A Better Discovery Call'],
  ['remote-team-coverage-planning', 'Remote Team Coverage Planning: Match Hours to the Queue'],
  ['offshore-outsourcing-data-handling', 'Offshore Outsourcing Data Handling: Map Every System and Owner'],
  ['philippines-assistant-weekly-review', 'Philippines Assistant Weekly Review: A Simple Manager Agenda'],
  ['offshore-outsourcing-process-improvement', 'Offshore Outsourcing Process Improvement: Fix the Rule Before the Person'],
  ['remote-work-approval-matrix', 'Remote Work Approval Matrix: Keep Exceptions With the Owner'],
  ['offshore-outsourcing-research-brief', 'Offshore Outsourcing Research Brief: Ask a Question You Can Check'],
  ['philippines-team-communication-rhythm', 'Philippines Team Communication Rhythm: Fewer, Better Handoffs'],
  ['offshore-outsourcing-quality-sampling', 'Offshore Outsourcing Quality Sampling: Review a Useful Slice'],
  ['daily-outsourcing-publishing-qa', 'Daily Outsourcing Publishing QA: The Final Preflight Checklist'],
].map(([slug, title]) => ({ slug, title, excerpt: `${title} gives leaders a practical way to plan offshore work, document controls, and review the outcome.`, minutes: 9, published: '2026-08-07', image: '/philippines-team.jpg', citations: ['https://www.nist.gov/privacy-framework', 'https://www.ilo.org/global/topics/non-standard-employment/WCMS_534825/lang--en/index.htm'] }));

export const todayBlogDetails = Object.fromEntries(todayBlogPosts.map((post) => [post.slug, {
  keyTakeaways: ['Define the recurring work and its finish line.', 'Use named accounts, limited access, and a review owner.', 'Record exceptions so the process improves from evidence.'],
  sections: [
    { title: 'Start with the work', body: `${post.title} should begin with a short list of repeatable tasks, examples of acceptable output, and the person who owns the result. A defined queue gives an offshore teammate something that can be trained and checked.` },
    { title: 'Set the control points', body: 'Write down the systems the role may use, the actions that need approval, and the cases that must escalate. Named accounts and least-privilege access protect the client while keeping the role practical for a Philippines-based team.' },
    { title: 'Review the first samples', body: 'Choose a small sample each week and compare it with the written examples. Track accuracy, timeliness, questions, and exceptions together so a manager can improve the instruction instead of relying on activity totals.' },
    { title: 'Turn the finding into a next step', body: 'Keep the useful parts of the workflow, revise unclear steps, and assign an owner for every open decision. The goal is a handoff another teammate can inspect without searching through private messages.' },
  ],
  internalLinks: [{ label: 'Review the operations support lane', href: '/services/operations-support', note: 'Use a defined workflow and a named reviewer.' }],
  banners: [{ label: 'Role planning checkpoint', title: 'Turn the guide into a role brief', body: 'Share the work queue, tools, reviewer, and approval limits before launch.', href: '/contact-us', linkText: 'Contact us' }, { label: 'Next step', title: 'Build a controlled first week', body: 'Start small enough to inspect, then scale what works.', href: '/contact-us', linkText: 'Plan the role' }, { label: 'Ready to scope?', title: 'Make the handoff visible', body: 'Turn the checklist into a practical staffing plan.', href: '/contact-us', linkText: 'Discuss the workflow' }],
  sources: [{ name: 'NIST Privacy Framework', url: 'https://www.nist.gov/privacy-framework', note: 'Use privacy risk management to organize safeguards.' }, { name: 'International Labour Organization guidance', url: 'https://www.ilo.org/global/topics/non-standard-employment/WCMS_534825/lang--en/index.htm', note: 'Document expectations and accountable work arrangements.' }],
}])) as Record<string, any>;

// Keep the public blog catalog focused on the fully authored October library.
// Older generated URLs redirect to /blog instead of remaining as repetitive thin pages.
export const allBlogPosts = [...december30BlogPosts, ...december29BlogPosts, ...december18BlogPosts, ...december17BlogPosts, ...december16BlogPosts, ...november11BlogPosts,
  ...november10BlogPosts,
  ...november09BlogPosts,
  ...november08BlogPosts,
  ...november07BlogPosts, ...november06BlogPosts, ...november05BlogPosts, ...november04BlogPosts, ...november03BlogPosts, ...november02BlogPosts, ...october27BlogPosts, ...october26BlogPosts, ...october25BlogPosts, ...october22BlogPosts, ...october8BlogPosts, ...october5BlogPosts, ...october2BlogPosts, ...blogPosts] as const;

export const campaignBlogDetails = { ...december30BlogDetails, ...december29BlogDetails, ...december18BlogDetails, ...december17BlogDetails, ...december16BlogDetails, ...november11BlogDetails,
  ...november10BlogDetails,
  ...november09BlogDetails,
  ...november08BlogDetails,
  ...november07BlogDetails, ...november06BlogDetails, ...november05BlogDetails, ...november04BlogDetails, ...november03BlogDetails, ...november02BlogDetails, ...october27BlogDetails, ...october26BlogDetails, ...october25BlogDetails, ...october22BlogDetails, ...october8BlogDetails, ...october5BlogDetails, ...october2BlogDetails, ...september28BlogDetails, ...september25BlogDetails, ...september24BlogDetails, ...september23Run2BlogDetails, ...september23BlogDetails, ...september19BlogDetails, ...september18BlogDetails, ...september10BlogDetails, ...september9BlogDetails, ...september8BlogDetails, ...september7BlogDetails, ...september4BlogDetails, ...september3BlogDetails, ...september2BlogDetails, ...september1BlogDetails, ...august31BlogDetails };

export const blogDetails = {

} as const;

export const stats = [
  { label: 'Sourcing location', value: 'Philippines', note: 'Every staffing plan is built for Filipino talent.' },
  { label: 'Better starting point', value: 'One role', note: 'Begin with a clear owner and a short recurring task list.' },
  { label: 'Control to define', value: 'Access', note: 'Set permissions and approval rules before launch.' },
] as const;

export const staffingOffer = {
  promise: 'Get a Philippines staffing plan built around the work you need handled.',
  fit: [
    'owners who want Filipino talent but need help shaping the role',
    'teams that want recruitment, onboarding, and a clear support path',
    'companies moving admin, operations, customer support, or reporting work to the Philippines',
  ],
  included: [
    'a role brief tied to tasks, tools, schedule, and decision limits',
    'candidate matching focused on Filipino talent',
    'an onboarding outline for sample work, feedback, and safe access',
    'a review path for attendance, quality, and fit questions',
  ],
  proof: ['clear scope before interviews', 'named review owner', 'written access rules', 'a practical handoff plan'],
} as const;

export const leadQuestions = [
  'What work should the Filipino team member own first?',
  'Which tools or inboxes will they use?',
  'What hours and response windows matter?',
  'Who reviews work during the first two weeks?',
  'Which decisions must stay with your team?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the work', body: 'Turn recurring tasks into one role with examples, tools, limits, and a first-week checklist.' },
  { step: '2', title: 'Meet Filipino talent', body: 'Review candidates against the work, schedule, and communication style instead of a vague job title.' },
  { step: '3', title: 'Set the controls', body: 'Create named accounts, approval rules, feedback times, and one escalation path.' },
  { step: '4', title: 'Expand carefully', body: 'Add work only after the first handoff is stable and the review rhythm feels manageable.' },
] as const;

export const staffingFitNote = 'We focus exclusively on Filipino talent. Each plan still depends on the role, tools, schedule, access, and support you need.';
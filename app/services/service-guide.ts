export const serviceGuides: Record<string, {
  summary: string;
  scope: string;
  workflow: string;
  handoff: string;
  deliverables: string[];
  example: string;
  faq: Array<{ question: string; answer: string }>;
  cta: string;
}> = {
  'customer-experience-support': {
    summary: 'Scope Philippines-based customer support around coverage hours, role responsibilities, and the approvals your customer team needs to retain.',
    scope: 'Start with the email, chat, or voice queue you can train from current examples. Document the languages, expected overlap with your market, and case types the role can handle. A staffing quote should state the role, scheduled hours, training time, and any coverage or supervision included.',
    workflow: 'Train on redacted cases and have reviewers score the same sample. Begin with a bounded queue, check the completeness of case records, then review the implications for coverage and supervision before adding more shifts or channels.',
    handoff: 'The specialist can handle approved responses and prepare escalations. A named support lead owns policy exceptions and sensitive cases. Each escalation has source links, a deadline for the next customer update, and a primary and backup reviewer.',
    deliverables: ['Coverage plan by queue, language, and shift', 'Role and hours breakdown for the staffing quote', 'Training checklist and sample quality review with the next decision owner'],
    example: 'A subscription business moves order-status email to a Philippines-based team before adding weekend chat. During email training, reviewers find conflicting language about expected delivery dates. The queue lead keeps those cases pending, asks fulfillment to approve a response, and includes the confirmed wording in the next training sample.',
    faq: [{ question: 'What affects the price of the assignment?', answer: 'Coverage hours, role seniority, supported channels, training, languages, and escalation coverage all affect scope. Ask for a breakdown so you can compare like-for-like coverage.' }, { question: 'Can we start with one queue?', answer: 'Yes. Use the first queue to agree on quality checks and escalation coverage before sizing a second channel or shift.' }],
    cta: 'Discuss offshore customer support',
  },
  'procurement-administration': {
    summary: 'Prepare comparable supplier quotes and maintain purchase order records through approval, issue, and follow-up.',
    scope: 'A procurement assistant can gather supplier details, capture quote terms in a consistent format, and prepare purchase order drafts. Set approved data sources and distinguish quoted prices from confirmed costs, taxes, freight, lead times, and quote expiration.',
    workflow: 'Use the purchasing request to collect comparable offers, flag missing commercial terms, and record the buyer’s selection. Draft the purchase order from the approved request and update acknowledgments, delivery dates, and exceptions as evidence arrives.',
    handoff: 'The buyer or procurement manager approves supplier selection, commercial terms, additions to the supplier master, and order commitments. The assistant supplies the comparison, the decision history, and the current supplier response.',
    deliverables: ['Vendor comparison sheet showing terms and source dates', 'Purchase order tracker with approval and acknowledgment status', 'Supplier follow-up log with open questions and the named buyer'],
    example: 'One supplier quotes by carton and another by unit. The assistant records both original quotes, checks pack size and freight, and prepares a comparable unit view. The buyer confirms the sourcing decision, after which the assistant drafts the purchase order and tracks acknowledgment.',
    faq: [{ question: 'Who chooses the vendor?', answer: 'Your purchasing owner makes the selection. The assistant prepares comparable records and routes any missing terms or risk questions.' }, { question: 'What happens when a vendor changes the delivery date?', answer: 'The assistant logs the proposed date and flags the downstream impact. The assigned buyer confirms any change to the order or delivery commitment.' }],
    cta: 'Book a procurement workflow review',
  },
  'data-management-support': {
    summary: 'Process records with an agreed field dictionary, targeted double-key checks, and documented corrections.',
    scope: 'Choose the document types, required fields, canonical formats, and accepted source rules before the first batch. Decide which sensitive or ambiguous fields require independent entry and which lower-risk fields can be reviewed on a sample.',
    workflow: 'Capture the source record and apply the validation rules. For designated fields, separate operators enter values independently. Compare the entries, resolve disagreements against the source where possible, and route persistent exceptions for the data owner’s review.',
    handoff: 'Send a restricted exception log with record reference, field, differing values where access permits, and the reason for rework. Your data owner defines the accepted source and approves any change to the field rules.',
    deliverables: ['Field dictionary and validation checklist for the source document', 'Double-key discrepancy and rework log', 'Batch report showing sample coverage, issues found, and exceptions still under review'],
    example: 'Two entries disagree on a digit in a supplier reference from a scan. The reviewer checks the original and sees that the digit is obscured. The row is held, the exact field and document are flagged, and the data owner asks the supplier for confirmation before approving the record.',
    faq: [{ question: 'Do you double-key every field?', answer: 'Use independent entry where the cost of a wrong value justifies it. Agree which lower-risk fields can be sampled and keep the criteria in the SOP.' }, { question: 'What does a batch quality report show?', answer: 'Record the batch size, sample size, fields checked, errors found, and corrections made. State which records remain unresolved so the reviewer can distinguish accepted work from work still held.' }],
    cta: 'Review your data entry scope',
  },
  'marketing-operations-support': {
    summary: 'Delegate campaign administration, asset handoffs, and reporting preparation while your team owns strategy and publication.',
    scope: 'Scope the role around the recurring tasks your marketing team already runs. An assistant can maintain a content calendar, assemble campaign assets, check links, and prepare reports from approved exports. Pricing and seniority depend on the tools, cadence, and level of review the work requires.',
    workflow: 'Match the role to your software and writing needs. Prepare brand guidance, approved examples, and a review schedule. The assistant handles an initial work sample, your reviewer confirms it meets the brief, and any agreed ongoing oversight uses the same checklist.',
    handoff: 'The marketing owner retains campaign strategy, claims, spend, and publish approvals. Assign a reviewer for every channel, and agree who oversees daily work and who resolves exceptions before access is granted.',
    deliverables: ['Editorial calendar and asset checklist', 'Campaign handoff with approved links, copy version, and publish status', 'Reporting worksheet with source dates and outstanding review notes'],
    example: 'A newsletter draft includes a link to a landing page that is not yet approved. The assistant flags the link in the handoff, links the staging record, and keeps the send in review. The marketing lead confirms the final URL and approves publication.',
    faq: [{ question: 'How do we choose between a general assistant and a specialist?', answer: 'List the tasks, tools, and review requirements. Routine coordination may suit a general assistant, while work that needs advanced platform or creative skills should be scoped as a more specialized role.' }, { question: 'Can an assistant publish campaigns?', answer: 'The assistant can prepare the publish checklist and schedule approved assets when that action is in scope. Your designated marketing owner approves the content and timing.' }],
    cta: 'Discuss marketing operations support',
  },
};

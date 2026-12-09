// Explicit redirects for URLs present in the audited pre-consolidation production inventory.
export const retiredBlogSlugs = new Set([
  "daily-outsourcing-publishing-qa",
  "offshore-account-change-support",
  "offshore-accounts-payable-duplicate-invoice-check",
  "offshore-accounts-receivable-follow-up",

  "offshore-admin-calendar-decision-log",
  "offshore-admin-contract-obligation-calendar-review",
  "offshore-admin-contract-signature-status-register",

  "offshore-admin-customer-reference-request-coordination",
  "offshore-admin-data-export-request-intake",
  "offshore-admin-document-retention-map",
  "offshore-admin-inbox-triage",

  "offshore-admin-recruitment-interview-scheduling-control",
  "offshore-admin-support-approval-routing",

  "offshore-admin-support-document-intake-map",
  "offshore-admin-support-remote-onboarding",
  "offshore-admin-support-renewal-tracker-controls",
  "offshore-admin-support-shared-inbox-delegation",
  "offshore-admin-support-travel-coordination-boundaries",
  "offshore-bookkeeping-close-checklist",
  "offshore-calendar-management-rules",

  "offshore-construction-project-admin",

  "offshore-contract-obligation-register-maintenance",
  "offshore-contractor-invoice-packet-review",
  "offshore-credential-expiry-review-routine",
  "offshore-crm-cleanup-process",

  "offshore-crm-data-cleanup-quality-plan",
  "offshore-crm-record-stewardship",
  "offshore-customer-address-change-queue",

  "offshore-customer-onboarding-support",


  "offshore-customer-support-channel-routing",
  "offshore-customer-support-delivery-instruction-change",
  "offshore-customer-support-escalation-context",
  "offshore-customer-support-escalation-matrix",
  "offshore-customer-support-identity-check-boundary",
  "offshore-customer-support-knowledge-article-review",
  "offshore-customer-support-knowledge-base-change-control",
  "offshore-customer-support-knowledge-gap-routing",
  "offshore-customer-support-knowledge-source-control",
  "offshore-customer-support-macro-governance",
  "offshore-customer-support-quality",
  "offshore-customer-support-quality-calibration",
  "offshore-customer-support-quality-sampling",
  "offshore-customer-support-refund-escalation",
  "offshore-customer-support-sensitive-data-redaction",
  "offshore-customer-support-shift-coverage-map",
  "offshore-customer-support-translation-review-boundary",
  "offshore-customer-support-vulnerable-customer-handoff",
  "offshore-data-deletion-request-coordination",
  "offshore-data-entry-controls",
  "offshore-data-entry-source-lineage-check",
  "offshore-document-indexing",
  "offshore-document-processing-checklist",
  "offshore-donation-processing-reconciliation",

  "offshore-employee-records-change-intake",
  "offshore-event-registration-support",
  "offshore-event-registration-support-process",
  "offshore-facilities-service-desk",
  "offshore-finance-support-cash-application-exceptions",

  "offshore-foundation-grant-file-review",
  "offshore-helpdesk-symptom-capture",

  "offshore-hr-file-administration",
  "offshore-inbox-management-playbook",
  "offshore-insurance-claim-intake-review",
  "offshore-insurance-claim-intake-support",
  "offshore-insurance-document-intake",

  "offshore-invoice-dispute-intake-lane",
  "offshore-invoice-follow-up-controls",

  "offshore-knowledge-base-maintenance",
  "offshore-knowledge-base-maintenance-routine",
  "offshore-lead-research-workflow",
  "offshore-legal-hold-administration-support",


  "offshore-logistics-delivery-proof-review",
  "offshore-logistics-tracking-desk",
  "offshore-marketplace-listing-moderation-checklist",
  "offshore-marketplace-seller-document-review",
  "offshore-marketplace-seller-support",
  "offshore-membership-administration",
  "offshore-operations-access-recertification",
  "offshore-operations-access-recertification-review",

  "offshore-operations-approval-evidence-matrix",
  "offshore-operations-backlog-aging-review",
  "offshore-operations-change-control-record",
  "offshore-operations-change-release",



  "offshore-operations-cutover-readiness",
  "offshore-operations-daily-startup-control",

  "offshore-operations-escalation-path-design",
  "offshore-operations-exception-queue-triage",
  "offshore-operations-handoff-acceptance-log",
  "offshore-operations-intake-quality-gates",
  "offshore-operations-intake-source-register",

  "offshore-operations-knowledge-transfer-playbook",
  "offshore-operations-launch-readiness-review",



  "offshore-operations-quality-review-cadence",
  "offshore-operations-queue-capacity-signal",
  "offshore-operations-recurring-task-calendar-audit",

  "offshore-operations-saas-renewal-seat-reconciliation",
  "offshore-operations-source-of-truth-map",
  "offshore-operations-subscription-renewal-notice-audit",
  "offshore-operations-supplier-bank-detail-change-intake",
  "offshore-operations-supplier-onboarding-readiness-review",
  "offshore-operations-support-access-review",
  "offshore-operations-support-exception-aging",
  "offshore-operations-support-exception-taxonomy",
  "offshore-operations-support-sop-ownership",
  "offshore-operations-support-vendor-evidence",
  "offshore-operations-support-vendor-follow-up",
  "offshore-operations-user-deprovisioning-completion-audit",
  "offshore-operations-vendor-certificate-expiry-tracker",
  "offshore-operations-vendor-evidence-chase",



  "offshore-operations-weekly-decision-brief",
  "offshore-operations-work-queue-ownership",
  "offshore-operations-workflow-mapping",
  "offshore-order-cancellation-queue-controls",
  "offshore-order-status-support",
  "offshore-outsourcing-access-control",
  "offshore-outsourcing-approval-workflow",
  "offshore-outsourcing-benefits-scorecard",
  "offshore-outsourcing-continuity-plan",
  "offshore-outsourcing-cost-planning",
  "offshore-outsourcing-data-handling",
  "offshore-outsourcing-manager-scorecard",
  "offshore-outsourcing-process-improvement",
  "offshore-outsourcing-quality-sampling",
  "offshore-outsourcing-research-brief",
  "offshore-outsourcing-sop-template",
  "offshore-outsourcing-vendor-questions",
  "offshore-personnel-change-records",
  "offshore-podcast-production-coordination",
  "offshore-product-catalog-image-qa",

  "offshore-property-guest-support",
  "offshore-property-maintenance-dispatch-triage",

  "offshore-purchase-order-administration",

  "offshore-purchase-order-change-queue",
  "offshore-purchase-request-routing",
  "offshore-qa-calibration-meeting",

  "offshore-real-estate-lead-coordination",
  "offshore-recruiting-interview-scheduling-sop",
  "offshore-recruiting-sourcing-support",
  "offshore-reporting-currency-conversion-control-review",

  "offshore-reporting-customer-master-duplicate-review",
  "offshore-reporting-dashboard-requirements",
  "offshore-reporting-duplicate-customer-count-audit",
  "offshore-reporting-inventory-negative-balance-review",
  "offshore-reporting-late-data-cutoff-calendar",
  "offshore-reporting-prior-period-adjustment-register",

  "offshore-reporting-qa-denominator-control",
  "offshore-reporting-qa-late-data-treatment",
  "offshore-reporting-qa-source-reconciliation",
  "offshore-reporting-referral-source-attribution-audit",
  "offshore-reporting-service-credit-calculation-review",
  "offshore-reporting-support-backlog-aging-rebuild",
  "offshore-reporting-time-zone-cutoff-reconciliation",
  "offshore-research-participant-scheduling",
  "offshore-returns-processing-workflow",
  "offshore-role-transition-checklist",
  "offshore-saas-customer-success-admin",
  "offshore-saas-renewal-administration-playbook",
  "offshore-saas-trial-conversion-administration",
  "offshore-saas-user-access-request-intake",
  "offshore-saas-user-access-request-queue",

  "offshore-sales-operations-handoff",
  "offshore-sales-proposal-production-handoff",
  "offshore-shared-inbox-duplicate-reply-control",
  "offshore-student-record-intake",

  "offshore-supplier-file-completeness",
  "offshore-support-coaching-evidence",
  "offshore-support-escalation-severity-ladder",
  "offshore-support-knowledge-base-ownership",
  "offshore-support-reopen-root-causes",
  "offshore-survey-response-coding",
  "offshore-team-handoff-workflow",
  "offshore-training-attendance-reconciliation",

  "offshore-vendor-follow-up",
  "offshore-vendor-follow-up-evidence",
  "offshore-vendor-follow-up-process",
  "offshore-vendor-onboarding-document-checklist",

  "offshore-webinar-operations-runbook",
  "offshore-webinar-registration-support",
  "outsourced-content-brief-process",
  "outsourced-customer-support-escalation-matrix",
  "outsourced-operations-kpi-framework",
  "outsourced-receptionist-call-routing",
  "outsourced-reporting-close-checklist",
  "outsourced-social-media-moderation-rules",
  "outsourcing-operations-reporting",
  "outsourcing-process-exception-log",


  "philippines-accounts-receivable-remittance-matching-review",
  "philippines-admin-candidate-interview-record-audit",
  "philippines-admin-certificate-expiry-evidence-tracker",
  "philippines-admin-contract-signature-status-register",

  "philippines-admin-employee-training-attendance-register",
  "philippines-admin-expense-receipt-completeness-check",
  "philippines-admin-policy-acknowledgment-gap-review",
  "philippines-admin-quality-review",

  "philippines-admin-shared-mailbox-retention-review",
  "philippines-admin-support-approval-packet-audit",
  "philippines-admin-support-approval-packet-quality",
  "philippines-admin-support-calendar-conflict-resolution",
  "philippines-admin-support-calendar-coverage",
  "philippines-admin-support-calendar-triage",
  "philippines-admin-support-data-minimization",
  "philippines-admin-support-document-version-control",
  "philippines-admin-support-file-naming-retrieval",
  "philippines-admin-support-inbox-ownership",
  "philippines-admin-support-inbox-triage",
  "philippines-admin-support-purchase-order-checks",
  "philippines-admin-support-renewal-calendar-control",
  "philippines-admin-training-completion-evidence-audit",
  "philippines-admin-translation-version-handoff-register",


  "philippines-appointment-setting-workflow",
  "philippines-assistant-weekly-review",
  "philippines-back-office-service-levels",
  "philippines-bookkeeping-support-controls",
  "philippines-calendar-coordination",
  "philippines-capacity-planning-review",
  "philippines-claims-administration-support",
  "philippines-clinic-appointment-administration",
  "philippines-clinic-appointment-coordination",
  "philippines-commerce-return-casework",



  "philippines-customer-identity-verification-desk",
  "philippines-customer-refund-escalation-matrix",
  "philippines-customer-renewal-briefs",
  "philippines-customer-review-response-workflow",
  "philippines-customer-support-account-email-change-intake",
  "philippines-customer-support-account-email-change-review",

  "philippines-customer-support-authorized-user-removal",
  "philippines-customer-support-backorder-update-queue",
  "philippines-customer-support-callback-promises",
  "philippines-customer-support-cancellation-request-intake",

  "philippines-customer-support-delivery-address-correction-intake",

  "philippines-customer-support-email-suppression-release-review",
  "philippines-customer-support-gift-card-balance-dispute",
  "philippines-customer-support-identity-check-boundaries",

  "philippines-customer-support-knowledge-base",
  "philippines-customer-support-loyalty-points-adjustment-review",

  "philippines-customer-support-order-cancellation-cutoff-check",
  "philippines-customer-support-queue-priority",

  "philippines-customer-support-reopen-prevention",
  "philippines-customer-support-reopened-case-analysis",
  "philippines-customer-support-reopened-case-review",
  "philippines-customer-support-shift-handoff",

  "philippines-customer-support-tax-document-delivery-request",
  "philippines-customer-support-tone-guide",
  "philippines-customer-support-warranty-claim-intake",
  "philippines-data-entry-quality-checks",
  "philippines-digital-agency-client-coordination",
  "philippines-digital-library-tagging",

  "philippines-ecommerce-catalog-change-control",
  "philippines-ecommerce-catalog-operations-checklist",
  "philippines-ecommerce-catalog-support",
  "philippines-ecommerce-return-reason-quality-review",
  "philippines-ecommerce-support-handoff",
  "philippines-employee-onboarding-coordination",
  "philippines-exception-aging-escalation",
  "philippines-executive-assistant-briefing-pack",
  "philippines-expense-receipt-matching-routine",
  "philippines-expense-receipt-review",
  "philippines-facilities-maintenance-intake",

  "philippines-finance-reconciliation-support",
  "philippines-freight-document-exception-desk",


  "philippines-hr-admin-workflow",
  "philippines-hr-interview-coordination",
  "philippines-inbox-triage",
  "philippines-inbox-triage-ownership",
  "philippines-insurance-claim-intake-support",
  "philippines-insurance-document-indexing-workflow",
  "philippines-interview-calendar-coordination",
  "philippines-invoice-coding",
  "philippines-invoice-mismatch-routing",
  "philippines-lead-research-briefs",
  "philippines-legal-intake-administration",

  "philippines-logistics-exception-desk",
  "philippines-logistics-exception-desk-guide",
  "philippines-logistics-proof-of-delivery-exception-queue",
  "philippines-market-research-assistant-brief",
  "philippines-marketplace-catalog-review",



  "philippines-membership-record-support",
  "philippines-membership-renewal-support",

  "philippines-month-end-reporting-support-calendar",

  "philippines-offshore-customer-support-tone-calibration",
  "philippines-offshore-incident-handoff-drill",
  "philippines-offshore-invoice-processing-controls",
  "philippines-offshore-manager-review-sampling",
  "philippines-offshore-process-drift-detection",
  "philippines-offshore-schedule-overlap-design",
  "philippines-offshore-training-work-sample",
  "philippines-operations-shift-handoff",
  "philippines-operations-support-capacity-signals",
  "philippines-operations-support-daily-close-reconciliation",
  "philippines-operations-support-intake-completeness",
  "philippines-operations-support-vendor-escalation",
  "philippines-operations-support-work-in-progress-limits",
  "philippines-operations-support-work-queue-design",
  "philippines-order-address-change-verification-workflow",
  "philippines-order-entry-validation-routine",
  "philippines-order-management-backorder-handoff",
  "philippines-outsourcing-access-review",
  "philippines-outsourcing-role-brief",
  "philippines-policy-service-request-routing",
  "philippines-procurement-renewal-calendar-control",
  "philippines-product-return-intake-workflow",
  "philippines-product-sample-fulfillment-queue",

  "philippines-property-listing-change-control",
  "philippines-property-management-admin",
  "philippines-property-repair-request-routing",
  "philippines-purchase-order-acknowledgment-desk",
  "philippines-real-estate-listing-qa",
  "philippines-recruiting-coordinator-checklist",

  "philippines-remote-team-onboarding",
  "philippines-renewal-quote-data-preparation",



  "philippines-reporting-metric-definition-cards",
  "philippines-reporting-purchase-order-receipt-mismatch-review",
  "philippines-reporting-qa-exception-review",
  "philippines-reporting-qa-late-data-policy",
  "philippines-reporting-qa-metric-definition",
  "philippines-reporting-qa-reconciliation-calendar",
  "philippines-reporting-qa-reconciliation-ownership",
  "philippines-reporting-qa-source-change-log",
  "philippines-reporting-reconciliation-controls",

  "philippines-reporting-source-file-arrival-control",
  "philippines-returns-coordination",
  "philippines-returns-warehouse-exception-board",
  "philippines-revenue-operations-crm-stage-audit",
  "philippines-role-access-recertification",
  "philippines-sales-demo-follow-up-administration",

  "philippines-shared-inbox-attachment-review",
  "philippines-shipment-delay-escalation",
  "philippines-staffing-escalation-rules",
  "philippines-subscription-cancellation-operations-sop",
  "philippines-subscription-plan-change-support",
  "philippines-supply-chain-data-cleanup",
  "philippines-support-team-feedback-loop",
  "philippines-team-communication-rhythm",

  "philippines-technical-documentation-support",
  "philippines-technical-support-bug-escalation",
  "philippines-travel-expense-audit-precheck",
  "philippines-travel-expense-precheck-workflow",
  "philippines-travel-operations-support",
  "philippines-vehicle-service-desk",
  "philippines-vendor-insurance-certificate-tracking",

  "philippines-vendor-onboarding-document-desk",
  "philippines-virtual-assistant-task-design",
  "philippines-warranty-claim-document-check",

  "remote-team-backup-coverage-plan",
  "remote-team-capacity-planning",
  "remote-team-coverage-planning",
  "remote-team-daily-standup-alternative",
  "remote-team-documentation-standards",
  "remote-team-meeting-agenda",
  "remote-team-work-queue-prioritization",
  "remote-work-approval-matrix"
]);

export const retiredResearchSlugs = new Set([
  "offshore-accounts-payable-approval-chain-integrity-research",


  "offshore-calendar-request-quality-study",






  "offshore-escalation-packet-completeness-analysis",

  "offshore-exception-return-loop-analysis",

  "offshore-first-pass-yield-analysis",
  "offshore-handoff-information-loss-research",
  "offshore-handoff-reliability-study",
  "offshore-hr-record-completeness-review",
  "offshore-knowledge-article-staleness-study",




  "offshore-operations-access-governance-research",
  "offshore-operations-access-observability",
  "offshore-operations-approval-dependency-measurement",
  "offshore-operations-approval-latency-decomposition",
  "offshore-operations-exception-aging-patterns-research",
  "offshore-operations-exception-taxonomy",
  "offshore-operations-handoff-reliability-research",
  "offshore-operations-queue-state-reconstruction",
  "offshore-operations-review-consistency-research",
  "offshore-operations-source-freshness-review",
  "offshore-operations-source-quality-evidence-research",
  "offshore-operations-time-zone-coverage-evidence",
  "offshore-outsourcing-benefits-study",
  "offshore-process-documentation-study",
  "offshore-publishing-qa-study",
  "offshore-purchase-order-match-review",
  "offshore-quality-sample-selection-review",

  "offshore-queue-duplicate-work-detection-research",

  "offshore-queue-reopen-rate-study",


  "offshore-service-recovery-handoff-evidence-study",
  "offshore-source-version-error-review",
  "offshore-subscription-record-reconciliation",
  "offshore-support-escalation-reversal-analysis",
  "offshore-support-handoff-completeness-evidence",
  "offshore-support-quality-study",

  "offshore-vendor-sla-breach-evidence-readiness-research",
  "offshore-work-queue-interruption-cost-study",

  "outsourcing-coverage-planning-study",
  "outsourcing-review-sampling-study",
  "philippine-digital-economy-workforce-planning-2026",
  "philippines-admin-access-offboarding-checklist",
  "philippines-back-office-queue-design",

  "philippines-content-research-source-traceability",
  "philippines-crm-access-review-routine",

  "philippines-cross-border-data-contract-controls-2026",

  "philippines-customer-data-minimization-workflow",

  "philippines-customer-service-quality-sampling",
  "philippines-customer-support-approval-matrix",
  "philippines-customer-support-handoff-benchmark",

  "philippines-data-management-quality-review",
  "philippines-document-review-provenance-checklist",

  "philippines-finance-operations-segregation",
  "philippines-invoice-processing-control-map",

  "philippines-offshore-access-removal-timing",
  "philippines-offshore-access-review",
  "philippines-offshore-approval-boundary-testing",
  "philippines-offshore-approval-evidence-retention",
  "philippines-offshore-approval-queue-congestion",
  "philippines-offshore-approval-routing",
  "philippines-offshore-approval-wait-time-analysis",
  "philippines-offshore-backup-channel-safety",
  "philippines-offshore-call-quality-calibration",
  "philippines-offshore-candidate-source-audit",
  "philippines-offshore-catalog-attribute-accuracy",
  "philippines-offshore-connectivity-continuity",
  "philippines-offshore-content-rights-metadata-review",
  "philippines-offshore-credential-sharing-risk",
  "philippines-offshore-crm-duplicate-resolution",

  "philippines-offshore-customer-data-retention",
  "philippines-offshore-customer-identity-verification",
  "philippines-offshore-customer-language-escalation",
  "philippines-offshore-customer-record-redaction",
  "philippines-offshore-data-entry-exception-rate",
  "philippines-offshore-data-minimization",
  "philippines-offshore-decision-rights-mapping",
  "philippines-offshore-email-escalation-analysis",

  "philippines-offshore-escalation-routing-study",
  "philippines-offshore-evidence-retention-boundaries",
  "philippines-offshore-exception-escalation",
  "philippines-offshore-handoff-rework-analysis",
  "philippines-offshore-hr-document-change-control",

  "philippines-offshore-instruction-drift-review",

  "philippines-offshore-invoice-exception-analysis",
  "philippines-offshore-knowledge-base-findability",
  "philippines-offshore-logistics-exception-cohorts",
  "philippines-offshore-logistics-proof-of-delivery-review",

  "philippines-offshore-operator-readiness-gate",
  "philippines-offshore-owner-wait-time-analysis",
  "philippines-offshore-patient-appointment-intake",
  "philippines-offshore-permission-creep-study",

  "philippines-offshore-property-inquiry-routing",
  "philippines-offshore-publishing-source-traceability",
  "philippines-offshore-qa-sample-drift",
  "philippines-offshore-queue-aging-review",
  "philippines-offshore-queue-arrival-coverage-study",
  "philippines-offshore-queue-priority-model",
  "philippines-offshore-record-matching-accuracy-research",
  "philippines-offshore-research-access-review",
  "philippines-offshore-research-approval-latency",
  "philippines-offshore-research-brief-evidence-chain",
  "philippines-offshore-research-handoff-loss",
  "philippines-offshore-research-queue-sampling",
  "philippines-offshore-research-source-hierarchy",


  "philippines-offshore-rework-cause-analysis",
  "philippines-offshore-rework-loop-measurement",

  "philippines-offshore-schedule-change-handoff",
  "philippines-offshore-shift-coverage-variance",


  "philippines-offshore-supplier-record-reconciliation",
  "philippines-offshore-support-knowledge-retrieval",
  "philippines-offshore-ticket-triage-consistency",
  "philippines-offshore-training-transfer-evidence",
  "philippines-offshore-translation-review-boundary",
  "philippines-offshore-vendor-due-diligence",

  "philippines-offshore-work-instruction-versioning",
  "philippines-offshore-work-queue-signal-integrity",
  "philippines-offshore-work-sample-validity",
  "philippines-offshore-workflow-reviewer-independence",
  "philippines-offshore-workflow-risk-register",
  "philippines-offshore-workflow-rollback-plan",
  "philippines-onboarding-study",
  "philippines-operations-exception-register",
  "philippines-operations-weekly-review-agenda",
  "philippines-outsourcing-cost-study",

  "philippines-outsourcing-processor-accountability-study",
  "philippines-outsourcing-workflow-change-control",
  "philippines-outsourcing-workflow-controls",
  "philippines-procurement-administration-controls",
  "philippines-procurement-vendor-record-hygiene",

  "philippines-project-coordination-remote-handoff",

  "philippines-project-status-reporting-standard",

  "philippines-remote-operations-readiness",
  "philippines-remote-work-contingency-planning",
  "philippines-remote-work-sample-review-protocol",
  "philippines-research-brief-evidence-register",
  "philippines-revenue-operations-data-hygiene",

  "philippines-shared-inbox-triage-controls",
  "philippines-shared-services-documentation-standard",
  "philippines-shift-handoff-completeness-test",
  "philippines-shift-handoff-context-loss-study",

  "philippines-support-escalation-quality-metrics",
  "philippines-task-definition-acceptance-criteria",
  "philippines-technical-support-escalation-design",

  "philippines-technical-ticket-evidence-standard",

  "philippines-virtual-assistant-sop-readiness",
  "philippines-work-intake-definition-standard",
  "philippines-workflow-owner-accountability",
  "remote-team-access-control-study"
]);

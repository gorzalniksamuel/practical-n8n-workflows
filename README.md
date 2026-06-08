# Practical n8n Workflows

A collection of production-minded n8n automations for operations, support, compliance, vendor review, internal knowledge, and meeting follow-up.

The workflows are designed as realistic portfolio examples: deterministic business rules are kept separate from AI tasks, important decisions are logged, notifications are gated, and external services use standard n8n integrations.

## Included workflows

| # | Workflow | What it demonstrates |
|---|---|---|
| 01 | Regulatory Change Impact Monitor | Multi-source RSS ingestion, persistent deduplication, AI-assisted impact assessment, audit logging, and follow-up routing |
| 02 | Intelligent Email-to-Ticket Service Desk | IMAP intake, classification, duplicate-ticket handling, acknowledgements, priority escalation, and request auditing |
| 03 | Daily Data Quality and KPI Dashboard | Parallel Postgres queries, rolling-baseline comparison, deterministic anomaly detection, dashboard updates, and issue creation |
| 04 | Annual Report Sales Opportunity Analyzer | Form intake, URL validation, PDF extraction, prompt-size control, grounded analysis, and research logging |
| 05 | Vendor Risk and Document Collection | Human-in-the-loop waiting, document completeness checks, transparent risk scoring, reminder routing, and review tasks |
| 06 | Internal Policy Knowledge Assistant | Document chunking, Postgres full-text retrieval, source-grounded answers, webhook responses, and question logging |
| 07 | Meeting Intelligence and Action Tracker | Transcript analysis, structured minutes, one-task-per-action creation, action registers, and status-aware reminders |
| 08 | Workflow Failure Alert and Audit Logger | Shared error handling, searchable failure logging, and concise execution alerts |

## Design choices

- **Rules before AI:** thresholds, validation, completeness, scoring, and routing are deterministic.
- **Auditable execution:** material decisions and outcomes are written to Google Sheets or Postgres.
- **No fake enterprise dependencies:** the workflows use common tools that are reasonable for an independent automation project.
- **Operational behavior:** network nodes retry transient failures, alerts are conditional, and a shared error workflow is included.
- **Safe templates:** credentials and environment-specific IDs are intentionally excluded.

## Getting started

1. Import the JSON files into n8n.
2. Create or select credentials for the nodes used by each workflow.
3. Replace every `REPLACE_WITH_*` value and configuration email token.
4. Run [`docs/postgres-setup.sql`](docs/postgres-setup.sql) before using workflow 06.
5. Set workflow 08 as the error workflow for the other automations.
6. Test each workflow manually with sample data before activating it.

See [`docs/setup.md`](docs/setup.md) for the per-workflow configuration checklist.

## Validation

The repository includes a dependency-free structural validator:

```bash
npm run validate
```

It checks JSON syntax, duplicate node IDs and names, connection targets, disconnected execution nodes, embedded JavaScript syntax, retry policies, and accidental inclusion of credentials or disallowed branding.

All eight workflow files were also import-tested together against n8n `2.23.4`.

## Notes

These workflows are inactive on import. They require valid credentials, destination IDs, and project-specific field mappings before activation. Node parameters can vary slightly between n8n releases, so import and test them against the n8n version you operate.

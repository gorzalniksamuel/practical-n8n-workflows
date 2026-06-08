# Setup Guide

## Shared configuration

Create the relevant n8n credentials before importing or testing:

- OpenAI
- Postgres
- Google Drive, Docs, and Sheets
- Jira
- Slack
- IMAP and SMTP

Replace all `REPLACE_WITH_*` values after import. The JSON files do not include credential bindings or secrets.

## 01 Regulatory Change Impact Monitor

- Confirm the three RSS URLs are reachable from the n8n instance.
- Update **Attach company operating profile** with the real operating footprint and departments.
- Set the Jira project, Slack channel, Google Docs credential, and regulatory log sheet.
- The persistent deduplication cache retains item keys for 14 days and considers only items from the last three days.

## 02 Intelligent Email-to-Ticket Service Desk

- Configure the shared mailbox IMAP trigger and SMTP sender.
- Set the Jira service project and Slack escalation channel.
- Replace `REPLACE_WITH_SUPPORT_FROM_EMAIL`.
- Create a Google Sheet tab named `Requests` with the mapped columns.
- Review the Jira JQL if the service project uses a different status model.

## 03 Daily Data Quality and KPI Dashboard

- Update both SQL queries for the operational schema.
- Confirm that the current-day and 30-day queries each return one row.
- Create a Google Sheet tab named `Daily KPI`.
- Review the anomaly thresholds in **Calculate KPIs and anomalies**.

## 04 Annual Report Sales Opportunity Analyzer

- Configure OpenAI, Google Docs, Google Sheets, and Slack.
- Create a Google Sheet tab named `Research`.
- Submit an official HTTPS PDF URL through the form.
- The workflow sends at most 90,000 PDF characters to the model to control latency and token usage.

## 05 Vendor Risk and Document Collection

- Configure SMTP, Google Drive, Google Sheets, OpenAI, Jira, and Slack.
- Replace the vendor folder ID and sender email tokens.
- Create a Google Sheet tab named `Vendor Intake`.
- Resume the Wait node through its generated webhook after documents have been uploaded.
- Adjust the required-document keywords and deterministic risk weights for the intended process.

## 06 Internal Policy Knowledge Assistant

- Run [`postgres-setup.sql`](postgres-setup.sql) in the target Postgres database.
- Configure the policy Google Drive folder, Postgres, and OpenAI credentials.
- Point the employee-facing client to the production webhook URL and send JSON shaped like:

```json
{
  "question": "What is the approval process for a new software vendor?"
}
```

- The retrieval query uses Postgres full-text search. It is deliberately simpler to operate than a dedicated vector database for a small internal policy library.

## 07 Meeting Intelligence and Action Tracker

- Configure the transcript folder, SMTP sender and recipients, Jira project, action-register sheet, and Slack channel.
- Replace `REPLACE_WITH_MEETING_FROM_EMAIL` and `REPLACE_WITH_MEETING_RECIPIENTS`.
- Review the three-day follow-up delay and Jira status-category check.

## 08 Workflow Failure Alert and Audit Logger

- Configure the error-log sheet and Slack alert channel.
- In each production workflow, select this workflow under **Settings > Error Workflow**.
- Create a Google Sheet tab named `Failures`.

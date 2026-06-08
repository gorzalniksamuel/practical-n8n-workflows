import fs from 'node:fs';
import vm from 'node:vm';

const files = fs.readdirSync('.').filter((file) => /^\d{2}_.*\.json$/.test(file)).sort();
const errors = [];
const warnings = [];
const triggerTypes = new Set([
  'n8n-nodes-base.emailReadImap',
  'n8n-nodes-base.errorTrigger',
  'n8n-nodes-base.formTrigger',
  'n8n-nodes-base.googleDriveTrigger',
  'n8n-nodes-base.scheduleTrigger',
  'n8n-nodes-base.webhook',
]);
const allowedDisconnectedTypes = new Set([
  'n8n-nodes-base.stickyNote',
  ...triggerTypes,
]);
const retryable = /(httpRequest|openAi|postgres|google|jira|slack|emailSend|rssFeedRead)$/;
const forbidden = /crm\.example|vector-db\.example|search\.example/i;
const secretPattern = /(sk-[A-Za-z0-9_-]{20,}|gh[oprsu]_[A-Za-z0-9]{20,}|xox[baprs]-[A-Za-z0-9-]{20,})/;

function issue(file, message) {
  errors.push(`${file}: ${message}`);
}

for (const file of files) {
  let workflow;
  const raw = fs.readFileSync(file, 'utf8');
  try {
    workflow = JSON.parse(raw);
  } catch (error) {
    issue(file, `invalid JSON: ${error.message}`);
    continue;
  }

  if (forbidden.test(raw)) issue(file, 'contains a disallowed brand or fake integration endpoint');
  if (secretPattern.test(raw)) issue(file, 'appears to contain a secret');
  if (!workflow.name || !Array.isArray(workflow.nodes) || !workflow.connections) {
    issue(file, 'is missing required workflow fields');
    continue;
  }
  if (workflow.active !== false) issue(file, 'must be inactive on import');

  const names = workflow.nodes.map((node) => node.name);
  const ids = workflow.nodes.map((node) => node.id);
  if (new Set(names).size !== names.length) issue(file, 'contains duplicate node names');
  if (new Set(ids).size !== ids.length) issue(file, 'contains duplicate node IDs');

  const incoming = new Set();
  const outgoing = new Set(Object.keys(workflow.connections));
  for (const [source, groups] of Object.entries(workflow.connections)) {
    if (!names.includes(source)) issue(file, `connection source "${source}" does not exist`);
    for (const branch of groups.main || []) {
      for (const connection of branch || []) {
        incoming.add(connection.node);
        if (!names.includes(connection.node)) issue(file, `connection target "${connection.node}" does not exist`);
      }
    }
  }

  for (const node of workflow.nodes) {
    if (!allowedDisconnectedTypes.has(node.type) && !incoming.has(node.name) && !outgoing.has(node.name)) {
      issue(file, `execution node "${node.name}" is disconnected`);
    }
    if (retryable.test(node.type) && !node.retryOnFail) {
      warnings.push(`${file}: retryable node "${node.name}" has no retry policy`);
    }
    if (node.type === 'n8n-nodes-base.code') {
      try {
        new vm.Script(`(async () => {\n${node.parameters?.jsCode || ''}\n})()`);
      } catch (error) {
        issue(file, `Code node "${node.name}" has invalid JavaScript: ${error.message}`);
      }
    }
  }
}

if (warnings.length) {
  console.warn(`Warnings (${warnings.length}):`);
  for (const warning of warnings) console.warn(`- ${warning}`);
}

if (errors.length) {
  console.error(`Validation failed (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validated ${files.length} workflows successfully.`);

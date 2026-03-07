#!/usr/bin/env bash
set -euo pipefail

# Dispatch helper: sends first 10 outreach emails once himalaya is configured.
# Preconditions:
# 1) ~/.config/himalaya/config.toml exists and account works
# 2) replace placeholder RECIPIENTS with real email addresses
# 3) review SUBJECT/BODY below before sending

RECIPIENTS=(
  "founder1@example.com"
  "founder2@example.com"
  "founder3@example.com"
  "founder4@example.com"
  "founder5@example.com"
  "founder6@example.com"
  "founder7@example.com"
  "founder8@example.com"
  "founder9@example.com"
  "founder10@example.com"
)

SUBJECT="Attentive Support pilot: reduce support response time"
BODY=$(cat <<'EOF'
Hey — I’m building Attentive Support, an AI support triage operator for SaaS teams.
We can run a free pilot on a small sample of your real tickets and return prioritized triage, draft responses, and escalations.

If it saves time, I’d love blunt feedback on what works and what breaks.
Open to trying it this week?
EOF
)

for TO in "${RECIPIENTS[@]}"; do
  if [[ "$TO" == *"example.com"* ]]; then
    echo "ERROR: placeholder recipient still present: $TO" >&2
    exit 1
  fi
  himalaya template send <<EOF
To: ${TO}
Subject: ${SUBJECT}

${BODY}
EOF
  echo "sent: ${TO}"
done

echo "DONE: sent first-10 queue"

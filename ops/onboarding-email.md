# Onboarding confirmation email runbook

## Feature path
- API endpoint: `POST /api/onboarding`
- Intake UI: `/onboarding`
- Pilot CTA follow-up link: `Already paid? Complete onboarding intake`

## Environment variables
Set these in Vercel to send real confirmation emails via Resend:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL` (for example: `Attentive Support <onboarding@yourdomain.com>`)

If either variable is missing, the API falls back to a logged event:
- `ONBOARDING_CONFIRMATION_FALLBACK`

## Verify
```bash
curl -sS -X POST "$BASE_URL/api/onboarding" \
  -H 'content-type: application/json' \
  -d '{
    "email":"pilot@example.com",
    "company":"Example Co",
    "contactName":"Alex",
    "teamSize":"2",
    "supportChannel":"Gmail + Intercom",
    "goals":"Cut first response under 10 minutes"
  }' | jq
```

Expected response:
- `{"ok":true, ... "confirmationMode":"email"}` when Resend is configured
- `{"ok":true, ... "confirmationMode":"fallback"}` when mail transport is unavailable

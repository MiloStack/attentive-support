# Discord lead alert setup

## Goal
Trigger a Discord notification every time `/api/leads` stores a new lead.

## Environment variable
Set in Vercel:
- `DISCORD_LEAD_ALERT_WEBHOOK_URL`

If missing, API falls back to `DISCORD_LEAD_ALERT_FALLBACK` log events.

## Alert payload fields
- Name
- Email
- Source
- Urgency score (1-5)
- Pain summary
- Lead ID

## Verification
```bash
curl -sS -X POST "$BASE_URL/api/leads" \
  -H 'content-type: application/json' \
  -d '{
    "name":"Pilot Test",
    "email":"pilot-alert@example.com",
    "company":"Example Co",
    "source":"website",
    "pain":"Customers are angry about billing and we are missing SLA"
  }' | jq
```

Expected API response includes:
- `ok: true`
- `urgencyScore`
- `alertMode: "discord"` when webhook configured, otherwise `"fallback"`.

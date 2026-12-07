# Restrict chatbot embeds to the bot's website

## What will change
- Treat the website used to create each bot as its allowed website; consider its `www` and non-`www` versions equivalent.
- Check the requesting website before returning widget settings, generating chat replies, or saving leads.
- On an unrelated website, show the chat bubble in a blocked state and disable sending; reject direct chat and lead requests before AI use or writes.
- Keep the dashboard's built-in chat preview working, and add tests for allowed, blocked, and missing-origin requests.

## Technical details
- Use the browser's `Origin` header, with a carefully validated `Referer` fallback, and compare normalized hostnames to the bot's saved domain.
- Return only a minimal blocked response for disallowed widget configuration requests; use per-request CORS headers rather than a wildcard.
- This prevents ordinary copy-and-paste embedding on another website, but browser-origin checks are not a complete defense against non-browser callers that forge headers. Stronger abuse protection would also need server-side rate limits or another verification layer.
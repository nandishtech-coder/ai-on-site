# Automatic lead capture after two visitor messages

## Scope
- When the existing Lead Capture setting is on, prompt visitors after their second message in both the embedded chat and Customize preview.
- Collect required name, email, phone, and address, then save the submission as a lead and show the address in the Leads page.
- Keep existing lead data and the current Lead Capture setting intact.

## Technical details
- Add a nullable address field to existing leads using an additive database migration.
- Validate all required fields on the server and keep browser-side required-field validation.
- Use a shared, testable visitor-message threshold helper for the preview and API policy; mirror the same threshold in the standalone widget.
- Test that the prompt starts at exactly the second visitor message and that all four contact fields are required; verify a saved test lead through the app and remove only that test row.

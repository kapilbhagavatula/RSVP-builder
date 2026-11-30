# Maintainer notes

## Publish the "Make a copy" template (one time)

The quick start relies on a public Google Sheet that already contains the code. When someone copies a Sheet, Google copies its bound Apps Script with it.

1. Create a new Google Sheet named **RSVP Kit — Template**.
2. **Extensions → Apps Script.** Rename the project **RSVP Kit**.
3. Add the files from `src/`, using the same names without extensions:
   - `Config`, `Themes`, `Code` (scripts)
   - `themes/butterfly`, `themes/dinosaur`, `themes/floral`, `themes/elegant` (scripts; a `/` in the name is fine)
   - `Rsvp`, `Admin` (HTML)

   Alternatively, paste just `dist/RSVPKit.gs` plus the two HTML files. Or use clasp: copy `.clasp.json.example` to `.clasp.json`, add the script ID (**Project Settings → Script ID**), then run `npm run push`.
4. Run `setup` once from the editor. The Setup tab fills with the made-up sample event (Maya's party).
5. **Don't deploy the template.** Each user deploys their own copy.
6. Delete any test rows in **RSVPs**.
7. **Share → General access → Anyone with the link → Viewer.**
8. Copy the Sheet's ID from its URL (`/d/<ID>/edit`). The template link is `https://docs.google.com/spreadsheets/d/<ID>/copy`.
9. Test it in a private/incognito window: you should see **Make a copy**, and the copy should have the **🎉 RSVP Kit** menu.
10. Make it the recommended path in the docs:
    - **README.md:** replace the "📌 coming soon" note and step 1 with: *"Open the template and click **Make a copy**"*, using your link.
    - **docs/SETUP.md:** fill in *Option B: Copy the template* with the link, mark it recommended, and move it above Option A.

> Copies are independent. Updating the template doesn't change anyone's existing copy, and you never get access to their data.

## Release a new version

1. Make changes in `src/`.
2. `npm run preview` → check every example in a browser (phone width and desktop).
3. `npm run bundle` → commit the updated `dist/`.
4. Update the **template** Sheet's script (with `npm run push` if using clasp, or by pasting).
5. Bump `version` in `package.json`, and tag the release (`git tag v1.1.0`).
6. In the release notes, tell existing users which files to replace and to publish a **new version** of their deployment.

## Checklist before merging a pull request

- [ ] `node --check` passes on every `.gs` file. CI runs this, along with the preview build and a check that `dist/` is up to date.
- [ ] New settings are added to `SETTINGS` in `Config.gs` with help text, and the table in `docs/CUSTOMIZE.md` is regenerated.
- [ ] No real names, addresses, phone numbers or links in examples or screenshots.
- [ ] New themes include an example JSON and a screenshot.

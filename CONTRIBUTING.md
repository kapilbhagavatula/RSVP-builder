# Contributing

Thanks for helping! The most useful contributions are:

1. **New themes.** See [docs/THEMES.md](docs/THEMES.md). Each one is a single file plus an example and a screenshot.
2. **Clearer docs.** If a setup step confused you, it'll confuse someone else.
3. **Bug reports.** Include the error from **Apps Script → Executions** and the relevant Setup values, with personal details removed.

Before opening a pull request:

```bash
npm run preview   # check your change in a browser, at phone width and on desktop
npm run bundle    # regenerate dist/
```

Keep it **no-build and dependency-free** for users: everything must still work by pasting `dist/` files into Apps Script.
Use made-up names, places and phone numbers (`555-010-xxxx`) in examples and screenshots.

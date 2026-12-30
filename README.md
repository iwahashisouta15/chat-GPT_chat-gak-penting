# Chat Gak Penting

A lightweight, privacy-first text cleaner that removes common filler and repeated sentences, then organizes the remaining content into a concise summary.

[![Tests](https://github.com/iwahashisouta15/chat-gak-penting/actions/workflows/test.yml/badge.svg)](https://github.com/iwahashisouta15/chat-gak-penting/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**[Try the web app](https://iwahashisouta15.github.io/chat-gak-penting/)** · **[Report a bug](https://github.com/iwahashisouta15/chat-gak-penting/issues/new)**

Paste a chat, email, note, or transcript to remove common greetings, filler, sign-offs, and exact duplicate sentences. The app keeps the remaining text and organizes it into key points, detected numbers, and possible requested actions. It is a local, rule-based filter—not an AI summary—so review the output before sharing it.

## Features

- Runs entirely in your browser; input is not uploaded or saved.
- Works in Indonesian and English, with output labels matching the input language.
- Removes common filler and duplicate sentences while preserving useful sentence content.
- Highlights sentences containing numbers and likely action requests.
- Copy the structured result; no account, API key, dependencies, or build step required.
- Accessible, responsive interface with keyboard shortcut (`Ctrl`/`Cmd` + `Enter`).

## Use it

Open the [web app](https://iwahashisouta15.github.io/chat-gak-penting/), paste text, and choose **Filter teks**. You can also run it locally:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Run the tests with Node.js 20 or newer:

```sh
npm test
```

## How it works

The filter uses transparent phrase rules, exact sentence deduplication, and simple language/action/number detection. It does not infer facts or paraphrase. Noise detection is heuristic: check the result for missed filler or content that should be retained. The detected action section is a pointer to matching source sentences, not a task planner.

## Deploy your own copy

1. Fork this repository.
2. In your fork, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. Push to `main`; the included workflow publishes the static site.

No secrets or backend configuration are required.

## Contributing

Bug reports and focused pull requests are welcome. Keep the app dependency-free and ensure `npm test` passes. For behavior changes, add a test case in `tests/filter.test.js`.

If this saves you time, consider giving the project a star. Stars are earned through usefulness and clear documentation; they cannot be guaranteed.

## License

MIT. See [LICENSE](LICENSE).

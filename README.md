# DecisionLens AI

DecisionLens AI, powered by NexVoid, is a civic-assistance prototype designed to help users understand complex official notices and government communications.

## Features

- Document upload and camera scanning.
- Plain-language summaries and intent extraction.
- Structured action steps, deadlines and potential consequences.
- Language-aware explanations and document-based follow-up questions.

## Technology

React, TypeScript, Vite and the Google Gen AI SDK.

## Local development

Prerequisites: Node.js, npm and a Gemini API key.

1. Clone this repository.
2. Run `npm install`.
3. Create a local `.env.local` file containing `GEMINI_API_KEY=your_key_here`.
4. Run `npm run dev` and open http://127.0.0.1:3000. The local Vite server proxies AI calls; the browser receives no API key. Optional: set `GEMINI_MODEL` in `.env.local` to a model supported by your account.
5. Run `npm run build` to create a production build.

## Security and limitations

This is a local-development prototype, not a production-ready service. The Gemini SDK now runs in the local Vite development server; frontend requests use same-origin JSON endpoints and no key is defined in the browser bundle. The static production build and `vite preview` do not provide AI endpoints. Before public deployment, implement a production backend with authentication, quotas, privacy safeguards and monitoring. Rotate any API key previously used in a publicly deployed build. The change has not yet been tested against a live Gemini account. Never commit credentials or submit sensitive documents to an untrusted deployment. Model availability and output quality have not been verified in this documentation review. AI-generated interpretations must be checked against the original notice and official sources; this is not legal advice.

## Related documentation

[AI for Bharat — design and requirements](https://github.com/sujit3233/AI-For-Bharat)

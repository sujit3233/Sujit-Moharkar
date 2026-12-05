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
4. Run `npm run dev` to start the development server.
5. Run `npm run build` to create a production build.

## Security and limitations

This is a prototype, not a production-ready service. The current Vite configuration embeds the Gemini API key in browser code; keep testing local and move AI requests to a server-side endpoint before deploying publicly. Never commit credentials or submit sensitive documents to an untrusted deployment. Model availability and output quality have not been verified in this documentation review. AI-generated interpretations must be checked against the original notice and official sources; this is not legal advice.

## Related documentation

[AI for Bharat — design and requirements](https://github.com/sujit3233/AI-For-Bharat)

import type { AnalysisResult } from "../types";

async function request<T>(action: string, payload: object): Promise<T> {
  const response = await fetch("/api/civic/" + action, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error("AI is available only through the local development server.");
  }
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "AI request failed.");
  return result.data as T;
}

export const civicClient = {
  analyzeDocument(fileData: string, mimeType: string, language: string) {
    return request<AnalysisResult>("analyze", { fileData, mimeType, language });
  },
  askFollowUp(question: string, context: AnalysisResult, language: string) {
    return request<string>("ask", { question, context, language });
  },
};

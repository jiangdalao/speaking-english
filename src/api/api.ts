import axios from 'axios';
import * as FileSystemLegacy from 'expo-file-system/legacy';
import {
    PreparationMaterial,
    FeedbackData,
    SummaryData,
} from '../types';
import { OPENAI_API_BASE, OPENAI_API_KEY, LLM_MODEL, STT_MODEL } from '../config/env';

// ---------------------------------------------------------------------------
// Axios instance (LLM + STT both go through the same yunwu.ai proxy)
// ---------------------------------------------------------------------------
const openaiClient = axios.create({
    baseURL: OPENAI_API_BASE,
    headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
    },
    timeout: 90000,
});

// ---------------------------------------------------------------------------
// Helper – extract clean JSON from a model response.
// DeepSeek and some proxy models may wrap JSON in markdown code fences.
// ---------------------------------------------------------------------------
function extractJson(raw: string): string {
    // Strip ```json ... ``` or ``` ... ``` fences if present
    const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fenceMatch) return fenceMatch[1].trim();
    // Find the outermost { ... } block
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    if (start !== -1 && end !== -1) return raw.slice(start, end + 1);
    return raw.trim();
}

// ---------------------------------------------------------------------------
// Helper – chat completion
// NOTE: We do NOT send response_format: json_object here because DeepSeek
// handles it differently. Instead, we instruct via the system prompt.
// ---------------------------------------------------------------------------
async function chatCompletion(
    systemPrompt: string,
    userMessage: string,
): Promise<string> {
    const response = await openaiClient.post('/chat/completions', {
        model: LLM_MODEL,
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessage },
        ],
        temperature: 0.7,
    });
    const content: string = response.data.choices[0].message.content;
    return extractJson(content);
}

// ---------------------------------------------------------------------------
// 1. Generate preparation material for a topic
// ---------------------------------------------------------------------------
export async function generatePreparationMaterial(
    topic: string,
): Promise<PreparationMaterial> {
    const system = `You are an expert English language coach.
Your response must be ONLY a valid JSON object — no markdown, no explanation, nothing else.
Use exactly this structure:
{
  "vocabulary": [
    { "word": "string", "definition": "string", "example": "string" }
  ],
  "sentenceStructures": [
    { "pattern": "string", "example": "string" }
  ],
  "guidingQuestions": ["string"]
}
Rules:
- vocabulary: exactly 6 items
- sentenceStructures: exactly 3 items
- guidingQuestions: exactly 3 questions
- All content must help a non-native English speaker deliver a confident 1-2 minute monologue on the topic.`;

    const user = `Topic: "${topic}"`;
    const raw = await chatCompletion(system, user);
    return JSON.parse(raw) as PreparationMaterial;
}

// ---------------------------------------------------------------------------
// 2. Transcribe audio with Whisper STT
// ---------------------------------------------------------------------------
export async function transcribeAudio(audioUri: string): Promise<string> {
    // Use expo-file-system/legacy multipart upload – works with OpenAI-compatible proxies
    const uploadResult = await FileSystemLegacy.uploadAsync(
        `${OPENAI_API_BASE}/audio/transcriptions`,
        audioUri,
        {
            httpMethod: 'POST',
            uploadType: FileSystemLegacy.FileSystemUploadType.MULTIPART,
            fieldName: 'file',
            mimeType: 'audio/m4a',
            headers: {
                Authorization: `Bearer ${OPENAI_API_KEY}`,
            },
            parameters: {
                model: STT_MODEL,
                language: 'en',
            },
        },
    );

    if (uploadResult.status !== 200) {
        throw new Error(
            `Whisper STT error ${uploadResult.status}: ${uploadResult.body}`,
        );
    }

    const parsed = JSON.parse(uploadResult.body);
    return (parsed.text as string) || '';
}

// ---------------------------------------------------------------------------
// 3. Generate feedback for first monologue
// ---------------------------------------------------------------------------
export async function generateFeedback(
    topic: string,
    transcript: string,
    preparationMaterial: PreparationMaterial,
): Promise<FeedbackData> {
    const system = `You are a strict but encouraging English language coach.
Your response must be ONLY a valid JSON object — no markdown, no explanation, nothing else.
Use exactly this structure:
{
  "transcript": "the original transcript, unchanged",
  "grammarCorrections": [
    { "original": "wrong phrase", "corrected": "correct phrase", "explanation": "why" }
  ],
  "vocabularySuggestions": [
    { "used": "simple word", "better": "better word", "reason": "why it is better" }
  ],
  "structuralAdvice": ["advice string"],
  "overallComment": "2 specific sentences commenting on what was missed from the guiding questions"
}
Rules:
- grammarCorrections: 0–4 items (only include real errors)
- vocabularySuggestions: 0–4 items
- structuralAdvice: 2–3 items
- overallComment: Do NOT praise unnecessarily. Provide 2 specific, constructive sentences focusing on what the user missed from the guiding questions and how they can improve the structure of their monologue. If they answered everything perfectly, still offer suggestions for deeper elaboration.`;

    const user = `Topic: "${topic}"
Vocabulary provided in prep: ${preparationMaterial.vocabulary.map((v) => v.word).join(', ')}
Guiding questions: ${preparationMaterial.guidingQuestions.join(' | ')}
Transcript:
"""
${transcript}
"""`;

    const raw = await chatCompletion(system, user);
    const parsed = JSON.parse(raw) as FeedbackData;
    parsed.transcript = transcript; // Always keep the original
    return parsed;
}

// ---------------------------------------------------------------------------
// 4. Generate summary after second monologue
// ---------------------------------------------------------------------------
export async function generateSummary(
    topic: string,
    firstTranscript: string,
    secondTranscript: string,
    feedbackData: FeedbackData,
): Promise<SummaryData> {
    const system = `You are a warm and supportive English language coach.
Your response must be ONLY a valid JSON object — no markdown, no explanation, nothing else.
Use exactly this structure:
{
  "secondTranscript": "the second transcript, unchanged",
  "encouragement": "2-3 precise and constructive sentences evaluating the student's progress and addressing missed requirements",
  "improvements": ["specific improvement observed"],
  "takeaways": [
    { "phrase": "key phrase or structure", "usage": "how and when to use it" }
  ],
  "sampleMonologue": "a perfect example of a 1-2 minute monologue on the topic answering all guiding questions"
}
Rules:
- encouragement: Do NOT artificially praise. Provide 2-3 specific sentences focusing on what was improved and what was still missed based on the Guiding Questions and the previous Feedback.
- improvements: 2–4 concrete improvements you noticed between the two attempts
- takeaways: exactly 3 items
- sampleMonologue: A native-level, highly fluent example monologue addressing all guiding questions that the user can learn from.`;

    const user = `Topic: "${topic}"
First attempt:
"""
${firstTranscript}
"""
Feedback given after first attempt: ${feedbackData.overallComment}
Second attempt:
"""
${secondTranscript}
"""`;

    const raw = await chatCompletion(system, user);
    const parsed = JSON.parse(raw) as SummaryData;
    parsed.secondTranscript = secondTranscript;
    return parsed;
}

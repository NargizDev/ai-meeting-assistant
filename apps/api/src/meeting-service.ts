import { randomUUID } from "node:crypto";
import { saveMeeting } from "./meeting-store.js";
import type { ActionItem, CreateMeetingInput, Meeting, MeetingNotes } from "./types.js";

const fallbackTranscript = [
  "Kickoff meeting started with the team aligning on the first product slice.",
  "We decided to focus day one on file upload, transcript capture, structured notes, and local persistence.",
  "Alex will connect a real transcription provider after the MVP flow is stable.",
  "Product needs to validate privacy expectations before storing raw audio.",
  "Open question: should exports go to Markdown first or directly to Google Docs?"
].join(" ");

const stopWords = new Set([
  "about",
  "after",
  "and",
  "before",
  "for",
  "from",
  "into",
  "that",
  "the",
  "this",
  "with",
  "will",
  "или",
  "как",
  "для",
  "над",
  "это",
  "что",
  "будет",
  "после"
]);

function splitSentences(transcript: string): string[] {
  return transcript
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+|\n+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

function inferTitle(inputTitle: string | undefined, audioName: string | undefined): string {
  if (inputTitle?.trim()) {
    return inputTitle.trim();
  }

  if (audioName) {
    return audioName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
  }

  return "Untitled meeting";
}

function normalizeTranscript(inputTranscript: string | undefined, audioName: string | undefined): string {
  if (inputTranscript?.trim()) {
    return inputTranscript.trim();
  }

  if (audioName) {
    return `Audio file "${audioName}" was uploaded. ${fallbackTranscript}`;
  }

  return fallbackTranscript;
}

function extractKeyTopics(transcript: string): string[] {
  const counts = new Map<string, number>();
  const words = transcript
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .map((word) => word.trim())
    .filter((word) => word.length > 3 && !stopWords.has(word));

  for (const word of words) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, 6)
    .map(([word]) => word);
}

function extractDecisions(sentences: string[]): string[] {
  const decisionPattern = /\b(decided|decision|agreed|approved|resolved|решили|решено|согласовали|утвердили)\b/i;
  return sentences.filter((sentence) => decisionPattern.test(sentence)).slice(0, 5);
}

function extractRisks(sentences: string[]): string[] {
  const riskPattern = /\b(risk|blocker|concern|privacy|compliance|cost|delay|риск|блокер|приватн|стоимост|задерж)\b/i;
  return sentences.filter((sentence) => riskPattern.test(sentence)).slice(0, 5);
}

function extractOpenQuestions(sentences: string[]): string[] {
  const questionPattern = /\?|open question|need to clarify|вопрос|уточнить/i;
  return sentences.filter((sentence) => questionPattern.test(sentence)).slice(0, 5);
}

function extractActionItems(sentences: string[]): ActionItem[] {
  const actionPattern = /\b(will|todo|action|follow up|needs to|need to|должен|нужно|надо|сделает)\b/i;

  return sentences
    .filter((sentence) => actionPattern.test(sentence))
    .slice(0, 6)
    .map((sentence) => {
      const ownerMatch = sentence.match(/^([A-ZА-Я][\p{L}'-]{1,30})\s+(will|должен|сделает)\b/iu);

      return {
        owner: ownerMatch?.[1] ?? "Unassigned",
        task: sentence,
        dueDate: null,
        status: "open"
      };
    });
}

function buildNotes(transcript: string): MeetingNotes {
  const sentences = splitSentences(transcript);
  const summarySource = sentences.slice(0, 2).join(" ");
  const decisions = extractDecisions(sentences);
  const actionItems = extractActionItems(sentences);
  const risks = extractRisks(sentences);
  const openQuestions = extractOpenQuestions(sentences);

  return {
    summary: summarySource || "Meeting transcript captured. Add more transcript detail to improve the summary.",
    keyTopics: extractKeyTopics(transcript),
    decisions: decisions.length > 0 ? decisions : ["No explicit decisions detected yet."],
    actionItems:
      actionItems.length > 0
        ? actionItems
        : [
            {
              owner: "Unassigned",
              task: "Review transcript and assign concrete next steps.",
              dueDate: null,
              status: "open"
            }
          ],
    risks: risks.length > 0 ? risks : ["No explicit risks detected yet."],
    openQuestions: openQuestions.length > 0 ? openQuestions : ["No open questions detected yet."]
  };
}

export async function createMeeting(input: CreateMeetingInput): Promise<Meeting> {
  const audioName = input.audioFile?.originalName;
  const transcript = normalizeTranscript(input.transcript, audioName);
  const meeting: Meeting = {
    id: randomUUID(),
    title: inferTitle(input.title, audioName),
    createdAt: new Date().toISOString(),
    audioFileName: input.audioFile?.originalName ?? null,
    audioMimeType: input.audioFile?.mimeType ?? null,
    audioSizeBytes: input.audioFile?.sizeBytes ?? null,
    transcript,
    notes: buildNotes(transcript)
  };

  return saveMeeting(meeting);
}

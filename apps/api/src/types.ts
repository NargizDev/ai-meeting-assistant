export type ActionItem = {
  owner: string;
  task: string;
  dueDate: string | null;
  status: "open" | "done";
};

export type MeetingNotes = {
  summary: string;
  keyTopics: string[];
  decisions: string[];
  actionItems: ActionItem[];
  risks: string[];
  openQuestions: string[];
};

export type Meeting = {
  id: string;
  title: string;
  createdAt: string;
  audioFileName: string | null;
  audioMimeType: string | null;
  audioSizeBytes: number | null;
  transcript: string;
  notes: MeetingNotes;
};

export type CreateMeetingInput = {
  title?: string;
  transcript?: string;
  audioFile?: {
    originalName: string;
    mimeType: string;
    sizeBytes: number;
  } | null;
};

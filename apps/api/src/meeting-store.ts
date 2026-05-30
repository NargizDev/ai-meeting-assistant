import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Meeting } from "./types.js";

const dataDirectory = path.join(process.cwd(), "data");
const dataFile = path.join(dataDirectory, "meetings.json");

async function readMeetingsFile(): Promise<Meeting[]> {
  await mkdir(dataDirectory, { recursive: true });

  try {
    const raw = await readFile(dataFile, "utf8");
    return JSON.parse(raw) as Meeting[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeMeetingsFile(meetings: Meeting[]): Promise<void> {
  await mkdir(dataDirectory, { recursive: true });
  await writeFile(dataFile, JSON.stringify(meetings, null, 2), "utf8");
}

export async function listMeetings(): Promise<Meeting[]> {
  const meetings = await readMeetingsFile();
  return meetings.sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

export async function getMeeting(id: string): Promise<Meeting | null> {
  const meetings = await readMeetingsFile();
  return meetings.find((meeting) => meeting.id === id) ?? null;
}

export async function saveMeeting(meeting: Meeting): Promise<Meeting> {
  const meetings = await readMeetingsFile();
  await writeMeetingsFile([meeting, ...meetings]);
  return meeting;
}

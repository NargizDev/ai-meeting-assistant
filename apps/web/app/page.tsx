"use client";

import {
  AlertTriangle,
  CheckCircle2,
  CircleHelp,
  FileAudio,
  FileText,
  ListChecks,
  Loader2,
  RefreshCw,
  UploadCloud
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import type { Meeting } from "../lib/types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

function formatBytes(value: number | null): string {
  if (!value) {
    return "";
  }

  const megabytes = value / 1024 / 1024;
  return `${megabytes.toFixed(1)} MB`;
}

export default function Home() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [transcript, setTranscript] = useState("");
  const [audio, setAudio] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedMeeting = useMemo(
    () => meetings.find((meeting) => meeting.id === selectedId) ?? meetings[0] ?? null,
    [meetings, selectedId]
  );

  async function loadMeetings() {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${apiUrl}/api/meetings`);

      if (!response.ok) {
        throw new Error("Failed to load meetings");
      }

      const data = (await response.json()) as Meeting[];
      setMeetings(data);
      setSelectedId((current) => current ?? data[0]?.id ?? null);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Failed to load meetings");
    } finally {
      setIsLoading(false);
    }
  }

  async function createMeeting(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("transcript", transcript);

      if (audio) {
        formData.append("audio", audio);
      }

      const response = await fetch(`${apiUrl}/api/meetings`, {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Failed to create meeting");
      }

      const created = (await response.json()) as Meeting;
      setMeetings((current) => [created, ...current]);
      setSelectedId(created.id);
      setTitle("");
      setTranscript("");
      setAudio(null);
      form.reset();
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : "Failed to create meeting");
    } finally {
      setIsSubmitting(false);
    }
  }

  useEffect(() => {
    void loadMeetings();
  }, []);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Day 1 MVP</p>
          <h1>AI Meeting Assistant</h1>
        </div>
        <button className="icon-button" type="button" onClick={loadMeetings} aria-label="Refresh meetings">
          <RefreshCw size={18} />
        </button>
      </header>

      {error ? <div className="error-banner">{error}</div> : null}

      <div className="workspace">
        <aside className="meeting-list" aria-label="Saved meetings">
          <div className="panel-heading">
            <h2>Meetings</h2>
            <span>{meetings.length}</span>
          </div>

          {isLoading ? (
            <div className="empty-state">
              <Loader2 className="spin" size={20} />
              Loading
            </div>
          ) : meetings.length === 0 ? (
            <div className="empty-state">No meetings yet</div>
          ) : (
            <div className="meeting-buttons">
              {meetings.map((meeting) => (
                <button
                  className={meeting.id === selectedMeeting?.id ? "meeting-button active" : "meeting-button"}
                  key={meeting.id}
                  type="button"
                  onClick={() => setSelectedId(meeting.id)}
                >
                  <span>{meeting.title}</span>
                  <small>{formatDate(meeting.createdAt)}</small>
                </button>
              ))}
            </div>
          )}
        </aside>

        <section className="capture-panel" aria-label="Create meeting">
          <div className="panel-heading">
            <h2>Capture</h2>
            <FileAudio size={18} />
          </div>

          <form onSubmit={createMeeting}>
            <label>
              <span>Title</span>
              <input
                name="title"
                placeholder="Weekly product sync"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </label>

            <label className="file-input">
              <UploadCloud size={18} />
              <span>{audio ? audio.name : "Audio file"}</span>
              <input
                accept="audio/*"
                name="audio"
                type="file"
                onChange={(event) => setAudio(event.target.files?.[0] ?? null)}
              />
            </label>

            <label>
              <span>Transcript</span>
              <textarea
                name="transcript"
                placeholder="Paste transcript or leave blank for day 1 mock transcription"
                value={transcript}
                onChange={(event) => setTranscript(event.target.value)}
              />
            </label>

            <button className="primary-button" disabled={isSubmitting} type="submit">
              {isSubmitting ? <Loader2 className="spin" size={18} /> : <UploadCloud size={18} />}
              Generate notes
            </button>
          </form>
        </section>

        <section className="results-panel" aria-label="Meeting notes">
          {selectedMeeting ? (
            <>
              <div className="result-header">
                <div>
                  <p className="eyebrow">{formatDate(selectedMeeting.createdAt)}</p>
                  <h2>{selectedMeeting.title}</h2>
                </div>
                {selectedMeeting.audioFileName ? (
                  <span className="audio-pill">
                    <FileAudio size={16} />
                    {selectedMeeting.audioFileName}
                    {formatBytes(selectedMeeting.audioSizeBytes)}
                  </span>
                ) : null}
              </div>

              <div className="summary-band">
                <FileText size={18} />
                <p>{selectedMeeting.notes.summary}</p>
              </div>

              <div className="notes-grid">
                <NoteBlock icon={<CheckCircle2 size={18} />} title="Decisions" items={selectedMeeting.notes.decisions} />
                <ActionBlock meeting={selectedMeeting} />
                <NoteBlock icon={<AlertTriangle size={18} />} title="Risks" items={selectedMeeting.notes.risks} />
                <NoteBlock icon={<CircleHelp size={18} />} title="Questions" items={selectedMeeting.notes.openQuestions} />
              </div>

              <div className="transcript-panel">
                <div className="panel-heading">
                  <h3>Transcript</h3>
                  <span>{selectedMeeting.notes.keyTopics.join(" / ")}</span>
                </div>
                <p>{selectedMeeting.transcript}</p>
              </div>
            </>
          ) : (
            <div className="empty-results">
              <FileText size={28} />
              <span>No selected meeting</span>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function NoteBlock({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <section className="note-block">
      <div className="note-title">
        {icon}
        <h3>{title}</h3>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function ActionBlock({ meeting }: { meeting: Meeting }) {
  return (
    <section className="note-block">
      <div className="note-title">
        <ListChecks size={18} />
        <h3>Action items</h3>
      </div>
      <ul>
        {meeting.notes.actionItems.map((item) => (
          <li key={`${item.owner}-${item.task}`}>
            <strong>{item.owner}</strong>
            <span>{item.task}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

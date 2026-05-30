import "dotenv/config";
import cors from "cors";
import express from "express";
import multer from "multer";
import { createMeeting } from "./meeting-service.js";
import { getMeeting, listMeetings } from "./meeting-store.js";

const port = Number(process.env.API_PORT ?? 4000);
const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";
const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024
  }
});

app.use(
  cors({
    origin: webOrigin
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_request, response) => {
  response.json({ ok: true });
});

app.get("/api/meetings", async (_request, response, next) => {
  try {
    response.json(await listMeetings());
  } catch (error) {
    next(error);
  }
});

app.get("/api/meetings/:id", async (request, response, next) => {
  try {
    const meeting = await getMeeting(request.params.id);

    if (!meeting) {
      response.status(404).json({ error: "Meeting not found" });
      return;
    }

    response.json(meeting);
  } catch (error) {
    next(error);
  }
});

app.post("/api/meetings", upload.single("audio"), async (request, response, next) => {
  try {
    const file = request.file;
    const meeting = await createMeeting({
      title: typeof request.body.title === "string" ? request.body.title : undefined,
      transcript: typeof request.body.transcript === "string" ? request.body.transcript : undefined,
      audioFile: file
        ? {
            originalName: file.originalname,
            mimeType: file.mimetype,
            sizeBytes: file.size
          }
        : null
    });

    response.status(201).json(meeting);
  } catch (error) {
    next(error);
  }
});

app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
  if (error instanceof multer.MulterError) {
    response.status(400).json({ error: error.message });
    return;
  }

  console.error(error);
  response.status(500).json({ error: "Unexpected server error" });
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});

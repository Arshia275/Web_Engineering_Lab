import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export interface Feedback {
  id: number;
  name: string;
  message: string;
}

const file = path.join(process.cwd(), "data", "feedback.json");

export async function getFeedback(): Promise<Feedback[]> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as Feedback[];
  } catch {
    return [];
  }
}

// Writes wait for each other (a simple queue) so two requests in the same
// process cannot read the file at the same time and overwrite each other.
let writeQueue: Promise<unknown> = Promise.resolve();

// Lab 8 change: now RETURNS the new item (Lab 7 code ignores the result).
export function addFeedback(name: string, message: string): Promise<Feedback> {
  const job = writeQueue.then(async () => {
    const all = await getFeedback();
    const lastId = all.reduce((max, item) => Math.max(max, item.id), 0);
    // Date.now() as before, but never equal to or lower than an existing id
    const item: Feedback = { id: Math.max(Date.now(), lastId + 1), name, message };
    all.push(item);
    await writeFile(file, JSON.stringify(all, null, 2));
    return item;
  });
  writeQueue = job.catch(() => undefined); // a failed write must not block the queue
  return job;
}
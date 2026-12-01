import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export type StorageMode = "upstash-redis" | "local-file" | "vercel-tmp";

const REDIS_KEY = "portfolio:contact_messages";

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

function getLocalFilePath(): { filePath: string; mode: StorageMode } {
  if (process.env.VERCEL === "1") {
    return {
      filePath: "/tmp/sriyansh-contact-messages.json",
      mode: "vercel-tmp",
    };
  }
  return {
    filePath: path.join(process.cwd(), ".data", "contact-messages.json"),
    mode: "local-file",
  };
}

async function redisCommand<T = unknown>(
  cfg: { url: string; token: string },
  command: string[]
): Promise<T> {
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Redis error (${res.status}): ${text}`);
  }
  const data = (await res.json()) as { result: T; error?: string };
  if (data.error) throw new Error(data.error);
  return data.result;
}

async function readLocalMessages(filePath: string): Promise<ContactMessage[]> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalMessages(
  filePath: string,
  messages: ContactMessage[]
): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(messages, null, 2), "utf-8");
}

export async function getMessages(): Promise<{
  messages: ContactMessage[];
  storageMode: StorageMode;
}> {
  const redis = getRedisConfig();
  if (redis) {
    const raw = await redisCommand<string | null>(redis, ["GET", REDIS_KEY]);
    if (!raw) return { messages: [], storageMode: "upstash-redis" };
    const parsed = JSON.parse(raw);
    return {
      messages: Array.isArray(parsed) ? parsed : [],
      storageMode: "upstash-redis",
    };
  }

  const { filePath, mode } = getLocalFilePath();
  const messages = await readLocalMessages(filePath);
  return { messages, storageMode: mode };
}

async function persistMessages(messages: ContactMessage[]): Promise<StorageMode> {
  const redis = getRedisConfig();
  if (redis) {
    await redisCommand(redis, ["SET", REDIS_KEY, JSON.stringify(messages)]);
    return "upstash-redis";
  }

  const { filePath, mode } = getLocalFilePath();
  await writeLocalMessages(filePath, messages);
  return mode;
}

export async function saveMessage(input: {
  fullName: string;
  email: string;
  message: string;
}): Promise<{ saved: ContactMessage; storageMode: StorageMode }> {
  const { messages } = await getMessages();
  const newMsg: ContactMessage = {
    id: crypto.randomUUID(),
    fullName: input.fullName,
    email: input.email,
    message: input.message,
    createdAt: new Date().toISOString(),
    read: false,
  };
  const updated = [newMsg, ...messages].slice(0, 500);
  const storageMode = await persistMessages(updated);
  return { saved: newMsg, storageMode };
}

export async function setMessageRead(
  id: string,
  read: boolean
): Promise<ContactMessage[]> {
  const { messages } = await getMessages();
  const updated = messages.map((m) => (m.id === id ? { ...m, read } : m));
  await persistMessages(updated);
  return updated;
}

export async function deleteMessage(id: string): Promise<ContactMessage[]> {
  const { messages } = await getMessages();
  const updated = messages.filter((m) => m.id !== id);
  await persistMessages(updated);
  return updated;
}

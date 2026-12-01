import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  deleteMessage,
  getMessages,
  setMessageRead,
} from "@/lib/messages-store";

export const dynamic = "force-dynamic";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function GET() {
  if (!isAdminAuthenticated()) {
    return unauthorized();
  }

  try {
    const { messages, storageMode } = await getMessages();
    return NextResponse.json({ messages, storageMode });
  } catch (error) {
    console.error("Failed to fetch admin messages:", error);
    return NextResponse.json(
      { error: "Failed to load messages." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  if (!isAdminAuthenticated()) {
    return unauthorized();
  }

  try {
    const body = (await req.json()) as { id?: string; read?: boolean };
    if (typeof body.id !== "string" || typeof body.read !== "boolean") {
      return NextResponse.json(
        { error: "Invalid payload: id and read are required." },
        { status: 400 }
      );
    }

    const messages = await setMessageRead(body.id, body.read);
    return NextResponse.json({ messages });
  } catch (error) {
    console.error("Failed to update admin message:", error);
    return NextResponse.json(
      { error: "Failed to update message." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  if (!isAdminAuthenticated()) {
    return unauthorized();
  }

  try {
    const { searchParams } = new URL(req.url);
    let id = searchParams.get("id") || "";

    if (!id) {
      try {
        const body = (await req.json()) as { id?: string };
        if (typeof body.id === "string") {
          id = body.id;
        }
      } catch {
        // Ignore empty body when id is missing
      }
    }

    if (!id) {
      return NextResponse.json(
        { error: "Message id is required." },
        { status: 400 }
      );
    }

    const messages = await deleteMessage(id);
    return NextResponse.json({ messages });
  } catch (error) {
    console.error("Failed to delete admin message:", error);
    return NextResponse.json(
      { error: "Failed to delete message." },
      { status: 500 }
    );
  }
}

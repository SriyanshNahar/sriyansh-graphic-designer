"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCheck,
  Database,
  Inbox,
  Lock,
  LogOut,
  Mail,
  MailOpen,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import type { ContactMessage, StorageMode } from "@/lib/messages-store";

type FilterMode = "all" | "unread" | "read";

const STORAGE_LABELS: Record<StorageMode, string> = {
  "upstash-redis": "Upstash Redis (Persistent)",
  "local-file": "Local JSON (.data)",
  "vercel-tmp": "Vercel /tmp (Temporary)",
};

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function AdminPage() {
  const { toast } = useToast();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  const [password, setPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [storageMode, setStorageMode] = useState<StorageMode | null>(null);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterMode>("all");

  const loadMessages = useCallback(async () => {
    setLoadingMessages(true);
    try {
      const res = await fetch("/api/admin/messages", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) {
        throw new Error("Failed to load messages");
      }
      const data = (await res.json()) as {
        messages: ContactMessage[];
        storageMode: StorageMode;
      };
      setMessages(data.messages);
      setStorageMode(data.storageMode);
    } catch {
      toast({
        title: "Error",
        description: "Could not load contact messages.",
        variant: "destructive",
      });
    } finally {
      setLoadingMessages(false);
    }
  }, [toast]);

  const checkSession = useCallback(async () => {
    setCheckingAuth(true);
    try {
      const res = await fetch("/api/admin/auth", { cache: "no-store" });
      const data = (await res.json()) as {
        authenticated: boolean;
        configured: boolean;
      };
      setConfigured(data.configured);
      setAuthenticated(data.authenticated);
      if (data.authenticated) {
        await loadMessages();
      }
    } catch {
      toast({
        title: "Error",
        description: "Unable to verify admin session.",
        variant: "destructive",
      });
    } finally {
      setCheckingAuth(false);
    }
  }, [loadMessages, toast]);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error || "Invalid password.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
      await loadMessages();
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setMessages([]);
  };

  const handleToggleRead = async (msg: ContactMessage) => {
    setBusyId(msg.id);
    try {
      const res = await fetch("/api/admin/messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: msg.id, read: !msg.read }),
      });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { messages: ContactMessage[] };
      setMessages(data.messages);
    } catch {
      toast({
        title: "Update failed",
        description: "Could not change message status.",
        variant: "destructive",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      const res = await fetch(
        `/api/admin/messages?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { messages: ContactMessage[] };
      setMessages(data.messages);
      toast({
        title: "Deleted",
        description: "Message removed from admin inbox.",
      });
    } catch {
      toast({
        title: "Delete failed",
        description: "Could not delete the message.",
        variant: "destructive",
      });
    } finally {
      setBusyId(null);
    }
  };

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.read).length,
    [messages]
  );

  const filteredMessages = useMemo(() => {
    const query = search.trim().toLowerCase();
    return messages.filter((msg) => {
      if (filter === "unread" && msg.read) return false;
      if (filter === "read" && !msg.read) return false;
      if (!query) return true;
      return (
        msg.fullName.toLowerCase().includes(query) ||
        msg.email.toLowerCase().includes(query) ||
        msg.message.toLowerCase().includes(query)
      );
    });
  }, [filter, messages, search]);

  return (
    <main className="min-h-screen bg-background text-foreground pt-24 pb-16">
      <div className="container">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>

        {checkingAuth ? (
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-5">
              <Card>
                <CardContent className="py-12 text-center text-sm text-muted-foreground">
                  Checking admin session...
                </CardContent>
              </Card>
            </div>
          </div>
        ) : !configured ? (
          <div className="row justify-content-center">
            <div className="col-12 col-md-9 col-lg-7">
              <Card className="border-amber-500/40">
                <CardHeader>
                  <div className="flex items-center gap-2 text-amber-500">
                    <ShieldAlert className="h-5 w-5" />
                    <CardTitle>Admin Setup Required</CardTitle>
                  </div>
                  <CardDescription>
                    Set an admin password environment variable to unlock the
                    message inbox.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <p className="text-muted-foreground">
                    Add <code className="px-1.5 py-0.5 rounded bg-muted">ADMIN_PASSWORD</code>{" "}
                    in your Vercel Project Settings (Environment Variables) or in
                    your local <code className="px-1.5 py-0.5 rounded bg-muted">.env.local</code>{" "}
                    file, then redeploy or restart the dev server.
                  </p>
                  <div className="rounded-md bg-muted p-3 font-mono text-xs space-y-1">
                    <div>ADMIN_PASSWORD=your-strong-password</div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    For permanent message storage on Vercel across serverless
                    restarts, connect Upstash Redis in Vercel Storage (
                    <code>KV_REST_API_URL</code> &amp; <code>KV_REST_API_TOKEN</code>
                    ).
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : !authenticated ? (
          <div className="row justify-content-center">
            <div className="col-12 col-md-7 col-lg-5">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    <CardTitle>Admin Inbox Login</CardTitle>
                  </div>
                  <CardDescription>
                    Sign in to view messages submitted through your contact
                    form.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="admin-password"
                        className="text-sm font-medium"
                      >
                        Admin Password
                      </label>
                      <Input
                        id="admin-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter ADMIN_PASSWORD"
                        required
                        autoFocus
                      />
                    </div>
                    {loginError && (
                      <p className="text-sm text-red-500">{loginError}</p>
                    )}
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={loggingIn}
                    >
                      {loggingIn ? "Signing in..." : "Unlock Admin Inbox"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="row align-items-center g-3">
              <div className="col-12 col-lg-7">
                <div className="flex flex-wrap items-center gap-3">
                  <Inbox className="h-7 w-7 text-primary" />
                  <h1 className="text-2xl md:text-3xl font-bold tracking-tight m-0">
                    Contact Messages
                  </h1>
                  <Badge variant={unreadCount > 0 ? "default" : "secondary"}>
                    {unreadCount} unread
                  </Badge>
                  {storageMode && (
                    <Badge variant="outline" className="gap-1.5">
                      <Database className="h-3 w-3" />
                      {STORAGE_LABELS[storageMode]}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="col-12 col-lg-5 flex flex-wrap justify-start lg:justify-end gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadMessages}
                  disabled={loadingMessages}
                >
                  <RefreshCw
                    className={`h-4 w-4 mr-2 ${
                      loadingMessages ? "animate-spin" : ""
                    }`}
                  />
                  Refresh
                </Button>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>

            {storageMode === "vercel-tmp" && (
              <Card className="border-amber-500/40 bg-amber-500/5">
                <CardContent className="py-3 text-xs md:text-sm text-amber-600 dark:text-amber-300 flex items-start gap-2.5">
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    Running on temporary Vercel <code>/tmp</code> storage.
                    Messages work right now, but serverless cold starts can
                    clear <code>/tmp</code>. Connect an{" "}
                    <strong>Upstash Redis</strong> database in Vercel Storage
                    for permanent message history.
                  </span>
                </CardContent>
              </Card>
            )}

            <div className="row g-3 align-items-center">
              <div className="col-12 col-md-7">
                <div className="relative">
                  <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, email, or message..."
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="col-12 col-md-5 flex flex-wrap gap-2 justify-start md:justify-end">
                {(["all", "unread", "read"] as FilterMode[]).map((mode) => (
                  <Button
                    key={mode}
                    size="sm"
                    variant={filter === mode ? "default" : "outline"}
                    onClick={() => setFilter(mode)}
                    className="capitalize"
                  >
                    {mode}
                    {mode === "all" && ` (${messages.length})`}
                    {mode === "unread" && ` (${unreadCount})`}
                    {mode === "read" && ` (${messages.length - unreadCount})`}
                  </Button>
                ))}
              </div>
            </div>

            {loadingMessages && messages.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-sm text-muted-foreground">
                  Loading messages...
                </CardContent>
              </Card>
            ) : filteredMessages.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center space-y-2">
                  <MailOpen className="h-8 w-8 mx-auto text-muted-foreground" />
                  <p className="text-sm font-medium">No messages found</p>
                  <p className="text-xs text-muted-foreground">
                    {messages.length === 0
                      ? "New submissions from your Contact Form will appear here."
                      : "Try clearing your search or filter."}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredMessages.map((msg) => {
                  const isBusy = busyId === msg.id;
                  const replySubject = encodeURIComponent(
                    `Re: Portfolio Inquiry from ${msg.fullName}`
                  );
                  return (
                    <Card
                      key={msg.id}
                      className={
                        msg.read
                          ? "opacity-85"
                          : "border-primary/50 shadow-md"
                      }
                    >
                      <CardHeader className="pb-3">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <CardTitle className="text-lg">
                                {msg.fullName}
                              </CardTitle>
                              {!msg.read ? (
                                <Badge>New</Badge>
                              ) : (
                                <Badge variant="secondary">Read</Badge>
                              )}
                            </div>
                            <CardDescription className="flex flex-wrap items-center gap-x-3 gap-y-1">
                              <a
                                href={`mailto:${msg.email}?subject=${replySubject}`}
                                className="hover:underline text-primary"
                              >
                                {msg.email}
                              </a>
                              <span>•</span>
                              <span>{formatTimestamp(msg.createdAt)}</span>
                            </CardDescription>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <Button asChild size="sm" variant="outline">
                              <a
                                href={`mailto:${msg.email}?subject=${replySubject}`}
                              >
                                <Mail className="h-3.5 w-3.5 mr-1.5" />
                                Reply
                              </a>
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={isBusy}
                              onClick={() => handleToggleRead(msg)}
                            >
                              <CheckCheck className="h-3.5 w-3.5 mr-1.5" />
                              {msg.read ? "Mark Unread" : "Mark Read"}
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              disabled={isBusy}
                              onClick={() => handleDelete(msg.id)}
                            >
                              <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm whitespace-pre-wrap leading-relaxed rounded-md bg-muted/50 p-3.5 border">
                          {msg.message}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

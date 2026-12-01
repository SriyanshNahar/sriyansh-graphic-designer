import React from "react";
import Link from "next/link";
import { getBlogPosts } from "@/lib/mdx";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, User } from "lucide-react";
import RevealAnimation from "@/components/reveal-animations";

export const metadata = {
  title: "Blog | Portfolio",
  description: "Thoughts, tutorials, and updates from the space.",
};

export default function BlogPage() {
  const posts = getBlogPosts().sort((a, b) => {
    if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
      return -1;
    }
    return 1;
  });

  return (
    <div
      className="container px-3 px-md-4 min-h-screen font-sans"
      style={{ paddingTop: "6.5rem", paddingBottom: "5rem" }}
    >
      <RevealAnimation>
        <h1 className="section-heading font-bold text-center mb-3 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
          Space Log
        </h1>
        <p className="text-zinc-400 text-center mb-5 max-w-2xl mx-auto text-sm sm:text-base">
          Documenting my journey across graphic design, print production, and web development.
        </p>
      </RevealAnimation>

      <div className="row g-4">
        {posts.map((post, index) => (
          <div className="col-12 col-md-6 col-lg-4 d-flex" key={post.slug}>
            <RevealAnimation delay={index * 0.1}>
              <Link href={`/blogs/${post.slug}`} className="d-block h-100 w-100">
                <Card className="h-100 bg-black/40 border-zinc-800 backdrop-blur-sm hover:border-purple-500/50 transition-colors group overflow-hidden d-flex flex-column">
                  <CardHeader>
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                      <Badge variant="outline" className="border-purple-500/30 text-purple-400">
                        {post.metadata.tags?.[0] || "Blog"}
                      </Badge>
                      <span className="text-xs text-zinc-500 d-flex align-items-center gap-1 shrink-0">
                        <CalendarDays className="w-3 h-3" />
                        {post.metadata.publishedAt}
                      </span>
                    </div>
                    <CardTitle className="text-lg sm:text-xl group-hover:text-purple-400 transition-colors">
                      {post.metadata.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {post.metadata.summary}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow-1">
                    {/* Optional: Add image here if available */}
                  </CardContent>
                  <CardFooter className="mt-auto">
                    <div className="d-flex align-items-center gap-2 text-sm text-zinc-500">
                      <User className="w-4 h-4" />
                      {post.metadata.author}
                    </div>
                  </CardFooter>
                </Card>
              </Link>
            </RevealAnimation>
          </div>
        ))}
      </div>
    </div>
  );
}

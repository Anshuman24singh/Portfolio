import { NextRequest, NextResponse } from "next/server"
import { projects } from "@/data/projects"
import { profile } from "@/data/profile"
import { simpleSearch } from "@/lib/search"

// Lightweight: Edge runtime is fine
export const runtime = "edge"

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()
    const question = String(message ?? "").trim()

    if (!question) {
      return NextResponse.json({
        answer: "Ask me about a project, a tech stack, or what I built.",
      })
    }

    // Build a tiny corpus from your profile + projects
    const projectText = projects
      .map((p) => {
        const stack = p.stack?.length ? `Stack: ${p.stack.join(", ")}.` : ""
        const pitch = p.pitch ? `${p.pitch}` : ""
        return `${p.title}. ${pitch} ${stack}`
      })
      .join(" ")

    const corpus = `${profile?.summary ?? ""} ${projectText}`.trim()

    // Find the most relevant sentences
    const snippet = simpleSearch(corpus, question)

    // List a few related projects by keyword match
    const related = projects
      .filter((p) =>
        JSON.stringify(p).toLowerCase().includes(question.toLowerCase())
      )
      .slice(0, 3)
      .map((p) => `• ${p.title} (${p.year})`)
      .join("\n")

    const answer =
      snippet ||
      "I didn't find an exact match. Try asking about a specific project, feature, or technology."

    return NextResponse.json({
      answer: related ? `${answer}\n\nRelated:\n${related}` : answer,
    })
  } catch (e) {
    console.error("CHAT_API_ERROR", e)
    // Return a friendly message even on error so UI still shows something
    return NextResponse.json(
      { answer: "Sorry, I couldn't process that. Try again?" },
      { status: 200 }
    )
  }
}

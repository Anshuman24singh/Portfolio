// Improved keyword-based search for chatbot responses

// Words to ignore (common stopwords)
const STOPWORDS = new Set([
  "the", "is", "was", "a", "an", "and", "to", "of", "in", "for", "on", "with",
  "as", "it", "this", "that", "at", "by", "from"
])

export function simpleSearch(text: string, query: string) {
  if (!text || !query) return ""

  const cleanedQuery = query
    .toLowerCase()
    .split(/\W+/)
    .filter((word) => word && !STOPWORDS.has(word))

  const sentences = text.split(/(?<=[.!?])\s+/)

  const scored = sentences
    .map((sentence) => {
      const lower = sentence.toLowerCase()
      const wordHits = cleanedQuery.reduce(
        (hits, w) => hits + (lower.includes(w) ? 1 : 0),
        0
      )
      const phraseBonus = lower.includes(query.toLowerCase()) ? 2 : 0
      return { sentence, score: wordHits + phraseBonus }
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)

  // return best 1–2 sentences max
  return scored.slice(0, 2).map((x) => x.sentence).join(" ")
}

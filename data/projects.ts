export type Project = {
  title: string
  year: number
  pitch: string
  stack: string[]
  links?: { demo?: string; repo?: string }
}

export const projects: Project[] = [
  {
    title: "SmartExplain (Open-Source Python Package)",
    year: 2025,
    pitch:
      "Explains Python code line-by-line using LLMs. Supports CLI, clipboard, and files; published on PyPI.",
    stack: ["Python", "CLI", "OpenAI API", "PyPI"],
    links: { demo: "https://pypi.org/project/smartexplain" },
  },
  {
    title: "EVA — Python Voice Assistant",
    year: 2025,
    pitch:
      "Modular voice assistant with speech recognition, TTS, offline usage, and emergency alert functions; designed for extensibility (e.g., Google Calendar).",
    stack: ["Python", "speech_recognition", "pyttsx3", "sounddevice", "tkinter"],
    links: { demo: "https://eva-assistant.streamlit.app" },
  },
  {
    title: "JPMorgan Chase (Virtual) — Backend APIs",
    year: 2025,
    pitch:
      "Built REST APIs for account validation and transaction processing using Spring Boot as part of the virtual internship.",
    stack: ["Java", "Spring Boot", "REST APIs"],
    links: {},
  },
]

import {
  ANSWER_LETTERS,
  ARCHETYPES,
  ARCHETYPE_ORDER,
  QUESTIONS,
} from "./quizData"

const STORAGE_KEY = "wolf-nature-quiz-submissions-v1"

export function loadSubmissions() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const parsed = stored ? JSON.parse(stored) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveSubmission(submission) {
  const submissions = loadSubmissions()
  const updated = [...submissions, submission]

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // The completed result still works if storage is unavailable.
  }

  return updated
}

export function clearSubmissions() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing else is required if storage is unavailable.
  }
}

function csvCell(value) {
  const stringValue = String(value ?? "")
  return `"${stringValue.replaceAll('"', '""')}"`
}

export function createSubmission({ user, answers, result }) {
  return {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    name: user.name.trim(),
    email: user.email.trim().toLowerCase(),
    primaryArchetype: ARCHETYPES[result.winner].name,
    archetypeCode: ARCHETYPES[result.winner].code,
    answers: answers.map((archetype, questionIndex) => {
      const answerIndex = ARCHETYPE_ORDER.indexOf(archetype)
      return {
        questionNumber: questionIndex + 1,
        letter: ANSWER_LETTERS[answerIndex],
        archetype,
        answer: QUESTIONS[questionIndex].answers[answerIndex],
      }
    }),
    scores: result.scores,
  }
}

export function downloadSubmissionsCsv(submissions) {
  if (!submissions.length) return false

  const questionHeaders = QUESTIONS.map(
    (_, index) => `Q${index + 1} selected answer`,
  )
  const scoreHeaders = ARCHETYPE_ORDER.map(
    (archetype) => `${ARCHETYPES[archetype].name} score`,
  )
  const headers = [
    "Timestamp",
    "Name",
    "Email",
    "Primary archetype",
    "Archetype code",
    ...questionHeaders,
    ...scoreHeaders,
  ]

  const rows = submissions.map((submission) => [
    submission.timestamp,
    submission.name,
    submission.email,
    submission.primaryArchetype,
    submission.archetypeCode,
    ...QUESTIONS.map((_, index) => {
      const answer = submission.answers?.[index]
      return answer
        ? `${answer.letter} - ${answer.answer} (${ARCHETYPES[answer.archetype]?.name ?? answer.archetype})`
        : ""
    }),
    ...ARCHETYPE_ORDER.map(
      (archetype) => submission.scores?.[archetype] ?? 0,
    ),
  ])

  const csv = [headers, ...rows]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n")
  const blob = new Blob([`\uFEFF${csv}`], {
    type: "text/csv;charset=utf-8",
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement("a")
  const date = new Date().toISOString().slice(0, 10)

  anchor.href = url
  anchor.download = `wolf-nature-submissions-${date}.csv`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)

  return true
}

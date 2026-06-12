import { useEffect, useMemo, useRef, useState } from "react"
import {
  ANSWER_LETTERS,
  ARCHETYPES,
  ARCHETYPE_ORDER,
  QUESTIONS,
  calculateResult,
} from "./quizData"
import {
  clearSubmissions,
  createSubmission,
  downloadSubmissionsCsv,
  loadSubmissions,
  saveSubmission,
} from "./submissions"

const EMPTY_ANSWERS = () => Array(QUESTIONS.length).fill(null)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Brand() {
  return (
    <div className="brand" aria-label="Wolf Nature">
      <span className="brand-mark" aria-hidden="true">
        W
      </span>
      <span>
        <strong>Wolf Nature</strong>
        <small>Design archetypes</small>
      </span>
    </div>
  )
}

function ExportButton({ submissions, className = "" }) {
  return (
    <button
      className={`button button-ghost ${className}`}
      type="button"
      disabled={!submissions.length}
      onClick={() => downloadSubmissionsCsv(submissions)}
    >
      <span>Export CSV</span>
      <span className="button-count">{submissions.length}</span>
    </button>
  )
}

function WelcomeScreen({
  user,
  setUser,
  onStart,
  submissions,
  onClear,
}) {
  const [errors, setErrors] = useState({})

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!user.name.trim()) {
      nextErrors.name = "Please enter your name."
    }
    if (!user.email.trim()) {
      nextErrors.email = "Please enter your email."
    } else if (!EMAIL_PATTERN.test(user.email.trim())) {
      nextErrors.email = "Enter a valid email address."
    }

    setErrors(nextErrors)
    if (!Object.keys(nextErrors).length) onStart()
  }

  const updateField = (field, value) => {
    setUser((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  return (
    <main className="welcome screen-enter">
      <section className="welcome-copy">
        <p className="eyebrow">
          <span />
          Discover your working instinct
        </p>
        <h1>
          Find your
          <br />
          inner wolf.
        </h1>
        <p className="welcome-lead">
          Twelve considered choices reveal how you naturally navigate
          uncertainty, collaboration, and change.
        </p>

        <div className="welcome-notes" aria-label="Quiz details">
          <span>12 questions</span>
          <span>About 3 minutes</span>
          <span>8 archetypes</span>
        </div>
      </section>

      <section className="entry-card">
        <div className="entry-art" aria-hidden="true">
          <div className="entry-orbit" />
          <img src="/archetypes/trailmaker.png" alt="" />
        </div>

        <form className="entry-form" onSubmit={submit} noValidate>
          <div>
            <p className="form-kicker">Before you begin</p>
            <h2>Tell us who is taking the trail.</h2>
            <p>
              Your details are stored only in this browser with your completed
              result.
            </p>
          </div>

          <label className={errors.name ? "field has-error" : "field"}>
            <span>Name</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={user.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <small id="name-error" role="alert">
                {errors.name}
              </small>
            )}
          </label>

          <label className={errors.email ? "field has-error" : "field"}>
            <span>Email</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={user.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <small id="email-error" role="alert">
                {errors.email}
              </small>
            )}
          </label>

          <button className="button button-primary button-wide" type="submit">
            Start quiz
            <span aria-hidden="true">{"->"}</span>
          </button>

          <div className="submission-tools">
            <ExportButton submissions={submissions} />
            {submissions.length > 0 && (
              <button className="text-button" type="button" onClick={onClear}>
                Clear local records
              </button>
            )}
          </div>
        </form>
      </section>
    </main>
  )
}

function QuizScreen({
  questionIndex,
  answers,
  transitioning,
  onAnswer,
  onBack,
}) {
  const question = QUESTIONS[questionIndex]
  const selected = answers[questionIndex]
  const titleRef = useRef(null)
  const progress = (questionIndex / QUESTIONS.length) * 100

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true })
  }, [questionIndex])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        transitioning ||
        event.target instanceof HTMLInputElement
      ) {
        return
      }

      const answerIndex = ANSWER_LETTERS.indexOf(event.key.toUpperCase())
      if (answerIndex >= 0) {
        event.preventDefault()
        onAnswer(answerIndex)
      } else if (event.key === "ArrowLeft") {
        event.preventDefault()
        onBack()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onAnswer, onBack, transitioning])

  return (
    <main className="quiz screen-enter">
      <div className="quiz-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="quiz-shell">
        <header className="quiz-header">
          <div>
            <p className="eyebrow">
              <span />
              Question {questionIndex + 1} of {QUESTIONS.length}
            </p>
            <p className="quiz-hint">Choose what feels most naturally true.</p>
          </div>
          <span className="progress-number">
            {String(questionIndex + 1).padStart(2, "0")}
            <small>/ {QUESTIONS.length}</small>
          </span>
        </header>

        <section className="question-panel" key={questionIndex}>
          <h1 ref={titleRef} tabIndex={-1}>
            {question.question}
          </h1>

          <div
            className="answer-grid"
            role="radiogroup"
            aria-label={question.question}
          >
            {question.answers.map((answer, index) => {
              const archetype = ARCHETYPE_ORDER[index]
              const isSelected = selected === archetype

              return (
                <button
                  key={answer}
                  className={`answer-card ${isSelected ? "is-selected" : ""}`}
                  type="button"
                  data-answer-letter={ANSWER_LETTERS[index]}
                  role="radio"
                  aria-checked={isSelected}
                  disabled={transitioning}
                  onClick={() => onAnswer(index)}
                >
                  <span className="answer-letter">{ANSWER_LETTERS[index]}</span>
                  <span className="answer-copy">{answer}</span>
                  <span className="answer-arrow" aria-hidden="true">
                    {isSelected ? "✓" : "↗"}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        <footer className="quiz-footer">
          <button
            className="button button-back"
            type="button"
            onClick={onBack}
            disabled={transitioning}
          >
            <span aria-hidden="true">{"<-"}</span>
            Back
          </button>
          <p>
            Keyboard: press <kbd>A</kbd> through <kbd>H</kbd>
          </p>
        </footer>
      </div>
    </main>
  )
}

function ResultScreen({ user, result, submissions, onRetake }) {
  const profile = ARCHETYPES[result.winner]
  const maxScore = Math.max(...Object.values(result.scores))

  return (
    <main className="result screen-enter">
      <section className="result-hero">
        <div className="result-image-wrap">
          <div className="result-glow" aria-hidden="true" />
          <img
            className="result-image"
            src={profile.image}
            alt={`${profile.name} wolf archetype`}
          />
          <span className="result-code">{profile.code}</span>
        </div>
      </section>

      <section className="result-content">
        <p className="eyebrow">
          <span />
          {user.name}, your primary archetype is
        </p>
        <h1>{profile.name}</h1>
        <p className="result-description">{profile.description}</p>

        <div className="trait-list">
          <article>
            <span>01</span>
            <div>
              <h2>Strengths</h2>
              <p>{profile.strengths}</p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h2>Watch for</h2>
              <p>{profile.weaknesses}</p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h2>Thrives in</h2>
              <p>{profile.thrivesIn}</p>
            </div>
          </article>
        </div>

        <section className="score-section">
          <div className="section-heading">
            <div>
              <p className="form-kicker">Score breakdown</p>
              <h2>Your full profile</h2>
            </div>
            <span>{QUESTIONS.length} total points</span>
          </div>

          <div className="score-list">
            {ARCHETYPE_ORDER.map((archetype) => {
              const item = ARCHETYPES[archetype]
              const score = result.scores[archetype]

              return (
                <div
                  className={`score-row ${
                    archetype === result.winner ? "is-winner" : ""
                  }`}
                  key={archetype}
                >
                  <span className="score-code">{item.code}</span>
                  <span className="score-name">{item.name}</span>
                  <span className="score-track" aria-hidden="true">
                    <span
                      style={{
                        width: `${maxScore ? (score / maxScore) * 100 : 0}%`,
                      }}
                    />
                  </span>
                  <strong>{score}</strong>
                </div>
              )
            })}
          </div>
        </section>

        <div className="result-actions">
          <button
            className="button button-primary"
            type="button"
            onClick={onRetake}
          >
            Retake quiz
            <span aria-hidden="true">↻</span>
          </button>
          <ExportButton submissions={submissions} />
        </div>

        <p className="saved-note">
          Result saved locally for {user.email}. Export includes all recorded
          submissions from this browser.
        </p>
      </section>
    </main>
  )
}

export default function App() {
  const [screen, setScreen] = useState("welcome")
  const [user, setUser] = useState({ name: "", email: "" })
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState(EMPTY_ANSWERS)
  const [result, setResult] = useState(null)
  const [transitioning, setTransitioning] = useState(false)
  const [submissions, setSubmissions] = useState(loadSubmissions)
  const advanceTimer = useRef(null)

  const answeredCount = useMemo(
    () => answers.filter(Boolean).length,
    [answers],
  )

  useEffect(
    () => () => {
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current)
    },
    [],
  )

  const startQuiz = () => {
    setAnswers(EMPTY_ANSWERS())
    setQuestionIndex(0)
    setResult(null)
    setScreen("quiz")
    window.scrollTo({ top: 0, behavior: "auto" })
  }

  const selectAnswer = (answerIndex) => {
    if (transitioning) return

    const archetype = ARCHETYPE_ORDER[answerIndex]
    const nextAnswers = answers.map((answer, index) =>
      index === questionIndex ? archetype : answer,
    )

    setAnswers(nextAnswers)
    setTransitioning(true)

    advanceTimer.current = window.setTimeout(() => {
      if (questionIndex === QUESTIONS.length - 1) {
        const nextResult = calculateResult(nextAnswers)
        const submission = createSubmission({
          user,
          answers: nextAnswers,
          result: nextResult,
        })

        setResult(nextResult)
        setSubmissions(saveSubmission(submission))
        setScreen("result")
      } else {
        setQuestionIndex((current) => current + 1)
      }
      setTransitioning(false)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 320)
  }

  const goBack = () => {
    if (transitioning) return
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current)

    if (questionIndex === 0) {
      setScreen("welcome")
    } else {
      setQuestionIndex((current) => current - 1)
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const retakeQuiz = () => {
    setAnswers(EMPTY_ANSWERS())
    setQuestionIndex(0)
    setResult(null)
    setScreen("welcome")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const removeLocalRecords = () => {
    if (
      window.confirm(
        `Delete ${submissions.length} saved submission${
          submissions.length === 1 ? "" : "s"
        } from this browser?`,
      )
    ) {
      clearSubmissions()
      setSubmissions([])
    }
  }

  return (
    <div className="app">
      <div className="noise" aria-hidden="true" />
      <header className="site-header">
        <Brand />
        <div className="header-meta">
          {screen === "quiz" && (
            <span>
              {answeredCount} of {QUESTIONS.length} answered
            </span>
          )}
          <span className="edition">Field study · 01</span>
        </div>
      </header>

      {screen === "welcome" && (
        <WelcomeScreen
          user={user}
          setUser={setUser}
          onStart={startQuiz}
          submissions={submissions}
          onClear={removeLocalRecords}
        />
      )}

      {screen === "quiz" && (
        <QuizScreen
          questionIndex={questionIndex}
          answers={answers}
          transitioning={transitioning}
          onAnswer={selectAnswer}
          onBack={goBack}
        />
      )}

      {screen === "result" && result && (
        <ResultScreen
          user={user}
          result={result}
          submissions={submissions}
          onRetake={retakeQuiz}
        />
      )}

      <footer className="site-footer">
        <span>Wolf Nature</span>
        <span>Designed for thoughtful teams</span>
      </footer>
    </div>
  )
}

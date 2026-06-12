import test from "node:test"
import assert from "node:assert/strict"
import { ARCHETYPE_ORDER, calculateResult } from "./quizData.js"

test("counts each selected archetype", () => {
  const result = calculateResult([
    "scout",
    "scout",
    "tracker",
    "fang",
    "fang",
    "fang",
  ])

  assert.equal(result.scores.scout, 2)
  assert.equal(result.scores.tracker, 1)
  assert.equal(result.scores.fang, 3)
  assert.equal(result.winner, "fang")
})

test("a tied winner is the archetype that reached the tied score first", () => {
  const result = calculateResult([
    "scout",
    "tracker",
    "scout",
    "tracker",
    "scout",
    "tracker",
  ])

  assert.equal(result.scores.scout, 3)
  assert.equal(result.scores.tracker, 3)
  assert.equal(result.winner, "scout")
})

test("returns all eight score keys", () => {
  const result = calculateResult(Array(12).fill("ridgewalker"))

  assert.deepEqual(Object.keys(result.scores), ARCHETYPE_ORDER)
})

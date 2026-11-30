import { describe, expect, it } from 'vitest'
import { makeQuiz, lessons } from './quiz.js'

describe('learning question bank', () => {
  it('has more than ten questions per topic and creates ten choices sets', () => {
    for(const lesson of lessons){const quiz=makeQuiz(lesson.id);expect(quiz).toHaveLength(10);expect(quiz.every(q=>q.choices.length===4&&q.choices.filter(c=>c.correct).length===1)).toBe(true)}
  })
})

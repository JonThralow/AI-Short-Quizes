import { TestDefinition, LikertQuestion } from '@utils/types'
import { reverseLikert, sum } from '@utils/scoring'
import ResultShell from '@components/ResultShell'

const prompts = [
  'I can tell how others feel by their tone of voice.',
  'I notice when my mood is affecting my decisions.',
  'I can calm myself down when upset.',
  'I recognize subtle changes in others’ facial expressions.',
  '(R) I often react before thinking about consequences.',
  'I adapt my communication to different people.',
  'I can name my feelings accurately.',
  '(R) I struggle to recover after criticism.',
  'I can motivate myself to begin tasks I’m avoiding.',
  'I sense tension in a room even if no one mentions it.',
  '(R) I avoid talking about emotions.',
  'I handle conflicts without escalating them.',
]

const items: LikertQuestion[] = prompts.map((p, i) => ({
  id: `e${i+1}`,
  type: 'likert5',
  prompt: p,
  reverse: p.startsWith('(R)')
}))

const test: TestDefinition = {
  id: 'eq',
  title: 'Emotional Intelligence (Short)',
  description: 'Self-awareness, regulation, and social use of emotions.',
  instructions: 'Rate 1–5. Reverse-scored items marked (R).',
  questions: items,
  score: (answers) => {
    const vals = items.map(q => {
      const v = Number(answers[q.id] || 0)
      return q.reverse ? reverseLikert(v, 5) : v
    })
    const total = sum(vals)
    let label = 'Needs focus — build basic regulation and expression skills.'
    if (total >= 51) label = 'Very high — strong awareness, regulation, and social use.'
    else if (total >= 39) label = 'Solid — keep honing naming/regulation skills.'
    else if (total >= 26) label = 'Developing — practice emotion labeling and pause-and-plan.'
    return { total, label }
  },
  resultView: ({ total, label }) => (
    <ResultShell title="Your Emotional Intelligence (Short) result">
      <p><strong>Total:</strong> {total} (range 12–60)</p>
      <p><strong>Interpretation:</strong> {label}</p>
      <h3>How to grow</h3>
      <ul>
        <li>Daily mood check-ins; name emotions precisely.</li>
        <li>Pause–breath–choose before reacting.</li>
        <li>Summarize the other person’s view.</li>
        <li>After-action reflection: what worked, what to try next time.</li>
      </ul>
    </ResultShell>
  )
}
export default test

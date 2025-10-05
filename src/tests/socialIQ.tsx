import { TestDefinition, MCQuestion } from '@utils/types'
import ResultShell from '@components/ResultShell'

const items: MCQuestion[] = [
  { id: 's1', type: 'mc', prompt: 'A coworker is unusually quiet. Best first step?', options: ['Ask in front of group', 'Check in privately', 'Ignore', 'Tell others'], correct: 1 },
  { id: 's2', type: 'mc', prompt: 'Friend goes silent after feedback. Best reply?', options: ['“Are you mad?”', '“I hope I didn’t say that the wrong way—how did that come across?”', '“You always…”', 'Say nothing'], correct: 1 },
  { id: 's3', type: 'mc', prompt: 'Someone interrupts repeatedly in a meeting.', options: ['Interrupt back', '“I’d like to finish my point.”', 'Tell them off', 'Stay quiet'], correct: 1 },
  { id: 's4', type: 'mc', prompt: 'Friend shares a personal problem.', options: ['One-up them', '“That’s tough—how are you coping?”', '“It’ll be fine”', 'Change subject'], correct: 1 },
  { id: 's5', type: 'mc', prompt: 'Two coworkers laugh after you spoke. Healthiest assumption?', options: ['They mock me', 'Might not be about me', 'Confront now', 'Gossip later'], correct: 1 },
  { id: 's6', type: 'mc', prompt: 'Heated discussion; other raises voice.', options: ['Match tone', 'Lower voice, stay calm', 'Walk away silently', 'Yell “Calm down!”'], correct: 1 },
  { id: 's7', type: 'mc', prompt: 'Friend seems jealous of your success.', options: ['Downplay success', 'Acknowledge feelings; show gratitude', 'Avoid them', 'Boast more'], correct: 1 },
  { id: 's8', type: 'mc', prompt: 'Party: one person dominates talk.', options: ['Outtalk them', 'Steer topic to include others', 'Disengage', 'Tease them'], correct: 1 },
  { id: 's9', type: 'mc', prompt: 'You unintentionally hurt someone.', options: ['“I didn’t mean it”', 'Apologize + ask how to make it right', 'Ignore', 'Defend intent'], correct: 1 },
  { id: 's10', type: 'mc', prompt: 'Meeting someone shy.', options: ['Talk about yourself', 'Ask simple, open questions', 'Point out quietness', 'Wait for them'], correct: 1 },
]

const test: TestDefinition = {
  id: 'social',
  title: 'Social IQ Test',
  description: 'Scenario-based questions to gauge tact, empathy, and interpersonal judgment.',
  instructions: 'Choose the best response for each scenario.',
  questions: items,
  score: (answers) => {
    const total = items.length
    const correct = items.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0)
    let label = 'Needs growth — practice calm curiosity and validation.'
    if (correct >= 9) label = 'High Social IQ — excellent tact, empathy, inclusion.'
    else if (correct >= 6) label = 'Good Social IQ — solid judgment; keep refining nuance.'
    else if (correct >= 3) label = 'Developing — build perspective-taking and response flexibility.'
    return { total, correct, label }
  },
  resultView: ({ total, correct, label }) => (
    <ResultShell title="Your Social IQ result">
      <p><strong>Score:</strong> {correct} / {total}</p>
      <p><strong>Interpretation:</strong> {label}</p>
      <h3>How to grow</h3>
      <ul>
        <li>Use private check-ins when something seems off.</li>
        <li>Reflect feelings before solving (“That sounds tough…”).</li>
        <li>Ask open questions to include quiet voices.</li>
        <li>Regulate tone and pace in heated moments.</li>
        <li>Repair after harm: apologize and ask what helps.</li>
      </ul>
    </ResultShell>
  )
}
export default test

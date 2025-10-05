import { TestDefinition, LikertQuestion } from '@utils/types'
import { sum } from '@utils/scoring'
import ResultShell from '@components/ResultShell'

const items: LikertQuestion[] = [
  { id:'n1', type:'likert5', prompt:'I like to be the center of attention.' },
  { id:'n2', type:'likert5', prompt:'I often feel I am more capable than most people.' },
  { id:'n3', type:'likert5', prompt:'Compliments make me feel very proud of myself.' },
  { id:'n4', type:'likert5', prompt:'I get frustrated when others don’t notice my achievements.' },
  { id:'n5', type:'likert5', prompt:'I prefer to be in control rather than follow others.' },
  { id:'n6', type:'likert5', prompt:'I enjoy talking about my successes.' },
  { id:'n7', type:'likert5', prompt:'I seek admiration or recognition from others.' },
  { id:'n8', type:'likert5', prompt:'I dislike being criticized, even if it’s constructive.' },
  { id:'n9', type:'likert5', prompt:'I sometimes exaggerate my accomplishments.' },
  { id:'n10', type:'likert5', prompt:'I feel I deserve special treatment.' },
]

const test: TestDefinition = {
  id: 'narc',
  title: 'Narcissism (Short)',
  description: 'A brief self-assessment for educational reflection.',
  instructions: 'Rate 1 (Strongly Disagree) to 5 (Strongly Agree).',
  questions: items,
  score: (answers) => {
    const total = sum(items.map(q=>Number(answers[q.id]||0)))
    let band = 'High — may rely on admiration; watch defensiveness.'
    if (total <= 20) band = 'Low traits — generally modest, self-aware.'
    else if (total <= 35) band = 'Moderate — healthy confidence with some recognition-seeking.'
    return { total, band }
  },
  resultView: ({ total, band }) => (
    <ResultShell title="Your Narcissism (Short) result">
      <p><strong>Total:</strong> {total} (range 10–50)</p>
      <p><strong>Interpretation:</strong> {band}</p>
      <h3>Context</h3>
      <p>Educational only; high scores don’t equal a diagnosis.</p>
      <h3>How to grow</h3>
      <ul>
        <li>Practice humble, specific language about wins.</li>
        <li>Welcome feedback; treat it as data, not a threat.</li>
        <li>Praise effort and learning over status.</li>
        <li>Build stable self-worth from values and consistency.</li>
        <li>Use perspective-taking.</li>
      </ul>
    </ResultShell>
  )
}
export default test

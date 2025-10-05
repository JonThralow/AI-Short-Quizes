import { TestDefinition, LikertQuestion } from '@utils/types'
import { average, map1to7ToPct, reverseLikert } from '@utils/scoring'
import ResultShell from '@components/ResultShell'
import TraitBar from '@components/TraitBar'

const items: LikertQuestion[] = [
  { id:'b1',  type:'likert7', prompt:'Extraverted, enthusiastic.' },
  { id:'b2',  type:'likert7', prompt:'(R) Reserved, quiet.', reverse:true },
  { id:'b3',  type:'likert7', prompt:'(R) Critical, quarrelsome.', reverse:true },
  { id:'b4',  type:'likert7', prompt:'Sympathetic, warm.' },
  { id:'b5',  type:'likert7', prompt:'Dependable, self-disciplined.' },
  { id:'b6',  type:'likert7', prompt:'(R) Disorganized, careless.', reverse:true },
  { id:'b7',  type:'likert7', prompt:'Anxious, easily upset.' },
  { id:'b8',  type:'likert7', prompt:'(R) Calm, emotionally stable.', reverse:true },
  { id:'b9',  type:'likert7', prompt:'Open to new experiences, complex.' },
  { id:'b10', type:'likert7', prompt:'(R) Conventional, uncreative.', reverse:true },
]

const test: TestDefinition = {
  id: 'bigfive',
  title: 'Big Five (10-item)',
  description: 'A compact TIPI-style measure of the Big Five traits.',
  instructions: 'Rate each item 1–7. Reverse-scored items are marked (R).',
  questions: items,
  score: (answers) => {
    const get = (id: string, reverse?: boolean) => {
      const v = Number(answers[id] || 0)
      return reverse ? reverseLikert(v, 7) : v
    }
    const E = average([ get('b1'), get('b2', true) ])
    const A = average([ get('b4'), get('b3', true) ])
    const C = average([ get('b5'), get('b6', true) ])
    const N = average([ get('b7'), get('b8', true) ])
    const O = average([ get('b9'), get('b10', true) ])

    const pct = (v:number)=>map1to7ToPct(v)
    return { pct: {E:pct(E),A:pct(A),C:pct(C),N:pct(N),O:pct(O)} }
  },
  resultView: ({ pct }) => (
    <ResultShell title="Your Big Five profile">
      <TraitBar label="Extraversion" value={pct.E} />
      <TraitBar label="Agreeableness" value={pct.A} />
      <TraitBar label="Conscientiousness" value={pct.C} />
      <TraitBar label="Neuroticism" value={pct.N} />
      <TraitBar label="Openness" value={pct.O} />
      <h3>Interpretation</h3>
      <ul>
        <li><strong>Extraversion</strong>: energy & sociability; low = reflective/calm.</li>
        <li><strong>Agreeableness</strong>: cooperativeness & empathy; low = direct/challenging.</li>
        <li><strong>Conscientiousness</strong>: organization & follow-through; low = flexible/spontaneous.</li>
        <li><strong>Neuroticism</strong>: stress sensitivity; low = even-keeled.</li>
        <li><strong>Openness</strong>: curiosity & creativity; low = practical/focused.</li>
      </ul>
    </ResultShell>
  )
}
export default test

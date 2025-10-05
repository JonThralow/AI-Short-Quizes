import { TestDefinition, MCQuestion } from '@utils/types'
import ResultShell from '@components/ResultShell'

const items: MCQuestion[] = [
  { id:'q1',  type:'mc', prompt:'Number series: 2, 6, 12, 20, 30, ?', options:['34','36','42','44'], correct:2, explanation:'Increments +4, +6, +8, +10, +12 → 42.' },
  { id:'q2',  type:'mc', prompt:'Letter series: A, C, F, J, O, ?', options:['S','U','V','W'], correct:1, explanation:'+2, +3, +4, +5, +6 → U.' },
  { id:'q3',  type:'mc', prompt:'Odd one out: square, triangle, circle, cube', options:['square','triangle','circle','cube'], correct:3, explanation:'Only 3D solid.' },
  { id:'q4',  type:'mc', prompt:'Analogy: Hand : Glove :: Foot : ?', options:['Shoe','Sock','Toe','Boot'], correct:1, explanation:'Direct covering of part → sock.' },
  { id:'q5',  type:'mc', prompt:'Syllogism: All artists are creative. Some chefs are creative. Therefore:', options:['Some chefs are artists','No valid conclusion about chefs being artists','All chefs are artists','No artists are chefs'], correct:1, explanation:'Premises don’t link sets fully.' },
  { id:'q6',  type:'mc', prompt:'If 5★3 = 5² − 3, then 7★4 = ?', options:['21','24','45','53'], correct:2, explanation:'7² − 4 = 45.' },
  { id:'q7',  type:'mc', prompt:'After pentagon (5 sides) comes…', options:['Pentagon','Hexagon','Heptagon','Octagon'], correct:1, explanation:'Sequence +1 sides → hexagon.' },
  { id:'q8',  type:'mc', prompt:'Matrix: 2 4 8 / 3 6 12 / 4 8 ?', options:['12','16','18','20'], correct:1, explanation:'Rows double across; final 16.' },
  { id:'q9',  type:'mc', prompt:'Most similar pair:', options:['Diligent–Lazy','Brief–Concise','Rapid–Slow','Solid–Liquid'], correct:1, explanation:'Brief and concise are synonyms.' },
  { id:'q10', type:'mc', prompt:'Work rate: 4 workers in 6 days → 3 workers need…', options:['7 days','8 days','9 days','10 days'], correct:1, explanation:'24 worker-days / 3 = 8 days.' },
  { id:'q11', type:'mc', prompt:'Angle at 3:15 (hour vs minute)?', options:['0°','7.5°','15°','22.5°'], correct:1, explanation:'|97.5−90|=7.5°.' },
  { id:'q12', type:'mc', prompt:'All piano players read music. Alex reads music. Therefore:', options:['Alex plays piano','Not enough info','Alex does not play piano','No one plays piano'], correct:1, explanation:'Converse not guaranteed.' },
]

const test: TestDefinition = {
  id: 'iq',
  title: 'IQ-style (12-item)',
  description: 'Reasoning puzzles for self-challenge (not standardized).',
  instructions: 'Choose the best answer. +1 per correct. Explanations shown after submit.',
  questions: items,
  score: (answers) => {
    const total = items.length
    const per = items.map(q => ({ id:q.id, correct: answers[q.id] === q.correct, explanation: q.explanation, your: answers[q.id] }))
    const correct = per.filter(p => p.correct).length
    return { total, correct, per }
  },
  resultView: ({ total, correct, per }) => (
    <ResultShell title="Your IQ-style quiz result">
      <p><strong>Score:</strong> {correct} / {total}</p>
      <p><strong>Rough interpretation:</strong> {correct>=11?'Exceptional reasoning (for this quiz).': correct>=8?'Strong reasoning.': correct>=5?'Developing — practice patterns and logic.':'Beginner — review series, ratios, syllogisms.'}</p>
      <h3>Item explanations</h3>
      <ol>
        {per.map((p:any,i:number)=>(
          <li key={p.id} className={p.correct?'text-emerald-700':'text-rose-700'}>
            #{i+1}: {p.correct?'Correct':'Incorrect'} — {p.explanation}
          </li>
        ))}
      </ol>
      <p className="text-sm text-slate-600">Note: No percentile claims; not standardized.</p>
    </ResultShell>
  )
}
export default test

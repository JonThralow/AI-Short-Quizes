import { TestDefinition, ABQuestion } from '@utils/types'
import ResultShell from '@components/ResultShell'

const q = (id:string, prompt:string, a:string, b:string, dimension: ABQuestion['dimension']): ABQuestion =>
  ({ id, type:'ab', prompt, a, b, dimension })

const items: ABQuestion[] = [
  q('m1','Energy source','I gain energy from group buzz','I recharge best alone','EI'),
  q('m2','Info focus','I like concrete facts/details','I like patterns/possibilities','SN'),
  q('m3','Decision style','I decide with logic/criteria','I decide by people/values','TF'),
  q('m4','Lifestyle','I prefer plans/schedules','I prefer flexibility/spontaneity','JP'),
  q('m5','Thinking aloud','I talk to think','I think then talk','EI'),
  q('m6','Trust','I trust lived experience','I trust hunches/insight','SN'),
  q('m7','Feedback','I value being right','I value harmony','TF'),
  q('m8','Closure','I like closure/checklists','I like options open','JP'),
  q('m9','Social breadth','I enjoy meeting many new people','I enjoy a few deep connections','EI'),
  q('m10','Content','I prefer practical how-to’s','I prefer big-picture why’s','SN'),
  q('m11','Delivery','I give candid, direct feedback','I cushion feedback for feelings','TF'),
  q('m12','Timing','I decide early, avoid last-minute','I adapt late, keep exploring','JP'),
  q('m13','Pace','I’m energized by fast pace','I’m energized by calm pace','EI'),
  q('m14','Perception','I notice specifics first','I notice themes first','SN'),
  q('m15','Values','I prioritize fairness/consistency','I prioritize empathy/context','TF'),
  q('m16','Space','I prefer tidy, decided spaces','I’m fine with evolving, messy','JP'),
  q('m17','Expression','I like speaking up in groups','I prefer one-on-one or writing','EI'),
  q('m18','Methods','I prefer proven methods','I experiment with novel approaches','SN'),
  q('m19','Weighing','I analyze pros/cons','I sense what’s right for people','TF'),
  q('m20','Trips','I plan the trip','I wing it and explore','JP'),
]

const letterDesc: Record<string,string> = {
  E:'outward energy', I:'inward energy',
  S:'facts & present', N:'patterns & future',
  T:'logic & principles', F:'values & impact',
  J:'structure & closure', P:'flexibility & openness'
}

const typeBlurb = (type: string) =>
  `${type} — ${type.includes('N') ? 'imaginative' : 'grounded'}, ${type.includes('T') ? 'analytical' : 'people-aware'}, and ${type.includes('J') ? 'organized' : 'adaptable'}.`

const test: TestDefinition = {
  id: 'mbti',
  title: 'MBTI (20-item)',
  description: 'Popular self-reflection tool (not predictive of ability).',
  instructions: 'Choose the option that feels more natural. Each pair builds your 4-letter type.',
  questions: items,
  score: (answers) => {
    let E=0,I=0,S=0,N=0,T=0,F=0,J=0,P=0
    items.forEach(q => {
      const pick = Number(answers[q.id] ?? -1)
      if (pick < 0) return
      const chooseA = pick === 0
      if (q.dimension==='EI') chooseA ? E++ : I++
      if (q.dimension==='SN') chooseA ? S++ : N++
      if (q.dimension==='TF') chooseA ? T++ : F++
      if (q.dimension==='JP') chooseA ? J++ : P++
    })
    const rawType = [E>=I?'E':'I', S>=N?'S':'N', T>=F?'T':'F', J>=P?'J':'P'].join('')
    return { counts:{E,I,S,N,T,F,J,P}, rawType }
  },
  resultView: ({ rawType }) => (
    <ResultShell title="Your MBTI result">
      <p><strong>Type:</strong> <span className="font-mono">{rawType}</span></p>
      <ul>
        <li><strong>E</strong>: {letterDesc.E} / <strong>I</strong>: {letterDesc.I}</li>
        <li><strong>S</strong>: {letterDesc.S} / <strong>N</strong>: {letterDesc.N}</li>
        <li><strong>T</strong>: {letterDesc.T} / <strong>F</strong>: {letterDesc.F}</li>
        <li><strong>J</strong>: {letterDesc.J} / <strong>P</strong>: {letterDesc.P}</li>
      </ul>
      <p>{typeBlurb(rawType)}</p>
      <p className="text-sm text-slate-600">Note: MBTI is for self-reflection; not a clinical tool.</p>
    </ResultShell>
  )
}
export default test

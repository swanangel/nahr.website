import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

type IconName = 'river' | 'exit' | 'leaf' | 'brain' | 'arrow' | 'spark' | 'external' | 'smile'
const strokes: Record<IconName, ReactNode> = {
  river: <><path d="M2 7c4.5 0 4.5-3 9-3s4.5 3 9 3h2M2 12c4.5 0 4.5-3 9-3s4.5 3 9 3h2M2 17c4.5 0 4.5-3 9-3s4.5 3 9 3h2" /></>,
  exit: <><path d="M12 5H5v14h7M10 12h11m-4-4 4 4-4 4" /></>,
  leaf: <><path d="M20 4C10 4 5 8 5 14a5 5 0 0 0 5 5c6 0 10-5 10-15ZM4 21 14 11" /></>,
  brain: <><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 8v8m-4-4h8M9 2v2m6-2v2M9 20v2m6-2v2M2 9h2m-2 6h2m16-6h2m-2 6h2" /></>,
  arrow: <path d="M20 12H4m6-6-6 6 6 6" />,
  spark: <path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z" />,
  external: <path d="M7 17 17 7M8 7h9v9" />,
  smile: <><circle cx="12" cy="12" r="9" /><path d="M7.5 11q1-2 2 0m5 0q1-2 2 0m-8 3q3.5 4 7 0" /></>,
}

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{strokes[name]}</svg>
}

function Landscape() {
  return (
    <svg viewBox="0 0 560 386" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="نهر ينساب بين التلال وقت الغروب">
      <defs>
        <linearGradient id="sky" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#efd7a8" /><stop offset="1" stopColor="#fae8c1" /></linearGradient>
        <linearGradient id="water" x2="0.3" y2="1"><stop stopColor="#e5e5bf" /><stop offset="1" stopColor="#9cc1b0" /></linearGradient>
        <pattern id="grain" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M1 2h.6M5 5h.7M3 7h.5" stroke="#324c3a" strokeOpacity=".13" strokeWidth=".7" /></pattern>
      </defs>
      <path fill="url(#sky)" d="M0 0h560v386H0z" />
      <circle cx="339" cy="121" r="53" fill="#edaf73" />
      <circle cx="339" cy="121" r="66" fill="none" stroke="#f8ebcb" strokeOpacity=".8" />
      <g stroke="#fff1d2" strokeWidth="2" strokeLinecap="round" opacity=".9"><path d="M56 92h91m-73 9h36m318 28h68m-48 9h66M176 62h28" /></g>
      <g fill="none" stroke="#7d7460" strokeWidth="1.6" strokeLinecap="round"><path d="M192 120q6-5 11 1 5-6 11-4m12-17q4-3 8 1 4-5 9-4" /></g>
      <path fill="#c7aa83" d="M0 197q45-18 99-38 55-20 106 3t104 55q44-43 103-42 57 1 148-39v250H0Z" />
      <path fill="#a5a784" d="M0 193q73-38 137-5c52 23 93 28 153 55 63-27 115-46 165-44q48 2 105-31v218H0Z" />
      <path fill="#809776" d="M560 203c-53-15-97 0-153 18-55 18-99 13-145 27L0 286v100h560Z" />
      <path fill="#748d6c" d="M0 211q72-22 133 12c43 23 81 31 122 27 30-3 56-3 85 5L110 386H0Z" />
      <path fill="#57795f" d="M0 246c77-23 114 0 168 21 32 12 62 10 96 8L120 386H0Zm560-15c-52-1-86 18-134 35-37 12-81 5-125 11l126 109h133Z" />
      <path fill="url(#water)" d="M303 251c49 0 104 5 91 15-10 9-73 12-102 24-36 16-4 26 56 41 51 13 86 29 115 55H125c15-24 49-48 97-66 39-15 14-24 20-36 7-13 63-18 107-21 44-4-4-9-46-12Z" />
      <path fill="#3f6551" d="M0 284c74-15 138 15 200 41-36 15-61 33-75 61H0Zm560-14c-59 13-91 41-167 73 31 12 53 27 70 43h97Z" />
      <path fill="#315747" d="M0 340q65-9 144 19l-19 27H0Zm560-25q-62 13-122 52l25 19h97Z" />
      <g fill="none" stroke="#f5ebce" strokeOpacity=".7" strokeLinecap="round"><path d="M310 279h40m-82 25h23m-63 36h51m34 10h54m-194 20h100m23 6h98" /><path d="M93 240q32 4 60 17m282 0q34-11 56-14" strokeOpacity=".38" /></g>
      <g fill="none" stroke="#e3d6a6" strokeWidth="1.4" strokeLinecap="round"><path d="M36 386q2-33-12-51m13 36q3-18 12-25m-14 17q-8-12-16-12m48 35q0-22 13-36m-11 23q-8-14-15-17m454 30q3-32 18-50m-16 36q-2-19-12-28m17 16q14-10 24-11m-52 37q-1-15-8-24" /></g>
      <path fill="url(#grain)" d="M0 0h560v386H0z" />
    </svg>
  )
}

const tracks = [
  { id: 'support', title: 'الدعم النفسي', desc: 'مساحة آمنة لفهم مشاعرك والتعامل مع ضغوط الحياة، بخطوات تناسب مرحلتك العمرية.', action: 'استكشف الدعم النفسي', icon: 'leaf', bg: 'bg-[#f5e8df] border-[#ead7cb]', ink: 'text-[#713c2c]', tile: 'bg-[#eed6c6]', art: '#bc7d65' },
  { id: 'focus', title: 'الوعي الرقمي', desc: 'افهم أثر المحتوى السريع على انتباهك، وجرّب عادات بسيطة تساعدك على استعادة تركيزك.', action: 'استكشف الوعي الرقمي', icon: 'brain', bg: 'bg-[#e8eee5] border-[#d7e2d6]', ink: 'text-[#2d5949]', tile: 'bg-[#d6e4d8]', art: '#67937d' },
] as const

function CardArt({ type, color }: { type: 'support' | 'focus'; color: string }) {
  return <svg aria-hidden="true" viewBox="0 0 180 158" className="pointer-events-none absolute -bottom-3 -left-4 w-36 opacity-30 sm:w-44" fill="none" stroke={color} strokeWidth="1.15">
    {type === 'support' ? <><path d="M-10 128c55-1 83-28 117-69s64-56 87-50M-10 141c55-1 90-30 125-68s61-47 79-44M-10 154c62-1 98-30 134-68s59-38 70-37M-10 167c69-1 105-26 142-64s52-32 62-32" /><path d="M78 106c-4-26-23-41-42-45 2 23 16 40 42 45Zm25-22c23-2 39-15 45-34-25 0-42 11-45 34Z" /></> : <><circle cx="48" cy="122" r="30" /><circle cx="48" cy="122" r="45" /><circle cx="48" cy="122" r="60" /><circle cx="48" cy="122" r="75" /><circle cx="48" cy="122" r="90" /><path d="M48 12v120h100" strokeDasharray="3 5" /><circle cx="95" cy="74" r="5" fill={color} /><path d="M136 50v18m-9-9h18" /></>}
  </svg>
}

const ages = [
  { label: 'المراهقون', title: 'مو لازم تواجه الضغط وحدك', text: 'ضغوط الدراسة وتغيّر الصداقات والمقارنة بالآخرين أو التعرّض للتنمّر على الإنترنت ممكن تكون ثقيلة وتتعبك نفسيًا. جرّب تحكي مع شخص بالغ تثق به، مثل أحد أفراد عائلتك أو المرشد في مدرستك. وتقدر تحكي مع صديق مقرّب حتى يساندك. وإذا زاد الضيق أو صار يأثّر على حياتك اليومية، اطلب من شخص بالغ تثق به يساعدك على مراجعة طبيب أو مختص بالصحة النفسية.', exercise: 'اختَر شخصًا ترتاح له وابدأ بجملة بسيطة: «أحتاج أتكلم معك عن شيء مضايقني». وتقدر تجرّب هواية جديدة مثل الرسم أو القراءة أو لعب الكرة الطائرة. وإذا حاب تاخذ استراحة من الموبايل، ابدأ بوقت يناسبك؛ ممكن نصف يوم أو يوم إذا تقدر. جرّب تطلع تتمشّى شوي وتتنفّس هواءً نقيًا.' },
  { label: 'الشباب', title: 'مو مطلوب تعرف كل الإجابات الآن', text: 'الانتقال للدراسة أو العمل واتخاذ قرارات جديدة ممكن يسبب ضغطًا، خصوصًا إنك مقبل على خطوة كبيرة في حياتك. بدل ما تحل كل شيء اليوم، اختَر مهمة صغيرة تقدر تنجزها وخذ بعدها استراحة. كن قبطان يومك: تخيّل يومك مثل سفينة تقودها، وحدّد وجهتك خطوة بخطوة.', exercise: 'اكتب شيئًا واحدًا تقدر تسويه اليوم، وشيئًا تقدر تطلب فيه مساعدة، وشيئًا يغيّر من روتينك المعتاد.' },
  { label: 'الكبار', title: 'الراحة جزء من تحمل المسؤولية', text: 'أحيانًا تتراكم مسؤوليات العمل والبيت والرعاية. انتبه للمهام اللي تقدر تشاركها مع أحد، وحاول تخصّص وقتًا قصيرًا لشيء يريحك. وقتك الخاص وراحتك ثمينان؛ خذ لحظة تتأمّل فيها وتستمتع بالهدوء مع نفسك.', exercise: 'حدّد مهمة تقدر تطلب من أحد مشاركتك فيها هذا الأسبوع. أو جرّب تتسوّق بمفردك أو برفقة شخص مقرّب منك.' },
]

const lessons = [
  { title: 'ليش يصعب نترك التمرير؟', lines: ['المقاطع القصيرة تقدّم جديدًا باستمرار، وهذا ممكن يخلّي التوقف أصعب.', '«تعفّن الدماغ» تعبير شائع، مو تشخيص طبي.'], question: 'هل «تعفّن الدماغ» تشخيص طبي؟', options: ['نعم، تشخيص طبي', 'لا، تعبير شائع'], answer: 1, hint: 'المصطلح وصف دارج، وليس تشخيصًا طبيًا.' },
  { title: 'خلّي للتصفح نهاية واضحة', lines: ['حدد وقتًا قصيرًا للتصفح قبل ما تفتح التطبيق.', 'سكّر الإشعارات غير الضرورية حتى تقلل المقاطعات.'], question: 'أي خطوة تقلّل المقاطعات؟', options: ['إيقاف التنبيهات غير الضرورية', 'تشغيل كل التنبيهات'], answer: 0, hint: 'تقليل التنبيهات يساعدك على اختيار وقت الرجوع للتطبيق.' },
  { title: 'جرّب مهمة واحدة', lines: ['اختر مهمة واحدة وخلي الموبايل بعيد عنك لخمس دقائق.', 'بعدها لاحظ شنو ساعدك تكمل، بدون ما تحكم على نفسك.'], question: 'شنو الخطوة المقترحة للبدء؟', options: ['فتح عدة تطبيقات', 'اختيار مهمة واحدة'], answer: 1, hint: 'ابدأ بمهمة واحدة ووقت قصير، ثم عدّل التجربة بما يناسبك.' },
]

const primary = 'inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-[#254d3e] px-6 py-2 text-base font-semibold text-white transition-colors hover:bg-[#173c2e]'

function TypeGreeting() {
  const words = 'أهلًا بك، خذ نفسًا واشرب بعض الماء، ثم ابدأ من المكان اللي يناسبك.'.split(' ')
  const [shown, setShown] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? words.length : 1)
  useEffect(() => {
    if (shown >= words.length) return
    const timer = window.setTimeout(() => setShown(shown + 1), 150)
    return () => window.clearTimeout(timer)
  }, [shown, words.length])
  return <p className="min-h-14 text-lg leading-8 text-[#465b50]"><span className="sr-only">{words.join(' ')}</span><span aria-hidden="true">{words.slice(0, shown).join(' ')}</span></p>
}

function Support() {
  const [age, setAge] = useState(0)
  const entry = ages[age]
  return <>
    <div className="mb-5 flex items-center gap-3"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#eed6c6] text-[#713c2c]"><Icon name="smile" size={26} /></span><TypeGreeting /></div>
    <fieldset>
      <legend className="mb-3 text-lg font-semibold">اختَر مرحلتك العمرية</legend>
      <div className="flex flex-wrap gap-2">{ages.map((item, index) => <label key={item.label} className="cursor-pointer">
        <input className="peer sr-only" type="radio" name="age" checked={age === index} onChange={() => setAge(index)} />
        <span className="flex min-h-11 items-center rounded-full border border-[#a88f83] px-4 font-medium peer-checked:bg-[#713c2c] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">{item.label}</span>
      </label>)}</div>
    </fieldset>
    <div aria-live="polite" className="mt-6 rounded-3xl bg-[#f5e8df] p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-[#713c2c]">{entry.title}</h2>
      <p className="mt-3 text-lg leading-8">{entry.text}</p>
      <p className="mt-4 border-t border-[#d9bab0] pt-4 leading-7"><strong>خطوة تقدر تجربها: </strong>{entry.exercise}</p>
    </div>
    <aside className="mt-5 rounded-3xl border border-[#d8dfd4] bg-[#fffdf8] p-6">
      <h2 className="text-xl font-bold">إذا تحتاج دعم الآن</h2>
      <p className="mt-2 leading-7">إذا كنت بخطر مباشر أو تخاف أن تؤذي نفسك، اتصل بخدمات الطوارئ في بلدك أو توجّه لأقرب قسم طوارئ. وإذا تقدر، ابقَ مع شخص تثق به.</p>
      <a className="inline-flex min-h-11 items-center gap-2 font-semibold underline" target="_blank" rel="noreferrer" href="https://findahelpline.com/">ابحث عن خط مساعدة حسب بلدك <Icon name="external" size={17} /></a>
      <p className="mt-2 text-sm text-[#465b50]">محتوى توعوي، لا يغني عن استشارة مختص.</p>
      <a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline" target="_blank" rel="noreferrer" href="https://www.who.int/publications/i/item/9789240003927">مرجع: دليل منظمة الصحة العالمية للتعامل مع الضغط <Icon name="external" size={17} /></a>
    </aside>
  </>
}

const confetti = [
  { x: -27, y: -13, spin: -103, color: '#cc5271' },
  { x: -19, y: -28, spin: 112, color: '#a76ad1' },
  { x: -3, y: -32, spin: -85, color: '#e99b31' },
  { x: 13, y: -27, spin: 126, color: '#419771' },
  { x: 26, y: -17, spin: 95, color: '#408ac5' },
  { x: 29, y: 3, spin: -137, color: '#d37246' },
  { x: 19, y: 19, spin: 160, color: '#a76ad1' },
  { x: 4, y: 25, spin: 85, color: '#419771' },
  { x: -15, y: 16, spin: -126, color: '#e99b31' },
  { x: -29, y: 6, spin: 145, color: '#408ac5' },
]

function ConfettiBurst() {
  return <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 z-10 motion-reduce:hidden">
    {confetti.map(({ x, y, spin, color }, index) =>
      <span key={color + x} className={`absolute -top-0.5 -left-0.5 animate-[answer-confetti_650ms_ease-out_both] ${index % 2 ? 'h-1.5 w-1 rounded-[1px]' : 'size-1 rounded-full'}`} style={{ backgroundColor: color, translate: `${x * 0.65}px ${y * 0.65}px`, rotate: `${spin}deg`, animationDelay: `${index * 10}ms` }} />
    )}
  </span>
}

function Focus() {
  const [step, setStep] = useState(0)
  const [choice, setChoice] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const lesson = lessons[step]

  function next() {
    if (done) { setDone(false); setStep(0) }
    else if (step === lessons.length - 1) setDone(true)
    else setStep(step + 1)
    setChoice(null)
    requestAnimationFrame(() => heading.current?.focus())
  }

  return <section className="rounded-3xl border border-[#d7e2d6] bg-[#e8eee5] p-6 sm:p-8">
    <p className="mb-6 font-semibold text-[#315747]">{done ? 'اكتملت الخطوات' : `الخطوة ${step + 1} من ${lessons.length}`}</p>
    <h2 ref={heading} tabIndex={-1} className="text-2xl font-bold sm:text-3xl">{done ? 'خطوة صغيرة، وبداية طيبة' : lesson.title}</h2>
    {done ? <p className="mt-4 text-lg leading-8">كمّلت كل الخطوات! اختَر عادة واحدة من اللي جرّبتها وطبّقها اليوم.</p> :
      <>
        <div className="mt-4 text-lg leading-9">
          {lesson.lines.map(line => <p key={line}>{line}</p>)}
        </div>
        <fieldset className="mt-6 rounded-2xl bg-[#faf8f2] px-4 pb-4 sm:px-6">
          <legend className="rounded-full bg-[#d6e4d8] px-4 py-1 text-sm font-bold">نقطة تفتيش الانتباه</legend>
          <p className="my-3 font-semibold">{lesson.question}</p>
          <div className="grid gap-2">{lesson.options.map((option, index) => <label key={option} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-[#abbcaf] px-3 has-checked:border-[#254d3e] has-checked:bg-[#e8eee5]">
            <span className="relative grid size-4 shrink-0 place-items-center">
              <input type="radio" className="size-4 accent-[#254d3e]" name="checkpoint" checked={choice === index} onChange={() => setChoice(index)} />
              {choice === index && index === lesson.answer && <ConfettiBurst />}
            </span>
            {option}
          </label>)}</div>
          <p aria-live="polite" className="mt-3 min-h-7 text-sm leading-7">{choice !== null && (choice === lesson.answer ? `صحيح! ${lesson.hint}` : 'جرّب مرة ثانية، أو ارجع للسطرين بالأعلى.')}</p>
        </fieldset>
      </>}
    <button onClick={next} disabled={!done && choice !== lesson.answer} className={`${primary} mt-5 disabled:cursor-not-allowed disabled:bg-[#d6e4d8] disabled:text-[#465b50]`}>{done ? 'ابدأ من جديد' : step === lessons.length - 1 ? 'إنهاء' : 'التالي'} <Icon name="arrow" size={18} /></button>
  </section>
}

type Page = 'home' | 'support' | 'focus'
const readPage = (): Page => window.location.hash === '#support' ? 'support' : window.location.hash === '#focus' ? 'focus' : 'home'

export default function App() {
  const [page, setPage] = useState<Page>(readPage)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const update = () => {
      setPage(readPage())
      requestAnimationFrame(() => {
        window.scrollTo(0, 0)
        title.current?.focus({ preventScroll: true })
      })
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  return <div className="flex min-h-screen flex-col">
    <header className="border-b border-[#e6e3d8]">
      <div className="mx-auto flex min-h-[76px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" aria-label="نهر — الصفحة الرئيسية" className="inline-flex min-h-11 items-center gap-3">
          <span className="grid size-11 place-items-center rounded-[15px] bg-[#254d3e] text-[#faf8f2]"><Icon name="river" /></span>
          <span className="text-[29px] leading-none font-bold">نهر<span className="text-[#9a5239]">.</span></span>
        </a>
        <button type="button" title="يفتح Google في نفس التبويب ولا يمسح سجل التصفح" onClick={() => window.location.replace('https://www.google.com/')} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#dbc4b8] bg-[#f9efe7] px-4 text-sm font-semibold text-[#713c2c] transition-colors hover:bg-[#f1dfd2]">
          خروج سريع <Icon name="exit" size={18} />
        </button>
      </div>
    </header>
    <div className="bg-[#8d3035] px-5 py-2.5 text-center text-sm leading-6 font-semibold text-white sm:text-base">
      الموقع للتوعية فقط، وليس للتشخيص أو العلاج.
    </div>
    {page === 'home' ? <main className="mx-auto w-full max-w-[1200px] grow px-5 sm:px-8">
      <section className="grid items-center gap-8 pt-10 pb-10 lg:grid-cols-[1fr_1.04fr] lg:gap-14 lg:pt-12 lg:pb-12">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d7e2d6] bg-[#edf1e7] px-3.5 py-1.5 text-sm font-semibold text-[#315747]"><Icon name="spark" size={15} /> مساحة للوعي النفسي والرقمي</div>
          <h1 ref={title} tabIndex={-1} className="text-[3rem] leading-[1.14] font-bold tracking-[-0.035em] sm:text-[4rem] xl:text-[4.65rem]">خذ نفس<span className="text-[#9a5239]">،</span><br /><span className="text-[#376650]">وابدأ على مهلك.</span></h1>
          <p className="mt-5 max-w-[440px] text-lg leading-[1.85] text-[#4e5f54] sm:text-xl">نهر مساحة هادئة تساعدك تفهم مشاعرك وتستعيد تركيزك في عالم سريع. ابدأ باللي تحتاجه اليوم.</p>
          <a href="#tracks" className={`${primary} mt-6`} onClick={(event) => { event.preventDefault(); document.getElementById('tracks')?.focus({ preventScroll: true }); document.getElementById('tracks')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }}>اكتشف الأقسام <span className="-rotate-90"><Icon name="arrow" size={17} /></span></a>
        </div>
        <div className="relative isolate min-h-[245px] overflow-hidden rounded-[26px] border border-[#d4b89b] sm:min-h-[340px] lg:min-h-[366px]">
          <Landscape />
          <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-[#d8e1cc] bg-[#faf8ed] px-3.5 py-1.5 text-sm font-medium text-[#315747]"><Icon name="river" size={16} /> كل بداية إلها مجراها</span>
        </div>
      </section>

      <section aria-labelledby="tracks" className="pb-12">
        <div className="mb-5">
          <h2 id="tracks" tabIndex={-1} className="text-3xl font-bold sm:text-[2.25rem]">من وين تحب تبدأ؟</h2>
          <p className="mt-1 text-base leading-7 text-[#4e5f54]">اختَر اللي يناسبك، وابدأ بخطوة بسيطة.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {tracks.map(track => <a key={track.id} href={`#${track.id}`} aria-labelledby={`${track.id}-card-action`} className={`group relative isolate block overflow-hidden rounded-[24px] border p-5 sm:p-6 ${track.bg}`}>
            <CardArt type={track.id} color={track.art} />
            <div className="relative">
              <span className={`grid size-11 place-items-center rounded-[13px] ${track.tile} ${track.ink}`}><Icon name={track.icon} size={23} /></span>
              <h3 className="mt-3 text-[1.65rem] leading-tight font-bold">{track.title}</h3>
              <p className="mt-2 max-w-[355px] text-base leading-7 text-[#40544a]">{track.desc}</p>
              <span id={`${track.id}-card-action`} className={`mt-2 inline-flex min-h-11 items-center gap-3 font-bold underline-offset-4 group-hover:underline group-focus-visible:underline ${track.ink}`}>{track.action}<Icon name="arrow" size={19} /></span>
            </div>
          </a>)}
        </div>
      </section>
    </main> : <main className="mx-auto w-full max-w-[850px] grow px-5 py-9 sm:px-8 sm:py-12">
      <a href="#home" className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-[#315747] underline"><span className="rotate-180"><Icon name="arrow" size={18} /></span> العودة للرئيسية</a>
      <h1 ref={title} tabIndex={-1} className="mb-6 text-4xl font-bold sm:text-5xl">{page === 'support' ? 'الدعم النفسي' : 'الوعي الرقمي'}</h1>
      {page === 'support' ? <Support /> : <Focus />}
    </main>}
    <footer className="border-t border-[#e6e3d8]">
      <div className="mx-auto flex min-h-[72px] max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3 text-sm text-[#4e5f54] sm:px-8">
        <span className="inline-flex items-center gap-2 font-bold text-[#315747]"><Icon name="river" size={19} /> نهر</span>
        <span>مساحة توعوية، بدون حساب أو حفظ أي بيانات. نحن نحترم خصوصيتك.</span>
      </div>
    </footer>
  </div>
}

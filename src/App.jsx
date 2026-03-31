import { useState, useEffect, useRef, useCallback } from 'react'

/* ─── FONT STYLE ─────────────────────────────────────────────────────────── */
const NSB = { fontFamily: "'Noto Serif Bengali', serif" }
const OSW = { fontFamily: "'Oswald', 'Noto Serif Bengali', serif" }

/* ─── SEED DATA ──────────────────────────────────────────────────────────── */
const CATS = ['To-Let', 'Tuition', 'Services', 'Jobs', 'Others']

const SEED = [
  { id:1, title:'পড়াতে চাই',  desc:'অতি যত্নের সাথে নতুন এবং পুরাতন সিলেবাস অনুসারে ১ম থেকে ১০ম শ্রেণীর সকল বিষয় (ইংরেজি ও বাংলা ভার্সন) এবং একাদশ-দ্বাদশ শ্রেণীর ফিজিক্স, কেমিস্ট্রি, ICT ও পরিসংখ্যান বিষয়ে পড়ানো হয়।', contact:'01913-192970,  01913-384768', cat:'Tuition',  loc:'কাজীপাড়া, ঢাকা', pins:12, views:340, at:'2025-01-15', style:'type1', uid:2 },
  { id:2, title:'SUB-LET',     desc:'১ম/২য়/৩য়/৪র্থ তলা- ৩রুম, ২ বাথরুম, রান্নাঘর, বারান্দাসহ। ঠিকানা: মোক্তারপাড়া, নেত্রকোণা। (আঞ্জুমান স্কুলের পশ্চিমে, ডাচ বাংলা ব্যাংকের বুথের গলি) গ্যাস, পানি, বিদ্যুৎ সংযোগ আছে।', contact:'01913-192970,  01913-384768', cat:'To-Let',   loc:'নেত্রকোণা',       pins:8,  views:215, at:'2025-01-14', style:'type2', uid:3 },
  { id:3, title:'পড়াতে চাই',  desc:'অতি যত্নের সাথে নতুন এবং পুরাতন সিলেবাস অনুসারে ১ম থেকে ১০ম শ্রেণীর সকল বিষয় (ইংরেজি ও বাংলা ভার্সন) এবং একাদশ-দ্বাদশ শ্রেণীর ফিজিক্স, কেমিস্ট্রি, ICT ও পরিসংখ্যান বিষয়ে পড়ানো হয়।', contact:'01913-192970,  01913-384768', cat:'Tuition',  loc:'ধানমন্ডি, ঢাকা',  pins:5,  views:189, at:'2025-01-13', style:'type3', uid:4 },
  { id:4, title:'পড়াতে চাই',  desc:'অতি যত্নের সাথে নতুন এবং পুরাতন সিলেবাস অনুসারে ১ম থেকে ১০ম শ্রেণীর সকল বিষয় (ইংরেজি ও বাংলা ভার্সন) এবং একাদশ-দ্বাদশ শ্রেণীর ফিজিক্স, কেমিস্ট্রি, ICT ও পরিসংখ্যান বিষয়ে পড়ানো হয়।', contact:'01913-192970,  01913-384768', cat:'Tuition',  loc:'উত্তরা, ঢাকা',    pins:20, views:560, at:'2025-01-12', style:'type1', uid:5 },
  { id:5, title:'ফ্ল্যাট ভাড়া', desc:'মিরপুর ১০ নম্বরে ২ বেডরুম, ১ বাথরুম, ড্রইং রুম সহ সুন্দর ফ্ল্যাট ভাড়া দেওয়া হবে। গ্যাস, পানি, বিদ্যুৎ সংযোগ আছে। নিরাপদ এলাকা, সার্বক্ষণিক নিরাপত্তা। মাসিক ভাড়া ১৮,০০০ টাকা।', contact:'01712-345678',                cat:'To-Let',   loc:'মিরপুর, ঢাকা',   pins:3,  views:98,  at:'2025-01-11', style:'type2', uid:6 },
  { id:6, title:'AC সার্ভিসিং', desc:'সকল ধরনের এসি মেরামত ও সার্ভিসিং করা হয়। ঘরে এসে কাজ করা হয়। দ্রুত সার্ভিস। সকল ব্র্যান্ডের এসি মেরামতের দীর্ঘ অভিজ্ঞতা। সার্ভিস চার্জ সহনীয় এবং কাজের মান উন্নত। আজই যোগাযোগ করুন।', contact:'01611-223344',                cat:'Services', loc:'গুলশান, ঢাকা',    pins:15, views:420, at:'2025-01-10', style:'type3', uid:7 },
]

const DEMO = { id:1, name:'রহিম উদ্দিন', phone:'01712-345678', pinned:[2], saved:[3] }

const ago = d => {
  const days = Math.floor((Date.now() - new Date(d)) / 86400000)
  return days === 0 ? 'আজ' : days === 1 ? 'গতকাল' : `${days} দিন আগে`
}

/* ─── TOAST ──────────────────────────────────────────────────────────────── */
function Toast({ msg, type, kill }) {
  useEffect(() => { const t = setTimeout(kill, 2800); return () => clearTimeout(t) }, [kill])
  return (
    <div className="fixed bottom-24 lg:bottom-8 left-1/2 z-50 anim-toast flex items-center gap-2 px-5 py-3 rounded-2xl shadow-2xl text-white text-sm"
      style={{ transform:'translateX(-50%)', background: type === 'err' ? '#dc2626' : '#111', ...NSB }}>
      {type === 'err' ? '✕' : '✓'} {msg}
    </div>
  )
}
function useToast() {
  const [t, set] = useState(null)
  const show = useCallback((msg, type = 'ok') => set({ msg, type, k: Date.now() }), [])
  return { show, el: t ? <Toast key={t.k} msg={t.msg} type={t.type} kill={() => set(null)} /> : null }
}

/* ─── CARD TYPES ─────────────────────────────────────────────────────────── */
function CardFooter({ post, pinned, saved, onPin, onSave, onMore, moreOpen }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 border-t border-gray-100">
      <div className="flex items-center gap-1.5 min-w-0 overflow-hidden">
        <span className="shrink-0 text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full" style={NSB}>{post.cat}</span>
        <span className="text-gray-300 text-xs">·</span>
        <span className="text-xs text-gray-400 truncate" style={NSB}>{post.loc}</span>
      </div>
      <div className="flex items-center gap-1 shrink-0 ml-2">
        <button onClick={onPin}
          className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full transition-all ${pinned ? 'bg-black text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
          style={NSB}>
          📌 {post.pins}
        </button>
        <button onClick={onSave}
          className={`text-xs px-2.5 py-1 rounded-full transition-all ${saved ? 'bg-black text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
          {saved ? '♥' : '♡'}
        </button>
        <div className="relative">
          <button onClick={onMore} className="text-xs px-2 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 leading-none">•••</button>
          {moreOpen}
        </div>
      </div>
    </div>
  )
}

function MoreMenu({ post, close, onLoc, onShare, onReport }) {
  return (
    <div className="absolute right-0 bottom-full mb-1 w-44 bg-white rounded-xl shadow-xl border border-gray-100 z-30 overflow-hidden anim-fade">
      {[
        { label:'📍 লোকেশন চাই',   fn: () => { onLoc(post);    close() } },
        { label:'🔗 শেয়ার করুন',   fn: () => { onShare(post);  close() } },
        { label:'🚩 রিপোর্ট করুন', fn: () => { onReport();     close() } },
      ].map(x => (
        <button key={x.label} onClick={x.fn}
          className="w-full text-left px-4 py-2.5 hover:bg-gray-50 text-sm" style={NSB}>
          {x.label}
        </button>
      ))}
    </div>
  )
}

/* Type 1 — double solid border */
function Card1({ post, pinned, saved, isNew, onPin, onSave, onLoc, onShare, onReport }) {
  const [exp, setExp]   = useState(false)
  const [more, setMore] = useState(false)
  return (
    <article className={`bg-white shadow-sm ${isNew ? 'anim-drop' : 'anim-fade'}`}>
      {pinned && <div className="absolute top-2 right-3 text-base z-10">📌</div>}
      <div className="relative border border-black m-2">
        <div className="border border-black m-[3px] px-5 pt-4 pb-3">
          <h2 className="text-center text-xl font-bold leading-snug mb-2" style={{ ...NSB, fontWeight:800 }}>{post.title}</h2>
          <p className={`text-center text-sm leading-[2] text-gray-800 ${exp ? '' : 'line-clamp-4'}`} style={NSB}>{post.desc}</p>
          {post.desc.length > 155 && (
            <button onClick={() => setExp(e => !e)} className="block mx-auto mt-1 text-xs text-gray-400" style={NSB}>
              {exp ? '▲ কম দেখান' : '▼ আরো দেখান'}
            </button>
          )}
          <div className="border-t border-gray-600 my-3" />
          <p className="text-center text-xs underline text-gray-500 mb-1" style={NSB}>যোগাযোগঃ</p>
          <p className="text-center font-bold text-lg tracking-wide font-mono pb-2">{post.contact}</p>
        </div>
      </div>
      <CardFooter post={post} pinned={pinned} saved={saved} onPin={onPin} onSave={onSave}
        onMore={() => setMore(m => !m)}
        moreOpen={more && <MoreMenu post={post} close={() => setMore(false)} onLoc={onLoc} onShare={onShare} onReport={onReport} />}
      />
    </article>
  )
}

/* Type 2 — thick border + black contact bar */
function Card2({ post, pinned, saved, isNew, onPin, onSave, onLoc, onShare, onReport }) {
  const [exp, setExp]   = useState(false)
  const [more, setMore] = useState(false)
  return (
    <article className={`bg-white shadow-sm ${isNew ? 'anim-drop' : 'anim-fade'}`}>
      {pinned && <div className="absolute top-2 right-3 text-base z-10">📌</div>}
      <div className="relative border-4 border-black m-2 px-5 pt-4 pb-3">
        <h2 className="text-center text-2xl font-black leading-tight mb-2 uppercase" style={{ ...OSW, letterSpacing:'-0.01em' }}>{post.title}</h2>
        <p className={`text-center text-sm leading-[2] text-gray-800 ${exp ? '' : 'line-clamp-4'}`} style={NSB}>{post.desc}</p>
        {post.desc.length > 155 && (
          <button onClick={() => setExp(e => !e)} className="block mx-auto mt-1 text-xs text-gray-400" style={NSB}>
            {exp ? '▲ কম দেখান' : '▼ আরো দেখান'}
          </button>
        )}
        <div className="border-t border-gray-600 my-3" />
        <p className="text-center text-xs underline text-gray-500 mb-2" style={NSB}>যোগাযোগঃ</p>
        <div className="bg-black text-white text-center py-2.5 font-mono font-bold tracking-wider text-base mb-1">{post.contact}</div>
      </div>
      <CardFooter post={post} pinned={pinned} saved={saved} onPin={onPin} onSave={onSave}
        onMore={() => setMore(m => !m)}
        moreOpen={more && <MoreMenu post={post} close={() => setMore(false)} onLoc={onLoc} onShare={onShare} onReport={onReport} />}
      />
    </article>
  )
}

/* Type 3 — dashed border */
function Card3({ post, pinned, saved, isNew, onPin, onSave, onLoc, onShare, onReport }) {
  const [exp, setExp]   = useState(false)
  const [more, setMore] = useState(false)
  return (
    <article className={`bg-white shadow-sm ${isNew ? 'anim-drop' : 'anim-fade'}`}>
      {pinned && <div className="absolute top-2 right-3 text-base z-10">📌</div>}
      <div className="relative border-2 border-dashed border-gray-700 m-2 px-5 pt-4 pb-3">
        <h2 className="text-center text-xl font-bold leading-snug mb-2" style={{ ...NSB, fontWeight:800 }}>{post.title}</h2>
        <p className={`text-center text-sm leading-[2] text-gray-800 ${exp ? '' : 'line-clamp-4'}`} style={NSB}>{post.desc}</p>
        {post.desc.length > 155 && (
          <button onClick={() => setExp(e => !e)} className="block mx-auto mt-1 text-xs text-gray-400" style={NSB}>
            {exp ? '▲ কম দেখান' : '▼ আরো দেখান'}
          </button>
        )}
        <div className="border-t border-dashed border-gray-500 my-3" />
        <p className="text-center text-xs underline text-gray-500 mb-1" style={NSB}>যোগাযোগঃ</p>
        <p className="text-center font-bold text-lg tracking-wide font-mono pb-2">{post.contact}</p>
      </div>
      <CardFooter post={post} pinned={pinned} saved={saved} onPin={onPin} onSave={onSave}
        onMore={() => setMore(m => !m)}
        moreOpen={more && <MoreMenu post={post} close={() => setMore(false)} onLoc={onLoc} onShare={onShare} onReport={onReport} />}
      />
    </article>
  )
}

function PostCard(p) {
  if (p.post.style === 'type2') return <Card2 {...p} />
  if (p.post.style === 'type3') return <Card3 {...p} />
  return <Card1 {...p} />
}

function Skeleton() {
  return (
    <div className="bg-white shadow-sm">
      <div className="border border-gray-200 m-2 p-4 space-y-3">
        <div className="h-5 bg-gray-100 rounded w-1/2 mx-auto animate-pulse" />
        <div className="space-y-2">
          {[90,80,75].map(w => <div key={w} className="h-3 bg-gray-100 rounded animate-pulse mx-auto" style={{ width:`${w}%` }} />)}
        </div>
        <div className="border-t border-gray-100 pt-3">
          <div className="h-4 bg-gray-100 rounded w-2/5 mx-auto animate-pulse" />
        </div>
      </div>
      <div className="flex justify-between px-3 py-2">
        <div className="h-5 bg-gray-100 rounded w-1/3 animate-pulse" />
        <div className="h-5 bg-gray-100 rounded w-1/4 animate-pulse" />
      </div>
    </div>
  )
}

/* ─── AUTH MODAL ─────────────────────────────────────────────────────────── */
function AuthModal({ close, onOK }) {
  const [phone, setPhone] = useState('')
  const [otp,   setOtp]   = useState(['','','','','',''])
  const [step,  setStep]  = useState('phone')
  const [busy,  setBusy]  = useState(false)
  const [cd,    setCd]    = useState(0)
  const [err,   setErr]   = useState('')
  const refs = useRef([])

  useEffect(() => {
    if (cd <= 0) return
    const t = setTimeout(() => setCd(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [cd])

  const send = () => {
    if (phone.replace(/\D/g,'').length < 10) { setErr('সঠিক নম্বর দিন'); return }
    setErr(''); setBusy(true)
    // TODO: Firebase sendOTP('+880' + phone)
    setTimeout(() => { setBusy(false); setStep('otp'); setCd(60) }, 1200)
  }

  const keyOTP = (i, v) => {
    if (!/^\d*$/.test(v)) return
    const n = [...otp]; n[i] = v.slice(-1); setOtp(n)
    if (v && i < 5) refs.current[i + 1]?.focus()
  }

  const verify = () => {
    if (otp.join('').length < 6) { setErr('৬ সংখ্যার কোড দিন'); return }
    setErr(''); setBusy(true)
    // TODO: Firebase verifyOTP(otp.join(''))
    setTimeout(() => { setBusy(false); onOK(phone) }, 1000)
  }

  const Spinner = () => <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full anim-spin inline-block" />

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} />
      <div className="relative bg-white w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl px-6 pt-6 pb-8 shadow-2xl anim-up">
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5 sm:hidden" />
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center mx-auto mb-3">
            <span className="text-white text-2xl font-bold" style={NSB}>দ</span>
          </div>
          <h2 className="text-xl font-bold" style={NSB}>দেয়ালে স্বাগতম</h2>
          <p className="text-gray-400 text-sm mt-1" style={NSB}>
            {step === 'phone' ? 'মোবাইল নম্বর দিয়ে লগইন করুন' : 'OTP কোড দিন'}
          </p>
        </div>
        <div id="recaptcha-container" />
        {err && <p className="text-red-500 text-sm text-center mb-3" style={NSB}>{err}</p>}

        {step === 'phone' ? (
          <div className="space-y-4">
            <div className="flex items-center border-2 border-gray-200 focus-within:border-black rounded-xl overflow-hidden transition-colors">
              <span className="bg-gray-50 px-3 py-3.5 text-sm font-mono text-gray-600 border-r border-gray-200 shrink-0">🇧🇩 +880</span>
              <input type="tel" maxLength={11} value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/g,''))}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="01XXXXXXXXX"
                className="flex-1 px-3 py-3.5 text-base font-mono outline-none" autoFocus />
            </div>
            <button onClick={send} disabled={busy}
              className="w-full bg-black hover:bg-gray-800 disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition-all" style={NSB}>
              {busy ? <span className="flex items-center justify-center gap-2"><Spinner />পাঠানো হচ্ছে...</span> : 'OTP পাঠান →'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-center text-sm text-gray-500" style={NSB}>
              <span className="font-mono font-bold text-black">+880 {phone}</span> নম্বরে কোড গেছে
            </p>
            <div className="flex gap-2 justify-center">
              {otp.map((d, i) => (
                <input key={i} ref={el => refs.current[i] = el} value={d}
                  onChange={e => keyOTP(i, e.target.value)}
                  onKeyDown={e => e.key === 'Backspace' && !d && i > 0 && refs.current[i-1]?.focus()}
                  className="w-11 h-14 text-center text-2xl font-bold border-2 border-gray-200 focus:border-black rounded-xl outline-none transition-colors"
                  inputMode="numeric" maxLength={1} />
              ))}
            </div>
            <button onClick={verify} disabled={busy}
              className="w-full bg-black hover:bg-gray-800 disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition-all" style={NSB}>
              {busy ? <span className="flex items-center justify-center gap-2"><Spinner />যাচাই হচ্ছে...</span> : '✓ যাচাই করুন'}
            </button>
            <div className="text-center">
              {cd > 0
                ? <p className="text-xs text-gray-400" style={NSB}>{cd}s পরে আবার পাঠানো যাবে</p>
                : <button onClick={() => { setStep('phone'); setOtp(['','','','','','']) }}
                    className="text-xs text-black underline" style={NSB}>আবার পাঠান</button>
              }
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── CREATE MODAL ───────────────────────────────────────────────────────── */
function CreateModal({ user, close, onDone }) {
  const TITLE_MAX = 50
  const DESC_MAX  = 500

  const [form, setForm] = useState({ title:'', desc:'', cat:'', loc:'', style:'type1', locVis:'request' })
  const [errs, setErrs] = useState({})
  const [busy, setBusy] = useState(false)
  const [locB, setLocB] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (form.title.trim().length < 10)        e.title = 'কমপক্ষে ১০ অক্ষর লিখুন'
    if (form.title.trim().length > TITLE_MAX)  e.title = `সর্বোচ্চ ${TITLE_MAX} অক্ষর`
    if (form.desc.trim().length  < 100)        e.desc  = 'কমপক্ষে ১০০ অক্ষর লিখুন'
    if (form.desc.trim().length  > DESC_MAX)   e.desc  = `সর্বোচ্চ ${DESC_MAX} অক্ষর`
    if (!form.cat)                             e.cat   = 'ক্যাটাগরি বেছে নিন'
    if (!form.loc.trim())                      e.loc   = 'এলাকার নাম লিখুন'
    setErrs(e)
    return Object.keys(e).length === 0
  }

  const detectLoc = () => {
    setLocB(true)
    navigator.geolocation?.getCurrentPosition(async pos => {
      try {
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`)
        const d = await r.json()
        set('loc', [d.address?.suburb || d.address?.neighbourhood, d.address?.city || d.address?.town].filter(Boolean).join(', ') || 'আপনার এলাকা')
      } catch { set('loc','আপনার এলাকা') }
      setLocB(false)
    }, () => setLocB(false))
  }

  const submit = () => {
    if (!validate()) return
    setBusy(true)
    setTimeout(() => {
      onDone({ ...form, id:Date.now(), contact:user.phone, pins:0, views:0, at:new Date().toISOString(), uid:user.id })
      setBusy(false); close()
    }, 600)
  }

  const prev = { ...form, contact: user.phone, id:0, pins:0, views:0, at:new Date().toISOString(), uid:0 }
  const PCard = form.style === 'type2' ? Card2 : form.style === 'type3' ? Card3 : Card1
  const Spinner = () => <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full anim-spin inline-block" />

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} />
      <div className="relative bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col max-h-[92vh] anim-up">

        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="text-lg font-bold" style={NSB}>নতুন পোস্ট</h2>
            <p className="text-xs text-gray-400 mt-0.5" style={NSB}>প্রিভিউ দেখতে দেখতে লিখুন</p>
          </div>
          <button onClick={close} className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-lg transition-colors">✕</button>
        </div>

        <div className="overflow-y-auto flex-1 px-5 py-4 space-y-5">

          {/* Live preview */}
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2" style={NSB}>প্রিভিউ</p>
            <div style={{ transform:'scale(0.87)', transformOrigin:'top left', width:'115%' }}>
              <PCard post={prev} pinned={false} saved={false} isNew={false}
                onPin={()=>{}} onSave={()=>{}} onLoc={()=>{}} onShare={()=>{}} onReport={()=>{}} />
            </div>
          </div>

          {/* Style picker */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2" style={NSB}>পোস্টারের ধরন</label>
            <div className="grid grid-cols-3 gap-2">
              {[{v:'type1',l:'ক্লাসিক',d:'দ্বৈত বর্ডার'},{v:'type2',l:'বোল্ড',d:'কালো বার'},{v:'type3',l:'ড্যাশ',d:'ড্যাশড'}].map(s => (
                <button key={s.v} onClick={() => set('style', s.v)}
                  className={`py-2.5 px-2 rounded-xl border-2 text-center transition-all ${form.style===s.v ? 'border-black bg-black text-white' : 'border-gray-200 text-gray-600 hover:border-gray-400'}`}>
                  <div className="font-bold text-sm" style={NSB}>{s.l}</div>
                  <div className={`text-xs mt-0.5 ${form.style===s.v ? 'text-gray-300' : 'text-gray-400'}`} style={NSB}>{s.d}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Title — 10 to 50 chars */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1" style={NSB}>
              শিরোনাম * <span className="font-normal text-gray-400">(১০–{TITLE_MAX} অক্ষর)</span>
            </label>
            <input
              value={form.title}
              onChange={e => { if (e.target.value.length <= TITLE_MAX) set('title', e.target.value) }}
              placeholder="শিরোনাম লিখুন..."
              className={`w-full border-2 rounded-xl px-4 py-3 text-sm outline-none transition-colors ${errs.title ? 'border-red-400' : 'border-gray-200 focus:border-black'}`}
              style={NSB}
            />
            {errs.title && <p className="text-red-500 text-xs mt-1" style={NSB}>{errs.title}</p>}
            <div className="flex justify-between mt-1">
              <span className={`text-xs ${form.title.length >= 10 ? 'text-green-600' : 'text-gray-400'}`} style={NSB}>
                {form.title.length < 10 ? `আরো ${10 - form.title.length} অক্ষর দরকার` : '✓ ঠিক আছে'}
              </span>
              <span className={`text-xs ${form.title.length > TITLE_MAX - 8 ? 'text-orange-500' : 'text-gray-400'}`} style={NSB}>
                {form.title.length}/{TITLE_MAX}
              </span>
            </div>
          </div>

          {/* Description — 100 to 500 chars */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1" style={NSB}>
              বিবরণ * <span className="font-normal text-gray-400">(১০০–{DESC_MAX} অক্ষর)</span>
            </label>
            <textarea
              value={form.desc}
              onChange={e => { if (e.target.value.length <= DESC_MAX) set('desc', e.target.value) }}
              placeholder="বিস্তারিত লিখুন..." rows={4}
              className={`w-full border-2 rounded-xl px-4 py-3 text-sm outline-none resize-none transition-colors ${errs.desc ? 'border-red-400' : 'border-gray-200 focus:border-black'}`}
              style={NSB}
            />
            {errs.desc && <p className="text-red-500 text-xs mt-1" style={NSB}>{errs.desc}</p>}
            <div className="flex justify-between mt-1">
              <span className={`text-xs ${form.desc.length >= 100 ? 'text-green-600' : 'text-gray-400'}`} style={NSB}>
                {form.desc.length < 100 ? `আরো ${100 - form.desc.length} অক্ষর দরকার` : '✓ ঠিক আছে'}
              </span>
              <span className={`text-xs ${form.desc.length > DESC_MAX - 50 ? 'text-orange-500' : 'text-gray-400'}`} style={NSB}>
                {form.desc.length}/{DESC_MAX}
              </span>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2" style={NSB}>ক্যাটাগরি *</label>
            <div className="flex flex-wrap gap-2">
              {CATS.map(c => (
                <button key={c} onClick={() => set('cat', c)}
                  className={`py-2 px-4 rounded-full text-sm border-2 transition-all ${form.cat===c ? 'bg-black text-white border-black' : 'border-gray-200 text-gray-600 hover:border-gray-400'}`}
                  style={NSB}>{c}
                </button>
              ))}
            </div>
            {errs.cat && <p className="text-red-500 text-xs mt-1" style={NSB}>{errs.cat}</p>}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1" style={NSB}>এলাকা *</label>
            <div className="flex gap-2">
              <input value={form.loc} onChange={e => set('loc', e.target.value)}
                placeholder="যেমন: মিরপুর ১০, ঢাকা"
                className={`flex-1 border-2 rounded-xl px-4 py-3 text-sm outline-none transition-colors ${errs.loc ? 'border-red-400' : 'border-gray-200 focus:border-black'}`}
                style={NSB} />
              <button onClick={detectLoc} disabled={locB}
                className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors shrink-0">
                {locB ? <span className="w-4 h-4 border-2 border-gray-400 border-t-gray-700 rounded-full anim-spin" /> : '📍'}
              </button>
            </div>
            {errs.loc && <p className="text-red-500 text-xs mt-1" style={NSB}>{errs.loc}</p>}
          </div>

          {/* Location visibility */}
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm font-bold text-gray-700 mb-3" style={NSB}>লোকেশন গোপনীয়তা</p>
            {[
              {v:'public',  l:'সবাইকে দেখাও',     d:'ম্যাপে পিন দেখা যাবে'},
              {v:'request', l:'রিকোয়েস্টে শেয়ার', d:'শুধু চাইলে শেয়ার করব'},
            ].map(o => (
              <label key={o.v} className="flex items-start gap-3 mb-2 cursor-pointer">
                <input type="radio" name="lv" value={o.v} checked={form.locVis===o.v}
                  onChange={() => set('locVis', o.v)} className="mt-0.5 accent-black" />
                <div>
                  <p className="text-sm font-bold text-gray-800" style={NSB}>{o.l}</p>
                  <p className="text-xs text-gray-400" style={NSB}>{o.d}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="px-5 pb-5 pt-3 border-t border-gray-100 shrink-0">
          <button onClick={submit} disabled={busy}
            className="w-full font-bold py-4 rounded-xl text-white text-base flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            style={{ backgroundColor:'#E83330', ...NSB }}>
            {busy ? <><Spinner />পোস্ট হচ্ছে...</> : '📌 দেয়ালে লাগান'}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─── NOTIFICATIONS ──────────────────────────────────────────────────────── */
function NotifPanel({ notifs, close, onAccept, onReject }) {
  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={close} />
      <div className="relative bg-white w-80 h-full shadow-2xl flex flex-col anim-right">
        <div className="flex items-center justify-between p-5 border-b shrink-0">
          <h2 className="font-bold text-lg" style={NSB}>নোটিফিকেশন</h2>
          <button onClick={close} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {notifs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <div className="text-5xl mb-3">🔔</div>
              <p className="text-sm" style={NSB}>কোনো নোটিফিকেশন নেই</p>
            </div>
          ) : notifs.map(n => (
            <div key={n.id} className={`px-5 py-4 border-b border-gray-50 ${!n.read ? 'bg-gray-50' : ''}`}>
              <div className="flex gap-2 items-start">
                <span className="text-lg shrink-0">{n.icon || '🔔'}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-800" style={NSB}>{n.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed" style={NSB}>{n.msg}</p>
                  <p className="text-xs text-gray-300 mt-1">{ago(n.time)}</p>
                  {n.type === 'loc_req' && !n.responded && (
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => onAccept(n.id)} className="flex-1 bg-black text-white text-xs py-2 rounded-lg font-bold" style={NSB}>শেয়ার ✓</button>
                      <button onClick={() => onReject(n.id)} className="flex-1 bg-gray-100 text-gray-600 text-xs py-2 rounded-lg" style={NSB}>না</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── PROFILE ────────────────────────────────────────────────────────────── */
function ProfilePage({ user, posts, close, logout }) {
  const mine = posts.filter(p => p.uid === user.id)
  return (
    <div className="fixed inset-0 z-40 bg-white overflow-y-auto anim-fade">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-3 px-4 py-4 border-b sticky top-0 bg-white/95 backdrop-blur-sm z-10">
          <button onClick={close} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">✕</button>
          <h1 className="font-bold text-lg" style={NSB}>প্রোফাইল</h1>
          <button onClick={logout} className="ml-auto text-sm text-gray-400 border border-gray-200 px-3 py-1.5 rounded-full hover:bg-gray-50 transition-colors" style={NSB}>লগআউট</button>
        </div>
        <div className="p-4">
          <div className="flex flex-col items-center py-8 mb-4">
            <div className="w-20 h-20 bg-black rounded-2xl flex items-center justify-center text-white text-3xl font-bold mb-3 shadow-lg" style={NSB}>{user.name[0]}</div>
            <h2 className="font-bold text-xl" style={NSB}>{user.name}</h2>
            <p className="font-mono text-gray-400 text-sm mt-1">+880 {user.phone}</p>
            <span className="mt-2 text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1 rounded-full" style={NSB}>✓ যাচাইকৃত</span>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[{l:'পোস্ট',v:mine.length},{l:'মোট পিন',v:mine.reduce((a,p)=>a+p.pins,0)},{l:'ভিউ',v:mine.reduce((a,p)=>a+p.views,0)}].map(s => (
              <div key={s.l} className="bg-gray-50 rounded-2xl p-4 text-center border border-gray-100">
                <div className="text-2xl font-bold">{s.v}</div>
                <div className="text-xs text-gray-400 mt-1" style={NSB}>{s.l}</div>
              </div>
            ))}
          </div>
          <h3 className="font-bold mb-3" style={NSB}>আমার পোস্ট ({mine.length})</h3>
          {mine.length === 0
            ? <div className="text-center py-10 text-gray-400"><div className="text-4xl mb-2">📋</div><p className="text-sm" style={NSB}>পোস্ট নেই</p></div>
            : mine.map(p => (
              <div key={p.id} className="border border-gray-100 hover:border-gray-300 rounded-xl p-4 mb-3 flex gap-3 items-start transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full" style={NSB}>{p.cat}</span>
                    <span className="text-xs text-gray-400">{ago(p.at)}</span>
                  </div>
                  <p className="font-bold truncate" style={NSB}>{p.title}</p>
                  <p className="text-xs text-gray-400 mt-1" style={NSB}>{p.pins} পিন · {p.views} ভিউ</p>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center text-sm transition-colors">✏️</button>
                  <button className="w-8 h-8 bg-gray-100 hover:bg-red-50 rounded-lg flex items-center justify-center text-sm transition-colors">🗑</button>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

/* ─── DESKTOP SIDEBAR ────────────────────────────────────────────────────── */
function Sidebar({ filters, setFilters }) {
  const set = (k, v) => setFilters(f => ({ ...f, [k]: v }))
  return (
    <aside className="hidden lg:flex flex-col w-52 shrink-0 bg-white border-r border-gray-200 sticky top-[57px] h-[calc(100vh-57px)] overflow-y-auto pt-3 pb-8">

      {/* Nav links */}
      <div className="px-3 mb-4">
        {[
          {icon:'🏠', label:'Home'},
          {icon:'🔥', label:'Popular'},
          {icon:'🧭', label:'Explore', active:true},
          {icon:'☰',  label:'All'},
        ].map(n => (
          <button key={n.label}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm mb-0.5 transition-colors text-left ${n.active ? 'bg-gray-100 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
            style={NSB}>
            <span className="text-base">{n.icon}</span>{n.label}
          </button>
        ))}
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:bg-gray-50 transition-colors text-left" style={NSB}>
          <span className="text-base font-bold">+</span> Start a community
        </button>
      </div>

      <div className="border-t border-gray-100 mx-3 mb-4" />

      {/* Category */}
      <div className="px-4 mb-4">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2" style={NSB}>ক্যাটাগরি</p>
        {['', ...CATS].map(c => (
          <label key={c||'all'} className="flex items-center gap-2.5 py-1.5 cursor-pointer group">
            <input type="radio" name="sc" value={c} checked={filters.cat===c}
              onChange={() => set('cat', c)} className="accent-black w-4 h-4 shrink-0" />
            <span className="text-sm text-gray-700 group-hover:text-black transition-colors" style={NSB}>{c||'সব ক্যাটাগরি'}</span>
          </label>
        ))}
      </div>

      {/* Radius */}
      <div className="px-4 mb-4">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2" style={NSB}>দূরত্ব</p>
        <div className="grid grid-cols-2 gap-1.5">
          {['1km','3km','5km','10km'].map(r => (
            <button key={r} onClick={() => set('radius', r)}
              className={`py-2 rounded-xl text-sm font-mono border-2 transition-all ${filters.radius===r ? 'bg-black text-white border-black' : 'border-gray-200 text-gray-500 hover:border-gray-400'}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div className="px-4">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2" style={NSB}>সাজান</p>
        {[{v:'newest',l:'সর্বশেষ'},{v:'popular',l:'জনপ্রিয়'},{v:'nearby',l:'কাছে'}].map(s => (
          <label key={s.v} className="flex items-center gap-2.5 py-1.5 cursor-pointer group">
            <input type="radio" name="ss" value={s.v} checked={filters.sort===s.v}
              onChange={() => set('sort', s.v)} className="accent-black w-4 h-4 shrink-0" />
            <span className="text-sm text-gray-700 group-hover:text-black transition-colors" style={NSB}>{s.l}</span>
          </label>
        ))}
      </div>
    </aside>
  )
}

/* ─── MAIN APP ───────────────────────────────────────────────────────────── */
export default function App() {
  const [posts,   setPosts]   = useState(SEED)
  const [user,    setUser]    = useState(DEMO)
  const [loggedIn, setLogIn]  = useState(true)

  const [showAuth,    setShowAuth]    = useState(false)
  const [showCreate,  setShowCreate]  = useState(false)
  const [showNotif,   setShowNotif]   = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showFilter,  setShowFilter]  = useState(false) // mobile only

  const [search,  setSearch]  = useState('')
  const [filters, setFilters] = useState({ cat:'', radius:'5km', sort:'newest' })
  const [locName, setLocName] = useState('কাজীপাড়া, ঢাকা')
  const [newIds,  setNewIds]  = useState([])
  const [loading, setLoading] = useState(true)
  const [mobileTab, setTab]   = useState('home')

  const [notifs, setNotifs] = useState([
    { id:1, icon:'📍', type:'loc_req',  title:'লোকেশন রিকোয়েস্ট', msg:'"পড়াতে চাই" পোস্টে কেউ লোকেশন জানতে চেয়েছেন।', time:'2025-01-15', read:false, responded:false },
    { id:2, icon:'📌', type:'pin',      title:'নতুন পিন',            msg:'আপনার পোস্টে ৫টি নতুন পিন পড়েছে।',              time:'2025-01-14', read:true  },
  ])

  const { show, el: toastEl } = useToast()

  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t) }, [])

  const detectLoc = () => {
    navigator.geolocation?.getCurrentPosition(async pos => {
      try {
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`)
        const d = await r.json()
        setLocName(d.address?.suburb || d.address?.city || 'আপনার এলাকা')
        show('লোকেশন সেট হয়েছে ✓')
      } catch { show('লোকেশন পাওয়া যায়নি','err') }
    }, () => show('অ্যাক্সেস দিন','err'))
  }

  const filtered = posts
    .filter(p => {
      if (filters.cat && p.cat !== filters.cat) return false
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.desc.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
    .sort((a, b) => filters.sort === 'popular' ? b.pins - a.pins : new Date(b.at) - new Date(a.at))

  const unread = notifs.filter(n => !n.read).length

  const guard = (fn) => () => { if (!loggedIn) { setShowAuth(true) } else { fn() } }

  const handlePin = id => {
    if (!loggedIn) { setShowAuth(true); return }
    const p = posts.find(x => x.id === id)
    if (p?.uid === user.id) { show('নিজের পোস্টে পিন দেওয়া যাবে না','err'); return }
    const has = user.pinned.includes(id)
    if (!has && user.pinned.length >= 3) { show('সর্বোচ্চ ৩টি পিন দেওয়া যাবে','err'); return }
    setUser(u => ({ ...u, pinned: has ? u.pinned.filter(i=>i!==id) : [...u.pinned, id] }))
    setPosts(ps => ps.map(p => p.id===id ? {...p, pins:p.pins+(has?-1:1)} : p))
    show(has ? 'পিন সরানো হয়েছে' : 'পিন করা হয়েছে ✓')
  }

  const handleSave = id => {
    if (!loggedIn) { setShowAuth(true); return }
    const has = user.saved.includes(id)
    setUser(u => ({ ...u, saved: has ? u.saved.filter(i=>i!==id) : [...u.saved, id] }))
    show(has ? 'সেভ থেকে সরানো হয়েছে' : 'সেভ করা হয়েছে ✓')
  }

  const handleLocReq = post => {
    if (!loggedIn) { setShowAuth(true); return }
    setNotifs(ns => [{
      id:Date.now(), icon:'📍', type:'sent', title:'লোকেশন রিকোয়েস্ট',
      msg:`"${post.title}" পোস্টে লোকেশন রিকোয়েস্ট পাঠানো হয়েছে।`,
      time:new Date().toISOString(), read:false
    }, ...ns])
    show('লোকেশন রিকোয়েস্ট পাঠানো হয়েছে 📍')
  }

  const handleShare = post => {
    navigator.clipboard?.writeText(window.location.href).catch(()=>{})
    show('লিংক কপি হয়েছে')
  }

  const handleReport = () => show('রিপোর্ট পাঠানো হয়েছে')

  const handleCreate = data => {
    const np = { ...data, id:Date.now() }
    setPosts(ps => [np, ...ps])
    setNewIds(ids => [...ids, np.id])
    setTimeout(() => setNewIds(ids => ids.filter(i=>i!==np.id)), 4000)
    show('দেয়ালে লাগানো হয়েছে! 📌')
  }

  const handleAuth = phone => {
    setLogIn(true)
    setUser({ ...DEMO, phone })
    setShowAuth(false)
    show('লগইন সফল হয়েছে ✓')
  }

  const handleLogout = () => {
    setLogIn(false); setUser(null); setShowProfile(false)
    show('লগআউট হয়েছে')
  }

  const cardProps = post => ({
    post,
    pinned:  user?.pinned?.includes(post.id) ?? false,
    saved:   user?.saved?.includes(post.id)  ?? false,
    isNew:   newIds.includes(post.id),
    onPin:   () => handlePin(post.id),
    onSave:  () => handleSave(post.id),
    onLoc:   handleLocReq,
    onShare: handleShare,
    onReport:handleReport,
  })

  /* ── RENDER ── */
  return (
    <div className="min-h-screen bg-gray-100">

      {/* ════════════════════════════════════
          TOP NAVBAR
      ════════════════════════════════════ */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 px-4 h-[57px]">

          {/* Logo — always visible */}
          <span className="text-2xl font-black text-black shrink-0" style={NSB}>দেয়াল</span>

          {/* Search — desktop: centered wide, mobile: flex-1 */}
          <div className="flex-1 lg:max-w-lg lg:mx-auto relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="পোস্ট খুঁজুন..."
              className="w-full bg-gray-100 rounded-full pl-9 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-300 transition-all"
              style={NSB} />
          </div>

          {/* Desktop right actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Claude-style icon buttons matching reference */}
            <button className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-sm transition-colors">⌨</button>
            <button onClick={guard(() => setShowNotif(true))} className="relative w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-sm transition-colors">
              💬
              {loggedIn && unread > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold">{unread}</span>}
            </button>
            <button onClick={guard(() => setShowCreate(true))}
              className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-full text-sm font-medium transition-colors" style={NSB}>
              ✚ Create
            </button>
            <button onClick={guard(() => setShowNotif(true))} className="relative w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-sm transition-colors">
              🔔
              {loggedIn && unread > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold">{unread}</span>}
            </button>
            <button onClick={() => loggedIn ? setShowProfile(true) : setShowAuth(true)}
              className="w-9 h-9 rounded-full bg-gray-300 hover:bg-gray-400 flex items-center justify-center text-sm font-bold transition-colors overflow-hidden" style={NSB}>
              {loggedIn && user ? user.name[0] : '👤'}
            </button>
          </div>

          {/* Mobile right: filter icon only */}
          <button onClick={() => setShowFilter(true)}
            className="lg:hidden w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-lg transition-colors shrink-0">
            ⚙
          </button>
        </div>
      </header>

      {/* ════════════════════════════════════
          CATEGORY CHIPS + LOCATION PILL
          (below header, full width)
      ════════════════════════════════════ */}
      <div className="bg-white border-b border-gray-200 sticky top-[57px] z-20">
        <div className="flex items-center px-4 lg:pl-[calc(13rem+1px)]">
          {/* Left arrow (mobile) */}
          <button className="lg:hidden shrink-0 w-7 h-7 flex items-center justify-center text-gray-400 hover:text-black">‹</button>

          {/* Hamburger icon (desktop, just decorative like reference) */}
          <button className="hidden lg:flex shrink-0 w-9 h-9 items-center justify-center rounded-full hover:bg-gray-100 text-gray-600 mr-1">☰</button>

          {/* Category chips — scrollable */}
          <div className="flex gap-2 py-3 overflow-x-auto no-scroll flex-1">
            {['সব', ...CATS].map((c, i) => {
              const val = i === 0 ? '' : c
              const active = filters.cat === val
              return (
                <button key={c} onClick={() => setFilters(f => ({ ...f, cat: val }))}
                  className={`shrink-0 text-sm px-4 py-1.5 rounded-full border transition-all ${active ? 'bg-black text-white border-black font-bold' : 'bg-white border-gray-300 text-gray-600 hover:border-gray-500'}`}
                  style={NSB}>{c}
                </button>
              )
            })}
          </div>

          {/* Right arrow (mobile) */}
          <button className="lg:hidden shrink-0 w-7 h-7 flex items-center justify-center text-gray-400 hover:text-black">›</button>

          {/* Location pill */}
          <button onClick={() => { const q = prompt('এলাকার নাম:', locName); if (q) setLocName(q) }}
            className="shrink-0 ml-2 flex items-center gap-1.5 border border-gray-300 hover:border-gray-500 rounded-full px-3 py-1.5 text-sm transition-colors" style={NSB}>
            <span className="text-xs">📍</span>
            <span className="font-medium text-gray-700 whitespace-nowrap">{locName}</span>
          </button>
        </div>
        {/* Thin separator line (matches reference) */}
        <div className="h-px bg-gray-200" />
      </div>

      {/* ════════════════════════════════════
          BODY: sidebar (desktop) + feed
      ════════════════════════════════════ */}
      <div className="flex">

        {/* Desktop sidebar */}
        <Sidebar filters={filters} setFilters={setFilters} />

        {/* Feed */}
        <main className="flex-1 min-w-0 px-3 lg:px-6 py-5 pb-28 lg:pb-10">

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {[1,2,3,4].map(i => <Skeleton key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-gray-400">
              <div className="text-6xl mb-4">🧱</div>
              <h3 className="font-bold text-lg text-gray-600 mb-2" style={NSB}>দেয়াল খালি!</h3>
              <p className="text-sm text-center" style={NSB}>এই এলাকায় কোনো পোস্ট নেই। প্রথম পোস্ট লাগান!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-5xl">
              {filtered.map((post, i) => (
                <div key={post.id} style={{ animationDelay:`${i*0.04}s` }}>
                  <PostCard {...cardProps(post)} />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ════════════════════════════════════
          DESKTOP FAB (top-right Create button already handles this)
          MOBILE BOTTOM NAV — matches reference exactly
      ════════════════════════════════════ */}

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-gray-200">
        <div className="flex items-end justify-around px-2 py-2 max-w-lg mx-auto">

          {/* হোম */}
          <button onClick={() => setTab('home')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors ${mobileTab==='home' ? 'text-black' : 'text-gray-400'}`}>
            <span className="text-xl">{mobileTab==='home' ? '🏠' : '🏠'}</span>
            <span className="text-xs font-medium" style={NSB}>হোম</span>
          </button>

          {/* পিন */}
          <button onClick={() => { setTab('pin'); guard(() => {})() }}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors ${mobileTab==='pin' ? 'text-black' : 'text-gray-400'}`}>
            <span className="text-xl">📌</span>
            <span className="text-xs font-medium" style={NSB}>পিন</span>
          </button>

          {/* পোস্টার — center big black button */}
          <button onClick={guard(() => setShowCreate(true))}
            className="flex flex-col items-center gap-0.5 -mt-4">
            <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center shadow-2xl hover:bg-gray-800 active:scale-95 transition-all">
              <span className="text-white text-3xl leading-none font-light">+</span>
            </div>
            <span className="text-xs font-medium text-gray-500 mt-1" style={NSB}>পোস্টার</span>
          </button>

          {/* নোটিফিকেশন */}
          <button onClick={guard(() => setShowNotif(true))}
            className={`relative flex flex-col items-center gap-0.5 px-3 py-1 transition-colors ${mobileTab==='notif' ? 'text-black' : 'text-gray-400'}`}>
            <span className="text-xl">🔔</span>
            {loggedIn && unread > 0 && (
              <span className="absolute top-0 right-2 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold">{unread}</span>
            )}
            <span className="text-xs font-medium" style={NSB}>নোটিফিকেশন</span>
          </button>

          {/* প্রোফাইল */}
          <button onClick={() => loggedIn ? setShowProfile(true) : setShowAuth(true)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors ${mobileTab==='profile' ? 'text-black' : 'text-gray-400'}`}>
            <span className="text-xl">👤</span>
            <span className="text-xs font-medium" style={NSB}>প্রোফাইল</span>
          </button>
        </div>
      </nav>

      {/* ════════════════════════════════════
          MODALS
      ════════════════════════════════════ */}
      {showAuth    && <AuthModal close={() => setShowAuth(false)} onOK={handleAuth} />}
      {showCreate  && loggedIn && <CreateModal user={user} close={() => setShowCreate(false)} onDone={handleCreate} />}
      {showNotif   && <NotifPanel notifs={notifs} close={() => setShowNotif(false)}
        onAccept={id => { setNotifs(ns => ns.map(n => n.id===id ? {...n,responded:true} : n)); show('লোকেশন শেয়ার করা হয়েছে') }}
        onReject={id => { setNotifs(ns => ns.map(n => n.id===id ? {...n,responded:true} : n)); show('প্রত্যাখ্যান করা হয়েছে') }}
      />}
      {showProfile && loggedIn && user && <ProfilePage user={user} posts={posts} close={() => setShowProfile(false)} logout={handleLogout} />}

      {/* Mobile filter drawer */}
      {showFilter && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowFilter(false)} />
          <div className="relative bg-white w-72 h-full shadow-2xl flex flex-col anim-left">
            <div className="flex items-center justify-between p-5 border-b shrink-0">
              <h2 className="font-bold text-lg" style={NSB}>ফিল্টার</h2>
              <button onClick={() => setShowFilter(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2" style={NSB}>ক্যাটাগরি</p>
                {['', ...CATS].map(c => (
                  <label key={c||'all'} className="flex items-center gap-3 py-1.5 cursor-pointer">
                    <input type="radio" name="mc" value={c} checked={filters.cat===c} onChange={() => setFilters(f=>({...f,cat:c}))} className="accent-black w-4 h-4" />
                    <span className="text-sm" style={NSB}>{c||'সব ক্যাটাগরি'}</span>
                  </label>
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2" style={NSB}>দূরত্ব</p>
                <div className="grid grid-cols-2 gap-2">
                  {['1km','3km','5km','10km'].map(r => (
                    <button key={r} onClick={() => setFilters(f=>({...f,radius:r}))}
                      className={`py-2.5 rounded-xl text-sm font-mono border-2 transition-all ${filters.radius===r ? 'bg-black text-white border-black' : 'border-gray-200 text-gray-500'}`}>{r}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2" style={NSB}>সাজান</p>
                {[{v:'newest',l:'সর্বশেষ'},{v:'popular',l:'জনপ্রিয়'},{v:'nearby',l:'কাছে'}].map(s => (
                  <label key={s.v} className="flex items-center gap-3 py-1.5 cursor-pointer">
                    <input type="radio" name="ms" value={s.v} checked={filters.sort===s.v} onChange={() => setFilters(f=>({...f,sort:s.v}))} className="accent-black w-4 h-4" />
                    <span className="text-sm" style={NSB}>{s.l}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="p-5 border-t space-y-2 shrink-0">
              <button onClick={() => setShowFilter(false)} className="w-full bg-black text-white font-bold py-3 rounded-xl" style={NSB}>প্রয়োগ করুন</button>
              <button onClick={() => { setFilters({cat:'',radius:'5km',sort:'newest'}); setShowFilter(false) }} className="w-full bg-gray-100 text-gray-600 font-bold py-2.5 rounded-xl text-sm" style={NSB}>রিসেট</button>
            </div>
          </div>
        </div>
      )}

      {toastEl}
    </div>
  )
}

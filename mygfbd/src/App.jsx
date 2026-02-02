import React, { useEffect, useState, useRef } from 'react'

const CONFIG = {
  girlfriendName: 'My lovely',
  yourName: 'SARAN Chamroeun',
  birthdayISO: '2026-02-17T00:00:00+07:00',
  shortMessage: 'You make every day brighter — happy birthday, my heart!',
  letter: `My dearest ${'My lovely'},\n\nOn this special day I want you to know how much I adore you. You are my joy, my calm, and my favorite laugh. Thank you for every memory and every smile.\n\nForever yours,\n${'SARAN Chamroeun'}`,
  timeline: [
    {title: 'How we met', text: 'A sweet hello turned into a forever.', emoji: '💫'},
    {title: 'First date', text: 'Nervous smiles and endless conversation.', emoji: '🌙'},
    {title: 'Favorite moment', text: 'That spontaneous road trip we took together.', emoji: '📸'},
    {title: 'Future dream', text: 'Growing together, side by side.', emoji: '🌱'}
  ],
  reasons: [
    'Your laugh lights my day',
    'You believe in me',
    'Your kindness is endless',
    'Your hugs fix everything',
    'You smile is everything'
  ],
  galleryPlaceholders: [1015, 1021, 1025, 1027, 1035, 1043],
  musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
}

function useCountdown(targetISO){
  const [timeLeft, setTimeLeft] = useState(calc())
  function calc(){
    const now = new Date()
    const target = new Date(targetISO)
    const diff = Math.max(0, target - now)
    const days = Math.floor(diff / (1000*60*60*24))
    const hours = Math.floor((diff / (1000*60*60)) % 24)
    const minutes = Math.floor((diff / (1000*60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    return {diff, days, hours, minutes, seconds}
  }
  useEffect(()=>{
    const id = setInterval(()=> setTimeLeft(calc()), 1000)
    return ()=>clearInterval(id)
  },[targetISO])
  return timeLeft
}

export default function App(){
  const [modalOpen, setModalOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const [surprise, setSurprise] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const audioRef = useRef(null)

  const countdown = useCountdown(CONFIG.birthdayISO)

  useEffect(()=>{
    if(countdown.diff === 0){
      setSurprise(true)
      setShowConfetti(true)
    }
  },[countdown.diff])

  useEffect(()=>{
    if(modalOpen){
      // typing effect
      let i = 0
      setTyped('')
      const txt = CONFIG.letter
      const id = setInterval(()=>{
        i++
        setTyped(txt.slice(0,i))
        if(i>=txt.length) clearInterval(id)
      },24)
      return ()=>clearInterval(id)
    }
  },[modalOpen])

  function playMusic(){
    if(audioRef.current){
      audioRef.current.play()
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-6">
      <div className="relative w-full max-w-5xl">
        {/* Floating hearts */}
        {Array.from({length:12}).map((_,i)=>{
          const left = Math.random()*100
          const delay = Math.random()*-8
          const size = 12 + Math.random()*28
          const hue = 320 + Math.random()*40
          return (
            <svg key={i} className="heart" viewBox="0 0 24 24" style={{left:`${left}%`, bottom:`${-10 - Math.random()*20}vh`, animationDelay:`${delay}s`, width:size, height:size, fill:`hsl(${hue},70%,65%)`}}>
              <path d="M12 21s-8.5-4.7-10.7-8.3C-0.8 8.1 4 3 7.6 5.4 9.2 6.6 10 8 12 9.5c2-1.5 2.8-2.9 4.4-4.1C20 3 24.8 8.1 22.7 12.7 20.5 16.3 12 21 12 21z" />
            </svg>
          )
        })}

        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-extrabold text-rose-600 drop-shadow-sm">Happy Birthday, {CONFIG.girlfriendName} ❤️</h1>
          <p className="mt-3 text-rose-700/80 text-lg">{CONFIG.shortMessage}</p>
        </header>

        <main className="grid gap-6 md:grid-cols-3">
          <section className="glass p-6 rounded-xl shadow-lg md:col-span-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold">A little surprise</h2>
                <p className="text-sm text-rose-800/80 mt-1">Open my letter to read from the heart.</p>
              </div>
              <div className="flex gap-3 items-center">
                <button onClick={()=>setModalOpen(true)} className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg shadow">Open My Letter</button>
                <div className="text-sm text-rose-800 text-center">
                  <div className="font-bold text-xl">{String(countdown.days).padStart(2,'0')}</div>
                  <div className="text-xs">Days</div>
                </div>
                <div className="text-sm text-rose-800 text-center">
                  <div className="font-bold text-xl">{String(countdown.hours).padStart(2,'0')}</div>
                  <div className="text-xs">Hrs</div>
                </div>
                <div className="text-sm text-rose-800 text-center">
                  <div className="font-bold text-xl">{String(countdown.minutes).padStart(2,'0')}</div>
                  <div className="text-xs">Min</div>
                </div>
                <div className="text-sm text-rose-800 text-center">
                  <div className="font-bold text-xl">{String(countdown.seconds).padStart(2,'0')}</div>
                  <div className="text-xs">Sec</div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-lg mb-3">Memory Timeline</h3>
              <div className="space-y-3">
                {CONFIG.timeline.map((t,idx)=> (
                  <div key={idx} className="p-3 glass rounded-lg flex items-start gap-3">
                    <div className="text-2xl">{t.emoji}</div>
                    <div>
                      <div className="font-medium">{t.title}</div>
                      <div className="text-sm text-rose-800/80">{t.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <aside className="glass p-6 rounded-xl shadow-lg">
            <h3 className="font-semibold text-lg">Reasons I Love You</h3>
            <div className="grid grid-cols-2 gap-3 mt-3">
              {CONFIG.reasons.map((r,idx)=> (
                <div key={idx} className="p-3 rounded-lg hover:scale-105 transform transition shadow-sm bg-white/5">
                  <div className="text-sm">{r}</div>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <h4 className="font-semibold">Photo Gallery</h4>
              <div className="grid grid-cols-3 gap-2 mt-3">
                {CONFIG.galleryPlaceholders.map((id)=> (
                  <img key={id} src={`https://picsum.photos/id/${id}/200/200`} alt="placeholder" className="rounded-lg object-cover w-full h-20 hover:scale-105 transition" />
                ))}
              </div>
            </div>
          </aside>

          <section className="glass p-6 rounded-xl shadow-lg md:col-span-3">
            <h3 className="font-semibold text-lg mb-3">Gallery (masonry)</h3>
            <div className="columns-3 gap-3 space-y-3">
              {CONFIG.galleryPlaceholders.concat(CONFIG.galleryPlaceholders).map((id, i)=> (
                <img key={i} src={`https://picsum.photos/id/${id}/400/300`} alt="photo" className="w-full mb-3 rounded-lg hover:scale-105 transition-shadow shadow" />
              ))}
            </div>
          </section>

          <section className="glass p-6 rounded-xl shadow-lg md:col-span-3">
            <h3 className="font-semibold text-lg">Countdown & Surprise</h3>
            {surprise ? (
              <div className="mt-4 text-center">
                <div className="text-2xl font-bold text-rose-600">I love you forever 💖</div>
                <button onClick={playMusic} className="mt-3 bg-rose-500 text-white px-4 py-2 rounded">Play Music</button>
                <audio ref={audioRef} src={CONFIG.musicUrl} />
                <div className="relative mt-6 h-40">
                  {showConfetti && <Confetti />}
                </div>
              </div>
            ) : (
              <div className="mt-4 text-center text-rose-700/80">Counting down to {new Date(CONFIG.birthdayISO).toLocaleString()}</div>
            )}
          </section>
        </main>

        <footer className="mt-8 text-center text-sm text-rose-700/80">© 2026 {CONFIG.yourName} — Made with love</footer>

        {modalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="absolute inset-0 bg-black/40" onClick={()=>setModalOpen(false)} />
            <div className="relative w-11/12 max-w-2xl p-6 glass rounded-xl z-10">
              <div className="flex justify-between items-start">
                <h2 className="text-xl font-semibold">A letter to {CONFIG.girlfriendName}</h2>
                <button className="text-rose-600" onClick={()=>setModalOpen(false)}>Close</button>
              </div>
              <pre className="mt-4 whitespace-pre-wrap text-rose-900/90 typing">{typed}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Confetti(){
  const pieces = Array.from({length:30})
  return (
    <div className="absolute inset-0 overflow-hidden">
      {pieces.map((_,i)=>{
        const left = Math.random()*100
        const bg = ['#FF6B6B','#FF9AA2','#FFD6E0','#C084FC','#FDE68A'][Math.floor(Math.random()*5)]
        const delay = Math.random()*2
        const style = {left:`${left}%`, top:`-10%`, background:bg, animationDelay:`${delay}s`}
        return <div key={i} className="confetti-piece rounded-sm" style={style} />
      })}
    </div>
  )
}

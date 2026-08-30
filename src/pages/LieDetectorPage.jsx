import React, { useState } from 'react';
import ShaderBackground from '../components/ShaderBackground';

const presetStatements = [
  "I totally helped mom make the payasam...",
  "I ate 3 plates of Sadya without sleeping",
  "I came back to Kerala just for Onam",
  "I never skip payasam",
  "I know all 26 dishes of Sadya by name"
];

const royalVerdicts = [
  {
    type: "LIE",
    title: "Lie Detected 🔴",
    badge: "BIG CAP 🧢",
    quote: '"Bro came strictly for the Sadya, zero help in the kitchen."',
    emojis: "🍚😂",
    color: "border-t-red-500 text-red-600"
  },
  {
    type: "SUS",
    title: "Suspicious Activity 🟡",
    badge: "SUS 🤨",
    quote: '"Hmm... smells like 50% truth and 50% payasam greed."',
    emojis: "🤨🥭",
    color: "border-t-amber-500 text-amber-600"
  },
  {
    type: "TRUE",
    title: "100% True 🟢",
    badge: "ROYAL VERIFIED 👑",
    quote: '"Obviously. A true citizen of my golden kingdom!"',
    emojis: "🌴👑",
    color: "border-t-emerald-500 text-emerald-600"
  }
];

export default function LieDetectorPage({ setActiveRoute }) {
  const [statement, setStatement] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([
    {
      id: 1,
      statement: "I totally helped mom make the payasam...",
      verdict: royalVerdicts[0]
    },
    {
      id: 2,
      statement: "Obviously. It's my kingdom.",
      verdict: royalVerdicts[2]
    },
    {
      id: 3,
      statement: "I ate 5 plates of Sadya.",
      verdict: royalVerdicts[0]
    }
  ]);

  const handleAnalyze = (textToAnalyze) => {
    const input = textToAnalyze || statement;
    if (!input.trim()) return;

    setIsScanning(true);
    setResult(null);

    // Simulate lie detector scanning process with needle swing
    setTimeout(() => {
      setIsScanning(false);
      // Pick verdict based on hash or random
      const verdictIndex = Math.abs(input.length) % royalVerdicts.length;
      const finalVerdict = royalVerdicts[verdictIndex];

      const newEntry = {
        id: Date.now(),
        statement: input,
        verdict: finalVerdict
      };

      setResult(newEntry);
      setHistory([newEntry, ...history]);
    }, 1800);
  };

  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden min-h-screen flex flex-col relative pb-16">
      
      {/* Background motif */}
      <ShaderBackground className="fixed inset-0 pointer-events-none opacity-40 z-0" />

      {/* Main Container */}
      <main className="flex-grow flex flex-col items-center justify-center pt-24 pb-12 px-margin-mobile md:px-gutter max-w-container-max mx-auto w-full relative z-10">
        
        {/* Header */}
        <header className="text-center mb-8">
          <div className="inline-block bg-primary-container text-on-primary-container font-label-sm text-xs px-4 py-1 rounded-full uppercase tracking-wider font-bold mb-3 shadow-xs">
            100% ACCURATE FR FR ⚡
          </div>

          <h1 className="font-display-lg text-4xl md:text-6xl text-primary mb-3 font-bold tracking-tight">
            👑 MAVELI LIE DETECTOR
          </h1>

          <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto">
            Will the King spare you? Enter your Onam statement below and face royal judgement.
          </p>
        </header>

        {/* Input Card */}
        <div className="w-full max-w-3xl glass-panel rounded-[24px] p-6 md:p-10 mb-12 shadow-2xl border border-primary-container/30 relative">
          
          <label className="block font-headline-md text-xl md:text-2xl text-primary font-bold mb-4" htmlFor="statement-input">
            Enter your statement...
          </label>

          <div className="relative mb-6">
            <input
              id="statement-input"
              type="text"
              value={statement}
              onChange={(e) => setStatement(e.target.value)}
              placeholder="e.g. I totally helped mom make the payasam..."
              className="w-full bg-white/90 border-2 border-outline-variant/40 rounded-2xl px-6 py-4 text-base md:text-lg text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-inner text-black"
              onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            />

            <button
              onClick={() => handleAnalyze()}
              disabled={isScanning}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-on-primary w-12 h-12 rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-md disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-2xl">arrow_forward</span>
            </button>
          </div>

          {/* Preset Claim Chips */}
          <div className="flex flex-wrap gap-2">
            <span className="text-xs font-bold text-gray-500 uppercase self-center mr-1">Presets:</span>
            {presetStatements.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setStatement(preset);
                  handleAnalyze(preset);
                }}
                className="bg-white/80 border border-outline-variant/30 hover:border-primary text-xs text-on-surface px-3.5 py-1.5 rounded-full transition-all hover:bg-primary/10"
              >
                {preset}
              </button>
            ))}
          </div>

        </div>

        {/* Scanning Animation Meter */}
        {isScanning && (
          <div className="w-full max-w-xl glass-panel rounded-2xl p-8 text-center my-6 animate-pulse border border-primary-container">
            <div className="text-4xl mb-3 animate-spin inline-block">⚡</div>
            <h3 className="font-headline-md text-xl font-bold text-primary">Analyzing Royal Brainwaves...</h3>
            <p className="text-xs text-on-surface-variant mt-1">Cross-referencing with Kerala Onam archives</p>
            
            {/* Meter Bar Animation */}
            <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden mt-4">
              <div className="bg-gradient-to-r from-red-500 via-amber-500 to-emerald-500 h-full w-full animate-pulse"></div>
            </div>
          </div>
        )}

        {/* Result Card Showcase */}
        {result && !isScanning && (
          <div className="w-full max-w-xl glass-card rounded-3xl p-8 mb-12 border-t-8 shadow-2xl text-center animate-fade-in ${result.verdict.color}">
            <div className="inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 bg-primary/10 text-primary">
              {result.verdict.badge}
            </div>
            
            <h3 className="font-headline-md text-2xl font-bold text-black mb-2">{result.verdict.title}</h3>
            
            <p className="text-base text-gray-700 italic font-serif my-4">
              "{result.statement}"
            </p>

            <div className="bg-surface-container/60 p-4 rounded-xl text-on-surface-variant text-sm font-semibold my-4">
              Maveli Says: {result.verdict.quote}
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t border-outline-variant/20">
              <span className="text-3xl">{result.verdict.emojis}</span>
              <button
                onClick={() => alert(`Shared to Instagram Story: ${result.statement} -> ${result.verdict.title}`)}
                className="inst-gradient text-white px-5 py-2 rounded-full font-label-sm text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-1 shadow-md"
              >
                <span className="material-symbols-outlined text-sm">share</span> SHARE TO STORY
              </button>
            </div>
          </div>
        )}

        {/* Recent Judgements History Grid */}
        <div className="w-full max-w-4xl flex flex-col gap-6 items-center mt-4">
          <h2 className="font-headline-md text-2xl font-bold text-on-surface-variant opacity-70">
            Recent Royal Judgements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {history.map((item) => (
              <div key={item.id} className={`glass-panel rounded-[24px] p-6 flex flex-col justify-between gap-4 border-t-4 ${item.verdict.color}`}>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest">{item.verdict.title}</span>
                  </div>
                  <p className="font-body-lg text-sm italic text-on-surface font-serif">"{item.statement}"</p>
                  <p className="text-xs text-on-surface-variant mt-2">{item.verdict.quote}</p>
                </div>

                <div className="flex justify-between items-end pt-3 border-t border-outline-variant/20">
                  <span className="text-2xl">{item.verdict.emojis}</span>
                  <button
                    onClick={() => alert(`Sharing statement: ${item.statement}`)}
                    className="inst-gradient text-white px-3 py-1.5 rounded-full font-label-sm text-[11px] font-bold hover:opacity-90 transition-opacity flex items-center gap-1 shadow-xs"
                  >
                    <span className="material-symbols-outlined text-xs">share</span> STORY
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="w-full py-6 bg-surface-container-lowest border-t border-outline-variant/20 mt-auto">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter flex justify-between items-center text-xs text-on-surface-variant">
          <span>MAVELI LIE DETECTOR</span>
          <span>© 2026 Heritage meets Digital.</span>
        </div>
      </footer>

    </div>
  );
}

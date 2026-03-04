import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
  Languages, BarChart3, MessageSquare, Hash,
  FileText, ArrowRightLeft, Globe2, AlertCircle,
  Loader2, ChevronDown, Sparkles, Zap
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://indic-smart-text-analyzer-production.up.railway.app';

const languages = [
  { code: 'hi', name: 'Hindi', script: 'Devanagari', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', script: 'Devanagari', flag: '🇮🇳' },
  { code: 'sa', name: 'Sanskrit', script: 'Devanagari', flag: '🕉️' },
  { code: 'ne', name: 'Nepali', script: 'Devanagari', flag: '🇳🇵' },
  { code: 'gom', name: 'Konkani', script: 'Devanagari', flag: '🇮🇳' },
  { code: 'bho', name: 'Bhojpuri', script: 'Devanagari', flag: '🇮🇳' },
  { code: 'mai', name: 'Maithili', script: 'Devanagari', flag: '🇮🇳' },
  { code: 'doi', name: 'Dogri', script: 'Devanagari', flag: '🇮🇳' },
  { code: 'sd', name: 'Sindhi', script: 'Devanagari', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', script: 'Gujarati', flag: '🇮🇳' },
];

const COLORS = ['#38bdf8', '#818cf8', '#c084fc', '#fb7185', '#fbbf24', '#34d399'];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.25, 0.46, 0.45, 0.94] },
});

const Card = ({ children, className = '', delay = 0 }) => (
  <motion.div
    {...fadeUp(delay)}
    whileHover={{ y: -6, transition: { duration: 0.2 } }}
    className={`glass rounded-[2.5rem] ${className}`}
  >
    {children}
  </motion.div>
);

function App() {
  const [text, setText] = useState('');
  const [targetLang, setTargetLang] = useState('hi');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);
  const [transliterated, setTransliterated] = useState('');
  const [translated, setTranslated] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const analyzeText = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const [analysis, translit, transl] = await Promise.all([
        axios.post(`${API_BASE_URL}/analyze`, { text }),
        axios.post(`${API_BASE_URL}/transliterate`, { text, target_lang: targetLang }),
        axios.post(`${API_BASE_URL}/translate`, { text, target_lang: targetLang }),
      ]);
      setResults(analysis.data);
      setTransliterated(translit.data.result);
      setTranslated(transl.data.result);
    } catch (err) {
      setError('Could not reach the backend. Make sure FastAPI is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  const selectedLang = languages.find(l => l.code === targetLang);

  // Build chart data from tokens
  const chartData = results
    ? results.tokens
      .reduce((acc, t) => {
        const e = acc.find(x => x.word === t);
        if (e) e.count++;
        else acc.push({ word: t, count: 1 });
        return acc;
      }, [])
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)
    : [];

  const sentimentColor =
    results?.sentiment?.label === 'Positive' ? 'text-emerald-400' :
      results?.sentiment?.label === 'Negative' ? 'text-rose-400' : 'text-slate-400';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-sky-500/20">
      {/* Ambient background blobs */}
      <div aria-hidden className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-sky-600/10 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-20">

        {/* ── HEADER ── */}
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 px-5 py-2 mb-6 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-sm font-bold tracking-widest uppercase"
          >
            <Zap size={14} /> MILSTA
          </motion.div>
          <h1 className="text-4xl md:text-7xl font-black mb-5 tracking-tighter leading-tight">
            <span className="gradient-text">Multilingual Indian Language</span> <br />
            <span className="text-white">Smart Text Analyzer</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Detect language · analyze sentiment · extract keywords · transliterate &amp; translate — across <span className="text-sky-400 font-semibold">10 Indian languages</span>, in seconds.
          </p>
        </motion.header>

        {/* ── INPUT CARD ── */}
        <motion.div
          {...fadeUp(0.2)}
          className="glass rounded-[2.5rem] p-6 md:p-8 mb-10 shadow-2xl shadow-black/30"
        >
          <div className="flex flex-col md:flex-row gap-6">
            {/* Textarea */}
            <textarea
              className="flex-1 bg-slate-900/40 border border-slate-700/60 rounded-3xl p-6 focus:ring-4 focus:ring-sky-500/15 focus:border-sky-500/50 transition-all outline-none text-xl min-h-[220px] placeholder:text-slate-600 leading-relaxed resize-none"
              placeholder="Paste or type your text here…"
              value={text}
              onChange={e => setText(e.target.value)}
            />

            {/* Controls */}
            <div className="md:w-72 flex flex-col gap-5">
              {/* Language Dropdown */}
              <div>
                <label className="block text-[11px] font-black text-slate-500 uppercase tracking-[0.18em] mb-3 ml-1">
                  Target Language
                </label>
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsDropdownOpen(v => !v)}
                    className="w-full h-14 bg-slate-900 border border-slate-700/60 rounded-2xl px-4 flex items-center justify-between text-white font-bold hover:border-sky-500/50 focus:border-sky-500/50 focus:outline-none transition-all shadow-lg"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xl">{selectedLang.flag}</span>
                      <span className="text-base">{selectedLang.name}</span>
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider hidden sm:block">{selectedLang.script}</span>
                    </span>
                    <motion.span
                      animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ChevronDown size={18} className="text-slate-400" />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        key="dropdown"
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="absolute z-50 top-[calc(100%+8px)] left-0 right-0 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden"
                      >
                        <div className="max-h-60 overflow-y-auto custom-scrollbar">
                          {languages.map(lang => (
                            <button
                              key={lang.code}
                              onClick={() => { setTargetLang(lang.code); setIsDropdownOpen(false); }}
                              className={`w-full px-4 py-3.5 flex items-center justify-between transition-colors ${targetLang === lang.code ? 'bg-sky-500/15' : 'hover:bg-white/5'}`}
                            >
                              <span className="flex items-center gap-3">
                                <span className="text-lg">{lang.flag}</span>
                                <span className={`font-bold text-sm ${targetLang === lang.code ? 'text-sky-400' : 'text-slate-300'}`}>
                                  {lang.name}
                                </span>
                              </span>
                              <span className="text-[9px] text-slate-600 uppercase tracking-widest">{lang.script}</span>
                              {targetLang === lang.code && (
                                <motion.span
                                  layoutId="activeDot"
                                  className="ml-2 w-2 h-2 rounded-full bg-sky-400 flex-shrink-0"
                                  style={{ boxShadow: '0 0 8px #38bdf8' }}
                                />
                              )}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Analyze Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={analyzeText}
                disabled={loading || !text.trim()}
                className="relative flex-1 min-h-[56px] overflow-hidden rounded-[1.6rem] font-black text-xl bg-gradient-to-r from-sky-600 to-indigo-600 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed shadow-xl shadow-sky-900/30 transition-all"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {loading
                    ? <Loader2 size={22} className="animate-spin" />
                    : <Sparkles size={22} />
                  }
                  {loading ? 'Analyzing…' : 'Analyze'}
                </span>
                {/* Shimmer */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
              </motion.button>
            </div>
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 bg-rose-500/15 border border-rose-500/40 text-rose-300 px-5 py-4 rounded-2xl flex items-center gap-3 text-sm font-medium"
              >
                <AlertCircle size={18} className="flex-shrink-0" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── RESULTS ── */}
        <AnimatePresence>
          {results && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 pb-24"
            >

              {/* Row 1: Summary + Language */}
              <div className="grid md:grid-cols-3 gap-6">
                <Card delay={0.1} className="md:col-span-2 p-8 relative overflow-hidden group">
                  <div className="absolute -top-6 -right-6 opacity-5 group-hover:opacity-10 transition-opacity rotate-6 pointer-events-none">
                    <Sparkles size={180} />
                  </div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 bg-sky-500/10 rounded-2xl text-sky-400"><FileText size={22} /></div>
                    <h3 className="text-xl font-black text-white">Executive Summary</h3>
                  </div>
                  <p className="text-slate-300 text-lg leading-relaxed italic">
                    "{results.summary || 'Text too short for a summary.'}"
                  </p>
                </Card>

                <Card delay={0.15} className="p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-indigo-500/10 to-transparent">
                  <div className="w-18 h-18 p-4 bg-indigo-500/15 rounded-3xl text-indigo-400 mb-5 ring-1 ring-white/10">
                    <Languages size={40} />
                  </div>
                  <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1">Detected</p>
                  <p className="text-4xl font-black text-white tracking-tight">{results.language}</p>
                </Card>
              </div>

              {/* Row 2: Sentiment + Keywords */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card delay={0.2} className="p-8 bg-gradient-to-br from-slate-900/80 to-slate-900/40">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-emerald-500/10 rounded-2xl text-emerald-400"><MessageSquare size={22} /></div>
                    <h3 className="text-xl font-black text-white">Emotional Tone</h3>
                  </div>
                  <div className="flex items-center justify-between bg-black/20 p-6 rounded-3xl border border-white/5">
                    <div>
                      <p className={`text-5xl font-black mb-1 tracking-tighter ${sentimentColor}`}>
                        {results.sentiment.label}
                      </p>
                      <p className="text-xs text-slate-500 font-black uppercase tracking-widest">
                        Score: {results.sentiment.score}
                      </p>
                    </div>
                    <div className="relative w-20 h-20 rounded-3xl bg-slate-950 border border-white/10 overflow-hidden flex flex-col items-center justify-center shadow-inner">
                      <p className="text-2xl font-black text-white z-10">{Math.abs(results.sentiment.score * 100).toFixed(0)}%</p>
                      <p className="text-[9px] text-slate-500 uppercase z-10">match</p>
                      <div
                        className="absolute bottom-0 left-0 w-full bg-emerald-500/15 transition-all duration-700"
                        style={{ height: `${Math.min(100, Math.abs(results.sentiment.score * 100))}%` }}
                      />
                    </div>
                  </div>
                </Card>

                <Card delay={0.25} className="p-8 bg-gradient-to-br from-slate-900/80 to-slate-900/40">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-amber-500/10 rounded-2xl text-amber-400"><Hash size={22} /></div>
                    <h3 className="text-xl font-black text-white">Semantic DNA</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {results.keywords.map((kw, i) => (
                      <motion.span
                        key={i}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-amber-500/10 text-amber-300 border border-amber-500/20 px-4 py-2 rounded-2xl text-sm font-black cursor-pointer select-none"
                      >
                        #{kw}
                      </motion.span>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Row 3: Chart */}
              <Card delay={0.3} className="p-8 bg-gradient-to-b from-slate-900/80 to-slate-900/40">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2.5 bg-purple-500/10 rounded-2xl text-purple-400"><BarChart3 size={22} /></div>
                  <h3 className="text-xl font-black text-white">Vocabulary Analytics</h3>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 0, right: 8, left: -16, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="word" stroke="#334155" tick={{ fill: '#64748b', fontSize: 13, fontWeight: 700 }} axisLine={false} tickLine={false} />
                      <YAxis stroke="#334155" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        cursor={{ fill: 'rgba(255,255,255,0.02)', radius: 12 }}
                        contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, color: '#fff', padding: '12px 18px', boxShadow: '0 25px 50px rgba(0,0,0,0.6)' }}
                      />
                      <Bar dataKey="count" radius={[10, 10, 0, 0]} barSize={44}>
                        {chartData.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} fillOpacity={0.9} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Row 4: Transliteration + Translation */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card delay={0.35} className="p-8 border-t-[6px] border-t-sky-500 bg-sky-500/5">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-sky-500/10 rounded-2xl text-sky-400"><ArrowRightLeft size={24} /></div>
                    <h3 className="text-xl font-black text-white">Transliteration</h3>
                  </div>
                  <div className="bg-black/20 p-6 rounded-3xl border border-white/5 min-h-[100px] flex items-center">
                    <p className="text-3xl font-black text-white break-words leading-snug">{transliterated || <span className="text-slate-600 text-xl">—</span>}</p>
                  </div>
                  <p className="mt-4 text-[10px] text-slate-600 font-black uppercase tracking-[0.2em]">Script · phonetic match</p>
                </Card>

                <Card delay={0.4} className="p-8 border-t-[6px] border-t-indigo-500 bg-indigo-500/5">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-indigo-500/10 rounded-2xl text-indigo-400"><Globe2 size={24} /></div>
                    <h3 className="text-xl font-black text-white">Translation</h3>
                  </div>
                  <div className="bg-black/20 p-6 rounded-3xl border border-white/5 min-h-[100px] flex items-center">
                    <p className="text-3xl font-black text-white break-words leading-snug">{translated || <span className="text-slate-600 text-xl">—</span>}</p>
                  </div>
                  <p className="mt-4 text-[10px] text-slate-600 font-black uppercase tracking-[0.2em]">Semantic · meaning-based</p>
                </Card>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* ── FOOTER ── */}
        <footer className="text-center text-slate-600 text-sm py-10 border-t border-white/5 mt-8">
          © 2026 Multilingual Indian Language Smart Text Analyzer &nbsp;·&nbsp; React + FastAPI
        </footer>
      </div>
    </div >
  );
}

export default App;

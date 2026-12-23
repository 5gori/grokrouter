'use client';
import { useState } from 'react';
import { Zap, Lock, Gauge, Leaf, ArrowRight } from 'lucide-react';

const models = [
  { id: 'grok-fast', name: 'Grok Fast', cost: 0.8, latency: 180, privacy: 70, energy: 65, best: 'Speed + quality' },
  { id: 'grok-std', name: 'Grok Standard', cost: 1.4, latency: 320, privacy: 75, energy: 55, best: 'Balanced' },
  { id: 'local-small', name: 'Local Small', cost: 0.1, latency: 90, privacy: 98, energy: 85, best: 'Privacy + cost' },
  { id: 'batch', name: 'Batch Queue', cost: 0.3, latency: 2400, privacy: 80, energy: 40, best: 'Lowest cost' },
  { id: 'edge', name: 'Edge Optimized', cost: 0.5, latency: 140, privacy: 90, energy: 75, best: 'Low latency' },
];

export default function Home() {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('balanced');
  const [result, setResult] = useState(null);
  const [routing, setRouting] = useState(false);

  const route = () => {
    if (!task.trim()) return;
    setRouting(true);
    setTimeout(() => {
      let scored = models.map(m => {
        let score = 0;
        if (priority === 'cost') score = (2 - m.cost) * 40 + (100 - m.latency / 30);
        else if (priority === 'speed') score = (300 - m.latency) / 2 + (2 - m.cost) * 10;
        else if (priority === 'privacy') score = m.privacy * 1.2 + (2 - m.cost) * 5;
        else if (priority === 'energy') score = m.energy * 1.1 + (2 - m.cost) * 8;
        else score = (2 - m.cost) * 25 + (300 - m.latency) / 4 + m.privacy * 0.3 + m.energy * 0.2;
        return { ...m, score };
      });
      scored.sort((a, b) => b.score - a.score);
      setResult(scored[0]);
      setRouting(false);
    }, 500);
  };

  return (
    <div className="min-h-screen">
      <nav className="border-b border-white/5 py-4 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="GROKROUTER" className="w-8 h-8" />
          <span className="font-mono text-lg">GROKROUTER</span>
        </div>
        <div className="text-xs text-route-cyan font-mono">COMPUTE ARBITRAGE</div>
      </nav>

      <section className="py-16 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Route every token<br />to the right model.</h1>
        <p className="text-gray-400 max-w-xl mx-auto">Cost. Latency. Privacy. Energy. One decision layer.</p>
      </section>

      <section className="px-6 pb-16 max-w-3xl mx-auto">
        <div className="panel rounded-2xl p-6 md:p-8">
          <textarea value={task} onChange={e => setTask(e.target.value)} placeholder="Describe the task..." className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm h-24 focus:outline-none focus:border-route-cyan/40 mb-4" />
          <div className="flex flex-wrap gap-2 mb-6">
            {[{id:'balanced',label:'Balanced',icon:Gauge},{id:'cost',label:'Lowest Cost',icon:Zap},{id:'speed',label:'Fastest',icon:ArrowRight},{id:'privacy',label:'Max Privacy',icon:Lock},{id:'energy',label:'Low Energy',icon:Leaf}].map(p => (
              <button key={p.id} onClick={() => setPriority(p.id)} className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm ${priority === p.id ? 'bg-route-cyan text-black' : 'bg-white/5 text-gray-400'}`}><p.icon className="w-4 h-4" /> {p.label}</button>
            ))}
          </div>
          <button onClick={route} disabled={routing} className="w-full bg-route-cyan text-black py-3 rounded font-semibold hover:bg-white transition disabled:opacity-50">{routing ? 'Routing...' : 'Route Task'}</button>
          {result && (
            <div className="mt-6 bg-black/40 rounded-xl p-5 border border-route-cyan/20">
              <div className="text-xs text-route-cyan font-mono mb-1">RECOMMENDED</div>
              <div className="text-2xl font-bold mb-2">{result.name}</div>
              <div className="grid grid-cols-2 gap-3 text-sm text-gray-400">
                <div>Cost index: <span className="text-white">{result.cost}</span></div>
                <div>Latency: <span className="text-white">{result.latency}ms</span></div>
                <div>Privacy: <span className="text-white">{result.privacy}</span></div>
                <div>Energy: <span className="text-white">{result.energy}</span></div>
              </div>
              <p className="text-xs text-gray-500 mt-3">{result.best}</p>
            </div>
          )}
        </div>
      </section>

      <section className="px-6 pb-20 max-w-5xl mx-auto">
        <h2 className="text-xl font-semibold mb-6 text-center">Available Routes</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {models.map(m => (
            <div key={m.id} className="panel rounded-xl p-4 text-sm">
              <div className="font-semibold text-route-cyan mb-1">{m.name}</div>
              <div className="text-gray-400">{m.best}</div>
              <div className="mt-2 text-xs text-gray-500">Cost {m.cost} · {m.latency}ms · Priv {m.privacy}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/5 py-8 text-center text-xs text-gray-600">GROKROUTER • Compute-cost arbitrage layer</footer>
    </div>
  );
}

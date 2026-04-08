import { useState, useEffect, useRef, useCallback } from "react";

// ─── THEME ───────────────────────────────────────────────────────────────────
const T = {
  dark: {
    bg: "#06090F",
    surface: "#0C1018",
    card: "#111820",
    cardHover: "#141C26",
    border: "#1A2535",
    borderStrong: "#243347",
    accent: "#00C6FF",
    accent2: "#6C47FF",
    accentMid: "#0090C4",
    gold: "#F5C842",
    goldDim: "#C49E28",
    green: "#00D68F",
    red: "#FF4D6A",
    text: "#E4EEF8",
    textSub: "#5A7A9A",
    textMuted: "#2E4560",
    navBg: "rgba(6,9,15,0.92)",
    glow: "0 0 40px rgba(0,198,255,0.08)",
    glowGold: "0 0 30px rgba(245,200,66,0.15)",
  },
  light: {
    bg: "#EEF3FA",
    surface: "#FFFFFF",
    card: "#F5F9FF",
    cardHover: "#EDF3FC",
    border: "#D5E3F2",
    borderStrong: "#BDCFE6",
    accent: "#007BB8",
    accent2: "#5033CC",
    accentMid: "#005C8A",
    gold: "#B8860B",
    goldDim: "#8A6508",
    green: "#007A52",
    red: "#CC2244",
    text: "#081525",
    textSub: "#4A6880",
    textMuted: "#A5BDD0",
    navBg: "rgba(255,255,255,0.92)",
    glow: "0 4px 24px rgba(0,123,184,0.08)",
    glowGold: "0 4px 20px rgba(184,134,11,0.1)",
  },
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const VESTRA_VALUE = 0.0042;
const CRYPTO_LIST = [
  { id: "bitcoin",   sym: "BTC",  name: "Bitcoin",    color: "#F7931A", price: 67420 },
  { id: "ethereum",  sym: "ETH",  name: "Ethereum",   color: "#627EEA", price: 3540  },
  { id: "solana",    sym: "SOL",  name: "Solana",     color: "#9945FF", price: 185   },
  { id: "cardano",   sym: "ADA",  name: "Cardano",    color: "#0052CC", price: 0.62  },
  { id: "ripple",    sym: "XRP",  name: "XRP",        color: "#346AA9", price: 0.58  },
  { id: "dogecoin",  sym: "DOGE", name: "Dogecoin",   color: "#C2A633", price: 0.17  },
  { id: "polkadot",  sym: "DOT",  name: "Polkadot",   color: "#E6007A", price: 8.9   },
  { id: "chainlink", sym: "LINK", name: "Chainlink",  color: "#2A5ADA", price: 18.4  },
];
const STOCKS_LIST = [
  { sym: "AAPL", name: "Apple Inc.",       price: 228.5,  color: "#888" },
  { sym: "TSLA", name: "Tesla Inc.",       price: 248.9,  color: "#CC3333" },
  { sym: "NVDA", name: "NVIDIA Corp.",     price: 875.3,  color: "#76B900" },
  { sym: "MSFT", name: "Microsoft Corp.",  price: 415.2,  color: "#0078D4" },
  { sym: "GOOGL", name: "Alphabet Inc.",   price: 178.6,  color: "#4285F4" },
  { sym: "AMZN", name: "Amazon.com",       price: 207.4,  color: "#FF9900" },
  { sym: "META", name: "Meta Platforms",   price: 565.8,  color: "#0866FF" },
  { sym: "NFLX", name: "Netflix Inc.",     price: 689.1,  color: "#E50914" },
];
const FOREX_PAIRS = [
  { pair: "EUR/USD", base: "EUR", quote: "USD", rate: 1.0842, change: 0.12  },
  { pair: "GBP/USD", base: "GBP", quote: "USD", rate: 1.2634, change: -0.08 },
  { pair: "USD/JPY", base: "USD", quote: "JPY", rate: 149.82, change: 0.31  },
  { pair: "USD/CHF", base: "USD", quote: "CHF", rate: 0.9012, change: -0.05 },
  { pair: "AUD/USD", base: "AUD", quote: "USD", rate: 0.6542, change: 0.19  },
  { pair: "USD/CAD", base: "USD", quote: "CAD", rate: 1.3621, change: 0.07  },
  { pair: "NZD/USD", base: "NZD", quote: "USD", rate: 0.6012, change: -0.14 },
  { pair: "USD/NGN", base: "USD", quote: "NGN", rate: 1604.5, change: 0.55  },
];
const CHALLENGES = [
  { id: 1, label: "Follow on X (Twitter)",  reward: 500, icon: "𝕏" },
  { id: 2, label: "Follow on Instagram",    reward: 300, icon: "◈" },
  { id: 3, label: "Join Telegram Group",    reward: 400, icon: "✈" },
  { id: 4, label: "Subscribe on YouTube",   reward: 600, icon: "▶" },
];

// ─── UTILS ────────────────────────────────────────────────────────────────────
const fmt = (n, d = 2) => Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtUSD = (n) => n >= 1 ? `$${fmt(n)}` : `$${Number(n).toFixed(6)}`;
const flux = (base, pct = 0.003) => base * (1 + (Math.random() - 0.5) * pct);

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function usePrices(list) {
  const [prices, setPrices] = useState(() =>
    Object.fromEntries(list.map(i => [i.id || i.sym || i.pair, { price: i.price || i.rate, change: i.change || (Math.random() - 0.5) * 4 }]))
  );
  useEffect(() => {
    const id = setInterval(() => {
      setPrices(prev => {
        const next = {};
        for (const key in prev) {
          const p = prev[key];
          const np = flux(p.price, 0.003);
          next[key] = { price: np, change: p.change + ((np - p.price) / p.price) * 100 * 0.08 };
        }
        return next;
      });
    }, 2500);
    return () => clearInterval(id);
  }, []);
  return prices;
}

function useWindowSize() {
  const [s, setS] = useState({ w: typeof window !== "undefined" ? window.innerWidth : 1200 });
  useEffect(() => {
    const h = () => setS({ w: window.innerWidth });
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return s;
}

// ─── MINI SPARKLINE ───────────────────────────────────────────────────────────
function Spark({ positive, color, w = 64, h = 22 }) {
  const pts = useRef(Array.from({ length: 12 }, () => 50 + (Math.random() - 0.5) * 40));
  useEffect(() => {
    const id = setInterval(() => {
      pts.current = [...pts.current.slice(1), 50 + (Math.random() - 0.5) * 40];
    }, 2500);
    return () => clearInterval(id);
  }, []);
  const data = pts.current;
  const min = Math.min(...data), max = Math.max(...data), range = max - min || 1;
  const coords = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <polyline points={coords} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
    </svg>
  );
}

// ─── VESTRA COIN SVG ──────────────────────────────────────────────────────────
function VestraCoin({ size = 48, glow = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ flexShrink: 0, filter: glow ? "drop-shadow(0 0 12px rgba(245,200,66,0.5))" : "none" }}>
      <defs>
        <linearGradient id="vg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5C842" />
          <stop offset="50%" stopColor="#FFE066" />
          <stop offset="100%" stopColor="#C49E28" />
        </linearGradient>
        <linearGradient id="vg2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE880" />
          <stop offset="100%" stopColor="#F5C842" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#vg1)" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="url(#vg2)" strokeWidth="1.5" opacity="0.6" />
      <text x="50" y="62" textAnchor="middle" fontSize="38" fontWeight="900" fontFamily="serif" fill="#6B4E00" opacity="0.9">V</text>
    </svg>
  );
}

// ─── AUTH SCREEN ──────────────────────────────────────────────────────────────
function AuthScreen({ theme, onLogin }) {
  const t = T[theme];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [mode, setMode] = useState("login");
  const [err, setErr] = useState("");

  const submit = () => {
    if (!email || !pass) return setErr("Please fill all fields");
    if (mode === "signup" && !name) return setErr("Name required");
    setErr("");
    onLogin({ name: name || email.split("@")[0], email });
  };

  return (
    <div style={{ minHeight: "100vh", background: t.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 400 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <VestraCoin size={64} glow />
          <div style={{ marginTop: 16, fontSize: 28, fontWeight: 800, color: t.text, letterSpacing: "-0.5px" }}>VESTRA</div>
          <div style={{ fontSize: 12, color: t.textSub, letterSpacing: 3, textTransform: "uppercase", marginTop: 4 }}>Financial Universe</div>
        </div>

        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: "32px 28px", boxShadow: t.glow }}>
          <div style={{ display: "flex", background: t.bg, borderRadius: 12, padding: 4, marginBottom: 28, gap: 4 }}>
            {["login", "signup"].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: "9px", borderRadius: 9, border: "none", cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 13, transition: "all .2s", background: mode === m ? t.surface : "transparent", color: mode === m ? t.text : t.textSub, boxShadow: mode === m ? `0 2px 8px rgba(0,0,0,0.15)` : "none" }}>
                {m === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          {mode === "signup" && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: t.textSub, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>Full Name</div>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" style={{ width: "100%", padding: "12px 14px", background: t.bg, border: `1px solid ${t.border}`, borderRadius: 11, color: t.text, fontFamily: "inherit", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
            </div>
          )}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, color: t.textSub, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>Email</div>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" type="email" style={{ width: "100%", padding: "12px 14px", background: t.bg, border: `1px solid ${t.border}`, borderRadius: 11, color: t.text, fontFamily: "inherit", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
          </div>
          <div style={{ marginBottom: 22 }}>
            <div style={{ fontSize: 11, color: t.textSub, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>Password</div>
            <input value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" type="password" style={{ width: "100%", padding: "12px 14px", background: t.bg, border: `1px solid ${t.border}`, borderRadius: 11, color: t.text, fontFamily: "inherit", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
          </div>

          {err && <div style={{ color: t.red, fontSize: 12, marginBottom: 14, background: `${t.red}15`, padding: "8px 12px", borderRadius: 8 }}>{err}</div>}

          <button onClick={submit} style={{ width: "100%", padding: "14px", background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})`, border: "none", borderRadius: 12, color: "#fff", fontFamily: "inherit", fontWeight: 800, fontSize: 15, cursor: "pointer", letterSpacing: 0.3 }}>
            {mode === "login" ? "Sign In →" : "Create Account →"}
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: t.textMuted }}>Demo mode — any credentials work</div>
      </div>

      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');`}</style>
    </div>
  );
}

// ─── TRADE PANEL ─────────────────────────────────────────────────────────────
function TradePanel({ t, label, price, balanceUSD, heldSym, heldAmt, onTrade }) {
  const [type, setType] = useState("BUY");
  const [qty, setQty] = useState("");
  const [msg, setMsg] = useState(null);
  const total = qty ? Number(qty) * price : 0;

  const go = () => {
    const r = onTrade(type, Number(qty));
    setMsg(r);
    if (r.ok) setQty("");
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div style={{ background: t.card, border: `1px solid ${t.borderStrong}`, borderRadius: 18, padding: "20px 18px", marginTop: 6, boxShadow: t.glow }}>
      <div style={{ fontSize: 12, color: t.textSub, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 14 }}>{label}</div>

      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {["BUY", "SELL"].map(tp => (
          <button key={tp} onClick={() => setType(tp)} style={{ flex: 1, padding: "11px", border: "none", borderRadius: 10, cursor: "pointer", fontFamily: "inherit", fontWeight: 800, fontSize: 13, letterSpacing: 0.5, transition: "all .2s", background: type === tp ? (tp === "BUY" ? t.green : t.red) : t.bg, color: type === tp ? "#fff" : t.textSub }}>
            {tp === "BUY" ? "▲ BUY" : "▼ SELL"}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
        <div style={{ flex: 1, position: "relative" }}>
          <input value={qty} onChange={e => setQty(e.target.value)} type="number" min="0" placeholder={`Qty (${heldSym})`} style={{ width: "100%", padding: "12px 14px", background: t.bg, border: `1px solid ${t.border}`, borderRadius: 10, color: t.text, fontFamily: "inherit", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
        </div>
        <button onClick={go} style={{ padding: "12px 22px", background: type === "BUY" ? t.green : t.red, border: "none", borderRadius: 10, color: "#fff", fontFamily: "inherit", fontWeight: 800, fontSize: 14, cursor: "pointer", flexShrink: 0, letterSpacing: 0.3 }}>
          {type === "BUY" ? "BUY" : "SELL"}
        </button>
      </div>

      <div style={{ display: "flex", gap: 16, fontSize: 12, color: t.textSub, flexWrap: "wrap" }}>
        <span>Price: <strong style={{ color: t.text }}>{fmtUSD(price)}</strong></span>
        {total > 0 && <span>Total: <strong style={{ color: t.text }}>${fmt(total)}</strong></span>}
        <span>USD: <strong style={{ color: t.accent }}>${fmt(balanceUSD)}</strong></span>
        {heldAmt > 0 && <span>Held: <strong style={{ color: t.gold }}>{fmt(heldAmt, 4)} {heldSym}</strong></span>}
      </div>

      {msg && (
        <div style={{ marginTop: 12, padding: "10px 14px", borderRadius: 10, fontSize: 13, fontWeight: 600, background: msg.ok ? `${t.green}18` : `${t.red}18`, color: msg.ok ? t.green : t.red, border: `1px solid ${msg.ok ? t.green : t.red}33` }}>
          {msg.ok ? "✓ " : "✕ "}{msg.text}
        </div>
      )}
    </div>
  );
}

// ─── SECTION: VESTRA ─────────────────────────────────────────────────────────
function VestraSection({ t, wallet, setWallet }) {
  const [tapping, setTapping] = useState(false);
  const [particles, setParticles] = useState([]);
  const [challenges, setChallenges] = useState(CHALLENGES.map(c => ({ ...c, done: false })));
  const coinRef = useRef(null);
  const tapCount = useRef(0);

  const handleTap = useCallback((e) => {
    const rect = coinRef.current?.getBoundingClientRect();
    const cx = e.clientX || e.touches?.[0]?.clientX || 0;
    const cy = e.clientY || e.touches?.[0]?.clientY || 0;
    const x = cx - (rect?.left || 0);
    const y = cy - (rect?.top || 0);
    const id = Date.now() + Math.random();
    const earned = 1 + Math.floor(tapCount.current / 50);
    setParticles(p => [...p, { id, x, y, value: earned }]);
    setTimeout(() => setParticles(p => p.filter(pp => pp.id !== id)), 1000);
    setTapping(true);
    setTimeout(() => setTapping(false), 120);
    tapCount.current += 1;
    setWallet(w => ({ ...w, vestra: (w.vestra || 0) + earned }));
  }, [setWallet]);

  const claimChallenge = (ch) => {
    setChallenges(cs => cs.map(c => c.id === ch.id ? { ...c, done: true } : c));
    setWallet(w => ({ ...w, vestra: (w.vestra || 0) + ch.reward }));
  };

  const vUSD = (wallet.vestra || 0) * VESTRA_VALUE;

  return (
    <div>
      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: 28 }}>
        {[
          { label: "VST Balance",  value: `${fmt(wallet.vestra || 0, 0)} VST`, sub: `≈ $${fmt(vUSD)}`,        col: t.gold },
          { label: "Coin Value",   value: `$${VESTRA_VALUE}`,                   sub: "per VST",                col: t.accent },
          { label: "USD Wallet",   value: `$${fmt(wallet.usd)}`,                sub: "available balance",      col: t.green },
        ].map(s => (
          <div key={s.label} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: "16px 16px", boxShadow: t.glow }}>
            <div style={{ fontSize: 10, color: t.textSub, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 }}>{s.label}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: s.col, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: t.textMuted, marginTop: 6 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Tap zone */}
      <div style={{ background: `linear-gradient(135deg, ${t.card}, ${t.surface})`, border: `1px solid ${t.border}`, borderRadius: 24, padding: "40px 20px", textAlign: "center", marginBottom: 28, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 60%, ${t.gold}08 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ fontSize: 11, color: t.textSub, letterSpacing: 2.5, fontWeight: 700, textTransform: "uppercase", marginBottom: 24 }}>Tap to Earn VST</div>

        <div ref={coinRef} onClick={handleTap} onTouchStart={e => { e.preventDefault(); handleTap(e); }}
          style={{ display: "inline-block", cursor: "pointer", userSelect: "none", WebkitUserSelect: "none", position: "relative", transform: tapping ? "scale(0.90)" : "scale(1)", transition: "transform 0.1s cubic-bezier(0.34,1.56,0.64,1)" }}>
          <VestraCoin size={148} glow />
          {particles.map(p => (
            <div key={p.id} style={{ position: "absolute", left: p.x, top: p.y, color: t.gold, fontWeight: 800, fontSize: 17, pointerEvents: "none", zIndex: 10, transform: "translate(-50%,0)", animation: "floatUp 1s ease-out forwards", whiteSpace: "nowrap" }}>
              +{p.value} VST
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          <div style={{ background: `${t.gold}18`, border: `1px solid ${t.gold}33`, borderRadius: 20, padding: "6px 16px", fontSize: 12, color: t.gold, fontWeight: 700 }}>
            {tapCount.current} taps
          </div>
          <div style={{ background: `${t.accent}18`, border: `1px solid ${t.accent}33`, borderRadius: 20, padding: "6px 16px", fontSize: 12, color: t.accent, fontWeight: 700 }}>
            {1 + Math.floor(tapCount.current / 50)} VST/tap
          </div>
        </div>
        <div style={{ marginTop: 10, fontSize: 12, color: t.textMuted }}>More taps unlock higher rewards per tap</div>
      </div>

      {/* Challenges */}
      <div style={{ fontSize: 11, color: t.textSub, letterSpacing: 2, fontWeight: 700, marginBottom: 14, textTransform: "uppercase" }}>Earn Extra Coins</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {challenges.map(ch => (
          <div key={ch.id} style={{ background: t.card, border: `1px solid ${ch.done ? t.green + "44" : t.border}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14, transition: "all .3s" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: ch.done ? `${t.green}18` : t.bg, border: `1px solid ${ch.done ? t.green + "44" : t.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{ch.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: ch.done ? t.textSub : t.text, fontWeight: 700, fontSize: 14, textDecoration: ch.done ? "line-through" : "none", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ch.label}</div>
              <div style={{ color: t.gold, fontSize: 12, fontWeight: 700, marginTop: 2 }}>+{ch.reward} VST</div>
            </div>
            {ch.done ? (
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: `${t.green}22`, display: "flex", alignItems: "center", justifyContent: "center", color: t.green, fontSize: 16, flexShrink: 0 }}>✓</div>
            ) : (
              <button onClick={() => claimChallenge(ch)} style={{ padding: "9px 16px", background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})`, border: "none", borderRadius: 10, color: "#fff", fontFamily: "inherit", fontWeight: 800, fontSize: 12, cursor: "pointer", flexShrink: 0, letterSpacing: 0.3 }}>CLAIM</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SECTION: INVEST ─────────────────────────────────────────────────────────
function InvestSection({ t, wallet, setWallet, setTrades }) {
  const prices = usePrices(STOCKS_LIST.map(s => ({ ...s, id: s.sym })));
  const [sel, setSel] = useState(null);

  const doTrade = (type, amount) => {
    if (!amount || amount <= 0) return { ok: false, text: "Enter a valid amount" };
    const price = prices[sel.sym]?.price || sel.price;
    const total = amount * price;
    const now = new Date().toLocaleString();
    if (type === "BUY") {
      if (wallet.usd < total) return { ok: false, text: "Insufficient USD balance" };
      setWallet(w => ({ ...w, usd: w.usd - total, stocks: { ...w.stocks, [sel.sym]: (w.stocks?.[sel.sym] || 0) + amount } }));
    } else {
      const held = wallet.stocks?.[sel.sym] || 0;
      if (held < amount) return { ok: false, text: "Insufficient shares" };
      setWallet(w => ({ ...w, usd: w.usd + total, stocks: { ...w.stocks, [sel.sym]: held - amount } }));
    }
    setTrades(ts => [...ts, { type, symbol: sel.sym, amount, price, total, date: now, category: "stock" }]);
    return { ok: true, text: `${type} ${amount} ${sel.sym} @ $${fmt(price)}` };
  };

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12, marginBottom: 20 }}>
        {STOCKS_LIST.map(s => {
          const p = prices[s.sym];
          const price = p?.price || s.price;
          const change = p?.change ?? s.change ?? 0;
          const pos = change >= 0;
          const active = sel?.sym === s.sym;
          const held = wallet.stocks?.[s.sym] || 0;
          return (
            <div key={s.sym} onClick={() => setSel(active ? null : s)} style={{ background: active ? `${s.color}14` : t.card, border: `1px solid ${active ? s.color + "88" : t.border}`, borderRadius: 16, padding: "16px 14px", cursor: "pointer", transition: "all .2s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: t.text }}>{s.sym}</div>
                  <div style={{ fontSize: 10, color: t.textMuted, marginTop: 3 }}>{s.name.split(" ")[0]}</div>
                </div>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color, marginTop: 3 }} />
              </div>
              <Spark positive={pos} color={pos ? t.green : t.red} w={120} h={28} />
              <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: t.text }}>${fmt(price)}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: pos ? t.green : t.red }}>{pos ? "+" : ""}{fmt(change, 2)}%</div>
              </div>
              {held > 0 && <div style={{ fontSize: 10, color: t.gold, marginTop: 4, fontWeight: 700 }}>{fmt(held, 4)} shares</div>}
            </div>
          );
        })}
      </div>
      {sel && <TradePanel t={t} label={`${sel.sym} — ${sel.name}`} price={prices[sel.sym]?.price || sel.price} balanceUSD={wallet.usd} heldSym={sel.sym} heldAmt={wallet.stocks?.[sel.sym] || 0} onTrade={doTrade} />}
    </div>
  );
}

// ─── SECTION: FOREX ──────────────────────────────────────────────────────────
function ForexSection({ t, wallet, setWallet, setTrades }) {
  const prices = usePrices(FOREX_PAIRS.map(p => ({ id: p.pair, price: p.rate, change: p.change })));
  const [sel, setSel] = useState(null);
  const [type, setType] = useState("BUY");
  const [amount, setAmount] = useState("");
  const [leverage, setLeverage] = useState(10);
  const [msg, setMsg] = useState(null);

  const doTrade = () => {
    if (!sel || !amount || Number(amount) <= 0) return;
    const rate = prices[sel.pair]?.price || sel.rate;
    const margin = Number(amount) / leverage;
    const now = new Date().toLocaleString();
    if (wallet.usd < margin) { setMsg({ ok: false, text: "Insufficient margin" }); return; }
    setWallet(w => ({ ...w, usd: w.usd - margin }));
    setTrades(ts => [...ts, { type, symbol: sel.pair, amount: Number(amount), price: rate, total: margin, date: now, category: "forex", leverage }]);
    setMsg({ ok: true, text: `${type} $${amount} on ${sel.pair} @ ${fmt(rate, 4)} (${leverage}x)` });
    setAmount("");
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
        {FOREX_PAIRS.map(fp => {
          const p = prices[fp.pair];
          const rate = p?.price || fp.rate;
          const ch = p?.change ?? fp.change;
          const pos = ch >= 0;
          const active = sel?.pair === fp.pair;
          return (
            <div key={fp.pair} onClick={() => setSel(active ? null : fp)} style={{ background: active ? `${t.accent}10` : t.card, border: `1px solid ${active ? t.accent + "66" : t.border}`, borderRadius: 14, padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all .2s", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: `${t.accent}15`, border: `1px solid ${t.accent}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 800, color: t.accent, flexShrink: 0, lineHeight: 1.3, textAlign: "center", padding: 4 }}>
                  {fp.base}<br/>{fp.quote.slice(0, 3)}
                </div>
                <div>
                  <div style={{ fontWeight: 800, color: t.text, fontSize: 15 }}>{fp.pair}</div>
                  <div style={{ fontSize: 11, color: t.textMuted }}>Forex Pair</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Spark positive={pos} color={pos ? t.green : t.red} w={64} h={22} />
                <div style={{ textAlign: "right", minWidth: 70 }}>
                  <div style={{ fontWeight: 800, color: t.text }}>{fmt(rate, 4)}</div>
                  <div style={{ fontSize: 12, color: pos ? t.green : t.red, fontWeight: 700 }}>{pos ? "+" : ""}{fmt(ch, 2)}%</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {sel && (
        <div style={{ background: t.card, border: `1px solid ${t.borderStrong}`, borderRadius: 18, padding: "20px 18px", boxShadow: t.glow }}>
          <div style={{ fontSize: 12, color: t.textSub, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16 }}>{sel.pair} — Forex Trade</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            {["BUY", "SELL"].map(tp => (
              <button key={tp} onClick={() => setType(tp)} style={{ flex: 1, padding: "11px", border: "none", borderRadius: 10, cursor: "pointer", fontFamily: "inherit", fontWeight: 800, fontSize: 13, transition: "all .2s", background: type === tp ? (tp === "BUY" ? t.green : t.red) : t.bg, color: type === tp ? "#fff" : t.textSub }}>
                {tp === "BUY" ? "▲ LONG" : "▼ SHORT"}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: t.textSub, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Leverage: <span style={{ color: t.accent2 }}>{leverage}×</span></div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {[1, 5, 10, 25, 50, 100].map(lv => (
                <button key={lv} onClick={() => setLeverage(lv)} style={{ flex: "1 1 36px", padding: "8px 4px", border: `1px solid ${leverage === lv ? t.accent2 : t.border}`, borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 11, background: leverage === lv ? t.accent2 : "transparent", color: leverage === lv ? "#fff" : t.textSub, transition: "all .15s" }}>{lv}×</button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <input value={amount} onChange={e => setAmount(e.target.value)} placeholder="Position size (USD)" type="number" min="0" style={{ flex: 1, padding: "12px 14px", background: t.bg, border: `1px solid ${t.border}`, borderRadius: 10, color: t.text, fontFamily: "inherit", fontSize: 14, outline: "none" }} />
            <button onClick={doTrade} style={{ padding: "12px 20px", border: "none", borderRadius: 10, cursor: "pointer", background: type === "BUY" ? t.green : t.red, color: "#fff", fontFamily: "inherit", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>GO</button>
          </div>

          {Number(amount) > 0 && (
            <div style={{ marginTop: 10, fontSize: 12, color: t.textSub, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <span>Margin: <strong style={{ color: t.text }}>${fmt(Number(amount) / leverage)}</strong></span>
              <span>Position: <strong style={{ color: t.text }}>${fmt(Number(amount))}</strong></span>
              <span>USD: <strong style={{ color: t.accent }}>${fmt(wallet.usd)}</strong></span>
            </div>
          )}
          {msg && <div style={{ marginTop: 12, padding: "10px 14px", borderRadius: 10, fontSize: 13, fontWeight: 600, background: msg.ok ? `${t.green}18` : `${t.red}18`, color: msg.ok ? t.green : t.red, border: `1px solid ${msg.ok ? t.green : t.red}33` }}>{msg.ok ? "✓ " : "✕ "}{msg.text}</div>}
        </div>
      )}
    </div>
  );
}

// ─── SECTION: CRYPTO ─────────────────────────────────────────────────────────
function CryptoSection({ t, wallet, setWallet, setTrades }) {
  const prices = usePrices(CRYPTO_LIST);
  const [sel, setSel] = useState(null);

  const doTrade = (type, amount) => {
    if (!amount || amount <= 0) return { ok: false, text: "Enter a valid amount" };
    const price = prices[sel.id]?.price || sel.price;
    const total = amount * price;
    const now = new Date().toLocaleString();
    if (type === "BUY") {
      if (wallet.usd < total) return { ok: false, text: "Insufficient USD balance" };
      setWallet(w => ({ ...w, usd: w.usd - total, crypto: { ...w.crypto, [sel.sym]: (w.crypto?.[sel.sym] || 0) + amount } }));
    } else {
      const held = wallet.crypto?.[sel.sym] || 0;
      if (held < amount) return { ok: false, text: "Insufficient balance" };
      setWallet(w => ({ ...w, usd: w.usd + total, crypto: { ...w.crypto, [sel.sym]: held - amount } }));
    }
    setTrades(ts => [...ts, { type, symbol: sel.sym, amount, price, total, date: now, category: "crypto" }]);
    return { ok: true, text: `${type} ${amount} ${sel.sym} @ ${fmtUSD(price)}` };
  };

  return (
    <div>
      {/* VSTRA banner */}
      <div style={{ background: `linear-gradient(135deg, ${t.card}, ${t.surface})`, border: `1px solid ${t.gold}33`, borderRadius: 18, padding: "18px 18px", marginBottom: 20, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 0% 50%, ${t.gold}06 0%, transparent 60%)`, pointerEvents: "none" }} />
        <VestraCoin size={52} glow />
        <div style={{ flex: 1, minWidth: 100 }}>
          <div style={{ fontSize: 10, color: t.textSub, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>VSTRA · Vestra Coin</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: t.gold }}>${VESTRA_VALUE}</div>
          <div style={{ fontSize: 11, color: t.textMuted, marginTop: 2 }}>Native platform token</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 11, color: t.textSub, marginBottom: 4 }}>Your Balance</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: t.text }}>{fmt(wallet.vestra || 0, 0)} VST</div>
          <div style={{ fontSize: 12, color: t.textMuted }}>${fmt((wallet.vestra || 0) * VESTRA_VALUE)}</div>
        </div>
      </div>

      <div style={{ fontSize: 11, color: t.textSub, letterSpacing: 2, fontWeight: 700, marginBottom: 14, textTransform: "uppercase" }}>Crypto Markets</div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
        {CRYPTO_LIST.map(c => {
          const p = prices[c.id];
          const price = p?.price || c.price;
          const change = p?.change ?? (Math.random() - 0.5) * 4;
          const pos = change >= 0;
          const held = wallet.crypto?.[c.sym] || 0;
          const active = sel?.id === c.id;
          return (
            <div key={c.id} onClick={() => setSel(active ? null : c)} style={{ background: active ? `${c.color}12` : t.card, border: `1px solid ${active ? c.color + "66" : t.border}`, borderRadius: 14, padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all .2s", flexWrap: "wrap", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: "#fff", flexShrink: 0 }}>{c.sym[0]}</div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 800, color: t.text }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: t.textMuted }}>{held > 0 ? `${fmt(held, 4)} held · $${fmt(held * price)}` : c.sym}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Spark positive={pos} color={pos ? t.green : t.red} w={64} h={22} />
                <div style={{ textAlign: "right", minWidth: 70 }}>
                  <div style={{ fontWeight: 800, color: t.text }}>{fmtUSD(price)}</div>
                  <div style={{ fontSize: 12, color: pos ? t.green : t.red, fontWeight: 700 }}>{pos ? "+" : ""}{fmt(change, 2)}%</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {sel && <TradePanel t={t} label={`${sel.name} (${sel.sym})`} price={prices[sel.id]?.price || sel.price} balanceUSD={wallet.usd} heldSym={sel.sym} heldAmt={wallet.crypto?.[sel.sym] || 0} onTrade={doTrade} />}
    </div>
  );
}

// ─── WALLET MODAL ─────────────────────────────────────────────────────────────
function WalletModal({ t, wallet, trades, cryptoPrices, stockPrices, onClose, onFund }) {
  const [tab, setTab] = useState("overview");
  const [fundAmt, setFundAmt] = useState("");

  const cryptoValue = Object.entries(wallet.crypto || {}).reduce((sum, [sym, amt]) => {
    const c = CRYPTO_LIST.find(x => x.sym === sym);
    const price = cryptoPrices?.[c?.id]?.price || c?.price || 0;
    return sum + amt * price;
  }, 0);
  const stockValue = Object.entries(wallet.stocks || {}).reduce((sum, [sym, amt]) => {
    const price = stockPrices?.[sym]?.price || STOCKS_LIST.find(s => s.sym === sym)?.price || 0;
    return sum + amt * price;
  }, 0);
  const vestraValue = (wallet.vestra || 0) * VESTRA_VALUE;
  const totalValue = wallet.usd + cryptoValue + stockValue + vestraValue;

  const doFund = () => {
    const n = Number(fundAmt);
    if (n > 0) { onFund(n); setFundAmt(""); }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "0" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxWidth: 520, background: t.surface, borderRadius: "24px 24px 0 0", padding: "0 0 env(safe-area-inset-bottom)", maxHeight: "85vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {/* Handle */}
        <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 0" }}>
          <div style={{ width: 36, height: 4, background: t.border, borderRadius: 2 }} />
        </div>

        <div style={{ padding: "16px 24px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: t.text }}>Portfolio</div>
            <button onClick={onClose} style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 10, padding: "6px 12px", cursor: "pointer", color: t.textSub, fontFamily: "inherit", fontSize: 13 }}>✕ Close</button>
          </div>

          {/* Net worth */}
          <div style={{ background: `linear-gradient(135deg, ${t.accent}18, ${t.accent2}18)`, border: `1px solid ${t.accent}22`, borderRadius: 16, padding: "20px", textAlign: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: t.textSub, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Total Portfolio Value</div>
            <div style={{ fontSize: 32, fontWeight: 800, color: t.text }}>${fmt(totalValue)}</div>
          </div>

          {/* Allocation bars */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 16 }}>
            {[
              { label: "USD Cash", value: wallet.usd, color: t.green },
              { label: "Crypto", value: cryptoValue, color: t.accent },
              { label: "Stocks", value: stockValue, color: t.accent2 },
              { label: "VST Coins", value: vestraValue, color: t.gold },
            ].map(row => (
              <div key={row.label} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: "12px 14px" }}>
                <div style={{ fontSize: 10, color: t.textSub, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>{row.label}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: row.color }}>${fmt(row.value)}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, background: t.bg, borderRadius: 10, padding: 4, marginBottom: 0 }}>
            {["overview", "fund", "trades"].map(tb => (
              <button key={tb} onClick={() => setTab(tb)} style={{ flex: 1, padding: "8px 4px", border: "none", borderRadius: 7, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 12, background: tab === tb ? t.surface : "transparent", color: tab === tb ? t.text : t.textSub, transition: "all .2s", textTransform: "capitalize" }}>{tb}</button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px 24px" }}>
          {tab === "overview" && (
            <div>
              {Object.entries(wallet.crypto || {}).filter(([, amt]) => amt > 0).map(([sym, amt]) => {
                const c = CRYPTO_LIST.find(x => x.sym === sym);
                const price = cryptoPrices?.[c?.id]?.price || c?.price || 0;
                return <div key={sym} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${t.border}`, fontSize: 13 }}>
                  <span style={{ color: t.textSub }}>{sym}</span>
                  <span style={{ color: t.text, fontWeight: 700 }}>{fmt(amt, 4)} · <span style={{ color: t.accent }}>${fmt(amt * price)}</span></span>
                </div>;
              })}
              {Object.entries(wallet.stocks || {}).filter(([, amt]) => amt > 0).map(([sym, amt]) => {
                const price = stockPrices?.[sym]?.price || STOCKS_LIST.find(s => s.sym === sym)?.price || 0;
                return <div key={sym} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${t.border}`, fontSize: 13 }}>
                  <span style={{ color: t.textSub }}>{sym}</span>
                  <span style={{ color: t.text, fontWeight: 700 }}>{fmt(amt, 4)} sh · <span style={{ color: t.accent2 }}>${fmt(amt * price)}</span></span>
                </div>;
              })}
              {totalValue === wallet.usd && <div style={{ color: t.textMuted, fontSize: 13, textAlign: "center", padding: "20px 0" }}>No open positions yet</div>}
            </div>
          )}
          {tab === "fund" && (
            <div>
              <div style={{ fontSize: 13, color: t.textSub, marginBottom: 14 }}>Add funds to your USD cash balance</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                {[100, 500, 1000, 5000].map(a => (
                  <button key={a} onClick={() => setFundAmt(String(a))} style={{ flex: 1, padding: "10px 4px", border: `1px solid ${fundAmt == a ? t.accent : t.border}`, borderRadius: 9, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 12, background: fundAmt == a ? `${t.accent}15` : "transparent", color: fundAmt == a ? t.accent : t.textSub }}>${a}</button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input value={fundAmt} onChange={e => setFundAmt(e.target.value)} type="number" placeholder="Custom amount" style={{ flex: 1, padding: "12px 14px", background: t.bg, border: `1px solid ${t.border}`, borderRadius: 10, color: t.text, fontFamily: "inherit", fontSize: 14, outline: "none" }} />
                <button onClick={doFund} style={{ padding: "12px 18px", background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})`, border: "none", borderRadius: 10, color: "#fff", fontFamily: "inherit", fontWeight: 800, fontSize: 14, cursor: "pointer" }}>Add</button>
              </div>
            </div>
          )}
          {tab === "trades" && (
            <div>
              {trades.length === 0 && <div style={{ color: t.textMuted, fontSize: 13, textAlign: "center", padding: "20px 0" }}>No trades yet</div>}
              {[...trades].reverse().slice(0, 20).map((tr, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${t.border}` }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: tr.type === "BUY" ? t.green : t.red }}>{tr.type} {tr.symbol}</div>
                    <div style={{ fontSize: 11, color: t.textMuted }}>{tr.date} · {tr.category}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>${fmt(tr.total)}</div>
                    <div style={{ fontSize: 11, color: t.textSub }}>{fmt(tr.amount, 4)} @ ${fmt(tr.price)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── NAV CONFIG ───────────────────────────────────────────────────────────────
const NAV = [
  { id: "vestra", label: "Vestra",  icon: "◈" },
  { id: "invest", label: "Invest",  icon: "▲" },
  { id: "forex",  label: "Forex",   icon: "⇄" },
  { id: "crypto", label: "Crypto",  icon: "◉" },
];

const SECTION_SUBS = {
  vestra: "Earn and manage your Vestra coins",
  invest: "Real-time global stock markets",
  forex:  "Foreign exchange trading desk",
  crypto: "Cryptocurrency markets and portfolio",
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [themeKey, setThemeKey] = useState("dark");
  const [user, setUser] = useState(null);
  const [section, setSection] = useState("vestra");
  const [wallet, setWallet] = useState({ usd: 1000, vestra: 0, crypto: {}, stocks: {} });
  const [trades, setTrades] = useState([]);
  const [showWallet, setShowWallet] = useState(false);

  const { w } = useWindowSize();
  const isDesktop = w >= 768;
  const t = T[themeKey];

  const cryptoPrices = usePrices(CRYPTO_LIST);
  const stockPrices = usePrices(STOCKS_LIST.map(s => ({ ...s, id: s.sym })));

  const sectionMap = {
    vestra: <VestraSection t={t} wallet={wallet} setWallet={setWallet} />,
    invest: <InvestSection t={t} wallet={wallet} setWallet={setWallet} setTrades={setTrades} />,
    forex:  <ForexSection  t={t} wallet={wallet} setWallet={setWallet} setTrades={setTrades} />,
    crypto: <CryptoSection t={t} wallet={wallet} setWallet={setWallet} setTrades={setTrades} />,
  };

  if (!user) return <AuthScreen theme={themeKey} onLogin={setUser} />;

  return (
    <div style={{ minHeight: "100vh", background: t.bg, fontFamily: "'DM Sans', sans-serif", color: t.text, display: "flex", flexDirection: isDesktop ? "row" : "column" }}>

      {/* ── DESKTOP SIDEBAR ── */}
      {isDesktop && (
        <aside style={{ width: 240, flexShrink: 0, background: t.surface, borderRight: `1px solid ${t.border}`, display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh", overflowY: "auto" }}>
          {/* Brand */}
          <div style={{ padding: "28px 22px 22px", borderBottom: `1px solid ${t.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <VestraCoin size={40} glow />
              <div>
                <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: "-0.5px", color: t.text }}>VESTRA</div>
                <div style={{ fontSize: 9, color: t.textSub, letterSpacing: 2, textTransform: "uppercase" }}>Financial Universe</div>
              </div>
            </div>
          </div>

          {/* User pill */}
          <div style={{ padding: "16px 22px", borderBottom: `1px solid ${t.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: "#fff", flexShrink: 0 }}>
                {user.name[0].toUpperCase()}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 800, color: t.text, fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name}</div>
                <div style={{ fontSize: 11, color: t.textMuted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.email}</div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ padding: "16px 14px", flex: 1 }}>
            {NAV.map(item => {
              const active = section === item.id;
              return (
                <button key={item.id} onClick={() => setSection(item.id)} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "12px 14px", borderRadius: 12, border: "none", cursor: "pointer", marginBottom: 4, transition: "all .15s", textAlign: "left", background: active ? `${t.accent}15` : "transparent", color: active ? t.accent : t.textSub, fontFamily: "inherit", fontWeight: 800, fontSize: 14, borderLeft: `3px solid ${active ? t.accent : "transparent"}` }}>
                  <span style={{ fontSize: 16, width: 20, textAlign: "center" }}>{item.icon}</span>
                  {item.label}
                  {active && <div style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: t.accent }} />}
                </button>
              );
            })}
          </nav>

          {/* Bottom controls */}
          <div style={{ padding: "16px 14px", borderTop: `1px solid ${t.border}` }}>
            <button onClick={() => setShowWallet(true)} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "12px 14px", borderRadius: 12, background: `${t.accent}15`, border: `1px solid ${t.accent}33`, cursor: "pointer", marginBottom: 8, fontFamily: "inherit", fontWeight: 800, fontSize: 14, color: t.accent }}>
              <span>◈</span> ${fmt(wallet.usd)}
            </button>
            <button onClick={() => setThemeKey(themeKey === "dark" ? "light" : "dark")} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 14px", borderRadius: 12, background: "transparent", border: `1px solid ${t.border}`, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 13, color: t.textSub }}>
              <span>{themeKey === "dark" ? "☀" : "☽"}</span>
              {themeKey === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </aside>
      )}

      {/* ── MAIN ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

        {/* Mobile header */}
        {!isDesktop && (
          <header style={{ position: "sticky", top: 0, zIndex: 100, background: t.navBg, borderBottom: `1px solid ${t.border}`, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}>
            <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <VestraCoin size={30} glow />
                <div>
                  <div style={{ fontSize: 15, fontWeight: 900, letterSpacing: "-0.3px", color: t.text }}>VESTRA</div>
                  <div style={{ fontSize: 9, color: t.textSub, letterSpacing: 1 }}>Hi, {user.name}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setThemeKey(themeKey === "dark" ? "light" : "dark")} style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 10, padding: 8, cursor: "pointer", color: t.textSub, fontSize: 14, lineHeight: 1 }}>
                  {themeKey === "dark" ? "☀" : "☽"}
                </button>
                <button onClick={() => setShowWallet(true)} style={{ background: `${t.accent}18`, border: `1px solid ${t.accent}44`, borderRadius: 10, padding: "8px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: t.accent, fontWeight: 800, fontSize: 13 }}>${fmt(wallet.usd)}</span>
                </button>
              </div>
            </div>
          </header>
        )}

        {/* Desktop page header */}
        {isDesktop && (
          <div style={{ padding: "28px 40px 22px", borderBottom: `1px solid ${t.border}`, background: t.surface }}>
            <div style={{ fontSize: 24, fontWeight: 900, color: t.text, marginBottom: 4, letterSpacing: "-0.3px" }}>
              {NAV.find(n => n.id === section)?.label}
            </div>
            <div style={{ fontSize: 13, color: t.textSub }}>{SECTION_SUBS[section]}</div>
          </div>
        )}

        {/* Content */}
        <main style={{ flex: 1, overflowY: "auto", padding: isDesktop ? "28px 40px 48px" : "16px 16px 100px", maxWidth: isDesktop ? 920 : "100%" }}>
          {sectionMap[section]}
        </main>

        {/* Mobile bottom nav */}
        {!isDesktop && (
          <nav style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: t.navBg, borderTop: `1px solid ${t.border}`, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", zIndex: 100, display: "flex", paddingBottom: "env(safe-area-inset-bottom)" }}>
            {NAV.map(item => {
              const active = section === item.id;
              return (
                <button key={item.id} onClick={() => setSection(item.id)} style={{ flex: 1, padding: "10px 4px 12px", border: "none", background: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 13, transition: "all .2s", background: active ? `linear-gradient(135deg, ${t.accent}, ${t.accent2})` : "transparent", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: active ? `0 4px 16px ${t.accent}44` : "none", fontSize: 17, color: active ? "#fff" : t.textSub }}>
                    {item.icon}
                  </div>
                  <span style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase", color: active ? t.accent : t.textSub }}>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Wallet modal */}
      {showWallet && (
        <WalletModal t={t} wallet={wallet} trades={trades} cryptoPrices={cryptoPrices} stockPrices={stockPrices} onClose={() => setShowWallet(false)} onFund={amt => setWallet(w => ({ ...w, usd: w.usd + amt }))} />
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow-x: hidden; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 4px; }
        input[type=number]::-webkit-outer-spin-button,
        input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; }
        input::placeholder { color: ${t.textMuted}; }
        button { -webkit-tap-highlight-color: transparent; outline: none; }
        input { outline: none; }
        @keyframes floatUp {
          0%   { opacity: 1; transform: translate(-50%, 0) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -80px) scale(1.25); }
        }
      `}</style>
    </div>
  );
}

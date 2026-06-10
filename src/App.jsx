import { useState, useEffect } from "react";

// ─── JSONBIN CONFIG ────────────────────────────────────────────────────────
const JSONBIN_URL = "https://api.jsonbin.io/v3/b/6a219094f5f4af5e29b89196";
const JSONBIN_KEY = "$2a$10$hGkaouf/1XiHs5I17iuCY.WQo9NXqKR40Yl0tJwaON0rPL.xgjGeO";

const loadFromBin = async () => {
  const r = await fetch(JSONBIN_URL + "/latest", {
    headers: { "X-Master-Key": JSONBIN_KEY }
  });
  const data = await r.json();
  return data.record;
};

const saveToBin = async (ns) => {
  await fetch(JSONBIN_URL, {
    method: "PUT",
    headers: { "Content-Type": "application/json", "X-Master-Key": JSONBIN_KEY },
    body: JSON.stringify(ns)
  });
};

// ─── CONSTANTS ─────────────────────────────────────────────────────────────
const ADMIN_CODE = "ADMIN2026";
const genId = () => Math.random().toString(36).slice(2, 10);

const PRESET_PLAYERS = [
  { name: `Julien`, code: `JUL1043`, mission: `Ta victime doit demander quelque chose à chatgpt (ou n'importe quelle IA) / Your victim must ask an AI a question` },
  { name: `Mathis`, code: `MAT3218`, mission: `Ta victime doit faire un signe coeur avec les mains / Your victim must do a heart sign with their hands` },
  { name: `Léa Picard`, code: `LPC1960`, mission: `Ta victime doit dire 1 défaut sur toi / Your victim must say 1 flaw about you` },
  { name: `Alban`, code: `ALB0133`, mission: `Tu dois faire dire 1 phrase dans une autre langue que anglais ou français à ta victime / Your victim must say a sentence in another language than french or english` },
  { name: `Thomas`, code: `THO8908`, mission: `Ta victime doit te dire qui est son collègue préféré / Your victim must tell you who's their favourite colleague` },
  { name: `Sarah`, code: `SAR3863`, mission: `Ta victime doit t'appeler sur ton téléphone / Your victim must call you on your phone` },
  { name: `Alicia`, code: `ALI7940`, mission: `Ta victime doit te montrer sur une carte sa ville de naissance / Your victim must show you on a map their birth city` },
  { name: `Auristelle`, code: `AUR2654`, mission: `Tu dois faire dire à ta victime la marque de tous les vêtements qu'il/elle porte / You must make your victim say the brand of all the clothes he/she is wearing` },
  { name: `Anouchka`, code: `ANO2351`, mission: `Ta victime doit imiter un chien ou un chat / Your victim must imitate a dog or a cat` },
  { name: `Vanessa`, code: `VAN1615`, mission: `Ta victime doit te montrer une trend TikTok / Your victim must show you a TikTok trend` },
  { name: `Rosalie`, code: `ROS5940`, mission: `Ta victime doit te faire écouter une musique sur son téléphone / Your victim must make you listen to a song on their phone` },
  { name: `Raphaël`, code: `RAP7816`, mission: `Ta victime doit te montrer 3 photos d'un de ses voyages / Your victim must show you 3 travel pictures` },
  { name: `Sam`, code: `SAM1849`, mission: `Tu dois faire le jeu de la barbichette avec ta victime / You have to play the goatee game with your victim` },
  { name: `Dorian`, code: `DOR5931`, mission: `Tu dois faire faire à ta victime 3 tours sur elle-même / Your victim must spin around 3 times` },
  { name: `Mario`, code: `MAR0341`, mission: `Tu dois faire un selfie avec ta victime (juste vous 2) / You have to take a selfie with your victim (just the 2 of you)` },
  { name: `Arnaud`, code: `ARN3164`, mission: `Ta victime doit te montrer la dernière chanson qu'il/elle a écouté sur son téléphone / Your victim must show you the last song they listened to on their phone` },
  { name: `Heidi`, code: `HEI6274`, mission: `Ta victime doit faire une roulade / Your victim must do a forward roll` },
  { name: `Lilya`, code: `LIL7525`, mission: `Ta victime doit te prendre en photo avec ton téléphone / Your victim must take a photo of you with your phone` },
  { name: `Laurie`, code: `LAU5341`, mission: `Tu dois faire chanter ta victime sa chanson préférée pendant au moins 15s / You must make your victim sing their favourite song for at least 15s` },
  { name: `Maguelone`, code: `MAG9283`, mission: `Tu dois faire un bras de fer avec ta victime / You have to arm wrestle with your victim` },
  { name: `Louise Dufon`, code: `LDF2764`, mission: `Ta victime doit dire 2 compliments sur toi / Your victim must give you 2 compliments` },
  { name: `Thibault Guillaume`, code: `TGU8350`, mission: `Ta victime doit te montrer une photo d'un chien ou d'un chat sur son téléphone (si la victime a un animal, ça doit être le sien) / Your victim must show you a dog or cat photo on their phone (if they own a pet, it must be their own)` },
  { name: `Louise Broyer`, code: `LBR3056`, mission: `Ta victime doit chanter un générique de dessin animé / Your victim must sing a cartoon theme song` },
  { name: `Tiphaine`, code: `TIP4139`, mission: `Ta victime doit t'apprendre une phrase dans une langue étrangère / Your victim must teach you a sentence in a foreign language` },
  { name: `Fabienne`, code: `FAB5376`, mission: `Ta victime doit te faire un top 3 de ses destinations voyage préférées / Your victim must tell you their top 3 travel destinations` },
  { name: `Isabelle`, code: `ISA7242`, mission: `Tu dois gagner 3 points au pierre feuille ciseau contre ta victime / You must win 3 points at rock paper scissors against your victim` },
  { name: `Valentine`, code: `VAL3884`, mission: `Ta victime doit faire ou te montrer une pose de yoga ou d'étirement / Your victim must do or show you a yoga or stretching pose` },
  { name: `Roxanne`, code: `ROX9696`, mission: `Tu dois faire deviner ton année de naissance à ta victime / You must make your victim guess your birth year` },
  { name: `Cyril`, code: `CYR5328`, mission: `Ta victime doit te faire un top 3 de ses animaux préférés / Your victim must tell you their top 3 favourite animals` },
];

// ─── DESIGN TOKENS ─────────────────────────────────────────────────────────
const C = {
  bg: "#0a0a12", card: "#13131f", border: "#1f1f35",
  red: "#e53e3e", gold: "#f6a623", green: "#38a169",
  muted: "#718096", text: "#f0f0f5",
};

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  input::placeholder, textarea::placeholder { color: #2d2d4a; }
  button { cursor: pointer; transition: opacity 0.15s, transform 0.1s; }
  button:active { transform: scale(0.97); }
  button:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }
  textarea { resize: vertical; }
`;

const W = {
  maxWidth: 460, margin: "0 auto", padding: "24px 16px",
  background: C.bg, color: C.text,
  fontFamily: "'DM Sans', system-ui, sans-serif", minHeight: "100vh",
};

function Card({ children, style }) {
  return <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 20px", marginBottom: 12, ...style }}>{children}</div>;
}
function Inp({ style, ...props }) {
  return <input style={{ background: "#0d0d1c", border: `1px solid ${C.border}`, borderRadius: 8, padding: "11px 14px", color: C.text, fontSize: 15, width: "100%", outline: "none", fontFamily: "'DM Sans', sans-serif", ...style }} {...props} />;
}
function Btn({ children, variant = "primary", style, ...props }) {
  return <button style={{ width: "100%", padding: "13px 20px", borderRadius: 8, fontSize: 15, fontWeight: 600, background: variant === "primary" ? C.red : "transparent", color: variant === "ghost" ? C.muted : "#fff", border: variant === "ghost" ? `1px solid ${C.border}` : "none", fontFamily: "'DM Sans', sans-serif", letterSpacing: variant === "primary" ? "0.03em" : 0, ...style }} {...props}>{children}</button>;
}
function Label({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 6 }}>{children}</div>;
}
function Tab({ label, active, onClick }) {
  return <button onClick={onClick} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: active ? C.red : C.card, color: active ? "#fff" : C.muted, fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{label}</button>;
}
function Title({ children, size = 28, style }) {
  return <div style={{ fontFamily: "Oswald, sans-serif", fontSize: size, letterSpacing: "0.05em", ...style }}>{children}</div>;
}
function ArrowBtn({ dir, onClick, disabled }) {
  return <button onClick={onClick} disabled={disabled} style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 6, color: disabled ? "#2a2a40" : C.muted, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontFamily: "inherit", padding: 0, flexShrink: 0 }}>{dir === "up" ? "↑" : "↓"}</button>;
}
function formatTime(ts) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ─── APP ───────────────────────────────────────────────────────────────────
export default function App() {
  const [gs, setGs] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");
  const [screen, setScreen] = useState("login");
  const [session, setSession] = useState(null);
  const [code, setCode] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [adminTab, setAdminTab] = useState("players");
  const [apName, setApName] = useState("");
  const [apCode, setApCode] = useState("");
  const [apMission, setApMission] = useState("");
  const [saving, setSaving] = useState(false);
  const [playerTab, setPlayerTab] = useState("mission");
  const [showKillConfirm, setShowKillConfirm] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showEndConfirm, setShowEndConfirm] = useState(false);
  const [killMsg, setKillMsg] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { load(); }, []);

  useEffect(() => {
    if (screen !== "player") return;
    const t = setInterval(loadQ, 15000);
    return () => clearInterval(t);
  }, [screen]);

  const load = async () => {
    try {
      const data = await loadFromBin();
      setGs(data && data.status ? data : { status: "setup", players: [], kills: [] });
    } catch (e) {
      setGs({ status: "setup", players: [], kills: [] });
    }
    setLoading(false);
  };

  const loadQ = async () => {
    try {
      const data = await loadFromBin();
      if (data && data.status) setGs(data);
    } catch {}
  };

  const save = async (ns) => {
    setSaving(true);
    try {
      await saveToBin(ns);
      setGs(ns);
    } catch (e) { setErrMsg("Save error. Try again."); }
    setSaving(false);
  };

  const login = async () => {
    const c = code.trim().toUpperCase();
    setLoginErr("");
    if (!c) { setLoginErr("Please enter your code."); return; }
    setLoading(true);
    try {
      const fresh = await loadFromBin();
      const freshGs = (fresh && fresh.status) ? fresh : gs;
      if (fresh && fresh.status) setGs(fresh);
      if (c === ADMIN_CODE) {
        setLoading(false);
        setSession({ isAdmin: true });
        setScreen("admin");
        return;
      }
      const p = freshGs?.players?.find(x => x.code === c);
      if (!p) {
        setLoading(false);
        setLoginErr("Wrong code — try again!");
        return;
      }
      setLoading(false);
      setSession({ playerId: p.id });
      setScreen("player");
    } catch {
      setLoading(false);
      setLoginErr("Connection error, please try again.");
    }
  };

  const addPlayer = async () => {
    if (!apName.trim() || !apCode.trim() || !apMission.trim()) return;
    const c = apCode.trim().toUpperCase();
    if (gs.players.find(p => p.code === c) || c === ADMIN_CODE) { setErrMsg("This code is already taken."); return; }
    await save({ ...gs, players: [...gs.players, { id: genId(), name: apName.trim(), code: c, mission: apMission.trim(), targetId: null, killCount: 0, isAlive: true }] });
    setApName(""); setApCode(""); setApMission("");
  };

  const removePlayer = (id) => save({ ...gs, players: gs.players.filter(p => p.id !== id) });

  const movePlayer = async (index, dir) => {
    const players = [...gs.players];
    const swap = dir === "up" ? index - 1 : index + 1;
    if (swap < 0 || swap >= players.length) return;
    [players[index], players[swap]] = [players[swap], players[index]];
    await save({ ...gs, players });
  };

  const startGame = async () => {
    if (gs.players.length < 3) return;
    const players = gs.players.map((p, i) => ({ ...p, targetId: gs.players[(i + 1) % gs.players.length].id, killCount: 0, isAlive: true }));
    await save({ status: "active", kills: [], players });
  };

  const declareKill = async () => {
    const me = gs.players.find(p => p.id === session.playerId);
    const victim = gs.players.find(p => p.id === me?.targetId);
    if (!me || !victim) return;
    const players = gs.players.map(p => {
      if (p.id === me.id) return { ...p, targetId: victim.targetId, mission: victim.mission, killCount: p.killCount + 1 };
      if (p.id === victim.id) return { ...p, isAlive: false };
      return p;
    });
    const aliveCount = players.filter(p => p.isAlive).length;
    await save({ ...gs, status: aliveCount <= 1 ? "ended" : "active", players, kills: [...gs.kills, { killerId: me.id, victimId: victim.id, ts: Date.now() }] });
    setShowKillConfirm(false);
    setKillMsg(`${victim.name} eliminated! You have a new target.`);
    setTimeout(() => setKillMsg(""), 5000);
  };

  const endGame = async () => { await save({ ...gs, status: "ended" }); setShowEndConfirm(false); };
  const resetGame = async () => { await save({ status: "setup", players: gs.players.map(p => ({ ...p, targetId: null, killCount: 0, isAlive: true })), kills: [] }); setShowResetConfirm(false); };
  const importPreset = async () => { const players = PRESET_PLAYERS.map(p => ({ ...p, id: genId(), targetId: null, killCount: 0, isAlive: true })); await save({ status: "setup", players, kills: [] }); };
  const refresh = async () => { setRefreshing(true); await loadQ(); setRefreshing(false); };
  const logout = async () => {
    setSession(null);
    setScreen("login");
    setCode("");
    try {
      const fresh = await loadFromBin();
      if (fresh && fresh.status) setGs(fresh);
    } catch {}
  };

  const me = gs?.players.find(p => p.id === session?.playerId);
  const myTarget = gs?.players.find(p => p.id === me?.targetId);
  const board = [...(gs?.players || [])].sort((a, b) => b.killCount - a.killCount || (b.isAlive ? 1 : 0) - (a.isAlive ? 1 : 0));
  const winner = gs?.status === "ended" ? board[0] : null;
  const alive = gs?.players.filter(p => p.isAlive).length ?? 0;

  const ModalOverlay = ({ children }) => (
    <div style={{ position: "fixed", inset: 0, background: "#000000e0", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, zIndex: 100 }}>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: "24px 20px", maxWidth: 360, width: "100%" }}>{children}</div>
    </div>
  );

  if (loading) return (
    <div style={{ ...W, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <style>{GLOBAL_CSS}</style>
      <div style={{ fontFamily: "Oswald, sans-serif", fontSize: 20, color: C.muted, letterSpacing: "0.12em" }}>LOADING...</div>
    </div>
  );

  if (screen === "login") return (
    <div style={W}>
      <style>{GLOBAL_CSS}</style>
      <div style={{ textAlign: "center", paddingTop: 70, paddingBottom: 50 }}>
        <div style={{ fontFamily: "Oswald, sans-serif", fontSize: 72, letterSpacing: "0.08em", lineHeight: 1 }}>KILLER</div>
        <div style={{ fontSize: 11, letterSpacing: "0.2em", color: C.muted, textTransform: "uppercase", marginTop: 10 }}>Dalma Offsite 2026</div>
      </div>
      <Card>
        <Label>Your secret code</Label>
        <Inp type="text" placeholder="e.g. WOLF42" value={code} onChange={e => setCode(e.target.value.toUpperCase())} onKeyDown={e => e.key === "Enter" && login()} autoCapitalize="characters" />
        {loginErr && <div style={{ color: C.red, fontSize: 13, marginTop: 8 }}>{loginErr}</div>}
        <Btn style={{ marginTop: 14 }} onClick={login}>ENTER</Btn>
      </Card>
      <div style={{ textAlign: "center", color: "#2a2a42", fontSize: 12, marginTop: 20 }}>Your code was shared with you before the offsite</div>
    </div>
  );

  if (screen === "admin") return (
    <div style={W}>
      <style>{GLOBAL_CSS}</style>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <Title>ADMIN</Title>
          <div style={{ fontSize: 12, color: C.muted }}>{gs.players.length} players · {gs.status === "setup" ? "⚙ Setup" : gs.status === "active" ? "🔴 Live" : "🏆 Ended"}</div>
        </div>
        <button onClick={logout} style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 8, color: C.muted, padding: "7px 14px", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>Log out</button>
      </div>

      {errMsg && (
        <div style={{ background: "#2d1515", border: `1px solid ${C.red}44`, borderRadius: 8, padding: "10px 14px", color: C.red, fontSize: 13, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {errMsg}<button onClick={() => setErrMsg("")} style={{ background: "none", border: "none", color: C.red, fontSize: 18, fontFamily: "inherit" }}>✕</button>
        </div>
      )}

      <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
        {[["players","Players"],["game","Game"],["kills","Kill log"],["scores","Scores"]].map(([id, label]) => (
          <Tab key={id} label={label} active={adminTab === id} onClick={() => setAdminTab(id)} />
        ))}
      </div>

      {adminTab === "players" && (
        <div>
          {gs.status === "setup" && gs.players.length === 0 && (
            <Card style={{ borderColor: `${C.gold}44` }}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>Import Dalma 2026 roster</div>
              <div style={{ color: C.muted, fontSize: 13, marginBottom: 14, lineHeight: 1.5 }}>Load all 29 players with their codes and missions in one click.</div>
              <Btn onClick={importPreset} disabled={saving} style={{ background: C.gold }}>{saving ? "Loading..." : "⚡ Import players"}</Btn>
            </Card>
          )}
          {gs.status === "setup" && (
            <Card>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Add a player manually</div>
              <div style={{ marginBottom: 10 }}><Label>Full name</Label><Inp value={apName} onChange={e => setApName(e.target.value)} placeholder="Heidi Müller" /></div>
              <div style={{ marginBottom: 10 }}><Label>Secret code (unique)</Label><Inp value={apCode} onChange={e => setApCode(e.target.value.toUpperCase())} placeholder="WOLF42" /></div>
              <div style={{ marginBottom: 14 }}>
                <Label>Mission</Label>
                <textarea value={apMission} onChange={e => setApMission(e.target.value)} placeholder="e.g. Make their target do a forward roll" style={{ width: "100%", height: 76, background: "#0d0d1c", border: `1px solid ${C.border}`, borderRadius: 8, padding: "11px 14px", color: C.text, fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
              </div>
              <Btn onClick={addPlayer} disabled={saving || !apName.trim() || !apCode.trim() || !apMission.trim()}>{saving ? "Saving..." : "+ Add player"}</Btn>
            </Card>
          )}
          {gs.status === "setup" && gs.players.length > 0 && <div style={{ fontSize: 12, color: C.muted, marginBottom: 10 }}>Use ↑↓ to set the kill chain order.</div>}
          {gs.players.map((p, i) => (
            <Card key={p.id} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                {gs.status === "setup" && <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingTop: 2 }}><ArrowBtn dir="up" onClick={() => movePlayer(i, "up")} disabled={i === 0} /><ArrowBtn dir="down" onClick={() => movePlayer(i, "down")} disabled={i === gs.players.length - 1} /></div>}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    {gs.status === "setup" && <span style={{ fontFamily: "Oswald, sans-serif", fontSize: 16, color: C.muted, minWidth: 20 }}>{i + 1}</span>}
                    <span style={{ fontWeight: 600, fontSize: 15 }}>{p.name}</span>
                    {gs.status !== "setup" && <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, fontWeight: 700, background: p.isAlive ? "#16543222" : "#33333322", color: p.isAlive ? C.green : "#4a4a4a" }}>{p.isAlive ? "ALIVE" : "ELIMINATED"}</span>}
                  </div>
                  <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: C.gold }}>{p.code}</div>
                  {gs.status !== "setup"
                    ? <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>Target: <strong style={{ color: C.text }}>{gs.players.find(x => x.id === p.targetId)?.name || "—"}</strong> · {p.killCount} kill{p.killCount !== 1 ? "s" : ""}</div>
                    : <><div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#3a3a5c", marginTop: 4, lineHeight: 1.5 }}>{p.mission}</div>{gs.players.length > 1 && <div style={{ fontSize: 12, color: "#3a3a5c", marginTop: 4 }}>→ will target: <span style={{ color: C.muted }}>{gs.players[(i + 1) % gs.players.length].name}</span></div>}</>
                  }
                </div>
                {gs.status === "setup" && <button onClick={() => removePlayer(p.id)} style={{ background: "none", border: "none", color: "#4a2f2f", fontSize: 20, paddingLeft: 4, fontFamily: "inherit" }}>✕</button>}
              </div>
            </Card>
          ))}
        </div>
      )}

      {adminTab === "game" && (
        <div>
          {gs.status === "setup" && <Card><div style={{ fontWeight: 600, marginBottom: 6 }}>Start the game</div><div style={{ color: C.muted, fontSize: 14, marginBottom: 16 }}>{gs.players.length} players registered. The kill chain follows the order in the Players tab.</div><Btn onClick={startGame} disabled={gs.players.length < 3 || saving}>{gs.players.length < 3 ? `Need at least 3 players (${gs.players.length}/3)` : "START THE GAME 🎯"}</Btn></Card>}
          {gs.status === "active" && <>
            <Card style={{ borderColor: `${C.red}33` }}><Title style={{ color: C.red, marginBottom: 4 }}>GAME IN PROGRESS</Title><div style={{ color: C.muted, fontSize: 14 }}>{alive} player{alive !== 1 ? "s" : ""} alive · {gs.kills.length} kill{gs.kills.length !== 1 ? "s" : ""}</div></Card>
            <Card><Label>Active chain</Label>{gs.players.filter(p => p.isAlive).map(p => (<div key={p.id} style={{ padding: "8px 0", borderBottom: `1px solid ${C.border}`, fontSize: 13, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span><strong style={{ color: C.text }}>{p.name}</strong><span style={{ color: C.muted }}> → </span>{gs.players.find(x => x.id === p.targetId)?.name}</span><span style={{ color: C.gold, fontWeight: 600, marginLeft: 8 }}>{p.killCount}🔫</span></div>))}</Card>
            <Btn variant="ghost" style={{ color: C.red, borderColor: `${C.red}33` }} onClick={() => setShowEndConfirm(true)}>End game manually</Btn>
          </>}
          {gs.status === "ended" && <div><Card style={{ borderColor: `${C.gold}44`, textAlign: "center" }}><div style={{ fontSize: 52, marginBottom: 8 }}>🏆</div><Title size={30} style={{ color: C.gold }}>WINNER</Title><div style={{ fontSize: 22, fontWeight: 600, marginTop: 8 }}>{winner?.name}</div><div style={{ color: C.muted, fontSize: 14, marginTop: 4 }}>{winner?.killCount} kill{winner?.killCount !== 1 ? "s" : ""}</div></Card><Btn variant="ghost" style={{ marginTop: 8 }} onClick={() => setShowResetConfirm(true)}>Reset game</Btn></div>}
        </div>
      )}

      {adminTab === "kills" && (
        <div>
          {gs.kills.length === 0
            ? <div style={{ textAlign: "center", color: C.muted, padding: "40px 0", fontSize: 14 }}>{gs.status === "setup" ? "Game hasn't started yet." : "No kills yet."}</div>
            : [...gs.kills].reverse().map((k, i) => {
                const killer = gs.players.find(p => p.id === k.killerId);
                const victim = gs.players.find(p => p.id === k.victimId);
                return <Card key={i} style={{ marginBottom: 8, padding: "14px 16px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}><div><div style={{ fontSize: 14, fontWeight: 600 }}><span style={{ color: C.red }}>{killer?.name}</span><span style={{ color: C.muted }}> killed </span><span style={{ color: C.text }}>{victim?.name}</span></div><div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#3a3a5c", marginTop: 4 }}>Kill #{gs.kills.length - i} · {formatTime(k.ts)}</div></div><div style={{ fontSize: 22 }}>💀</div></div></Card>;
              })
          }
        </div>
      )}

      {adminTab === "scores" && (
        <div>
          <div style={{ color: C.muted, fontSize: 12, marginBottom: 12 }}>{alive} player{alive !== 1 ? "s" : ""} alive · {gs.kills.length} total kills</div>
          {board.map((p, i) => (
            <Card key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, opacity: p.isAlive ? 1 : 0.5, borderColor: i === 0 && p.killCount > 0 ? `${C.gold}44` : C.border }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, background: i === 0 ? `${C.gold}22` : "#ffffff08", color: i === 0 ? C.gold : C.muted, fontSize: 14 }}>{i + 1}</div>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 600 }}>{p.name}</div><div style={{ fontSize: 12, color: p.isAlive ? C.green : C.muted }}>{p.isAlive ? "Alive" : "Eliminated"}</div></div>
              <div style={{ fontFamily: "Oswald, sans-serif", fontSize: 30, letterSpacing: "0.05em", color: p.killCount > 0 ? C.red : "#1e1e30" }}>{p.killCount}</div>
            </Card>
          ))}
        </div>
      )}

      {showEndConfirm && <ModalOverlay><Title size={24} style={{ color: C.red, marginBottom: 10 }}>End the game?</Title><div style={{ color: C.muted, fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>The winner is whoever has the most kills.</div><Btn onClick={endGame} style={{ marginBottom: 10 }}>YES, END IT</Btn><Btn variant="ghost" onClick={() => setShowEndConfirm(false)}>Cancel</Btn></ModalOverlay>}
      {showResetConfirm && <ModalOverlay><Title size={24} style={{ color: C.red, marginBottom: 10 }}>Reset the game?</Title><div style={{ color: C.muted, fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>Players kept, all kills wiped.</div><Btn onClick={resetGame} style={{ marginBottom: 10 }}>YES, RESET</Btn><Btn variant="ghost" onClick={() => setShowResetConfirm(false)}>Cancel</Btn></ModalOverlay>}
    </div>
  );

  if (screen === "player") return (
    <div style={W}>
      <style>{GLOBAL_CSS}</style>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <Title size={26}>{me?.name}</Title>
          <div style={{ fontSize: 12, fontWeight: 700, color: me?.isAlive ? C.green : C.red }}>
            {me?.isAlive ? "● ALIVE" : "✕ ELIMINATED"}
            {(me?.killCount ?? 0) > 0 && ` · ${me.killCount} kill${me.killCount > 1 ? "s" : ""}`}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={refresh} style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 8, color: C.muted, padding: "7px 13px", fontSize: 17, fontFamily: "inherit" }}>{refreshing ? "…" : "↻"}</button>
          <button onClick={logout} style={{ background: "none", border: `1px solid ${C.border}`, borderRadius: 8, color: C.muted, padding: "7px 14px", fontSize: 13, fontFamily: "inherit" }}>Log out</button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
        <Tab label="🎯 Mission" active={playerTab === "mission"} onClick={() => setPlayerTab("mission")} />
        <Tab label="🏆 Leaderboard" active={playerTab === "leaderboard"} onClick={() => setPlayerTab("leaderboard")} />
      </div>

      {playerTab === "mission" && (
        <div>
          {killMsg && <Card style={{ background: "#0d2d1a", borderColor: `${C.green}44`, marginBottom: 14 }}><div style={{ color: C.green, fontWeight: 600, fontSize: 14 }}>✓ {killMsg}</div></Card>}
          {gs.status === "setup" && <Card style={{ textAlign: "center", padding: "40px 20px" }}><div style={{ fontSize: 40, marginBottom: 12 }}>⏳</div><div style={{ color: C.muted, fontSize: 15, lineHeight: 1.6 }}>The game hasn't started yet.<br />Stay sharp!</div></Card>}
          {gs.status === "active" && me?.isAlive && <>
            <Card style={{ borderColor: `${C.red}44` }}><Label>🎯 Your target</Label><div style={{ fontFamily: "Oswald, sans-serif", fontSize: 46, letterSpacing: "0.04em", lineHeight: 1.1 }}>{myTarget?.name || "—"}</div></Card>
            <Card><Label>📋 Your mission</Label><div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 14, lineHeight: 1.7, background: "#0d0d1c", borderRadius: 8, padding: "13px 14px", border: `1px solid ${C.border}` }}>{me?.mission}</div><div style={{ color: C.muted, fontSize: 12, marginTop: 10, lineHeight: 1.5 }}>Get {myTarget?.name} to do this without them realising, then declare your kill.</div></Card>
            <Btn onClick={() => setShowKillConfirm(true)} style={{ fontSize: 17, padding: 16, letterSpacing: "0.05em", marginTop: 4 }}>💀 DECLARE MY KILL</Btn>
          </>}
          {gs.status === "active" && !me?.isAlive && <Card style={{ textAlign: "center", padding: "40px 20px" }}><div style={{ fontSize: 52, marginBottom: 12 }}>💀</div><div style={{ color: C.red, fontWeight: 700, fontSize: 18, marginBottom: 8 }}>You've been eliminated.</div><div style={{ color: C.muted, fontSize: 14, lineHeight: 1.6 }}>Follow the leaderboard to see who wins!</div></Card>}
          {gs.status === "ended" && <Card style={{ borderColor: `${C.gold}44`, textAlign: "center", padding: "36px 20px" }}><div style={{ fontSize: 52, marginBottom: 10 }}>🏆</div><Title size={30} style={{ color: C.gold }}>GAME OVER!</Title><div style={{ fontSize: 22, fontWeight: 600, marginTop: 10 }}>{winner?.name} wins</div><div style={{ color: C.muted, fontSize: 14, marginTop: 4 }}>{winner?.killCount} kill{winner?.killCount !== 1 ? "s" : ""}</div></Card>}
        </div>
      )}

      {playerTab === "leaderboard" && (
        <div>
          <div style={{ color: C.muted, fontSize: 12, marginBottom: 14 }}>{alive} player{alive !== 1 ? "s" : ""} alive · {gs.kills.length} kills</div>
          {board.map((p, i) => (
            <Card key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, opacity: p.isAlive ? 1 : 0.5, borderColor: i === 0 && p.killCount > 0 ? `${C.gold}55` : C.border, background: p.id === session?.playerId ? "#171730" : C.card }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, background: i === 0 ? `${C.gold}22` : "#ffffff06", color: i === 0 ? C.gold : C.muted, fontSize: 14 }}>{i + 1}</div>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 15 }}>{p.name}{p.id === session?.playerId && <span style={{ color: C.muted, fontSize: 12, fontWeight: 400 }}> (you)</span>}</div><div style={{ fontSize: 12, color: p.isAlive ? C.green : C.muted }}>{p.isAlive ? "Alive" : "Eliminated"}</div></div>
              <div style={{ fontFamily: "Oswald, sans-serif", fontSize: 30, letterSpacing: "0.05em", color: p.killCount > 0 ? C.red : "#1e1e30" }}>{p.killCount}</div>
            </Card>
          ))}
        </div>
      )}

      {showKillConfirm && <ModalOverlay><Title size={26} style={{ color: C.red, marginBottom: 10 }}>CONFIRM YOUR KILL?</Title><div style={{ color: C.muted, fontSize: 14, marginBottom: 20, lineHeight: 1.65 }}>You confirm that <strong style={{ color: C.text }}>{myTarget?.name}</strong> completed your mission without suspecting a thing?<br /><br /><span style={{ color: `${C.red}bb` }}>⚠ This cannot be undone.</span></div><Btn onClick={declareKill} style={{ marginBottom: 10 }} disabled={saving}>{saving ? "..." : "YES, CONFIRM"}</Btn><Btn variant="ghost" onClick={() => setShowKillConfirm(false)}>Cancel</Btn></ModalOverlay>}
    </div>
  );

  return null;
}

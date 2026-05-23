import { useState, useEffect } from "react";

const FontLink = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&family=Syne:wght@400;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);
  return null;
};

const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #0d0f0e; --surface: #141714; --card: #1a1d1a; --border: #2a2e2a;
    --accent: #c8f060; --accent2: #f0a030; --accent3: #60c8f0; --danger: #f06060;
    --text: #e8ece8; --muted: #7a8a7a;
    --font-head: 'Bebas Neue', sans-serif;
    --font-ui: 'Syne', sans-serif;
    --font-mono: 'DM Mono', monospace;
  }
  html, body, #root { height: 100%; }
  body { background: var(--bg); color: var(--text); font-family: var(--font-ui); -webkit-font-smoothing: antialiased; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
  input, select, textarea {
    font-family: var(--font-ui); background: var(--surface); color: var(--text);
    border: 1px solid var(--border); border-radius: 6px; padding: 10px 14px;
    font-size: 14px; outline: none; transition: border-color .2s; width: 100%;
  }
  input:focus, select:focus, textarea:focus { border-color: var(--accent); }
  button { cursor: pointer; font-family: var(--font-ui); border: none; outline: none; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
  .fade-up { animation: fadeUp .4s ease both; }
  .s1{animation-delay:.05s} .s2{animation-delay:.10s} .s3{animation-delay:.15s} .s4{animation-delay:.20s} .s5{animation-delay:.25s}
`;

const SEED_INVOICES = [
  { id:"INV-001", project:"Riverside Plaza – Framing",  gc:"Apex Construction", amount:48500, submitted:"2026-04-12", dueDate:"2026-05-12", status:"overdue", days:41, lienDeadline:"2026-06-10", notes:"Pay app #3 submitted via email" },
  { id:"INV-002", project:"Harbor View – Electrical",   gc:"BridgeCo GC",       amount:22100, submitted:"2026-04-28", dueDate:"2026-05-28", status:"pending", days:25, lienDeadline:"2026-06-27", notes:"" },
  { id:"INV-003", project:"Metro Tower – Plumbing",     gc:"Summit Builders",   amount:61800, submitted:"2026-03-05", dueDate:"2026-04-04", status:"paid",    days:30, lienDeadline:null,         notes:"Paid in full 04/18" },
  { id:"INV-004", project:"Oak Hills – HVAC",           gc:"Green Ridge Dev",   amount:15300, submitted:"2026-05-10", dueDate:"2026-06-09", status:"pending", days:13, lienDeadline:"2026-07-08", notes:"Conditional lien waiver sent" },
  { id:"INV-005", project:"Riverside Plaza – Drywall",  gc:"Apex Construction", amount:33200, submitted:"2026-05-01", dueDate:"2026-05-31", status:"pending", days:22, lienDeadline:"2026-06-30", notes:"" },
  { id:"INV-006", project:"Southgate Mall – Steel",     gc:"Ironclad GC",       amount:97000, submitted:"2026-02-14", dueDate:"2026-03-16", status:"overdue", days:68, lienDeadline:"2026-04-14", notes:"Dispute in progress – change order #7" },
  { id:"INV-007", project:"City Hall Reno – Tile",      gc:"BridgeCo GC",       amount:8400,  submitted:"2026-05-15", dueDate:"2026-06-14", status:"pending", days:8,  lienDeadline:"2026-07-13", notes:"" },
];

const SEED_DOCS = [
  { id:"D1", name:"Certificate of Insurance – 2026", type:"COI",     expires:"2026-12-31", status:"valid" },
  { id:"D2", name:"W-9 Form",                        type:"W9",      expires:null,         status:"valid" },
  { id:"D3", name:"Contractor License – CA",         type:"License", expires:"2026-09-30", status:"expiring" },
  { id:"D4", name:"Lien Waiver – Metro Tower",       type:"Lien",    expires:null,         status:"valid" },
  { id:"D5", name:"Bond – Southgate Mall",           type:"Bond",    expires:"2026-07-01", status:"expiring" },
];

const SEED_ACTIVITIES = [
  { id:1, time:"2 hours ago", text:"Reminder sent to Apex Construction for INV-001 ($48,500)" },
  { id:2, time:"Yesterday",   text:"INV-003 marked as paid – $61,800 received from Summit Builders" },
  { id:3, time:"2 days ago",  text:"Lien deadline alert: INV-006 – deadline Apr 14 passed. File immediately." },
  { id:4, time:"3 days ago",  text:"New invoice INV-007 submitted to BridgeCo GC" },
  { id:5, time:"5 days ago",  text:"Document expiry alert: Contractor License expires Sep 30" },
];

const fmt = (n) => "$" + n.toLocaleString();
const sColor = (s) => s==="paid" ? "var(--accent)" : s==="overdue" ? "var(--danger)" : "var(--accent2)";
const sBg    = (s) => s==="paid" ? "#c8f06018"    : s==="overdue" ? "#f0606018"    : "#f0a03018";

function Sidebar({ active, setActive, collapsed, setCollapsed }) {
  const nav = [
    { id:"dashboard", icon:"◈", label:"Dashboard" },
    { id:"invoices",  icon:"◧", label:"Invoices" },
    { id:"cashflow",  icon:"◬", label:"Cash Flow" },
    { id:"documents", icon:"◫", label:"Documents" },
    { id:"alerts",    icon:"◉", label:"Alerts" },
    { id:"settings",  icon:"◎", label:"Settings" },
  ];
  return (
    <aside style={{ width:collapsed?60:220, minHeight:"100vh", background:"var(--surface)", borderRight:"1px solid var(--border)", display:"flex", flexDirection:"column", transition:"width .3s ease", flexShrink:0, zIndex:10 }}>
      <div style={{ padding:collapsed?"24px 0":"24px 20px", borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", gap:10, justifyContent:collapsed?"center":"flex-start" }}>
        <div style={{ width:32, height:32, background:"var(--accent)", borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--font-head)", fontSize:18, color:"#0d0f0e", flexShrink:0, fontWeight:900 }}>S</div>
        {!collapsed && <span style={{ fontFamily:"var(--font-head)", fontSize:22, letterSpacing:2, color:"var(--text)" }}>SUBPAY</span>}
      </div>
      <nav style={{ flex:1, padding:"16px 0" }}>
        {nav.map(item => (
          <button key={item.id} onClick={() => setActive(item.id)} style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:collapsed?"12px 0":"12px 20px", justifyContent:collapsed?"center":"flex-start", background:active===item.id?"var(--card)":"transparent", color:active===item.id?"var(--accent)":"var(--muted)", fontSize:14, fontWeight:active===item.id?700:400, borderLeft:active===item.id?"2px solid var(--accent)":"2px solid transparent", transition:"all .15s" }}>
            <span style={{ fontSize:16 }}>{item.icon}</span>
            {!collapsed && item.label}
          </button>
        ))}
      </nav>
      <button onClick={() => setCollapsed(!collapsed)} style={{ padding:16, background:"transparent", color:"var(--muted)", fontSize:12, display:"flex", alignItems:"center", justifyContent:collapsed?"center":"flex-end", gap:6, borderTop:"1px solid var(--border)" }}>
        {collapsed ? "▶" : "◀ Collapse"}
      </button>
    </aside>
  );
}

function TopBar({ title, subtitle }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);
  return (
    <header style={{ height:64, borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 28px", background:"var(--surface)", flexShrink:0 }}>
      <div>
        <div style={{ fontFamily:"var(--font-head)", fontSize:22, letterSpacing:1.5 }}>{title}</div>
        {subtitle && <div style={{ fontSize:12, color:"var(--muted)", fontFamily:"var(--font-mono)" }}>{subtitle}</div>}
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:20 }}>
        <div style={{ fontFamily:"var(--font-mono)", fontSize:12, color:"var(--muted)" }}>{time.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"})}</div>
        <div style={{ width:34, height:34, borderRadius:"50%", background:"linear-gradient(135deg,var(--accent),var(--accent3))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#0d0f0e" }}>JR</div>
      </div>
    </header>
  );
}

function StatCard({ label, value, sub, accent, cls, icon }) {
  return (
    <div className={`fade-up ${cls}`} style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, padding:"20px 24px", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:accent||"var(--accent)" }} />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={{ fontSize:11, color:"var(--muted)", textTransform:"uppercase", letterSpacing:1.5, fontFamily:"var(--font-mono)", marginBottom:8 }}>{label}</div>
          <div style={{ fontFamily:"var(--font-head)", fontSize:36, letterSpacing:1, color:accent||"var(--accent)", lineHeight:1 }}>{value}</div>
          {sub && <div style={{ fontSize:12, color:"var(--muted)", marginTop:6, fontFamily:"var(--font-mono)" }}>{sub}</div>}
        </div>
        <div style={{ fontSize:28, opacity:.15 }}>{icon}</div>
      </div>
    </div>
  );
}

function Dashboard({ invoices }) {
  const open     = invoices.filter(i => i.status !== "paid");
  const overdue  = invoices.filter(i => i.status === "overdue");
  const pending  = invoices.filter(i => i.status === "pending");
  const totalAR  = open.reduce((s,i) => s+i.amount, 0);
  const overdueAmt = overdue.reduce((s,i) => s+i.amount, 0);
  const pendingAmt = pending.reduce((s,i) => s+i.amount, 0);
  const avgDays  = Math.round(open.reduce((s,i) => s+i.days, 0) / (open.length||1));

  return (
    <div style={{ padding:28, overflowY:"auto", flex:1 }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16, marginBottom:28 }}>
        <StatCard cls="s1" label="Total Receivables" value={fmt(totalAR)}    sub={`${open.length} open invoices`}      accent="var(--accent)"  icon="◈" />
        <StatCard cls="s2" label="Overdue"            value={fmt(overdueAmt)} sub={`${overdue.length} invoices past due`} accent="var(--danger)"  icon="⚠" />
        <StatCard cls="s3" label="Pending"            value={fmt(pendingAmt)} sub={`${pending.length} awaiting payment`}  accent="var(--accent2)" icon="◧" />
        <StatCard cls="s4" label="Avg. Wait Time"     value={`${avgDays}d`}   sub="Industry avg: 56 days"               accent="var(--accent3)" icon="◬" />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:20 }}>
        <div className="fade-up s3" style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, overflow:"hidden" }}>
          <div style={{ padding:"16px 20px", borderBottom:"1px solid var(--border)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ fontFamily:"var(--font-head)", fontSize:18, letterSpacing:1 }}>RECENT INVOICES</span>
            <span style={{ fontSize:11, color:"var(--muted)", fontFamily:"var(--font-mono)" }}>{invoices.length} total</span>
          </div>
          {invoices.slice(0,5).map((inv,i) => (
            <div key={inv.id} style={{ padding:"14px 20px", borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", gap:14, animation:"fadeUp .4s ease both", animationDelay:`${i*.06}s` }}>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:600, marginBottom:2 }}>{inv.project}</div>
                <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"var(--font-mono)" }}>{inv.gc} · {inv.id}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontFamily:"var(--font-mono)", fontSize:14, fontWeight:500 }}>{fmt(inv.amount)}</div>
                <div style={{ fontSize:10, color:"var(--muted)", fontFamily:"var(--font-mono)" }}>{inv.days}d ago</div>
              </div>
              <div style={{ padding:"4px 10px", borderRadius:4, fontSize:10, fontFamily:"var(--font-mono)", background:sBg(inv.status), color:sColor(inv.status), textTransform:"uppercase", letterSpacing:1, minWidth:68, textAlign:"center" }}>{inv.status}</div>
            </div>
          ))}
        </div>

        <div className="fade-up s4" style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, overflow:"hidden" }}>
          <div style={{ padding:"16px 20px", borderBottom:"1px solid var(--border)" }}>
            <span style={{ fontFamily:"var(--font-head)", fontSize:18, letterSpacing:1 }}>ACTIVITY</span>
          </div>
          {SEED_ACTIVITIES.map((a,i) => (
            <div key={a.id} style={{ padding:"14px 20px", borderBottom:"1px solid var(--border)", animation:"fadeUp .4s ease both", animationDelay:`${i*.07}s` }}>
              <div style={{ display:"flex", gap:8, alignItems:"flex-start" }}>
                <div style={{ width:6, height:6, borderRadius:"50%", background:"var(--accent)", marginTop:5, flexShrink:0 }} />
                <div>
                  <div style={{ fontSize:12, lineHeight:1.5 }}>{a.text}</div>
                  <div style={{ fontSize:10, color:"var(--muted)", fontFamily:"var(--font-mono)", marginTop:4 }}>{a.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {overdue.some(i => i.lienDeadline) && (
        <div className="fade-up s5" style={{ marginTop:20, background:"#f0606010", border:"1px solid #f0606040", borderRadius:8, padding:"16px 20px", display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ fontSize:22 }}>⚠</div>
          <div>
            <div style={{ fontWeight:700, color:"var(--danger)", fontSize:13, marginBottom:4 }}>LIEN DEADLINE WARNING</div>
            <div style={{ fontSize:12, color:"var(--muted)" }}>INV-006 (Southgate Mall – $97,000) lien deadline has passed. File mechanic's lien immediately or risk losing your right to collect.</div>
          </div>
          <button onClick={() => alert("Contact your attorney to file a mechanic's lien immediately.")} style={{ marginLeft:"auto", padding:"8px 16px", background:"var(--danger)", color:"#fff", borderRadius:6, fontSize:12, fontWeight:700, flexShrink:0 }}>FILE LIEN →</button>
        </div>
      )}
    </div>
  );
}

function Invoices({ invoices, setInvoices }) {
  const [filter, setFilter]   = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]       = useState({ project:"", gc:"", amount:"", notes:"" });
  const filtered = filter==="all" ? invoices : invoices.filter(i => i.status===filter);

  const addInvoice = () => {
    if (!form.project||!form.gc||!form.amount) return;
    const today = new Date().toISOString().split("T")[0];
    const due   = new Date(Date.now()+30*86400000).toISOString().split("T")[0];
    const lien  = new Date(Date.now()+60*86400000).toISOString().split("T")[0];
    setInvoices([{ id:`INV-00${invoices.length+1}`, project:form.project, gc:form.gc, amount:Number(form.amount), submitted:today, dueDate:due, status:"pending", days:0, lienDeadline:lien, notes:form.notes }, ...invoices]);
    setForm({ project:"", gc:"", amount:"", notes:"" });
    setShowForm(false);
  };

  return (
    <div style={{ padding:28, overflowY:"auto", flex:1 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div style={{ display:"flex", gap:8 }}>
          {["all","pending","overdue","paid"].map(t => (
            <button key={t} onClick={() => setFilter(t)} style={{ padding:"7px 16px", borderRadius:6, fontSize:12, fontWeight:700, textTransform:"uppercase", letterSpacing:1, background:filter===t?"var(--accent)":"var(--card)", color:filter===t?"#0d0f0e":"var(--muted)", border:`1px solid ${filter===t?"var(--accent)":"var(--border)"}`, transition:"all .15s" }}>
              {t}{t!=="all"&&` (${invoices.filter(i=>i.status===t).length})`}
            </button>
          ))}
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{ padding:"9px 20px", background:"var(--accent)", color:"#0d0f0e", borderRadius:6, fontWeight:700, fontSize:13 }}>+ NEW INVOICE</button>
      </div>

      {showForm && (
        <div className="fade-up" style={{ background:"var(--card)", border:"1px solid var(--accent)", borderRadius:8, padding:24, marginBottom:20 }}>
          <div style={{ fontFamily:"var(--font-head)", fontSize:18, letterSpacing:1, marginBottom:16 }}>NEW INVOICE</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            {[["Project Name *","project","text","e.g. Harbor View – HVAC"],["General Contractor *","gc","text","e.g. Apex Construction"],["Amount ($) *","amount","number","e.g. 45000"],["Notes","notes","text","Pay app #, etc."]].map(([lbl,field,type,ph]) => (
              <div key={field}>
                <div style={{ fontSize:11, color:"var(--muted)", marginBottom:6, textTransform:"uppercase", letterSpacing:1 }}>{lbl}</div>
                <input type={type} value={form[field]} onChange={e => setForm({...form,[field]:e.target.value})} placeholder={ph} />
              </div>
            ))}
          </div>
          <div style={{ marginTop:16, display:"flex", gap:10 }}>
            <button onClick={addInvoice} style={{ padding:"10px 24px", background:"var(--accent)", color:"#0d0f0e", borderRadius:6, fontWeight:700, fontSize:13 }}>SUBMIT</button>
            <button onClick={() => setShowForm(false)} style={{ padding:"10px 24px", background:"var(--card)", color:"var(--muted)", borderRadius:6, fontWeight:700, fontSize:13, border:"1px solid var(--border)" }}>CANCEL</button>
          </div>
        </div>
      )}

      <div style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, overflow:"hidden" }}>
        <div style={{ display:"grid", gridTemplateColumns:"100px 1fr 160px 120px 70px 100px 140px", padding:"10px 20px", borderBottom:"1px solid var(--border)", fontSize:10, color:"var(--muted)", textTransform:"uppercase", letterSpacing:1.5, fontFamily:"var(--font-mono)" }}>
          <span>ID</span><span>PROJECT</span><span>GC</span><span>AMOUNT</span><span>DAYS</span><span>STATUS</span><span>ACTION</span>
        </div>
        {filtered.map((inv,i) => (
          <div key={inv.id} style={{ display:"grid", gridTemplateColumns:"100px 1fr 160px 120px 70px 100px 140px", padding:"14px 20px", borderBottom:"1px solid var(--border)", alignItems:"center", animation:"fadeUp .4s ease both", animationDelay:`${i*.05}s` }}
            onMouseEnter={e=>e.currentTarget.style.background="var(--surface)"}
            onMouseLeave={e=>e.currentTarget.style.background="transparent"}
          >
            <span style={{ fontFamily:"var(--font-mono)", fontSize:12, color:"var(--muted)" }}>{inv.id}</span>
            <div>
              <div style={{ fontSize:13, fontWeight:600 }}>{inv.project}</div>
              {inv.notes && <div style={{ fontSize:11, color:"var(--muted)", marginTop:2 }}>{inv.notes}</div>}
            </div>
            <span style={{ fontSize:12, color:"var(--muted)" }}>{inv.gc}</span>
            <span style={{ fontFamily:"var(--font-mono)", fontWeight:600 }}>{fmt(inv.amount)}</span>
            <span style={{ fontFamily:"var(--font-mono)", fontSize:13, color:inv.days>45?"var(--danger)":"var(--text)" }}>{inv.days}d</span>
            <span style={{ display:"inline-block", padding:"4px 10px", borderRadius:4, fontSize:10, fontFamily:"var(--font-mono)", background:sBg(inv.status), color:sColor(inv.status), textTransform:"uppercase", letterSpacing:1 }}>{inv.status}</span>
            <div style={{ display:"flex", gap:6 }}>
              {inv.status!=="paid" && <button onClick={() => alert(`📧 Reminder sent to ${inv.gc} for ${inv.id}`)} style={{ padding:"5px 10px", background:"var(--surface)", color:"var(--accent)", borderRadius:4, fontSize:11, fontWeight:700, border:"1px solid var(--border)" }}>REMIND</button>}
              {inv.lienDeadline && <div style={{ padding:"4px 8px", background:"#f0606015", color:"var(--danger)", borderRadius:4, fontSize:10, fontFamily:"var(--font-mono)", border:"1px solid #f0606030" }}>LIEN</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CashFlow({ invoices }) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun"];
  const expected = [42000,68000,61800,95000,124000,181000];
  const received = [38000,55000,61800,48500,0,0];
  const maxVal   = Math.max(...expected);
  const gcData   = [
    { gc:"Apex Construction", amount:81700, count:2, color:"var(--danger)" },
    { gc:"Ironclad GC",       amount:97000, count:1, color:"var(--danger)" },
    { gc:"BridgeCo GC",       amount:30500, count:2, color:"var(--accent2)" },
    { gc:"Green Ridge Dev",   amount:15300, count:1, color:"var(--accent2)" },
    { gc:"Summit Builders",   amount:0,     count:1, color:"var(--accent)" },
  ];

  return (
    <div style={{ padding:28, overflowY:"auto", flex:1 }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16, marginBottom:28 }}>
        <StatCard cls="s1" label="30-Day Forecast"     value={fmt(124000)} sub="Based on current invoices"  accent="var(--accent3)" icon="◬" />
        <StatCard cls="s2" label="Outstanding > 60d"   value={fmt(97000)}  sub="1 invoice – lien risk"      accent="var(--danger)"  icon="⚠" />
        <StatCard cls="s3" label="Early Pay Available"  value={fmt(83600)}  sub="~1.5% fee via financing"    accent="var(--accent)"  icon="◈" />
      </div>

      <div className="fade-up s3" style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, padding:24, marginBottom:20 }}>
        <div style={{ fontFamily:"var(--font-head)", fontSize:18, letterSpacing:1, marginBottom:20 }}>MONTHLY CASH FLOW — 2026</div>
        <div style={{ display:"flex", gap:4, alignItems:"flex-end", height:160 }}>
          {months.map((m,i) => (
            <div key={m} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
              <div style={{ display:"flex", gap:3, alignItems:"flex-end", width:"100%" }}>
                <div style={{ flex:1, height:Math.round((expected[i]/maxVal)*130), background:"var(--accent3)", opacity:0.4, borderRadius:"3px 3px 0 0" }} />
                <div style={{ flex:1, height:Math.round((received[i]/maxVal)*130), background:received[i]>0?"var(--accent)":"var(--border)", borderRadius:"3px 3px 0 0" }} />
              </div>
              <div style={{ fontSize:10, color:"var(--muted)", fontFamily:"var(--font-mono)" }}>{m}</div>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", gap:16, marginTop:12, paddingTop:12, borderTop:"1px solid var(--border)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"var(--muted)" }}><div style={{ width:10, height:10, background:"var(--accent3)", opacity:0.5, borderRadius:2 }} /> Expected</div>
          <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"var(--muted)" }}><div style={{ width:10, height:10, background:"var(--accent)", borderRadius:2 }} /> Received</div>
        </div>
      </div>

      <div className="fade-up s4" style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, padding:24 }}>
        <div style={{ fontFamily:"var(--font-head)", fontSize:18, letterSpacing:1, marginBottom:16 }}>RECEIVABLES BY GENERAL CONTRACTOR</div>
        {gcData.map((row,i) => (
          <div key={row.gc} style={{ display:"flex", alignItems:"center", gap:14, padding:"12px 0", borderBottom:"1px solid var(--border)", animation:"fadeUp .4s ease both", animationDelay:`${i*.06}s` }}>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>{row.gc}</div>
              <div style={{ height:4, background:"var(--border)", borderRadius:2 }}>
                <div style={{ height:4, background:row.color, borderRadius:2, width:`${Math.round((row.amount/97000)*100)}%` }} />
              </div>
            </div>
            <div style={{ textAlign:"right", minWidth:100 }}>
              <div style={{ fontFamily:"var(--font-mono)", fontSize:14, fontWeight:600, color:row.color }}>{fmt(row.amount)}</div>
              <div style={{ fontSize:10, color:"var(--muted)", fontFamily:"var(--font-mono)" }}>{row.count} invoice{row.count!==1?"s":""}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Documents() {
  const [docs, setDocs]       = useState(SEED_DOCS);
  const [uploading, setUploading] = useState(false);
  const dColor = (s) => s==="valid" ? "var(--accent)" : s==="expiring" ? "var(--accent2)" : "var(--danger)";
  const dBg    = (s) => s==="valid" ? "#c8f06015"    : s==="expiring" ? "#f0a03015"      : "#f0606015";

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setDocs(d => [...d, { id:`D${d.length+1}`, name:"New Certificate of Insurance", type:"COI", expires:"2027-12-31", status:"valid" }]);
      setUploading(false);
    }, 1500);
  };

  return (
    <div style={{ padding:28, overflowY:"auto", flex:1 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div style={{ fontSize:13, color:"var(--muted)" }}>Store W-9s, COIs, licenses, lien waivers — all in one place</div>
        <button onClick={handleUpload} style={{ padding:"9px 20px", background:uploading?"var(--border)":"var(--accent)", color:uploading?"var(--muted)":"#0d0f0e", borderRadius:6, fontWeight:700, fontSize:13 }}>
          {uploading ? "UPLOADING…" : "+ UPLOAD DOCUMENT"}
        </button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16 }}>
        {docs.map((doc,i) => (
          <div key={doc.id} className="fade-up" style={{ background:"var(--card)", border:`1px solid ${doc.status!=="valid"?dColor(doc.status)+"50":"var(--border)"}`, borderRadius:8, padding:20, animationDelay:`${i*.07}s` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
              <div style={{ padding:"3px 10px", background:"var(--surface)", borderRadius:4, fontSize:10, fontFamily:"var(--font-mono)", color:"var(--muted)", border:"1px solid var(--border)" }}>{doc.type}</div>
              <div style={{ padding:"3px 10px", background:dBg(doc.status), borderRadius:4, fontSize:10, fontFamily:"var(--font-mono)", color:dColor(doc.status), textTransform:"uppercase", letterSpacing:1 }}>{doc.status}</div>
            </div>
            <div style={{ fontSize:14, fontWeight:600, marginBottom:6 }}>{doc.name}</div>
            {doc.expires && <div style={{ fontSize:11, color:"var(--muted)", fontFamily:"var(--font-mono)" }}>Expires: {doc.expires}</div>}
            <div style={{ display:"flex", gap:8, marginTop:14 }}>
              <button onClick={() => alert(`Viewing: ${doc.name}`)} style={{ flex:1, padding:"7px 0", background:"var(--surface)", color:"var(--text)", borderRadius:4, fontSize:11, fontWeight:600, border:"1px solid var(--border)" }}>VIEW</button>
              <button onClick={() => alert(`Replace: ${doc.name}`)} style={{ flex:1, padding:"7px 0", background:"var(--surface)", color:"var(--muted)", borderRadius:4, fontSize:11, fontWeight:600, border:"1px solid var(--border)" }}>REPLACE</button>
            </div>
          </div>
        ))}
        <div style={{ border:"2px dashed var(--border)", borderRadius:8, padding:20, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:140, color:"var(--muted)", cursor:"pointer" }}
          onClick={handleUpload}
          onMouseEnter={e=>e.currentTarget.style.borderColor="var(--accent)"}
          onMouseLeave={e=>e.currentTarget.style.borderColor="var(--border)"}
        >
          <div style={{ fontSize:28, marginBottom:8, opacity:0.4 }}>+</div>
          <div style={{ fontSize:12 }}>Drop file or click to upload</div>
        </div>
      </div>
    </div>
  );
}

function Alerts() {
  const alerts = [
    { id:1, type:"lien",    sev:"critical", title:"Lien Deadline PASSED",        body:"INV-006 – Southgate Mall ($97,000). Your mechanic's lien filing window has expired. Contact an attorney immediately.", time:"5 days ago" },
    { id:2, type:"payment", sev:"high",     title:"Payment 41 Days Overdue",     body:"INV-001 – Riverside Plaza ($48,500) from Apex Construction. 3 reminders sent with no response.", time:"Today" },
    { id:3, type:"doc",     sev:"medium",   title:"License Expiring in 130 Days",body:"Contractor License – CA expires Sep 30, 2026. Begin renewal process now to avoid work stoppages.", time:"3 days ago" },
    { id:4, type:"doc",     sev:"medium",   title:"Bond Expiring in 39 Days",    body:"Performance Bond for Southgate Mall expires Jul 1, 2026. Contact your bonding agent for renewal.", time:"1 week ago" },
    { id:5, type:"payment", sev:"low",      title:"Payment Due in 7 Days",       body:"INV-002 – Harbor View Electrical ($22,100) from BridgeCo GC. Due May 28.", time:"Just now" },
  ];
  const sc = (s) => s==="critical"?"var(--danger)":s==="high"?"#f0701a":s==="medium"?"var(--accent2)":"var(--accent3)";
  const sb = (s) => s==="critical"?"#f0606012":s==="high"?"#f0701a12":s==="medium"?"#f0a03012":"#60c8f012";

  return (
    <div style={{ padding:28, overflowY:"auto", flex:1 }}>
      <div style={{ fontSize:13, color:"var(--muted)", marginBottom:20 }}>SubPay monitors your invoices, documents & lien deadlines 24/7</div>
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {alerts.map((a,i) => (
          <div key={a.id} className="fade-up" style={{ background:sb(a.sev), border:`1px solid ${sc(a.sev)}40`, borderLeft:`4px solid ${sc(a.sev)}`, borderRadius:8, padding:"18px 20px", display:"flex", gap:16, alignItems:"flex-start", animationDelay:`${i*.08}s` }}>
            <div style={{ fontSize:18, marginTop:2 }}>{a.type==="lien"?"⚖":a.type==="payment"?"◈":"◫"}</div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                <div style={{ fontWeight:700, fontSize:14, color:sc(a.sev) }}>{a.title}</div>
                <div style={{ fontSize:10, color:"var(--muted)", fontFamily:"var(--font-mono)", flexShrink:0, marginLeft:12 }}>{a.time}</div>
              </div>
              <div style={{ fontSize:13, color:"var(--muted)", lineHeight:1.5 }}>{a.body}</div>
            </div>
            <button onClick={() => alert(`Taking action on: ${a.title}`)} style={{ padding:"6px 14px", background:"var(--surface)", color:sc(a.sev), borderRadius:4, fontSize:11, fontWeight:700, border:`1px solid ${sc(a.sev)}40`, flexShrink:0, alignSelf:"center" }}>ACT</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Settings() {
  const [saved, setSaved] = useState(false);
  const [s, setS] = useState({ company:"Rodriguez Mechanical LLC", email:"james@rodriguezmc.com", phone:"(559) 441-2200", state:"California", lienReminder:true, paymentReminder:true, docExpiry:true, reminderDays:"7" });
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const Toggle = ({ label, field }) => (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 0", borderBottom:"1px solid var(--border)" }}>
      <span style={{ fontSize:13 }}>{label}</span>
      <div onClick={() => setS({...s,[field]:!s[field]})} style={{ width:40, height:22, background:s[field]?"var(--accent)":"var(--border)", borderRadius:11, cursor:"pointer", position:"relative", transition:"background .2s" }}>
        <div style={{ width:16, height:16, background:"#fff", borderRadius:"50%", position:"absolute", top:3, left:s[field]?21:3, transition:"left .2s" }} />
      </div>
    </div>
  );

  return (
    <div style={{ padding:28, overflowY:"auto", flex:1 }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, maxWidth:800 }}>
        <div className="fade-up s1" style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, padding:24 }}>
          <div style={{ fontFamily:"var(--font-head)", fontSize:18, letterSpacing:1, marginBottom:20 }}>COMPANY PROFILE</div>
          {[["Company Name","company","text"],["Email","email","email"],["Phone","phone","tel"]].map(([lbl,field,type]) => (
            <div key={field} style={{ marginBottom:16 }}>
              <div style={{ fontSize:11, color:"var(--muted)", marginBottom:6, textTransform:"uppercase", letterSpacing:1 }}>{lbl}</div>
              <input type={type} value={s[field]} onChange={e => setS({...s,[field]:e.target.value})} />
            </div>
          ))}
          <div>
            <div style={{ fontSize:11, color:"var(--muted)", marginBottom:6, textTransform:"uppercase", letterSpacing:1 }}>State (for lien laws)</div>
            <select value={s.state} onChange={e => setS({...s,state:e.target.value})}>
              {["California","Texas","Florida","New York","Arizona","Nevada","Oregon","Washington"].map(st => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>
        </div>

        <div className="fade-up s2" style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, padding:24 }}>
          <div style={{ fontFamily:"var(--font-head)", fontSize:18, letterSpacing:1, marginBottom:20 }}>NOTIFICATIONS</div>
          <Toggle label="Lien deadline alerts"      field="lienReminder" />
          <Toggle label="Payment overdue reminders" field="paymentReminder" />
          <Toggle label="Document expiry alerts"    field="docExpiry" />
          <div style={{ paddingTop:16 }}>
            <div style={{ fontSize:11, color:"var(--muted)", marginBottom:6, textTransform:"uppercase", letterSpacing:1 }}>Remind X days before deadline</div>
            <input type="number" value={s.reminderDays} onChange={e => setS({...s,reminderDays:e.target.value})} />
          </div>
        </div>

        <div className="fade-up s3" style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, padding:24, gridColumn:"span 2" }}>
          <div style={{ fontFamily:"var(--font-head)", fontSize:18, letterSpacing:1, marginBottom:16 }}>PLAN</div>
          <div style={{ display:"flex", gap:16 }}>
            {[{name:"STARTER",price:"$79",subs:"10 subcontractors",current:false},{name:"PROFESSIONAL",price:"$149",subs:"30 subcontractors",current:true},{name:"BUSINESS",price:"$249",subs:"Unlimited + API",current:false}].map(plan => (
              <div key={plan.name} style={{ flex:1, padding:20, border:`2px solid ${plan.current?"var(--accent)":"var(--border)"}`, borderRadius:8, background:plan.current?"#c8f06008":"transparent" }}>
                <div style={{ fontFamily:"var(--font-head)", fontSize:18, letterSpacing:1, color:plan.current?"var(--accent)":"var(--text)" }}>{plan.name}</div>
                <div style={{ fontFamily:"var(--font-head)", fontSize:32, marginTop:4 }}>{plan.price}<span style={{ fontSize:14, fontFamily:"var(--font-ui)", color:"var(--muted)", fontWeight:400 }}>/mo</span></div>
                <div style={{ fontSize:12, color:"var(--muted)", marginTop:6 }}>{plan.subs}</div>
                {plan.current && <div style={{ marginTop:12, fontSize:11, color:"var(--accent)", fontWeight:700, letterSpacing:1 }}>CURRENT PLAN</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ marginTop:24, maxWidth:800 }}>
        <button onClick={save} style={{ padding:"12px 32px", background:"var(--accent)", color:"#0d0f0e", borderRadius:6, fontWeight:700, fontSize:14 }}>{saved?"✓ SAVED":"SAVE SETTINGS"}</button>
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive]       = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [invoices, setInvoices]   = useState(SEED_INVOICES);

  const pages = {
    dashboard: { title:"DASHBOARD",  subtitle:"Overview of your receivables & activity" },
    invoices:  { title:"INVOICES",   subtitle:"Track, submit, and follow up on all pay apps" },
    cashflow:  { title:"CASH FLOW",  subtitle:"Revenue forecasts & GC breakdown" },
    documents: { title:"DOCUMENTS",  subtitle:"Vault for W-9s, COIs, licenses & lien waivers" },
    alerts:    { title:"ALERTS",     subtitle:"Automated monitoring — lien deadlines, overdue payments, expirations" },
    settings:  { title:"SETTINGS",   subtitle:"Company profile, notifications & billing" },
  };

  return (
    <>
      <FontLink />
      <style>{CSS}</style>
      <div style={{ display:"flex", height:"100vh", overflow:"hidden" }}>
        <Sidebar active={active} setActive={setActive} collapsed={collapsed} setCollapsed={setCollapsed} />
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
          <TopBar title={pages[active].title} subtitle={pages[active].subtitle} />
          <div style={{ flex:1, overflowY:"auto" }}>
            {active==="dashboard" && <Dashboard invoices={invoices} />}
            {active==="invoices"  && <Invoices  invoices={invoices} setInvoices={setInvoices} />}
            {active==="cashflow"  && <CashFlow  invoices={invoices} />}
            {active==="documents" && <Documents />}
            {active==="alerts"    && <Alerts />}
            {active==="settings"  && <Settings />}
          </div>
        </div>
      </div>
    </>
  );
}



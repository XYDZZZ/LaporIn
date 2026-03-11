import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard, ShoppingCart, Package, FileText,
  BrainCircuit, Settings, Bell, Plus, TrendingUp,
  TrendingDown, ChevronRight, Send, LogOut, Search,
  BarChart2, ArrowUpRight, ArrowDownRight, Zap,
  MessageSquare, Clock, Star, Menu, X, ChevronDown,
  Download, Filter, RefreshCw, Sparkles, Bot
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from "recharts";

/* ── Google Fonts ── */
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --navy:   #0F172A;
      --navy2:  #1E293B;
      --amber:  #F59E0B;
      --amber2: #FCD34D;
      --cream:  #F8F6F1;
      --green:  #10B981;
      --red:    #EF4444;
      --text:   #1E293B;
      --muted:  #64748B;
      --border: #E2E8F0;
    }

    body { font-family: 'DM Sans', sans-serif; background: var(--cream); color: var(--text); }

    h1,h2,h3,h4,h5,h6 { font-family: 'Plus Jakarta Sans', sans-serif; }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 99px; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes pulse-dot {
      0%,100% { opacity:1; transform:scale(1); }
      50%      { opacity:.5; transform:scale(.8); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% 0; }
      100% { background-position:  200% 0; }
    }
    @keyframes slideIn {
      from { transform: translateX(-100%); opacity: 0; }
      to   { transform: translateX(0);    opacity: 1; }
    }
    @keyframes blink {
      0%,100% { opacity:1; }
      50%      { opacity:0; }
    }

    .fade-up  { animation: fadeUp .5s ease both; }
    .fade-in  { animation: fadeIn .4s ease both; }
    .slide-in { animation: slideIn .35s cubic-bezier(.22,1,.36,1) both; }

    .card {
      background: #fff;
      border-radius: 16px;
      border: 1px solid var(--border);
      box-shadow: 0 1px 3px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.04);
      transition: box-shadow .2s, transform .2s;
    }
    .card:hover { box-shadow: 0 4px 24px rgba(0,0,0,.10); }

    .btn-primary {
      background: var(--navy);
      color: #fff;
      border: none;
      border-radius: 10px;
      padding: 10px 20px;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: background .2s, transform .15s;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-primary:hover { background: #0F2552; transform: translateY(-1px); }

    .btn-amber {
      background: var(--amber);
      color: var(--navy);
      border: none;
      border-radius: 10px;
      padding: 10px 20px;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      transition: background .2s, transform .15s;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-amber:hover { background: #D97706; transform: translateY(-1px); }

    .btn-ghost {
      background: transparent;
      color: var(--muted);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 9px 16px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      font-size: 13px;
      cursor: pointer;
      transition: all .2s;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-ghost:hover { border-color: var(--navy); color: var(--navy); background: #F1F5F9; }

    .nav-item {
      display: flex; align-items: center; gap: 10px;
      padding: 10px 14px;
      border-radius: 10px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      color: #94A3B8;
      transition: all .2s;
      text-decoration: none;
    }
    .nav-item:hover { background: rgba(255,255,255,.07); color: #fff; }
    .nav-item.active { background: var(--amber); color: var(--navy); font-weight: 700; }
    .nav-item.active svg { color: var(--navy); }

    .badge {
      display: inline-flex; align-items: center;
      padding: 3px 10px;
      border-radius: 99px;
      font-size: 11px;
      font-weight: 600;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .badge-green  { background: #DCFCE7; color: #15803D; }
    .badge-red    { background: #FEE2E2; color: #B91C1C; }
    .badge-amber  { background: #FEF3C7; color: #B45309; }
    .badge-blue   { background: #DBEAFE; color: #1D4ED8; }

    .input-field {
      width: 100%;
      background: #F8FAFC;
      border: 1.5px solid var(--border);
      border-radius: 10px;
      padding: 11px 14px;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      color: var(--text);
      outline: none;
      transition: border-color .2s, box-shadow .2s;
    }
    .input-field:focus { border-color: var(--navy); box-shadow: 0 0 0 3px rgba(15,23,42,.08); }

    .chat-bubble-ai {
      background: #F1F5F9;
      border-radius: 4px 16px 16px 16px;
      padding: 12px 16px;
      max-width: 75%;
      font-size: 14px;
      line-height: 1.6;
      color: var(--text);
    }
    .chat-bubble-user {
      background: var(--navy);
      color: #fff;
      border-radius: 16px 4px 16px 16px;
      padding: 12px 16px;
      max-width: 75%;
      font-size: 14px;
      line-height: 1.6;
      margin-left: auto;
    }

    .typing-dot {
      width: 7px; height: 7px; border-radius: 50%; background: var(--muted);
      animation: pulse-dot .9s ease-in-out infinite;
    }
    .typing-dot:nth-child(2) { animation-delay: .2s; }
    .typing-dot:nth-child(3) { animation-delay: .4s; }

    table { width: 100%; border-collapse: collapse; }
    thead th {
      text-align: left;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: .06em;
      color: var(--muted);
      padding: 10px 14px;
      border-bottom: 1px solid var(--border);
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    tbody tr { transition: background .15s; }
    tbody tr:hover { background: #F8FAFC; }
    tbody td {
      padding: 12px 14px;
      font-size: 13.5px;
      border-bottom: 1px solid #F1F5F9;
      color: var(--text);
    }
  `}</style>
);

/* ── DUMMY DATA ── */
const salesData = [
  { day:"1 Jun", omzet:1200000 },{ day:"3 Jun", omzet:1850000 },
  { day:"5 Jun", omzet:1400000 },{ day:"7 Jun", omzet:2200000 },
  { day:"9 Jun", omzet:1750000 },{ day:"11 Jun", omzet:2800000 },
  { day:"13 Jun", omzet:2100000 },{ day:"15 Jun", omzet:3200000 },
  { day:"17 Jun", omzet:2700000 },{ day:"19 Jun", omzet:3500000 },
  { day:"21 Jun", omzet:2900000 },{ day:"23 Jun", omzet:4100000 },
  { day:"25 Jun", omzet:3700000 },{ day:"27 Jun", omzet:4400000 },
  { day:"29 Jun", omzet:5200000 },
];

const categoryData = [
  { cat:"Makanan", val:4200000 },
  { cat:"Minuman", val:3100000 },
  { cat:"Snack",   val:2400000 },
  { cat:"Bumbu",   val:1800000 },
  { cat:"Lainnya", val:900000  },
];

const transactions = [
  { id:"TRX-001", produk:"Nasi Goreng Spesial", qty:12, total:192000,  status:"Lunas",   tanggal:"29 Jun 2025" },
  { id:"TRX-002", produk:"Es Teh Manis",        qty:25, total:125000,  status:"Lunas",   tanggal:"29 Jun 2025" },
  { id:"TRX-003", produk:"Ayam Bakar",           qty:8,  total:320000,  status:"Pending", tanggal:"28 Jun 2025" },
  { id:"TRX-004", produk:"Paket Hemat A",        qty:5,  total:175000,  status:"Lunas",   tanggal:"28 Jun 2025" },
  { id:"TRX-005", produk:"Mie Goreng Jumbo",     qty:3,  total:87000,   status:"Batal",   tanggal:"27 Jun 2025" },
];

const aiInsights = [
  { icon:"📈", text:"Penjualan Anda naik 34% dibanding bulan lalu. Produk Nasi Goreng jadi pendorong utama!" },
  { icon:"⚠️", text:"Stok Ayam Bakar menipis. Berdasarkan tren, estimasi habis dalam 2 hari ke depan." },
  { icon:"💡", text:"Hari Senin-Selasa biasanya sepi. Coba promo diskon 10% untuk meningkatkan traffic." },
];

const suggestedQuestions = [
  "Produk apa yang paling laku minggu ini?",
  "Kapan omzet saya paling tinggi?",
  "Berikan rekomendasi strategi bulan depan",
  "Hari apa transaksi paling sedikit?",
];

const rupiahFmt = (n) =>
  "Rp " + n.toLocaleString("id-ID", { minimumFractionDigits: 0 });

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div style={{ background:"#fff", border:"1px solid #E2E8F0", borderRadius:10, padding:"10px 14px", boxShadow:"0 4px 20px rgba(0,0,0,.1)" }}>
      <p style={{ fontSize:12, color:"#64748B", marginBottom:4, fontFamily:"Plus Jakarta Sans" }}>{label}</p>
      <p style={{ fontSize:15, fontWeight:700, color:"#0F172A", fontFamily:"Plus Jakarta Sans" }}>{rupiahFmt(payload[0].value)}</p>
    </div>
  );
  return null;
};

/* ═══════════════════════════════════════════
   PAGE: LOGIN
═══════════════════════════════════════════ */
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pass, setPass]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !pass) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1400);
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", background:"var(--navy)", position:"relative", overflow:"hidden" }}>
      {/* Decorative blobs */}
      <div style={{ position:"absolute", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(245,158,11,.15) 0%, transparent 70%)", top:-100, right:-100, pointerEvents:"none" }} />
      <div style={{ position:"absolute", width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle, rgba(245,158,11,.08) 0%, transparent 70%)", bottom:-80, left:100, pointerEvents:"none" }} />

      {/* Left panel — branding */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", padding:"60px 80px", position:"relative" }}>
        <div className="fade-up" style={{ animationDelay:".1s" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:60 }}>
            <div style={{ width:42, height:42, background:"var(--amber)", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <BarChart2 size={22} color="#0F172A" />
            </div>
            <span style={{ fontFamily:"Plus Jakarta Sans", fontWeight:800, fontSize:24, color:"#fff", letterSpacing:"-.02em" }}>LaporIn</span>
          </div>
          <h1 style={{ fontSize:48, fontWeight:800, color:"#fff", lineHeight:1.15, marginBottom:16 }}>
            Kenali bisnis<br/>
            <span style={{ color:"var(--amber)" }}>lebih dalam.</span>
          </h1>
          <p style={{ fontSize:16, color:"#94A3B8", lineHeight:1.7, maxWidth:380 }}>
            Platform analitik penjualan UMKM dengan kecerdasan buatan. Pahami tren, optimalkan stok, dan tingkatkan omzet Anda.
          </p>
          <div style={{ display:"flex", gap:32, marginTop:48 }}>
            {[["500+","UMKM Aktif"],["Rp 2M+","Transaksi Diproses"],["AI","Powered Insight"]].map(([v,l]) => (
              <div key={l}>
                <div style={{ fontSize:22, fontWeight:800, color:"var(--amber)", fontFamily:"Plus Jakarta Sans" }}>{v}</div>
                <div style={{ fontSize:12, color:"#64748B", marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{ width:460, display:"flex", alignItems:"center", justifyContent:"center", padding:40 }}>
        <div className="card fade-up" style={{ width:"100%", padding:40, animationDelay:".2s" }}>
          <h2 style={{ fontSize:26, fontWeight:800, color:"var(--navy)", marginBottom:6 }}>Masuk ke Akun</h2>
          <p style={{ fontSize:14, color:"var(--muted)", marginBottom:32 }}>Selamat datang kembali! 👋</p>

          <div style={{ marginBottom:18 }}>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:"var(--navy)", marginBottom:8, fontFamily:"Plus Jakarta Sans" }}>Email</label>
            <input className="input-field" placeholder="nama@umkm.com" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div style={{ marginBottom:28 }}>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:"var(--navy)", marginBottom:8, fontFamily:"Plus Jakarta Sans" }}>Password</label>
            <input className="input-field" type="password" placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()} />
          </div>

          <button className="btn-amber" onClick={handleLogin} style={{ width:"100%", justifyContent:"center", padding:"13px 0", fontSize:15 }}>
            {loading ? <><div style={{ width:16,height:16,border:"2.5px solid var(--navy)",borderTopColor:"transparent",borderRadius:"50%",animation:"spin 1s linear infinite" }} /> Memuat...</> : <>Masuk Sekarang <ChevronRight size={16}/></>}
          </button>

          <p style={{ textAlign:"center", fontSize:12, color:"var(--muted)", marginTop:20 }}>
            Demo: gunakan email & password apapun
          </p>
        </div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SIDEBAR
═══════════════════════════════════════════ */
const navItems = [
  { key:"dashboard", icon:<LayoutDashboard size={18}/>, label:"Dashboard" },
  { key:"transaksi", icon:<ShoppingCart size={18}/>,    label:"Transaksi" },
  { key:"produk",    icon:<Package size={18}/>,         label:"Produk" },
  { key:"laporan",   icon:<FileText size={18}/>,        label:"Laporan" },
  { key:"ai",        icon:<BrainCircuit size={18}/>,    label:"AI Insight" },
  { key:"settings",  icon:<Settings size={18}/>,        label:"Pengaturan" },
];

function Sidebar({ activePage, setPage, collapsed, setCollapsed }) {
  return (
    <div style={{
      width: collapsed ? 64 : 230,
      background:"var(--navy)",
      height:"100vh",
      position:"fixed",
      left:0, top:0,
      display:"flex", flexDirection:"column",
      padding: collapsed ? "20px 10px" : "20px 14px",
      transition:"width .3s cubic-bezier(.22,1,.36,1)",
      zIndex:100,
      overflow:"hidden",
    }}>
      {/* Logo */}
      <div style={{ display:"flex", alignItems:"center", gap:10, padding:"6px 4px", marginBottom:28 }}>
        <div style={{ width:36, height:36, background:"var(--amber)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <BarChart2 size={18} color="#0F172A" />
        </div>
        {!collapsed && <span style={{ fontFamily:"Plus Jakarta Sans", fontWeight:800, fontSize:18, color:"#fff", whiteSpace:"nowrap" }}>LaporIn</span>}
      </div>

      {/* Nav */}
      <nav style={{ flex:1, display:"flex", flexDirection:"column", gap:4 }}>
        {navItems.map(item => (
          <button key={item.key}
            className={`nav-item ${activePage===item.key?"active":""}`}
            onClick={() => setPage(item.key)}
            style={{ border:"none", width:"100%", justifyContent: collapsed?"center":"flex-start", paddingLeft: collapsed?0:14 }}
            title={collapsed?item.label:undefined}
          >
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* User info */}
      {!collapsed && (
        <div style={{ borderTop:"1px solid rgba(255,255,255,.08)", paddingTop:16, marginTop:8 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,var(--amber),#E07B1A)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:700, color:"#fff", flexShrink:0 }}>MJ</div>
            <div style={{ overflow:"hidden" }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#fff", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>Maju Jaya</div>
              <div style={{ fontSize:11, color:"#64748B" }}>Kuliner</div>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button onClick={()=>setCollapsed(!collapsed)} style={{ marginTop:16, background:"rgba(255,255,255,.06)", border:"none", borderRadius:8, padding:8, cursor:"pointer", color:"#94A3B8", display:"flex", alignItems:"center", justifyContent:"center", transition:"background .2s" }}
        onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,.12)"}
        onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.06)"}
      >
        {collapsed ? <ChevronRight size={16}/> : <Menu size={16}/>}
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PAGE: DASHBOARD
═══════════════════════════════════════════ */
function DashboardPage() {
  const kpis = [
    { label:"Total Omzet Bulan Ini", value:"Rp 42.800.000", change:"+34%", up:true,  icon:<TrendingUp size={20}/>,  color:"#0F172A" },
    { label:"Jumlah Transaksi",       value:"1.284",         change:"+18%", up:true,  icon:<ShoppingCart size={20}/>, color:"#0F172A" },
    { label:"Produk Terlaris",        value:"Nasi Goreng",   change:"x248",  up:true,  icon:<Star size={20}/>,        color:"#0F172A" },
    { label:"Pertumbuhan vs Bln Lalu",value:"+34%",          change:"Positif",up:true, icon:<ArrowUpRight size={20}/>,color:"#10B981" },
  ];

  return (
    <div style={{ padding:"32px 36px" }}>
      {/* Header */}
      <div className="fade-up" style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:32 }}>
        <div>
          <h1 style={{ fontSize:26, fontWeight:800, color:"var(--navy)", marginBottom:4 }}>Selamat pagi, Toko Maju Jaya 👋</h1>
          <p style={{ color:"var(--muted)", fontSize:14 }}>Senin, 30 Juni 2025 · Berikut ringkasan bisnis Anda hari ini</p>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button className="btn-ghost"><RefreshCw size={14}/>Perbarui</button>
          <button className="btn-amber"><Plus size={16}/>Tambah Transaksi</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="fade-up" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:28, animationDelay:".1s" }}>
        {kpis.map((k,i) => (
          <div key={i} className="card" style={{ padding:22, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:0, right:0, width:80, height:80, background:`radial-gradient(circle, ${i===3?"rgba(16,185,129,.06)":"rgba(245,158,11,.06)"} 0%, transparent 70%)` }}/>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
              <p style={{ fontSize:12, color:"var(--muted)", fontWeight:600, textTransform:"uppercase", letterSpacing:".06em", fontFamily:"Plus Jakarta Sans" }}>{k.label}</p>
              <div style={{ width:36, height:36, borderRadius:10, background: i===3?"#DCFCE7":"#FEF3C7", display:"flex", alignItems:"center", justifyContent:"center", color: i===3?"#10B981":"#D97706" }}>{k.icon}</div>
            </div>
            <div style={{ fontSize:i===0?22:26, fontWeight:800, color:"var(--navy)", fontFamily:"Plus Jakarta Sans", marginBottom:8 }}>{k.value}</div>
            <span className={`badge ${k.up?"badge-green":"badge-red"}`}>{k.up?<ArrowUpRight size={11}/>:<ArrowDownRight size={11}/>} {k.change}</span>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="fade-up" style={{ display:"grid", gridTemplateColumns:"1fr 380px", gap:20, marginBottom:24, animationDelay:".2s" }}>
        {/* Line chart */}
        <div className="card" style={{ padding:24 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <div>
              <h3 style={{ fontSize:16, fontWeight:700 }}>Tren Penjualan 30 Hari</h3>
              <p style={{ fontSize:12, color:"var(--muted)", marginTop:2 }}>Juni 2025</p>
            </div>
            <span className="badge badge-green"><TrendingUp size={10}/> +34% vs Mei</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="omzetGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#F59E0B" stopOpacity={.25}/>
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="day" tick={{ fontSize:11, fill:"#94A3B8" }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize:11, fill:"#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={v=>`${v/1000000}jt`}/>
              <Tooltip content={<CustomTooltip/>}/>
              <Area type="monotone" dataKey="omzet" stroke="#F59E0B" strokeWidth={2.5} fill="url(#omzetGrad)" dot={false} activeDot={{ r:5, fill:"#F59E0B", stroke:"#fff", strokeWidth:2 }}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Bar chart */}
        <div className="card" style={{ padding:24 }}>
          <h3 style={{ fontSize:16, fontWeight:700, marginBottom:4 }}>Omzet per Kategori</h3>
          <p style={{ fontSize:12, color:"var(--muted)", marginBottom:20 }}>Bulan Juni 2025</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={categoryData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false}/>
              <XAxis type="number" tick={{ fontSize:11, fill:"#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={v=>`${v/1000000}jt`}/>
              <YAxis type="category" dataKey="cat" tick={{ fontSize:12, fill:"#64748B" }} axisLine={false} tickLine={false} width={55}/>
              <Tooltip content={<CustomTooltip/>}/>
              <Bar dataKey="val" fill="#0F172A" radius={[0,6,6,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table + AI Insights */}
      <div className="fade-up" style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:20, animationDelay:".3s" }}>
        {/* Table */}
        <div className="card" style={{ padding:24 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
            <h3 style={{ fontSize:16, fontWeight:700 }}>Transaksi Terbaru</h3>
            <button className="btn-ghost" style={{ fontSize:12, padding:"6px 12px" }}>Lihat Semua <ChevronRight size={13}/></button>
          </div>
          <table>
            <thead><tr>
              <th>ID</th><th>Produk</th><th>Qty</th><th>Total</th><th>Status</th><th>Tanggal</th>
            </tr></thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td style={{ fontFamily:"monospace", fontSize:12, color:"var(--muted)" }}>{t.id}</td>
                  <td style={{ fontWeight:500 }}>{t.produk}</td>
                  <td>{t.qty}</td>
                  <td style={{ fontWeight:600 }}>{rupiahFmt(t.total)}</td>
                  <td><span className={`badge ${t.status==="Lunas"?"badge-green":t.status==="Pending"?"badge-amber":"badge-red"}`}>{t.status}</span></td>
                  <td style={{ color:"var(--muted)", fontSize:12 }}>{t.tanggal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* AI Insights */}
        <div className="card" style={{ padding:24, background:"var(--navy)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
            <div style={{ width:32, height:32, background:"var(--amber)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Sparkles size={16} color="#0F172A"/>
            </div>
            <div>
              <h3 style={{ fontSize:15, fontWeight:700, color:"#fff" }}>AI Insight</h3>
              <p style={{ fontSize:11, color:"#64748B" }}>Powered by Claude AI</p>
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {aiInsights.map((ins,i) => (
              <div key={i} style={{ background:"rgba(255,255,255,.06)", borderRadius:12, padding:14, border:"1px solid rgba(255,255,255,.06)" }}>
                <div style={{ fontSize:18, marginBottom:6 }}>{ins.icon}</div>
                <p style={{ fontSize:13, color:"#CBD5E1", lineHeight:1.6 }}>{ins.text}</p>
              </div>
            ))}
          </div>
          <button className="btn-amber" style={{ width:"100%", justifyContent:"center", marginTop:18, padding:"10px 0" }}>
            <BrainCircuit size={15}/> Analisis Lebih Lanjut
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PAGE: AI CHAT
═══════════════════════════════════════════ */
function AIChatPage() {
  const [messages, setMessages] = useState([
    { role:"ai", text:"Halo! Saya **AsistenLaporIn** 🤖\n\nSaya sudah membaca data penjualan Anda. Silakan tanyakan apa saja — mulai dari analisis produk, tren omzet, hingga rekomendasi strategi bisnis!" }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef();

  const aiReplies = {
    "terlaku":"Produk **Nasi Goreng Spesial** menjadi yang paling laku minggu ini dengan 248 porsi terjual, menghasilkan omzet Rp 3.968.000. Diikuti oleh Es Teh Manis (198 cup) dan Ayam Bakar (112 porsi). 🍳",
    "omzet":"Omzet tertinggi Anda terjadi di akhir bulan (25-30 Juni) dengan rata-rata Rp 4.8 juta per hari. Pola ini konsisten selama 3 bulan terakhir — kemungkinan terkait gajian bulanan. 📊",
    "rekomendasi":"Berdasarkan data Anda, saya rekomendasikan: **1)** Buat promo bundling Nasi Goreng + Es Teh (hemat 10%) — keduanya sering dibeli bersamaan. **2)** Aktifkan diskon Senin-Selasa karena traffic terendah di hari itu. **3)** Tingkatkan stok Ayam Bakar menjelang weekend. 💡",
    "sepi":"Berdasarkan data 90 hari terakhir, hari **Senin dan Selasa** adalah yang paling sepi dengan rata-rata transaksi 40% lebih rendah dari hari lain. Puncak ramai ada di **Jumat-Sabtu**. 📉",
  };

  const send = (text) => {
    const q = text || input;
    if (!q.trim()) return;
    setMessages(m => [...m, { role:"user", text:q }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const key = Object.keys(aiReplies).find(k => q.toLowerCase().includes(k));
      const reply = key ? aiReplies[key] : "Pertanyaan bagus! Berdasarkan analisis data penjualan Anda selama 30 hari terakhir, saya melihat beberapa pola menarik. Omzet Anda cenderung meningkat di akhir bulan dengan lonjakan rata-rata 45%. Produk-produk kategori makanan berat mendominasi penjualan (62% dari total omzet). 📈";
      setMessages(m => [...m, { role:"ai", text:reply }]);
      setTyping(false);
    }, 1600);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages, typing]);

  const renderText = (t) => t.split("**").map((s,i) => i%2===1 ? <strong key={i}>{s}</strong> : s);

  return (
    <div style={{ height:"100vh", display:"flex", flexDirection:"column", padding:"0" }}>
      {/* Header */}
      <div style={{ padding:"20px 32px", borderBottom:"1px solid var(--border)", background:"#fff", display:"flex", alignItems:"center", gap:14 }}>
        <div style={{ width:42, height:42, background:"var(--navy)", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <Bot size={20} color="var(--amber)"/>
        </div>
        <div>
          <h2 style={{ fontSize:17, fontWeight:800 }}>AsistenLaporIn AI</h2>
          <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, color:"var(--muted)" }}>
            <div style={{ width:7, height:7, background:"var(--green)", borderRadius:"50%" }}/>
            Online · Powered by Claude AI
          </div>
        </div>
        <div style={{ marginLeft:"auto", fontSize:11, background:"#F1F5F9", padding:"4px 10px", borderRadius:99, color:"var(--muted)", fontFamily:"Plus Jakarta Sans", fontWeight:600 }}>
          Data ter-update: 30 Jun 2025
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex:1, overflowY:"auto", padding:"28px 32px", display:"flex", flexDirection:"column", gap:18 }}>
        {messages.map((msg,i) => (
          <div key={i} className="fade-up" style={{ display:"flex", gap:10, flexDirection: msg.role==="user"?"row-reverse":"row", animationDelay:`${i*.05}s` }}>
            {msg.role==="ai" && (
              <div style={{ width:32, height:32, background:"var(--navy)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, alignSelf:"flex-end" }}>
                <Bot size={16} color="var(--amber)"/>
              </div>
            )}
            <div className={msg.role==="ai"?"chat-bubble-ai":"chat-bubble-user"}>
              {renderText(msg.text)}
            </div>
          </div>
        ))}
        {typing && (
          <div style={{ display:"flex", gap:10, alignItems:"flex-end" }}>
            <div style={{ width:32, height:32, background:"var(--navy)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Bot size={16} color="var(--amber)"/>
            </div>
            <div className="chat-bubble-ai" style={{ display:"flex", gap:5, alignItems:"center", padding:"14px 18px" }}>
              <div className="typing-dot"/><div className="typing-dot"/><div className="typing-dot"/>
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      {/* Suggested questions */}
      <div style={{ padding:"0 32px 14px", display:"flex", gap:8, flexWrap:"wrap" }}>
        {suggestedQuestions.map((q,i) => (
          <button key={i} onClick={()=>send(q)} style={{ background:"#F1F5F9", border:"1px solid var(--border)", borderRadius:99, padding:"7px 14px", fontSize:12, color:"var(--navy)", cursor:"pointer", fontFamily:"DM Sans", fontWeight:500, transition:"all .2s" }}
            onMouseEnter={e=>{e.currentTarget.style.background="var(--navy)";e.currentTarget.style.color="#fff";}}
            onMouseLeave={e=>{e.currentTarget.style.background="#F1F5F9";e.currentTarget.style.color="var(--navy)";}}
          >{q}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding:"0 32px 28px" }}>
        <div style={{ display:"flex", gap:10, background:"#fff", border:"2px solid var(--border)", borderRadius:14, padding:"8px 8px 8px 16px", transition:"border-color .2s" }}
          onFocusCapture={e=>e.currentTarget.style.borderColor="var(--navy)"}
          onBlurCapture={e=>e.currentTarget.style.borderColor="var(--border)"}
        >
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Tanyakan sesuatu tentang penjualan Anda..." style={{ flex:1, border:"none", outline:"none", fontSize:14, fontFamily:"DM Sans", background:"transparent", color:"var(--text)" }}/>
          <button className="btn-primary" onClick={()=>send()} style={{ borderRadius:10, padding:"10px 18px" }}>
            <Send size={15}/>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PAGE: ADD TRANSACTION
═══════════════════════════════════════════ */
function TambahTransaksiPage() {
  const [form, setForm] = useState({ tanggal:"", produk:"", qty:"", harga:"" });
  const total = (parseInt(form.qty)||0) * (parseInt(form.harga)||0);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  return (
    <div style={{ padding:"32px 36px", maxWidth:700 }}>
      <div className="fade-up">
        <h1 style={{ fontSize:26, fontWeight:800, color:"var(--navy)", marginBottom:4 }}>Tambah Transaksi</h1>
        <p style={{ color:"var(--muted)", fontSize:14, marginBottom:32 }}>Catat penjualan baru ke dalam sistem</p>
      </div>
      <div className="card fade-up" style={{ padding:32, animationDelay:".1s" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
          <div>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:"var(--navy)", marginBottom:8, fontFamily:"Plus Jakarta Sans" }}>Tanggal Transaksi</label>
            <input className="input-field" type="date" value={form.tanggal} onChange={e=>set("tanggal",e.target.value)} />
          </div>
          <div>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:"var(--navy)", marginBottom:8, fontFamily:"Plus Jakarta Sans" }}>Produk</label>
            <select className="input-field" value={form.produk} onChange={e=>set("produk",e.target.value)}>
              <option value="">-- Pilih Produk --</option>
              <option>Nasi Goreng Spesial</option>
              <option>Es Teh Manis</option>
              <option>Ayam Bakar</option>
              <option>Paket Hemat A</option>
              <option>Mie Goreng Jumbo</option>
            </select>
          </div>
          <div>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:"var(--navy)", marginBottom:8, fontFamily:"Plus Jakarta Sans" }}>Jumlah (Qty)</label>
            <input className="input-field" type="number" placeholder="0" value={form.qty} onChange={e=>set("qty",e.target.value)} />
          </div>
          <div>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:"var(--navy)", marginBottom:8, fontFamily:"Plus Jakarta Sans" }}>Harga Satuan (Rp)</label>
            <input className="input-field" type="number" placeholder="0" value={form.harga} onChange={e=>set("harga",e.target.value)} />
          </div>
        </div>

        {/* Total */}
        <div style={{ background:"#F8FAFC", borderRadius:12, padding:"16px 20px", border:"1.5px dashed #CBD5E1", marginBottom:28, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontSize:14, color:"var(--muted)", fontWeight:500 }}>Total Transaksi</span>
          <span style={{ fontSize:24, fontWeight:800, color: total>0?"var(--navy)":"#CBD5E1", fontFamily:"Plus Jakarta Sans" }}>{rupiahFmt(total)}</span>
        </div>

        <div style={{ display:"flex", gap:12 }}>
          <button className="btn-primary" style={{ flex:1, justifyContent:"center", padding:"13px 0" }}>
            <Plus size={16}/> Simpan & Tambah Lagi
          </button>
          <button className="btn-amber" style={{ flex:1, justifyContent:"center", padding:"13px 0" }}>
            Simpan & Kembali
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PAGE: LAPORAN
═══════════════════════════════════════════ */
function LaporanPage() {
  const [period, setPeriod] = useState("bulanan");
  return (
    <div style={{ padding:"32px 36px" }}>
      <div className="fade-up" style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:28 }}>
        <div>
          <h1 style={{ fontSize:26, fontWeight:800, color:"var(--navy)", marginBottom:4 }}>Laporan Penjualan</h1>
          <p style={{ color:"var(--muted)", fontSize:14 }}>Ringkasan & detail transaksi bisnis Anda</p>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button className="btn-ghost"><Download size={14}/> Export PDF</button>
          <button className="btn-ghost"><Download size={14}/> Export Excel</button>
        </div>
      </div>

      {/* Period filter */}
      <div className="fade-up card" style={{ padding:"12px 16px", marginBottom:24, display:"inline-flex", gap:6, animationDelay:".1s" }}>
        {["harian","mingguan","bulanan","custom"].map(p => (
          <button key={p} onClick={()=>setPeriod(p)} style={{ padding:"7px 18px", borderRadius:8, border:"none", cursor:"pointer", fontFamily:"Plus Jakarta Sans", fontWeight:600, fontSize:13, textTransform:"capitalize", transition:"all .2s", background: period===p?"var(--navy)":"transparent", color: period===p?"#fff":"var(--muted)" }}>
            {p.charAt(0).toUpperCase()+p.slice(1)}
          </button>
        ))}
      </div>

      {/* Summary cards */}
      <div className="fade-up" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:28, animationDelay:".15s" }}>
        {[["Total Omzet","Rp 42.800.000","badge-green","+34%"],["Jumlah Transaksi","1.284 transaksi","badge-blue","+18%"],["Rata-rata / Transaksi","Rp 33.333","badge-amber","+13%"]].map(([l,v,b,c],i) => (
          <div key={i} className="card" style={{ padding:20 }}>
            <p style={{ fontSize:12, color:"var(--muted)", fontWeight:600, textTransform:"uppercase", letterSpacing:".06em", marginBottom:10, fontFamily:"Plus Jakarta Sans" }}>{l}</p>
            <p style={{ fontSize:22, fontWeight:800, color:"var(--navy)", fontFamily:"Plus Jakarta Sans", marginBottom:8 }}>{v}</p>
            <span className={`badge ${b}`}><ArrowUpRight size={10}/> {c}</span>
          </div>
        ))}
      </div>

      {/* Full table */}
      <div className="card fade-up" style={{ padding:24, animationDelay:".2s" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
          <h3 style={{ fontSize:16, fontWeight:700 }}>Detail Semua Transaksi</h3>
          <div style={{ display:"flex", gap:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, background:"#F8FAFC", border:"1px solid var(--border)", borderRadius:8, padding:"7px 12px" }}>
              <Search size={14} color="#94A3B8"/>
              <input placeholder="Cari transaksi..." style={{ border:"none", outline:"none", fontSize:13, background:"transparent", fontFamily:"DM Sans", width:160 }}/>
            </div>
            <button className="btn-ghost"><Filter size={13}/> Filter</button>
          </div>
        </div>
        <table>
          <thead><tr><th>ID</th><th>Produk</th><th>Qty</th><th>Total</th><th>Status</th><th>Tanggal</th></tr></thead>
          <tbody>
            {[...transactions,...transactions].map((t,i) => (
              <tr key={i}>
                <td style={{ fontFamily:"monospace", fontSize:12, color:"var(--muted)" }}>TRX-{String(i+1).padStart(3,"0")}</td>
                <td style={{ fontWeight:500 }}>{t.produk}</td>
                <td>{t.qty}</td>
                <td style={{ fontWeight:600 }}>{rupiahFmt(t.total)}</td>
                <td><span className={`badge ${t.status==="Lunas"?"badge-green":t.status==="Pending"?"badge-amber":"badge-red"}`}>{t.status}</span></td>
                <td style={{ color:"var(--muted)", fontSize:12 }}>{t.tanggal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PAGE: PLACEHOLDER
═══════════════════════════════════════════ */
function PlaceholderPage({ title }) {
  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:16 }}>
      <div style={{ width:72, height:72, background:"#F1F5F9", borderRadius:20, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <Package size={32} color="#94A3B8"/>
      </div>
      <h2 style={{ fontSize:20, fontWeight:700, color:"var(--navy)" }}>{title}</h2>
      <p style={{ color:"var(--muted)", fontSize:14 }}>Halaman ini sedang dalam pengembangan</p>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════ */
export default function App() {
  const [loggedIn, setLoggedIn]   = useState(false);
  const [page, setPage]           = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const sideW = collapsed ? 64 : 230;

  if (!loggedIn) return <><FontLink/><LoginPage onLogin={()=>setLoggedIn(true)}/></>;

  const renderPage = () => {
    if (page==="dashboard") return <DashboardPage/>;
    if (page==="ai")        return <AIChatPage/>;
    if (page==="transaksi") return <TambahTransaksiPage/>;
    if (page==="laporan")   return <LaporanPage/>;
    return <PlaceholderPage title={navItems.find(n=>n.key===page)?.label}/>;
  };

  return (
    <>
      <FontLink/>
      <div style={{ display:"flex", minHeight:"100vh" }}>
        <Sidebar activePage={page} setPage={setPage} collapsed={collapsed} setCollapsed={setCollapsed}/>

        {/* Main area */}
        <div style={{ marginLeft:sideW, flex:1, transition:"margin-left .3s cubic-bezier(.22,1,.36,1)", minHeight:"100vh", display:"flex", flexDirection:"column" }}>
          {/* Top bar */}
          <div style={{ position:"sticky", top:0, zIndex:50, background:"rgba(248,246,241,.92)", backdropFilter:"blur(12px)", borderBottom:"1px solid var(--border)", padding:"0 36px", height:60, display:"flex", alignItems:"center", justifyContent:"flex-end", gap:10 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, background:"#fff", border:"1px solid var(--border)", borderRadius:8, padding:"7px 12px", flex:1, maxWidth:300 }}>
              <Search size={14} color="#94A3B8"/>
              <input placeholder="Cari produk, transaksi..." style={{ border:"none", outline:"none", fontSize:13, background:"transparent", fontFamily:"DM Sans", width:"100%" }}/>
            </div>
            <button style={{ width:36, height:36, border:"1px solid var(--border)", borderRadius:8, background:"#fff", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
              <Bell size={16} color="#64748B"/>
              <div style={{ position:"absolute", top:8, right:8, width:7, height:7, background:"var(--red)", borderRadius:"50%", border:"1.5px solid #fff" }}/>
            </button>
            <div style={{ display:"flex", alignItems:"center", gap:8, background:"#fff", border:"1px solid var(--border)", borderRadius:8, padding:"6px 10px", cursor:"pointer" }}>
              <div style={{ width:26, height:26, borderRadius:6, background:"linear-gradient(135deg,var(--amber),#E07B1A)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, color:"#fff" }}>MJ</div>
              <span style={{ fontSize:13, fontWeight:600, color:"var(--navy)" }}>Maju Jaya</span>
              <ChevronDown size={13} color="#94A3B8"/>
            </div>
            <button onClick={()=>setLoggedIn(false)} title="Keluar" style={{ width:36, height:36, border:"1px solid var(--border)", borderRadius:8, background:"#fff", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <LogOut size={15} color="#EF4444"/>
            </button>
          </div>

          {/* Page content */}
          <div key={page} className="fade-in" style={{ flex:1, overflow:"auto" }}>
            {renderPage()}
          </div>
        </div>
      </div>
    </>
  );
}

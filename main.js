:root{--bg1:#050b14;--bg2:#0b1a2f;--card:rgba(10,25,45,.72);--card2:rgba(10,25,45,.5);--stroke:rgba(255,255,255,.10);--text:#e9f1ff;--muted:rgba(233,241,255,.72);--accent:#3aa0ff;--accent2:#ffcc66;}
*{box-sizing:border-box}html,body{height:100%}
body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,"Noto Kufi Arabic",Arial,sans-serif;color:var(--text);background:radial-gradient(1200px 600px at 50% -50%, rgba(58,160,255,.35), transparent 60%),radial-gradient(900px 450px at 15% 10%, rgba(255,204,102,.18), transparent 60%),linear-gradient(180deg,var(--bg1),var(--bg2));direction:rtl}
a{color:inherit;text-decoration:none}
.container{max-width:1100px;margin:0 auto;padding:16px}
.topbar{position:sticky;top:0;z-index:50;backdrop-filter:blur(10px);background:linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.18));border-bottom:1px solid var(--stroke)}
.topbar-inner{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px}
.brand{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:160px}
.brand .title{font-weight:800;letter-spacing:.3px}.brand .sub{font-size:12px;color:var(--muted)}
.logos{display:flex;align-items:center;gap:10px}
.logo{width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid var(--stroke);display:flex;align-items:center;justify-content:center;overflow:hidden}
.logo img{width:100%;height:100%;object-fit:contain}
.nav{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;padding:0 16px 12px}
.nav a{padding:8px 12px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid var(--stroke);font-size:14px}
.nav a.active{background:rgba(58,160,255,.18);border-color:rgba(58,160,255,.38)}
.hero{margin-top:14px;border:1px solid var(--stroke);background:linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.02));border-radius:22px;overflow:hidden;position:relative}
.hero-bg{position:absolute;inset:0;background:radial-gradient(600px 250px at 70% 25%, rgba(58,160,255,.22), transparent 60%),radial-gradient(500px 220px at 25% 35%, rgba(255,204,102,.14), transparent 60%);opacity:.95}
.hero-inner{position:relative;padding:18px}
.hero h1{margin:0 0 6px 0;font-size:28px}.hero p{margin:0;color:var(--muted);line-height:1.6}
.hero-actions{margin-top:14px;display:flex;gap:10px;flex-wrap:wrap}
.btn{padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid var(--stroke);display:inline-flex;align-items:center;gap:8px;font-weight:700}
.btn.primary{background:rgba(58,160,255,.18);border-color:rgba(58,160,255,.38)}
.btn.gold{background:rgba(255,204,102,.16);border-color:rgba(255,204,102,.35)}
.section{margin-top:16px;border:1px solid var(--stroke);background:var(--card2);border-radius:22px;overflow:hidden}
.section-header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-bottom:1px solid var(--stroke)}
.section-title{font-weight:900}
.badge{min-width:34px;height:28px;padding:0 10px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,.07);border:1px solid var(--stroke);color:var(--muted);font-weight:700;font-size:13px}
.table-wrap{overflow:auto}table{width:100%;border-collapse:collapse;min-width:760px}
th,td{padding:12px 10px;border-bottom:1px solid rgba(255,255,255,.06);text-align:right}
th{font-size:13px;color:var(--muted);font-weight:800;white-space:nowrap}td{font-size:14px}
td.center,th.center{text-align:center}
.muted{color:var(--muted)}
.note{margin-top:10px;padding:10px 12px;border-radius:14px;border:1px dashed rgba(255,204,102,.35);background:rgba(255,204,102,.10);color:rgba(255,240,210,.95);font-size:13px}
.footer{padding:18px 0;text-align:center;color:var(--muted)}
.tabs{display:flex;gap:8px;flex-wrap:wrap}
.tabs button{cursor:pointer;padding:8px 12px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid var(--stroke);color:var(--text);font-weight:800}
.tabs button.active{background:rgba(58,160,255,.18);border-color:rgba(58,160,255,.38)}
.swipe{overflow:hidden}.swipe-track{display:flex;transition:transform .22s ease;will-change:transform;touch-action:pan-y}
.swipe-page{min-width:100%;padding:14px}
.card-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.small-card{border:1px solid var(--stroke);background:var(--card);border-radius:18px;padding:12px}
.small-card .k{font-size:12px;color:var(--muted);margin-bottom:6px}.small-card .v{font-size:16px;font-weight:900}
.pill{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;border:1px solid var(--stroke);background:rgba(255,255,255,.06);font-size:12px}
.pill.ok{border-color:rgba(61,255,157,.35);background:rgba(61,255,157,.10)}
.pill.danger{border-color:rgba(255,77,77,.35);background:rgba(255,77,77,.10)}
@media (max-width:720px){.topbar-inner{flex-wrap:wrap}.brand{min-width:auto;flex:1}table{min-width:680px}.hero h1{font-size:24px}.card-grid{grid-template-columns:1fr}}

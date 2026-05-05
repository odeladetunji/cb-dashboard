const express = require('express');
const fetch   = require('node-fetch');

const app  = express();
const PORT = process.env.PORT || 8075;
const API  = 'https://kpi.caringblocks.motherhonestly.info/metrics';

// ── Proxy ─────────────────────────────────────────────────────────────────
app.get('/api/metrics', async (req, res) => {
  try {
    const r = await fetch(API, {
      headers: {
        'Accept':     'application/json',
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/124 Safari/537.36',
        'Referer':    'https://kpi.caringblocks.motherhonestly.info/',
        'Origin':     'https://kpi.caringblocks.motherhonestly.info'
      }
    });
    if (!r.ok) throw new Error('Upstream returned ' + r.status);
    const data = await r.json();
    res.setHeader('Cache-Control', 'no-store');
    res.json(data);
  } catch (e) {
    console.error('[proxy error]', e.message);
    res.status(502).json({ error: e.message });
  }
});

// ── Dashboard HTML ────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Caring Blocks · KPI</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js"></script>
<style>
:root{
  --bg:#f5f4f0;--sur:#fff;--cbg:#fafaf8;--bdr:#e4e2da;
  --tx:#1a1a18;--mu:#7a7870;--fa:#b0aea6;
  --ac:#1a5fb4;--gr:#1c7c54;--am:#a05c00;
  --rad:10px;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
body{font-family:Georgia,serif;background:var(--bg);color:var(--tx);min-height:100vh;}
header{background:var(--sur);border-bottom:1px solid var(--bdr);padding:1.1rem 2rem;
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.75rem;
  position:sticky;top:0;z-index:100;}
.logo{display:flex;align-items:center;gap:.75rem;}
.dot{width:34px;height:34px;border-radius:50%;background:var(--ac);display:flex;
  align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:700;font-family:sans-serif;}
h1{font-size:17px;font-weight:normal;}
h1 em{font-style:normal;color:var(--fa);font-size:13px;margin-left:6px;}
.hr{display:flex;align-items:center;gap:1rem;}
#ts{font-family:sans-serif;font-size:11px;color:var(--fa);}
#badge{font-family:sans-serif;font-size:11px;font-weight:600;padding:4px 12px;
  border-radius:20px;background:#e8f5e9;color:var(--gr);}
#badge.L{background:#fff8e1;color:var(--am);}
#badge.E{background:#fdecea;color:#c62828;}
button{font-family:sans-serif;font-size:12px;background:none;cursor:pointer;
  border:1px solid var(--bdr);color:var(--mu);padding:5px 14px;border-radius:6px;}
button:hover{border-color:var(--ac);color:var(--ac);}
main{max-width:1100px;margin:0 auto;padding:2rem 1.5rem 3rem;}
.sl{font-family:sans-serif;font-size:10px;font-weight:700;letter-spacing:.12em;
  text-transform:uppercase;color:var(--fa);margin:2rem 0 .9rem;}
.sl:first-child{margin-top:0;}
.kg{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:12px;margin-bottom:1.5rem;}
.kpi{background:var(--sur);border:1px solid var(--bdr);border-radius:var(--rad);padding:1rem 1.1rem;}
.kl{font-family:sans-serif;font-size:11px;color:var(--mu);margin-bottom:6px;}
.kv{font-size:28px;line-height:1;}
.kd{font-family:sans-serif;font-size:11px;margin-top:6px;color:var(--gr);}
.kd.w{color:var(--am);}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;}
@media(max-width:680px){.g2{grid-template-columns:1fr;}}
.card{background:var(--sur);border:1px solid var(--bdr);border-radius:var(--rad);padding:1.25rem 1.4rem;margin-bottom:16px;}
.card h3{font-family:sans-serif;font-size:10px;font-weight:700;letter-spacing:.08em;
  text-transform:uppercase;color:var(--fa);margin-bottom:1.1rem;}
.br{display:flex;align-items:center;gap:10px;margin-bottom:8px;}
.bn{font-family:sans-serif;font-size:11px;color:var(--mu);width:145px;flex-shrink:0;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.bt{flex:1;height:7px;background:var(--bg);border-radius:4px;overflow:hidden;}
.bf{height:100%;border-radius:4px;transition:width .5s ease;}
.bv{font-family:sans-serif;font-size:11px;font-weight:600;color:var(--tx);width:34px;text-align:right;flex-shrink:0;}
.dr{display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--bdr);}
.dr:last-child{border-bottom:none;}
.dlb{font-family:sans-serif;font-size:13px;color:var(--tx);}
.ds{font-family:sans-serif;font-size:11px;color:var(--fa);margin-top:2px;}
.dc{font-size:15px;}
.lg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
.lt{background:var(--cbg);border:1px solid var(--bdr);border-radius:8px;padding:.75rem .9rem;}
.lv{font-size:22px;}
.ll{font-family:sans-serif;font-size:10px;color:var(--fa);margin-top:3px;}
.tw{overflow-x:auto;}
table{width:100%;border-collapse:collapse;font-family:sans-serif;font-size:12px;}
th{font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;
  color:var(--fa);text-align:left;padding:0 8px 10px 0;border-bottom:1px solid var(--bdr);white-space:nowrap;}
th:not(:first-child){text-align:right;}
td{padding:7px 8px 7px 0;border-bottom:1px solid var(--bdr);color:var(--mu);}
tr:last-child td{border-bottom:none;}
td:first-child{color:var(--tx);font-weight:600;text-transform:capitalize;}
td:not(:first-child){text-align:right;}
td.tc{color:var(--ac);font-weight:700;}
tr:hover td{background:var(--cbg);}
.pt{font-size:9px;background:#fff8e1;color:var(--am);border-radius:4px;padding:1px 5px;margin-left:4px;font-weight:normal;}
#err{display:none;background:#fdecea;border:1px solid #f5c6c3;border-radius:var(--rad);
  padding:1rem 1.25rem;font-family:sans-serif;font-size:13px;color:#c62828;margin-bottom:1.5rem;}
.sk{background:linear-gradient(90deg,var(--bdr) 25%,var(--bg) 50%,var(--bdr) 75%);
  background-size:200% 100%;animation:sh 1.4s infinite;border-radius:6px;}
@keyframes sh{0%{background-position:200% 0}100%{background-position:-200% 0}}
canvas{display:block;}
</style>
</head>
<body>
<header>
  <div class="logo">
    <div class="dot">CB</div>
    <h1>Caring Blocks <em>KPI Dashboard</em></h1>
  </div>
  <div class="hr">
    <span id="ts"></span>
    <span id="badge" class="L">Loading…</span>
    <button onclick="load()">↻ Refresh</button>
  </div>
</header>
<main>
  <div id="err"></div>
  <div class="sl">Platform overview</div>
  <div class="kg" id="kg">
    ${[...Array(6)].map(() => `<div class="kpi">
      <div class="sk" style="height:11px;width:65%;margin-bottom:10px;"></div>
      <div class="sk" style="height:30px;width:45%;"></div>
    </div>`).join('')}
  </div>
  <div class="sl">Workers by role &amp; education</div>
  <div class="g2">
    <div class="card"><h3>Workers by role</h3><div id="rb"></div></div>
    <div class="card"><h3>Education levels</h3><div id="dl"></div></div>
  </div>
  <div class="sl">Role distribution</div>
  <div class="card">
    <h3>All roles — worker count</h3>
    <div style="position:relative;width:100%;height:260px;">
      <canvas id="rc" role="img" aria-label="Worker count by job role"></canvas>
    </div>
  </div>
  <div class="sl">Activity &amp; trends</div>
  <div class="g2">
    <div class="card">
      <h3>Job listings activity</h3>
      <div class="lg" id="lg"></div>
    </div>
    <div class="card">
      <h3>Employee registration trend</h3>
      <div style="position:relative;width:100%;height:190px;">
        <canvas id="tc" role="img" aria-label="Employee signups over time"></canvas>
      </div>
    </div>
  </div>
  <div class="sl">Role activity breakdown — full detail</div>
  <div class="card">
    <h3>All roles · all time windows</h3>
    <div class="tw">
      <table>
        <thead><tr>
          <th>Role</th><th>Total</th><th>This month</th><th>Yesterday</th>
          <th>Last 3 days</th><th>Last 7 days</th><th>Last month</th>
          <th>Last 3 mo</th><th>Last 6 mo</th>
        </tr></thead>
        <tbody id="tb"></tbody>
      </table>
    </div>
  </div>
</main>
<script>
const C=['#1a5fb4','#1c7c54','#c64600','#9a3874','#795900','#4a7c00',
  '#4b36a0','#7a7870','#b5182f','#0a5340','#2d2880','#0d4080','#7c2800','#3a7a50'];
let RC=null,TC=null;

async function load(){
  const b=document.getElementById('badge');
  b.textContent='Loading…'; b.className='L';
  document.getElementById('err').style.display='none';
  try{
    const r=await fetch('/api/metrics?_='+Date.now());
    if(!r.ok) throw new Error('Server error '+r.status);
    const j=await r.json();
    if(j.error) throw new Error(j.error);
    render(j.data);
    b.textContent='Live'; b.className='';
    document.getElementById('ts').textContent='Updated '+new Date().toLocaleTimeString();
  }catch(e){
    b.textContent='Error'; b.className='E';
    const er=document.getElementById('err');
    er.style.display='block';
    er.textContent='Failed: '+e.message+'. Retrying in 30s…';
    setTimeout(load,30000);
  }
}

function kpi(label,val,delta,warn){
  return '<div class="kpi"><div class="kl">'+label+'</div><div class="kv">'+val+
    '</div><div class="kd'+(warn?' w':'')+'">'+delta+'</div></div>';
}
function fmt(n){return Number(n||0).toLocaleString();}
function gv(o,k){return (o&&o[k]!=null)?o[k]:0;}

function render(d){
  const em=d.employeesData, er=d.employersData, jb=d.jobListingData, dg=d.degreeData, jt=d.jobTitleData;
  const ip=em.total?Math.round((em['Incomplete Profiles']||0)/em.total*100):0;

  document.getElementById('kg').innerHTML=
    kpi('Total employees',    fmt(em.total),                    '+'+em.thisMonth+' this month')
   +kpi('Total employers',    fmt(er.total),                    '+'+er.thisMonth+' this month')
   +kpi('Incomplete profiles',fmt(em['Incomplete Profiles']),   ip+'% of employees',1)
   +kpi('New employees (3 days)', em.last3Days,                 em.last7Days+' this week')
   +kpi('New employers (7 days)', er.last7Days,                 er.lastMonth+' last month')
   +kpi('Job listings (6 mo)',    jb.PastSixMonths,             jb.PastThreeMonths+' last 3 months');

  const sjt=Object.entries(jt).sort((a,b)=>b[1]-a[1]);
  const mx=sjt[0][1];
  document.getElementById('rb').innerHTML=sjt.map(([n,c],i)=>
    '<div class="br"><span class="bn">'+n+'</span><div class="bt"><div class="bf" style="width:'+
    Math.round(c/mx*100)+'%;background:'+C[i%C.length]+'"></div></div><span class="bv">'+c+'</span></div>'
  ).join('');

  const dt=Object.values(dg).reduce((a,b)=>a+b,0);
  document.getElementById('dl').innerHTML=Object.entries(dg)
    .filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1])
    .map(([l,c])=>'<div class="dr"><div><div class="dlb">'+l+'</div><div class="ds">'+(dt?Math.round(c/dt*100):0)+'% of graduates</div></div><div class="dc">'+c+'</div></div>')
    .join('');

  if(RC) RC.destroy();
  RC=new Chart(document.getElementById('rc'),{
    type:'bar',
    data:{labels:sjt.map(([n])=>n),datasets:[{data:sjt.map(([,v])=>v),
      backgroundColor:sjt.map((_,i)=>C[i%C.length]),borderRadius:4,borderSkipped:false}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
      scales:{x:{ticks:{font:{size:10},autoSkip:false,maxRotation:40},grid:{display:false}},
              y:{ticks:{font:{size:10}},grid:{color:'rgba(0,0,0,.06)'}}}}
  });

  document.getElementById('lg').innerHTML=[
    [jb.past24Hours,'Past 24 hrs'],[jb.past7Days,'Past 7 days'],
    [jb.pastOneMonth,'Past month'],[jb.LastMonth,'Last month'],
    [jb.PastThreeMonths,'Past 3 months'],[jb.PastSixMonths,'Past 6 months']
  ].map(([v,l])=>'<div class="lt"><div class="lv">'+v+'</div><div class="ll">'+l+'</div></div>').join('');

  if(TC) TC.destroy();
  TC=new Chart(document.getElementById('tc'),{
    type:'bar',
    data:{labels:['Yesterday','3 days','7 days','Last mo','3 months','6 months'],
      datasets:[{data:[em.yesterday,em.last3Days,em.last7Days,em.lastMonth,em.last3Months,em.Last6Months||0],
        backgroundColor:['#b5d4f4','#85b7eb','#378add','#185fa5','#0c447c','#042c53'],borderRadius:4}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
      scales:{x:{ticks:{font:{size:10}},grid:{display:false}},
              y:{ticks:{font:{size:10}},grid:{color:'rgba(0,0,0,.06)'}}}}
  });

  const rk=['nanny','adult caregiver','tutor / coach','nutritionist','mental health therapist',
    'chef','driver','household manager','housekeeper / cleaners','lactation consultant',
    'behavioral therapist','physiotherapist','speech therapist'];
  const rows=rk.map(k=>{
    const r=d[k]||{};
    return '<tr><td>'+k+'</td><td class="tc">'+gv(r,'total')+'</td><td>'+gv(r,'thisMonth')+
      '</td><td>'+gv(r,'yesterday')+'</td><td>'+gv(r,'last3Days')+'</td><td>'+gv(r,'last7Days')+
      '</td><td>'+gv(r,'lastMonth')+'</td><td>'+gv(r,'last3Months')+'</td><td>'+(r.Last6Months||0)+'</td></tr>';
  });
  rows.push('<tr><td>maternity nurse <span class="pt">pending</span></td>'+
    '<td class="tc">0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>');
  document.getElementById('tb').innerHTML=rows.join('');
}

load();
</script>
</body>
</html>`);
});

app.listen(PORT, () =>
  console.log('\n  Caring Blocks Dashboard running at http://localhost:' + PORT + '\n')
);

// Supabase 최신 데이터를 넣은 preview.html 생성 (GitHub에는 올리지 않음)
// 실행: node make-preview.js
const fs=require("fs"),path=require("path");
const dir=__dirname,html=fs.readFileSync(path.join(dir,"index.html"),"utf8");
const url=html.match(/SUPA_URL="([^"]+)"/)[1],key=html.match(/SUPA_KEY="([^"]+)"/)[1],table=html.match(/TABLE="([^"]+)"/)[1];
(async()=>{
  const res=await fetch(`${url}/rest/v1/${table}?select=id,data`,{headers:{apikey:key,Authorization:"Bearer "+key}});
  if(!res.ok)throw new Error("Supabase "+res.status);
  const rows={};for(const r of await res.json())rows[r.id]=r.data||{};
  const d=new Date(),p=n=>String(n).padStart(2,"0"),at=`${d.getMonth()+1}/${d.getDate()} ${p(d.getHours())}:${p(d.getMinutes())}`;
  const pre=`<script>window.PRELOAD=${JSON.stringify({at,rows}).replace(/</g,"\\u003c")};</script>\n`;
  const out=html.replace('<script src="https://cdn.jsdelivr.net',pre+'<script src="https://cdn.jsdelivr.net');
  fs.writeFileSync(path.join(dir,"preview.html"),out);
  console.log(`preview.html 생성 · ${at} 기준 · ${Object.keys(rows).length}개 동행`);
})().catch(e=>{console.error(e.message);process.exit(1)});

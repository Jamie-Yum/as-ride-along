// Supabase 최신 데이터를 index.html 안에 넣음 → 인터넷이 막힌 미리보기 창에서도 표시
// GitHub에 올릴 때는 git 필터(strip-data.js)가 이 데이터를 빼고 올림
// 실행: node make-preview.js
const fs=require("fs"),path=require("path");
const file=path.join(__dirname,"index.html");
let html=fs.readFileSync(file,"utf8");
const url=html.match(/SUPA_URL="([^"]+)"/)[1],key=html.match(/SUPA_KEY="([^"]+)"/)[1],table=html.match(/TABLE="([^"]+)"/)[1];
(async()=>{
  const res=await fetch(`${url}/rest/v1/${table}?select=id,data`,{headers:{apikey:key,Authorization:"Bearer "+key}});
  if(!res.ok)throw new Error("Supabase "+res.status);
  const rows={};for(const r of await res.json())rows[r.id]=r.data||{};
  const d=new Date(),p=n=>String(n).padStart(2,"0"),at=`${d.getMonth()+1}/${d.getDate()} ${p(d.getHours())}:${p(d.getMinutes())}`;
  const js=`window.PRELOAD=${JSON.stringify({at,rows}).replace(/</g,"\\u003c")};`;
  html=html.replace(/\/\*PRELOAD-START\*\/[\s\S]*?\/\*PRELOAD-END\*\//,()=>`/*PRELOAD-START*/${js}/*PRELOAD-END*/`);
  fs.writeFileSync(file,html);
  for(const f of ["data.js","preview.html"])try{fs.unlinkSync(path.join(__dirname,f))}catch(e){}
  console.log(`index.html에 데이터 반영 · ${at} 기준 · ${Object.keys(rows).length}개 동행`);
})().catch(e=>{console.error(e.message);process.exit(1)});

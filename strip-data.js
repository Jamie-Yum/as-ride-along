// git clean 필터: index.html 안의 미리보기 데이터를 빼고 저장소에 올림
let s="";process.stdin.setEncoding("utf8");
process.stdin.on("data",c=>s+=c).on("end",()=>process.stdout.write(s.replace(/\/\*PRELOAD-START\*\/[\s\S]*?\/\*PRELOAD-END\*\//,"/*PRELOAD-START*//*PRELOAD-END*/")));

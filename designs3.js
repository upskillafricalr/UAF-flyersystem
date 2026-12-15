/* LICH DESIGNERS - birthday collection (20 designs).
   Every text, shape, photo and logo is its own object. All photos are placeholders: double-click one to upload your own. */
(()=>{
const LGI='<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet"><path d="M50 8l36 12v26c0 24-16 40-36 48C30 86 14 70 14 46V20z" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/><path d="M50 34v30M35 49h30" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>';
let REC=null,CNT3={p:0,l:0},NID=0;
const mkC=(d,w0=736)=>{const K=1080/w0,s=n=>+(n*K).toFixed(1);let np=0,nl=0;
 const R=(l,t,w,h,st="",inner="",c="")=>A(`left:${s(l)}px;top:${s(t)}px;width:${s(w)}px;height:${s(h)}px;min-height:${s(h)}px;${st}`,inner,c);
 const X=(l,t,w,st="",inner="",c="")=>A(`left:${s(l)}px;top:${s(t)}px;width:${s(w)}px;${st}`,inner,c);
 const F=(sz,wt=700,col="#111",fam="UAFSans",ex="")=>`font:${wt} ${s(sz)}px/1.12 ${fam};color:${col};${ex}`;
 const rd=r=>typeof r==="number"?s(r)+"px":r;
 const up=k=>d&&d[k]||"";
 const v=(k,dv,lab,area)=>{if(REC&&!REC.some(x=>x[0]===k))REC.push([k,lab||k,area||/\n/.test(dv)?"area":"text",dv]);return d&&d[k]!==undefined?d[k]:dv};
 const P=(l,t,w,h,bgc="#d5dcec",ic="#98a6c8",rad=0,st="")=>{const k=++np;CNT3.p=Math.max(CNT3.p,np);return R(l,t,w,h,st,bx(`inset:0;border-radius:${rd(rad)};background:${bgc};color:${ic}`,ph(up("pic"+k))))};
 const LG=(l,t,w,h,col="#fff",bg="transparent",st="")=>{const k=++nl;CNT3.l=Math.max(CNT3.l,nl);const q=up("logo"+k);return R(l,t,w,h,st,bx(`inset:0;background:${bg};color:${col}`,q?`<img class="im" src="${q}">`:LGI,"lgp"))};
 /* text object (own field) */
 const t=(k,lab,dv,l,tp,w,sz,wt,col,fam,ex="")=>X(l,tp,w,F(sz,wt,col,fam,ex),br(v(k,dv,lab)));
 /* text on a coloured shape (own field) */
 const pl=(k,lab,dv,l,tp,w,h,bg,sz,wt,col,fam,ex="")=>R(l,tp,w,h,`background:${bg};display:flex;align-items:center;justify-content:center;text-align:center;${F(sz,wt,col,fam,ex)}`,br(v(k,dv,lab)));
 /* text on a circle */
 const arc=(k,lab,dv,cx,cy,r,sz,wt,col,fam,ls,rot=0)=>{const id="ar"+(++NID),z=2*r+sz*3,c=z/2,txt=e(v(k,dv,lab));return R(cx-z/2,cy-z/2,z,z,"",`<svg viewBox="0 0 ${z} ${z}" style="width:100%;height:100%;overflow:visible"><defs><path id="${id}" d="M${c-r},${c} a${r},${r} 0 1,1 ${2*r},0 a${r},${r} 0 1,1 ${-2*r},0"/></defs><text fill="${col}" style="font:${wt} ${s(sz)/K}px ${fam};letter-spacing:${ls}px" transform="rotate(${rot} ${c} ${c})"><textPath href="#${id}">${txt}</textPath></text></svg>`)};
 /* simple flower illustration */
 const fl=(l,tp,z,c1,c2,c3="#f7c64a")=>R(l,tp,z,z,"",`<svg viewBox="0 0 100 100" style="width:100%;height:100%">${[0,72,144,216,288].map(a=>`<circle cx="${50+26*Math.cos(a*Math.PI/180)}" cy="${50+26*Math.sin(a*Math.PI/180)}" r="21" fill="${c1}"/>`).join("")}<circle cx="50" cy="50" r="17" fill="${c2}"/><circle cx="50" cy="50" r="7" fill="${c3}"/></svg>`);
 return{s,R,X,F,P,LG,t,pl,arc,fl,rd}};
const def=(key,name,W,H,cls,build,w0=736)=>{const f=[];REC=f;CNT3={p:0,l:0};try{build(mkC({},w0))}catch(x){console.error(key,x)}REC=null;
 for(let i=1;i<=CNT3.p;i++)f.push(["pic"+i,"Photo "+i+" (upload)","file",""]);for(let i=1;i<=CNT3.l;i++)f.push(["logo"+i,"Logo "+i+" (upload)","file",""]);
 T[key]={lg:"none",ft:"none",name,w:W,h:H,f,r:d=>wrap(cls,build(mkC(d,w0)),"",1)}};

/* 1 ---- Plus one today (white + yellow confetti) */
def("bq1","Birthday: plus one today",1080,1080,"bq1",({s,R,P,t,pl})=>
  R(540,-6,170,66,"background:#f8d870;border-radius:24px;transform:rotate(-14deg);filter:blur(4px)")+R(-24,476,110,70,"background:#f8d870;border-radius:24px;transform:rotate(-24deg);filter:blur(3px)")
 +R(540,572,140,62,"background:#f6cf55;border-radius:24px;transform:rotate(24deg);filter:blur(5px)")
 +P(150,34,376,500,"#f6efd2","#e0d29a",`${s(188)}px ${s(188)}px 0 0`)
 +R(0,420,736,316,"background:linear-gradient(#fff0,#fff 64%)")
 +R(38,204,116,108,"border:6px solid #3a1a1a;border-radius:50%;background:#fff")
 +t("plus","Badge text","PLUS\nONE\nTODAY",56,235,76,16.5,800,"#3a1a1a","UAFSans","text-align:center;line-height:1.15")
 +pl("hp","Pill word","HAPPY",207,442,150,44,"linear-gradient(90deg,#f0401a,#f7a21b)",30,800,"#fff","UAFSans","font-style:italic;border-radius:10px")
 +t("d1","Big letter","D",92,470,160,150,400,"#111","Kaushan","line-height:1")
 +t("d2","Script word 1","birth",345,484,220,64,400,"#111","Kaushan","line-height:1")
 +t("d3","Script word 2","ay",410,548,150,60,400,"#111","Kaushan","line-height:1")
 +t("nm","Name","Nana",285,596,200,44,400,"#111","Anton","letter-spacing:1px")
 +t("ln","Bottom line","GLORIOUS HAPPY BIRTHDAY",100,676,540,13,500,"#333","UAFSans","letter-spacing:.78em;white-space:nowrap"));

/* 2 ---- floral red, ring text */
def("bq2","Birthday: red floral ring",1080,1440,"bq2",({s,R,X,F,P,t,pl,arc,fl})=>
  R(-60,76,456,456,"background:radial-gradient(circle at 30% 30%,#fff,#e9e6e8);border-radius:50%")
 +R(-30,640,520,420,"background:radial-gradient(circle at 60% 40%,#fff,#e6e3e5);border-radius:50%")
 +R(-20,236,404,500,"background:#8a1622;border-radius:50%")
 +R(300,780,420,420,"background:#fff;border-radius:50%")
 +P(322,86,414,820,"#b9514f","#e59a95",`${s(60)}px 0 0 ${s(60)}px`)
 +arc("ring","Ring text","HAPPY BIRTHDAY BEAUTIFUL LITTLE NAME",174,486,192,15,500,"#fff","UAFSans",5.5,-78)
 +t("top","Top line","CELEBRATE IT'S YOUR DAY",160,22,420,11,400,"#f3c6c6","UAFSans","letter-spacing:.38em;white-space:nowrap")
 +fl(48,92,120,"#c93b43","#9d1f2c")+fl(150,100,90,"#f2b3a1","#e98a78")+fl(36,780,120,"#c93b43","#9d1f2c")+fl(130,860,100,"#f6c7ae","#ee9a7f")+fl(40,700,70,"#f4a24a","#e0781f")
 +t("tiny","Small line","PLUS ONE TODAY",124,322,160,6.5,700,"#fff","UAFSans","letter-spacing:.22em")
 +pl("dt","Date","17.02.26",99,338,136,40,"#e8412f",21,700,"#fff","UAFSans","border-radius:0 12px 0 0")
 +t("hb","Big heading","Happy\nBirth\nDay",98,386,300,62,700,"#fff","UAFSans","line-height:1.0;letter-spacing:-1px")
 +R(145,605,94,62,"border:1.5px solid #fff;border-radius:10px")
 +t("wish","Wishes","• More Life\n• Good Health\n• Abundance\n• Prosperity",153,614,86,9.5,500,"#fff","UAFSans","line-height:1.25")
 +R(442,752,172,172,"background:radial-gradient(circle at 35% 30%,#f0463a,#c3202a);border-radius:50%;box-shadow:0 8px 18px #0006")
 +t("bt","Badge text","BEAUTIFUL\nLITTLE\nNAME",442,814,172,20,800,"#fff","UAFSans","text-align:center;line-height:1.05")
 +R(430,-22,340,62,"background:linear-gradient(90deg,#8a6a2a,#f1d98a,#8a6a2a);transform:rotate(-8deg)")
 +R(430,930,340,56,"background:linear-gradient(90deg,#8a6a2a,#f1d98a,#8a6a2a);transform:rotate(-12deg)"));

/* 3 ---- lilac script birthday */
def("bq3","Birthday: lilac script",1080,1350,"bq3",({s,R,P,t,pl,LG})=>
  R(0,0,736,640,"background:linear-gradient(#e9e5f1,#f3f0f8)")
 +P(-50,230,300,360,"#dcd2ee","#b8a6dc",`${s(150)}px ${s(150)}px 0 0`,"opacity:.7")
 +P(500,10,260,560,"#dcd2ee","#b8a6dc",`${s(130)}px ${s(130)}px 0 0`,"opacity:.7")
 +P(170,84,330,560,"#e6dcf5","#b9a5df",`${s(165)}px ${s(165)}px 0 0`)
 +R(0,600,736,320,"background:linear-gradient(#f3f0f800,#d9d0ec 45%,#c7baeb)")
 +LG(24,22,34,40,"#1a1a1a")+t("brand","Brand name","THE BRAND\nNAME",62,24,120,9,800,"#111","UAFSans","line-height:1.1")
 +R(592,532,92,66,"border:2.5px dashed #5b3fb0;border-radius:6px")
 +t("dt","Date","APRIL\n3RD",592,540,92,19,800,"#5b3fb0","UAFSans","text-align:center;line-height:1.1")
 +t("hp","Small word","HAPPY",0,638,736,20,500,"#222","UAFSans","text-align:center;letter-spacing:.5em")
 +t("sc","Script word","Birthday",30,646,676,116,400,"#5b3fb0","MrDafoe","text-align:center;line-height:1")
 +t("nm","Name","ZOE",0,756,736,112,400,"#5b3fb0","ArchivoBlack","text-align:center;line-height:1")
 +t("sur","Surname","OLAWANDE",0,858,736,20,700,"#222","UAFSans","text-align:center;letter-spacing:.04em"));

/* 4 ---- aqua towel, 16 badge */
def("bq4","Birthday: aqua with age badge",1080,1350,"bq4",({s,R,P,t,pl})=>
  P(400,60,330,640,"#9ed6d9","#6fb3b7",`${s(165)}px ${s(165)}px 0 0`,"opacity:.45")
 +P(190,6,350,720,"#dcecee","#9fc3c6",`${s(175)}px ${s(175)}px 0 0`)
 +R(0,560,736,360,"background:linear-gradient(#0c4b5400,#0c4b54 58%,#073139)")
 +R(73,362,134,134,"background:#5d9aa5;border-radius:50%")+R(88,377,104,104,"background:#fff;border-radius:50%")
 +t("age","Age","16",88,404,104,60,800,"#111","Anton","text-align:center;line-height:1.1")
 +t("hp","Script word","Happy",158,566,240,60,400,"#e0242b","SaintD","line-height:1;transform:rotate(-4deg)")
 +t("bd","Big word","BIRTHDAY",138,660,420,82,400,"#fff","Anton","line-height:1;letter-spacing:-.5px")
 +t("nm","Name","REBECCA M. MORRISON",196,756,340,23,400,"#fff","FiraXC","")
 +t("msg","Message","to a truly wonderful Child!\nWishing you a day filled with\nlove, laughter and everything\nthat bring you joy",190,794,330,18,400,"#fff","FiraXC","text-align:center;line-height:1.1"));

/* 5 ---- Delight: dark maroon with gold seal */
def("bq5","Birthday: gold seal (maroon)",1080,1267,"bq5",({s,R,X,F,P,t,pl})=>
  R(0,0,736,862,"background:linear-gradient(90deg,#5c2f3c,#7a4455 30%,#5c2f3c 70%,#4a2530)")
 +R(120,0,500,640,"background:linear-gradient(#a98b9b44,#00000000)")
 +P(205,56,290,560,"#e9c8a0","#c29a6c",`${s(145)}px ${s(145)}px 0 0`)
 +R(0,420,735,442,"background:linear-gradient(#2a101400,#2a1014 40%,#1a090c)")
 +t("hp","Small words","HAPPY\nBIRTHDAY",78,546,200,30,400,"#fff","UAFSans","line-height:1.05")
 +t("nm","Script name","DELIGHT",148,610,430,72,400,"#fff","GreatVibes","line-height:1")
 +t("sur","Surname","SAMUEL",186,700,340,68,400,"#f9bf1f","Lilita","line-height:1;letter-spacing:1px;text-shadow:3px 3px 0 #0006")
 +pl("c1","Chip 1","LONG LIFE",213,787,95,21,"#b31c27",11,600,"#fff","UAFSans")+pl("c2","Chip 2","PROSPERITY",313,787,106,21,"#fff",11,600,"#222","UAFSans")+pl("c3","Chip 3","HAPPINESS",428,787,100,21,"#f9bf1f",11,600,"#222","UAFSans")
 +t("ln","Bottom text","Celebrating Years of Grace, Strength & Success\nCheers to a New Chapter of Greatness",0,818,735,12.5,400,"#fff","Playfair","text-align:center;line-height:1.25")
 +R(556,670,130,120,"background:radial-gradient(circle at 35% 30%,#f6d9a0,#c98a3d 70%);border-radius:50%;box-shadow:0 6px 14px #0008")
 +R(566,680,110,100,"border:2px dashed #7b4a14;border-radius:50%")
 +t("dt","Date","2ND\nOCT.\n2025",556,693,130,19,800,"#3b2008","UAFSans","text-align:center;line-height:1.15"));

/* 6 ---- circle, orange ring (french style) */
def("bq6","Birthday: orange ring + crown",1080,1080,"bq6",({s,R,X,F,P,t,pl,arc})=>
  R(40,26,660,690,"background:#ff3d0a;border-radius:50%")
 +R(76,86,590,590,"background:#fff;border-radius:50%;box-shadow:inset 0 0 0 4px #fff")
 +R(96,104,555,560,"border:3px solid #0f7a78;border-radius:50%;border-color:transparent #0f7a78 #0f7a78 transparent;transform:rotate(18deg)")
 +P(62,20,300,700,"#c9b79c","#9a8566",`${s(150)}px ${s(150)}px 0 0`)
 +arc("arc","Top arc","Joyeux   Anniversaire",368,356,246,15,500,"#0f7a78","UAFSans",10,28)
 +t("h1","Big word","Happy",358,205,300,150,700,"#0c6e6c","Antonio","line-height:1;letter-spacing:-2px")
 +t("h2","Script word","Birthday",368,360,260,60,400,"#d33a1f","Yellowtail","line-height:1")
 +t("nm","Name","Anselvie Mouassa",392,422,250,17,400,"#333","Marcellus","letter-spacing:.5px")
 +R(386,466,120,110,"background:#b31c27;clip-path:polygon(0 100%,0 30%,15% 55%,30% 15%,50% 50%,70% 15%,85% 55%,100% 30%,100% 100%)")
 +R(396,534,100,90,"background:#b31c27;border-radius:50%;box-shadow:0 0 0 4px #e9b8b8")
 +t("qu","Small line","La QUEEN\ndu",412,506,70,9,500,"#fff","Playfair","text-align:center;font-style:italic;line-height:1.1")
 +t("dy","Day","23",404,560,84,44,400,"#fff","Antonio","text-align:center;line-height:1")
 +t("mo","Month","MAI",462,584,30,9,500,"#fff","UAFSans"));

/* 7 ---- blue band, vertical title */
def("bq7","Birthday: blue vertical title",1080,1080,"bq7",({s,R,P,t,pl,LG})=>
  R(0,0,200,736,"background:linear-gradient(90deg,#1a1aa8,#2323c4)")
 +R(200,0,540,736,"background:#f4f4f6")
 +R(300,0,436,520,"background:#a9bfe0;border-radius:0 0 0 240px")
 +P(318,10,418,726,"#b4c6e4","#6f89c4",`${s(210)}px 0 0 0`)
 +R(236,450,520,300,"border-top:7px solid #1c1cb0;border-left:7px solid #1c1cb0;border-radius:260px 0 0 0")
 +R(236,462,520,300,"border-top:3px solid #fff;border-left:3px solid #fff;border-radius:260px 0 0 0")
 +t("hb","Vertical title","HAPPY BIRTHDAY",26,70,150,86,400,"#fff","Anton","writing-mode:vertical-rl;transform:rotate(180deg);font-style:italic;line-height:1;letter-spacing:2px;background:linear-gradient(90deg,#fff,#9aa3d8);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;white-space:nowrap")
 +t("nm","Vertical name","Gbemisola",206,255,40,34,400,"#111","Playfair","writing-mode:vertical-rl;line-height:1;white-space:nowrap"));

/* 8 ---- story, neon script */
def("bq8","Birthday story: neon script",1080,1920,"bq8",({s,R,P,t,pl})=>
  R(195,0,360,470,"background:linear-gradient(#e6e9f2,#c9cfe0);border-radius:0 0 46px 46px;box-shadow:0 0 22px #1e5cff")
 +P(36,130,664,840,"#a9b6df","#6a7fc4",`${s(332)}px ${s(332)}px 0 0`)
 +R(0,830,736,478,"background:linear-gradient(#0a1c8c00,#0a1c8c 42%,#06115e)")
 +pl("pill","Pill","Happy Birthday",500,914,218,44,"#e8283c",23,700,"#fff","UAFPop","border-radius:24px")
 +t("msg","Message","\"Wishing you a day filled with love\nlaughter and celebration\"",304,980,430,22,500,"#fff","UAFPop","line-height:1.28")
 +t("nm","Neon name","Motunrayo",24,1070,720,168,400,"#fff","Yellowtail","line-height:1.05;text-shadow:0 0 6px #4a8dff,0 0 16px #1e5cff,0 0 30px #1e5cff"));

/* 9 ---- maroon with two portraits */
def("bq9","Birthday: maroon double portrait",1080,1537,"bq9",({s,R,P,t,pl,arc})=>
  R(0,0,735,520,"background:radial-gradient(circle at 50% 36%,#8a2d1c,#5a1410 60%,#3c0b09)")
 +R(120,92,480,480,"border:3px solid #a8643c66;border-radius:50%")
 +P(352,170,282,420,"#d2a591","#a37461",`${s(141)}px ${s(141)}px 0 0`,"opacity:.9")
 +P(168,176,312,560,"#e0b49c","#b18068",`${s(156)}px ${s(156)}px 0 0`)
 +t("l","Wishes","-LONG LIFE\n-PROSPERITY\n-GOOD HEALTH\n-MORE MONEY",38,82,150,10.5,500,"#fff","UAFSans","line-height:1.3;letter-spacing:.04em")
 +pl("pl","Badge","PLUS\nONE",606,90,80,80,"#a8827a",19,700,"#fff","UAFSans","border-radius:50%;line-height:1.1")
 +R(40,338,72,160,"border:1.5px solid #fff")
 +t("d1","Day","15TH",44,364,64,27,800,"#fff","Anton","text-align:center;line-height:1")+R(52,414,48,2,"background:#fff")
 +t("d2","Month","OCT",44,418,64,30,800,"#fff","Anton","text-align:center;line-height:1")
 +pl("d3","Year","2025",54,476,60,24,"#d9b8a4",17,800,"#5a1410","Anton")
 +R(0,590,735,456,"background:linear-gradient(#3c0b0900,#3c0b09 24%,#4a0f0c)")
 +t("nm","Script name","Aminat",118,590,520,196,400,"#fff","Allura","line-height:1")
 +R(126,804,508,2,"background:#fff")
 +t("sur","Surname","Abdulkareem",318,822,330,44,700,"#fff","Playfair","line-height:1")
 +R(124,926,488,78,"border:3px solid #e2c3aa;border-radius:40px;background:#5a1b17")
 +t("msg","Message","Wishing you a day filled with happiness and a year\nfilled with happiness and joy. Enjoy your day Dear.",134,944,470,17.5,700,"#fff","Playfair","text-align:center;line-height:1.28"));

/* 10 ---- peach, big ghost words */
def("bq10","Birthday: peach glow",1080,1350,"bq10",({s,R,P,t,pl})=>
  t("g1","Ghost line 1","HAPPY",20,38,700,190,400,"#f7a366","Anton","opacity:.5;line-height:1;letter-spacing:2px")
 +t("g2","Ghost line 2","BIRTHDAY",20,204,700,190,400,"#f7a366","Anton","opacity:.3;line-height:1;letter-spacing:2px")
 +t("top","Top line","WISH BY YOUR BRAND NAME",0,20,735,12,700,"#c98a56","UAFSans","text-align:center;letter-spacing:.4em")
 +P(86,150,470,570,"#f3cfae","#d9a173",`${s(235)}px ${s(235)}px 0 0`)
 +R(0,600,735,320,"background:linear-gradient(#fde7d200,#fde7d2 55%)")
 +R(54,331,126,126,"background:radial-gradient(circle at 35% 30%,#d9732a,#6d2a0c);border-radius:50%")
 +t("dt","Date","MAY\n1ST, 2026",54,374,126,24,800,"#fff","UAFSans","text-align:center;line-height:1.05")
 +t("pl","Plus one","+1",530,314,180,130,400,"#7a3a14","Anton","line-height:1")
 +t("nm","Name","FAVOUR",56,619,200,40,400,"#4a1d0a","Anton","line-height:1")
 +pl("sur","Surname","EMMANUEL",53,656,180,32,"#f7b500",26,400,"#4a1d0a","Anton")
 +t("bl","Blessing","MORE\nDIVINE\nBLESSINGS",590,632,130,17,400,"#4a1d0a","Anton","line-height:1.15")
 +t("h1","Heading 1","HAPPY",0,722,735,110,400,"#5a2208","Anton","text-align:center;line-height:.95")
 +t("h2","Heading 2","BIRTHDAY",0,800,735,110,400,"#5a2208","Anton","text-align:center;line-height:.95"));

/* 11 ---- crimson with blinds + gold seal */
def("bq11","Birthday: crimson with gold seal",1080,1440,"bq11",({s,R,P,t,pl})=>
  R(0,0,736,981,"background:linear-gradient(#c8203f,#7a0f26 55%,#2a0510)")
 +[80,144,208,272,336,400].map(y=>R(56,y,242,40,"background:#ff4a6c88;filter:blur(2px)")+R(438,y,242,40,"background:#ff4a6c88;filter:blur(2px)")).join("")
 +P(190,96,404,720,"#c9747f","#a0434f",`${s(202)}px ${s(202)}px 0 0`)
 +R(0,600,736,381,"background:linear-gradient(#2a051000,#2a0510 40%)")
 +R(88,446,134,128,"background:radial-gradient(circle at 35% 30%,#f6c79b,#b8602c 72%);border-radius:50%;box-shadow:0 6px 14px #0008")
 +R(98,456,114,108,"border:2px dashed #7a3412;border-radius:50%")
 +t("dt","Date","Mar.\n4th",88,484,134,28,800,"#3b1606","UAFSerif","text-align:center;line-height:1.05")
 +pl("hp","Pill","HAPPY BIRTHDAY",258,666,240,36,"#c1122d",19.5,500,"#fff","UAFSans","border:2px solid #ff4a6c;border-radius:5px;letter-spacing:.06em")
 +t("nm","Name","Gbemisola",126,686,500,86,400,"#f7b27a","Marcellus","line-height:1;background:linear-gradient(90deg,#f7c9a0,#f08a3c);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;white-space:nowrap")
 +t("sur","Surname","B A B A L O L A",146,780,420,24,800,"#fff","UAFSans","letter-spacing:.24em;white-space:nowrap")
 +R(434,786,162,18,"background:#c8102e")
 +t("msg","Message","WISHING YOU JOY, PEACE, SUCCESS, AND COUNTLESS BEAUTIFUL MOMENTS AHEAD.",152,826,450,8.5,400,"#fff","Playfair","white-space:nowrap")
 +R(154,846,440,2,"background:linear-gradient(90deg,#c8102e,#c8102e00)")
 +R(650,470,90,30,"background:#f5c53a;transform:rotate(-12deg);filter:blur(1px)")+R(-10,540,50,60,"background:#f5c53a;transform:rotate(-24deg);filter:blur(1px)")+R(670,730,40,70,"background:#f5c53a;transform:rotate(20deg);filter:blur(1px)"));

/* 12 ---- orange blobs, two portraits */
def("bq12","Birthday: orange blobs",1080,1350,"bq12",({s,R,P,t,pl})=>
  t("top","Top line","H A P P Y   B I R T H D A Y",0,40,736,17,400,"#222","UAFSans","text-align:center;letter-spacing:.2em")
 +R(60,86,300,380,"background:#f2730a;border-radius:150px")+R(250,90,400,240,"background:#f2730a;border-radius:120px")+R(470,250,180,320,"background:#f58a1e;border-radius:90px")
 +R(0,540,736,380,"background:linear-gradient(#f2730a00,#f2730a 52%,#ef6a05)")
 +P(70,86,390,520,"#c9784a","#e9a47a",`${s(195)}px ${s(195)}px 0 0`)
 +P(380,344,236,330,"#cf8250","#ecaa80",`${s(118)}px ${s(118)}px 0 0`)
 +R(-40,740,200,200,"background:#f9d71c;border-radius:50%")+R(640,720,120,120,"background:#f9d71c;border-radius:50%")+R(240,860,160,100,"background:#f9d71c;border-radius:50%")
 +R(548,182,162,162,"background:#fff;border-radius:50%")+R(556,190,146,146,"background:#6aaa1e;border-radius:50%")
 +t("m","Month","MARCH",556,214,146,16,800,"#fff","UAFSans","text-align:center;letter-spacing:.1em")
 +t("dy","Day","18",556,226,146,76,800,"#fff","UAFSans","text-align:center;line-height:1.05")
 +t("yr","Year","2024",556,300,146,15,800,"#fff","UAFSans","text-align:center;letter-spacing:.14em")
 +t("sm","Small message","May this new year bring you deeper joy, fresh\ninspiration, and countless blessings.\nKeep shining, keep creating, and keep being the\nlight that you are!\n\nMuch love and blessings",96,490,230,8,400,"#fff","UAFSans","line-height:1.25")
 +t("nm","Script name","Befere",118,556,520,190,400,"#fff","Allura","line-height:1")
 +t("sur","Surname","ANGOZIDE",358,725,260,24,800,"#f9d71c","UAFSans","letter-spacing:.2em")
 +t("msg","Message","Today, we celebrate the incredible woman you are—one who loves God deeply,\ninspires the younger generation with grace, and radiates creativity in all that you do.\nYour passion for faith, your kindness, and your ability to bring beauty into the world\nthrough your gifts are truly remarkable.",70,802,600,12.2,500,"#fff","UAFSans","text-align:center;line-height:1.25")
);

/* 13 ---- red swirl, tall script */
def("bq13","Birthday: red swirl + big script",1080,1350,"bq13",({s,R,P,t,pl})=>
  R(-120,-80,780,740,"background:radial-gradient(circle at 45% 42%,#ff2a10,#e12418 55%,#f06a60 78%);border-radius:50%")
 +R(0,520,736,400,"background:linear-gradient(#7a0a0e00,#7a0a0e 52%,#4a0509)")
 +t("top","Top line","DESIGNED BY YOUR BRAND PRO",0,126,736,10,500,"#fff","UAFSans","text-align:center;letter-spacing:.4em")
 +P(84,194,520,720,"#e4b7bc","#c0868e",`${s(260)}px ${s(260)}px 0 0`)
 +t("dt","Date","06 /01",143,410,100,25,700,"#fff","UAFSans","")
 +pl("c1","Chip 1","PROSPÉRITÉ",477,536,180,40,"#2fb59c",22,500,"#fff","UAFSans","border-radius:4px")
 +pl("c2","Chip 2","BONHEUR",477,588,180,40,"#f6ef4a",22,500,"#10205a","UAFSans","border-radius:4px")
 +t("nm","Script name","Jessica",100,520,560,150,400,"#fff","GreatVibes","line-height:1.05;transform:rotate(-3deg);transform-origin:0 100%")
 +t("hb","Wish","HAPPY\nBIRTHDAY\nTO YOU",281,732,160,19,500,"#fff","UAFSans","line-height:1.3;letter-spacing:.08em"));

/* 14 ---- teal gradient, two portraits */
def("bq14","Birthday: teal two portraits",1080,1231,"bq14",({s,R,P,t,pl})=>
  R(430,120,330,380,"background:#3a9a4acc;border-radius:50%;filter:blur(30px)")
 +P(56,176,362,664,"#4d9b93","#7fc2b9",`${s(181)}px ${s(181)}px 0 0`)
 +P(372,300,290,540,"#4d9b93","#7fc2b9",`${s(145)}px ${s(145)}px 0 0`)
 +R(0,520,736,319,"background:linear-gradient(#0f8e7800,#0f8e78 55%,#0b7a68)")
 +R(24,318,116,116,"background:#bfe0fa;border:4px solid #fff;border-radius:50%")
 +t("dt","Date","15\nAOÛT",24,346,116,26,800,"#111","UAFPop","text-align:center;line-height:1.05")
 +t("hp","Small word","happy",248,578,240,64,700,"#fff","UAFPop","line-height:1;letter-spacing:-1px")
 +t("bd","Big word","Birthday",146,628,450,98,700,"#cfe9fb","Rubik","line-height:1;background:linear-gradient(#ffffff,#9fd2f2);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:-2px")
 +t("nm","Name","LA BESTY",0,732,736,24,700,"#fff","UAFPop","text-align:center")
 +pl("c1","Chip 1","LONG LIFE",157,767,131,34,"#fff",17,700,"#111","UAFPop")+pl("c2","Chip 2","PROSPERITY",297,767,131,34,"#b9defb",17,700,"#111","UAFPop")+pl("c3","Chip 3","GOODHEALTH",437,767,131,34,"#111",17,700,"#fff","UAFPop"));

/* 15 ---- sky + green, red date circle */
def("bq15","Birthday: sky and green",1080,1080,"bq15",({s,R,P,t,pl})=>
  R(540,60,300,420,"background:#3f9a3c99;border-radius:50%;filter:blur(26px)")+R(-60,430,300,260,"background:#3f9a3c99;border-radius:50%;filter:blur(24px)")
 +P(190,110,330,600,"#c9d4c0","#97a68c",`${s(165)}px ${s(165)}px 0 0`)
 +R(0,470,736,266,"background:linear-gradient(#59b84a00,#3aa83a 62%,#2e9a32)")
 +R(570,288,132,132,"background:#e3171f;border:4px solid #fff;border-radius:50%")
 +t("dt","Date","12\nAOÛT",570,322,132,30,800,"#fff","UAFPop","text-align:center;line-height:1.05")
 +t("hp","Small word","happy",92,432,200,40,700,"#fff","UAFPop","line-height:1")
 +t("bd","Big word","Birthday",94,468,560,122,700,"#fff","Rubik","line-height:1;letter-spacing:-2px;text-shadow:0 3px 6px #0004")
 +t("nm","Name","La besty",288,578,200,28,700,"#fff","Rubik","line-height:1")
 +t("msg","Message","Aujourd'hui je me dis qu'une des qualités fondamentales pour vivre à deux\nc'est la générosité.",40,652,656,15.5,400,"#fff","UAFPop","text-align:center;line-height:1.3"));

/* 16 ---- dark grey, hand-lettered */
def("bq16","Birthday: dark hand lettering",1080,1080,"bq16",({s,R,P,t,pl})=>
  R(0,0,736,736,"background:radial-gradient(circle at 50% 30%,#8d8d86,#4a4a46 55%,#1c1c1a)")
 +R(-6,-6,100,100,"background:radial-gradient(#fff 1.6px,transparent 2px) 0 0/9px 9px")+R(650,-6,100,100,"background:radial-gradient(#fff 1.6px,transparent 2px) 0 0/9px 9px")+R(-6,640,100,100,"background:radial-gradient(#fff 1.6px,transparent 2px) 0 0/9px 9px")
 +P(140,86,330,520,"#a8a8a2","#7c7c76",`${s(165)}px ${s(165)}px 0 0`)
 +R(0,480,736,256,"background:linear-gradient(#10101000,#101010 70%)")
 +t("top","Top line","LOVE FROM YOUR BRAND DESIGN",0,26,736,11,500,"#fff","UAFSans","text-align:center;letter-spacing:.5em")
 +R(26,322,116,116,"background:#fff;border-radius:50%")
 +t("dt","Date","29\nAOÛT",26,350,116,28,800,"#111","UAFPop","text-align:center;line-height:1.05")
 +t("wish","Wishes","PROSPÉRITÉ\nSANTÉ\nBONHEUR",536,338,120,12.5,500,"#fff","UAFPop","text-align:center;line-height:1.25")
 +t("hp","Small word","HAPPY",248,462,120,24,800,"#fff","UAFPop","letter-spacing:.06em")
 +t("bd","Script word","Birthday",160,476,440,120,400,"#fff","CaveatBrush","line-height:1")
 +R(360,432,100,6,"background:#fff;transform:rotate(-10deg);border-radius:3px")+R(374,448,80,6,"background:#fff;transform:rotate(-10deg);border-radius:3px")
 +R(466,456,26,26,"background:#fff;border-radius:50%")+R(196,602,24,24,"background:#fff;border-radius:50%")+R(228,590,12,12,"background:#fff;border-radius:50%")
 +R(255,596,110,6,"background:#fff;transform:rotate(-14deg);border-radius:3px")+R(270,612,90,6,"background:#fff;transform:rotate(-14deg);border-radius:3px"));

/* 17 ---- light blue, tall red title */
def("bq17","Birthday: tall red title",1080,1267,"bq17",({s,R,P,t,pl})=>
  R(0,0,735,862,"background:linear-gradient(160deg,#a9dcf2,#e4f4fb 50%,#fff)")
 +R(520,-40,300,300,"background:#ffffff66;border-radius:50%")+R(-80,600,300,60,"background:#ffffffaa;transform:rotate(55deg)")+R(-40,650,300,40,"background:#ffffffaa;transform:rotate(55deg)")
 +P(-20,20,340,440,"#8fc8e8","#6fb1d8",`${s(170)}px ${s(170)}px 0 0`,"opacity:.35")
 +t("para","Faint paragraph","En ce jour aussi merveilleux que celui-ci, une mélodie retentit sans exprimer les paroles, la nature dégage une sensation",556,88,140,12.5,400,"#9fb4c4","UAFPop","text-align:justify;line-height:1.3")
 +P(142,100,340,600,"#d7e6ef","#a3bfd0",`${s(170)}px ${s(170)}px 0 0`)
 +t("top","Top line","GRACIAS MITI",0,54,736,26,400,"#fff","UAFSans","text-align:center;letter-spacing:.3em")
 +t("jo","Big word","Joyeux",150,408,520,196,700,"#c4161c","Antonio","line-height:1;background:linear-gradient(#c4161c,#7a0c14);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;white-space:nowrap")
 +t("an","Second word","Anniversaire",383,706,250,22,400,"#8a3a14","UAFPop","")
 +pl("t1","Tag 1","ELEGANCE",18,355,150,42,"linear-gradient(90deg,#3c0a50,#8a22b0)",17,500,"#fff","UAFPop","transform:rotate(-32deg);border-radius:3px")
 +pl("t2","Tag 2","ELEVATION",560,268,150,42,"linear-gradient(90deg,#ff2a1a,#ffb800)",17,500,"#fff","UAFPop","transform:rotate(52deg);border-radius:3px;border:2px solid #ffe14d")
 +pl("t3","Tag 3","EXCELLENCE",262,756,178,44,"linear-gradient(90deg,#0b5a1a,#1c8a2c)",17,500,"#fff","UAFPop","transform:rotate(8deg);border-radius:3px")
 +R(566,522,92,92,"background:#fff;border:2px solid #3a1060;border-radius:50%")
 +t("dt","Date","20\nAvril",566,543,92,24,700,"#3a1060","UAFPop","text-align:center;line-height:1.1"));

/* 18 ---- brown + orange ribbon, BIRTH */
def("bq18","Birthday: brown with big BIRTH",1080,1181,"bq18",({s,R,P,t,pl,LG})=>
  R(0,0,736,805,"background:radial-gradient(circle at 60% 20%,#8a4210,#4a1a0c 55%,#2a0c08)")
 +R(-60,40,520,160,"border:46px solid #d98a2a55;border-radius:50%;transform:rotate(18deg)")+R(300,520,520,200,"border:46px solid #d98a2a44;border-radius:50%;transform:rotate(-30deg)")
 +t("bg","Big word","BIRTH",150,152,520,230,400,"#f2730a","Anton","line-height:1;background:linear-gradient(#ffa21f,#d4400c 80%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:2px")
 +P(150,254,470,551,"#a8b3dc","#7f8dc4",`${s(235)}px ${s(235)}px 0 0`)
 +t("hb","Script heading","Happy Birthday",120,36,500,74,400,"#fff","GreatVibes","line-height:1")
 +t("nm","Script name","Leatitia",16,414,300,92,400,"#fff","GreatVibes","line-height:1;transform:rotate(-6deg)")
 +R(606,441,104,102,"border:1px solid #a06a2a;border-radius:8px")
 +t("dy","Day","09",606,452,104,46,800,"#fff","UAFPop","text-align:center;line-height:1")
 +t("mo","Month","AOÛT",606,500,104,18,500,"#f2a21f","UAFPop","text-align:center")
 +pl("c1","Chip 1","SUCCES",20,650,84,20,"#f2730a",11,700,"#fff","UAFPop","border-radius:10px")+pl("c2","Chip 2","PROSP...",108,650,84,20,"#b01fd0",11,700,"#fff","UAFPop","border-radius:10px")+pl("c3","Chip 3","REUSSIR",196,650,86,20,"#fff",11,700,"#3a1a10","UAFPop","border-radius:10px")
 +LG(636,278,24,20,"#fff")
 +t("cr","Credit line","DESIGN BY\nYour Name",0,744,736,9,500,"#fff","UAFPop","text-align:center;line-height:1.2;letter-spacing:.2em"));

/* 19 ---- orange gradient Poppins */
def("bq19","Birthday: orange gradient on black",1080,1350,"bq19",({s,R,P,t,pl,arc})=>
  R(-60,-60,300,200,"border:6px solid #b8651f55;border-radius:50%")
 +R(90,98,60,40,"background:#f08a2a;filter:blur(3px);transform:rotate(20deg)")+R(520,350,50,34,"background:#f0742a;filter:blur(3px)")+R(30,676,60,44,"background:#f0742a;filter:blur(3px)")+R(600,660,140,150,"background:#f0742a;border-radius:50%;filter:blur(14px)")
 +t("h1","Heading 1","Happy",150,86,470,140,500,"#f6532a","UAFPop","line-height:1;background:linear-gradient(90deg,#f6401a,#f9a520);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:-2px;text-align:center")
 +t("h2","Heading 2","Birthday",96,206,560,120,500,"#f9a520","UAFPop","line-height:1;background:linear-gradient(90deg,#f9b21f,#f6532a);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:-2px;text-align:center")
 +P(130,276,430,644,"#d9835a","#f0b08e",`${s(215)}px ${s(215)}px 0 0`)
 +R(0,700,735,220,"background:linear-gradient(#0c060200,#0c0602 60%)")
 +arc("ring","Ring text","Happy Birthday Happy Birthday ",148,447,50,12,500,"#f6532a","UAFPop",1.5,-90)
 +t("dt","Date","25TH\nDEC",96,424,104,23,800,"#fff","UAFPop","text-align:center;line-height:1")
 +t("msg","Message","Another year older, keep getting stronger, wisher, funnier and more amazing! Have a very happy birthday, my friend!",490,392,190,12.2,500,"#fff","UAFPop","line-height:1.3")
 +t("nm","Name","MERCY",247,714,240,44,700,"#f6532a","UAFPop","letter-spacing:.06em;background:linear-gradient(90deg,#f6401a,#f9a520);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent")
 +t("sur","Script surname","Prettie",236,750,270,110,400,"#fff","SaintD","line-height:1;text-align:center"));

/* 20 ---- warm dark room, yellow curve */
def("bq20","Birthday: warm room + yellow curve",1080,1350,"bq20",({s,R,P,t,pl,arc,LG})=>
  R(-120,-100,520,480,"background:radial-gradient(circle,#d98a2acc,#d98a2a00 70%)")
 +R(600,100,120,120,"background:radial-gradient(circle,#ffe9a8,#d9962a 50%,#00000000 72%);border-radius:50%")
 +P(165,95,420,700,"#2c4a96","#6b86cf",`${s(210)}px ${s(210)}px 0 0`)
 +R(0,640,736,280,"background:linear-gradient(#0a0e2800,#0a0e28 60%,#060820)")
 +R(112,50,540,760,"",'<svg viewBox="0 0 540 760" style="width:100%;height:100%" fill="none" stroke="#f9c21f" stroke-width="7" stroke-linecap="round"><path d="M348 6C375 70 372 140 300 172 190 215 60 300 24 400 -10 520 80 600 220 580 360 560 480 520 520 580 556 640 530 700 520 724"/></svg>')
 +R(476,178,146,132,"",'<svg viewBox="0 0 146 132" style="width:100%;height:100%" fill="#00000066" stroke="#f9c21f" stroke-width="4"><path d="M73 126C20 86 6 56 6 38 6 18 22 6 40 6c14 0 26 8 33 20C80 14 92 6 106 6c18 0 34 12 34 32 0 18-14 48-67 88z"/></svg>')
 +t("pl","Heart text","PLUS ONE\n» TODAY",476,222,146,15,700,"#fff","UAFPop","text-align:center;font-style:italic;line-height:1.25")
 +t("hp","Heading 1","happy",190,616,230,56,700,"#fff","UAFPop","line-height:1;font-style:italic;letter-spacing:-1px")
 +t("bd","Heading 2","Birthday",96,668,330,60,700,"#f9c21f","UAFPop","line-height:1;font-style:italic;letter-spacing:-1.5px")
 +R(178,736,160,36,"background:linear-gradient(90deg,#2a9a2a,#8ee03a);border-radius:100% 0 100% 0;transform:rotate(8deg)")
 +t("sc","Script name","Breagit",430,630,200,34,400,"#f9c21f","Allura","line-height:1")
 +t("nm","Name","Breagit\nChemutai",421,672,240,34,600,"#fff","UAFPop","line-height:1.1")
 +R(143,803,52,1,"background:#fff9")+t("wc","Line","We celebrate you",205,790,190,19,400,"#fff","UAFPop","")+R(380,803,52,1,"background:#fff9")
 +R(440,797,36,12,"background:#f9c21f;border-radius:6px")+t("dt","Date","14.06.2025",486,790,160,21,600,"#fff","UAFPop","")
 +R(204,848,150,28,"border:2px solid #fff9;border-radius:14px")
 +t("hd","Social handle","@yourhandle",312,852,200,13,500,"#fff","UAFPop",""));

/* ===================== greetings, Christmas, church and promo collection ===================== */
const SVX=(R,l,t,w,h,svg,st="")=>R(l,t,w,h,st,svg.replace("<svg",'<svg style="width:100%;height:100%;overflow:visible"'));
const HAT=(c="#d8232a")=>`<svg viewBox="0 0 300 230"><path d="M24 178C34 84 118 22 214 30c46 4 74 40 70 86-20-22-50-30-76-22-58 14-102 54-120 112z" fill="${c}"/><path d="M60 100C100 56 160 38 214 40c-30 16-56 34-76 60-24 30-50 40-78 0z" fill="#ffffff22"/><path d="M14 166c-8 36 34 56 78 60 70 6 130-18 170-58 20-24 4-54-18-62-62 36-134 26-170 4-34-12-56 8-60 56z" fill="#fff" stroke="#e4dede" stroke-width="4"/><circle cx="262" cy="136" r="34" fill="#fff" stroke="#e4dede" stroke-width="4"/></svg>`;
const HOLLY=`<svg viewBox="0 0 170 130"><path d="M10 78q30-60 74-36-10 36-46 56-12-24-28-20z" fill="#2c8f3a"/><path d="M84 66q54-70 78-4-22 46-66 44z" fill="#37a444"/><path d="M60 40q30-40 56-8-22 24-56 8z" fill="#2c8f3a"/><circle cx="70" cy="92" r="12" fill="#d11f2a"/><circle cx="94" cy="100" r="12" fill="#d11f2a"/><circle cx="76" cy="112" r="12" fill="#b3131d"/></svg>`;
const SNOW=c=>`<svg viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round">${[0,60,120].map(a=>`<g transform="rotate(${a} 50 50)"><path d="M50 6V94M38 16L50 28L62 16M38 84L50 72L62 84"/></g>`).join("")}</svg>`;
const STAR4=c=>`<svg viewBox="0 0 100 100"><path d="M50 2C55 38 62 45 98 50 62 55 55 62 50 98 45 62 38 55 2 50 38 45 45 38 50 2z" fill="${c}"/></svg>`;
const BOW=`<svg viewBox="0 0 250 170"><path d="M125 70C80 10 14 24 6 62c-2 30 60 40 119 8z" fill="#c8101e" stroke="#d9a84a" stroke-width="4"/><path d="M125 70c45-60 111-46 119-8 2 30-60 40-119 8z" fill="#c8101e" stroke="#d9a84a" stroke-width="4"/><path d="M118 80L40 160 92 128zM132 80l78 80-52-32z" fill="#a50c18" stroke="#d9a84a" stroke-width="4"/><rect x="98" y="52" width="54" height="40" rx="6" fill="#d8182a" stroke="#d9a84a" stroke-width="4"/></svg>`;
const CANE=`<svg viewBox="0 0 70 100"><path d="M18 98V36C18 8 56 8 56 38" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M18 98V36C18 8 56 8 56 38" fill="none" stroke="#d11f2a" stroke-width="14" stroke-linecap="round" stroke-dasharray="9 11"/></svg>`;
const ORN=(c1,c2)=>`radial-gradient(circle at 35% 30%,${c1},${c2} 75%)`;
const OUT=(w,c)=>`paint-order:stroke fill;-webkit-text-stroke:${w}px ${c};`;

/* 21 ---- tag: HAPPY BIRTHDAY TO YOU (blocks) */
def("cx1","Greeting tag: blocks (red + slate)",1080,1080,"cx1",({s,R,t,pl})=>
  R(82,250,258,2,"background:#e8283a;transform:rotate(-3deg)")+R(142,296,110,2,"background:#f5a400")+R(470,288,110,2,"background:#f5a400")+R(330,355,252,2,"background:#e8283a;transform:rotate(-4deg)")+R(160,392,110,2,"background:#f5a400")+R(330,418,258,2,"background:#f5a400;transform:rotate(-3deg)")
 +pl("a","Red block text","HAPPY",240,214,205,82,"#e8283a",40,600,"#fff","UAFSans","letter-spacing:.12em")
 +pl("b","Slate bar text","BIRTHDAY",58,284,448,110,"#505c85",50,600,"#fff","UAFSans","letter-spacing:.14em;clip-path:polygon(0 12%,100% 0,100% 88%,0 100%)")
 +pl("c","Orange block text","TO YOU",285,376,138,44,"#f5a400",27,600,"#222","UAFSans","letter-spacing:.14em")
,640);

/* 22 ---- tag: red + navy italic */
def("cx2","Greeting tag: red + navy italic",1080,1080,"cx2",({s,R,t,pl})=>
  R(98,190,468,258,"border:2px solid #e8283a;transform:skewX(-16deg)")
 +pl("a","Red block text","HAPPY",32,212,495,100,"#f0383c",62,800,"#fff","UAFSans","font-style:italic;clip-path:polygon(6% 0,100% 0,95.5% 100%,0 100%)")
 +pl("b","Navy block text","BIRTHDAY",112,310,497,112,"#0c1250",62,800,"#fff","UAFSans","font-style:italic;clip-path:polygon(15% 0,100% 0,85% 100%,0 100%)")
 +pl("c","Orange pill text","TO YOU",208,425,225,44,"#f5a400",30,800,"#0c1250","UAFSans","font-style:italic;border-radius:24px")
 +R(100,186,28,28,"")+R(247,172,7,7,"background:#e8283a;transform:rotate(45deg)")+R(66,330,9,9,"background:#f5a400;border-radius:50%")+R(144,462,8,8,"background:#e8283a;transform:rotate(45deg)")+R(530,433,24,22,"background:#f5a400;clip-path:polygon(0 0,100% 50%,0 100%)")+R(570,166,28,28,"background:#0c1250;clip-path:polygon(0 0,100% 0,0 100%)")
,640);

/* 23 ---- New Year, outline numbers */
def("cx3","New Year: outline numerals (black + red)",1080,1350,"cx3",({s,R,X,F,t,pl})=>
  t("g","Ghost numerals","27",-70,-60,560,560,600,"transparent","UAFPop","line-height:.9;-webkit-text-stroke:"+s(9)+"px #c4141c;opacity:.55;white-space:nowrap")
 +R(300,555,436,365,"background:linear-gradient(135deg,#c40000,#2a0000 60%,#000);clip-path:polygon(24% 0,100% 0,100% 100%,0 100%)")
 +R(430,554,306,3,"background:linear-gradient(90deg,#fff0,#fff)")+R(305,556,3,420,"background:linear-gradient(#fff,#fff0);transform:rotate(18deg);transform-origin:0 0")
 +t("n","Big numerals","27",150,250,420,360,600,"transparent","UAFPop","line-height:1;-webkit-text-stroke:"+s(3.5)+"px #fff;white-space:nowrap")
 +pl("hp","Pill word","happy",472,709,66,24,"#e8101c",15,600,"#fff","UAFSans","border-radius:12px")
 +t("ny","Title","New\nYear",512,696,190,50,800,"#fff","UAFSans","line-height:.92;letter-spacing:-1.5px")
 +pl("yr","Year pill","2027",547,803,64,18,"transparent",11,600,"#fff","UAFSans","border:1.5px solid #e8101c;border-radius:10px"));

/* 24 ---- Merry Christmas, red bubble letters + hat */
def("cx4","Christmas: bubble letters + Santa hat",1080,1080,"cx4",({s,R,t})=>
  SVX(R,290,82,430,330,HAT("#d8232a"),"transform:rotate(7deg)")
 +SVX(R,10,320,130,120,HOLLY)+SVX(R,600,372,126,110,HOLLY,"transform:scaleX(-1)")
 +SVX(R,222,120,76,76,SNOW("#9fb4cf"))+SVX(R,150,208,64,64,SNOW("#9fb4cf"))+SVX(R,330,545,76,76,SNOW("#9fb4cf"))+SVX(R,518,392,44,44,SNOW("#9fb4cf"))
 +SVX(R,110,246,44,44,STAR4("#d8232a"))+SVX(R,250,252,34,34,STAR4("#d8232a"))+SVX(R,330,84,56,56,STAR4("#cdd8e6"))+SVX(R,530,590,40,40,STAR4("#cdd8e6"))
 +t("a","Line 1","MERRY",130,286,470,118,400,"#d8232a","Lilita","line-height:1;letter-spacing:2px;transform:rotate(-3deg);"+OUT(18,"#fff")+"text-shadow:0 7px 0 #8d1018")
 +t("b","Line 2","CHRISTMAS",50,396,640,126,400,"#d8232a","Lilita","line-height:1;letter-spacing:1px;transform:rotate(-1deg);"+OUT(18,"#fff")+"text-shadow:0 7px 0 #8d1018"));

/* 25 ---- vintage script Christmas */
def("cx5","Christmas: vintage script + holly",1080,1080,"cx5",({s,R,t})=>
  SVX(R,36,126,300,230,HAT("#b61c26"),"transform:rotate(-12deg)")
 +SVX(R,478,166,250,220,HOLLY)
 +t("a","Line 1","Merry",200,210,360,130,400,"#f2e6c8","Lobster","line-height:1;"+OUT(14,"#222")+"text-shadow:4px 6px 0 #222")
 +t("b","Line 2","Christmas",60,338,640,150,400,"#d3262b","Lobster","line-height:1;"+OUT(14,"#222")+"text-shadow:5px 8px 0 #222")
 +R(220,514,420,26,"background:#d3262b;border-radius:50%;border:3px solid #222"));

/* 26 ---- green + red glossy script */
def("cx6","Christmas: glossy script (red + green)",1080,1080,"cx6",({s,R,t})=>
  R(130,284,160,30,"border-top:8px solid #1a8a2e;border-radius:50%;transform:rotate(-10deg)")
 +t("a","Line 1","Merry",200,226,380,140,400,"#1c9a38","Kaushan","line-height:1;"+OUT(12,"#fff")+"text-shadow:0 5px 0 #0a4a18")
 +t("b","Line 2","Christmas",30,336,690,160,400,"#e8281e","Kaushan","line-height:1;"+OUT(12,"#fff")+"text-shadow:0 6px 0 #7a0c0c")
 +R(210,478,400,30,"border-bottom:12px solid #1a8a2e;border-radius:50%"));

/* 27 ---- 3D Merry Christmas with ornaments + bow */
def("cx7","Christmas: ornaments + bow",1080,1080,"cx7",({s,R,t})=>
  R(22,290,80,80,"background:"+ORN("#ffe9a0","#b8860b")+";border-radius:50%")+R(186,300,30,30,"background:"+ORN("#ffe9a0","#b8860b")+";border-radius:50%")
 +R(612,286,112,112,"background:"+ORN("#ffe9a0","#b8860b")+";border-radius:50%;filter:blur(4px)")+R(112,442,62,62,"background:"+ORN("#ffe9a0","#b8860b")+";border-radius:50%;filter:blur(5px)")
 +R(472,258,26,26,"background:"+ORN("#ff7a7a","#b00018")+";border-radius:50%")+R(214,462,28,28,"background:"+ORN("#ff7a7a","#b00018")+";border-radius:50%")
 +SVX(R,244,198,70,92,CANE)
 +SVX(R,96,288,84,84,SNOW("#d8232a"))+SVX(R,552,258,56,56,SNOW("#d8232a"))+SVX(R,676,244,56,56,SNOW("#1a8a6a"))+SVX(R,472,300,70,70,SNOW("#e6b94a"))+SVX(R,28,446,52,52,SNOW("#e6b94a"))+SVX(R,534,446,58,58,SNOW("#d8232a"))+SVX(R,468,444,44,44,SNOW("#1a8a6a"))+SVX(R,628,452,76,76,SNOW("#e6b94a"))
 +t("a","Line 1","MERRY",226,282,290,86,900,"#1c9a5a","UAFSans","line-height:1;letter-spacing:-1px;"+OUT(6,"#f4d66a")+"text-shadow:0 4px 6px #0003")
 +t("b","Line 2","CHRISTMAS",34,352,690,106,900,"#d8232a","UAFSans","line-height:1;letter-spacing:-2px;"+OUT(7,"#f4d66a")+"text-shadow:0 5px 8px #0003")
 +SVX(R,236,464,246,170,BOW));

/* 28 ---- 3D gold + red lettering */
def("cx8","Christmas: gold and red 3D lettering",1080,1080,"cx8",({s,R,t})=>
  R(84,0,1,110,"background:#c9a24a")+R(206,0,1,150,"background:#c9a24a")
 +[[236,118,36,60],[328,106,32,66],[290,144,30,56],[392,142,34,58]].map(([x,y,w,h])=>R(x*736/640*0.87,y,w*0.87,h,"background:linear-gradient(90deg,#b8862a,#f2d27a,#b8862a);clip-path:polygon(50% 0,100% 100%,0 100%)")).join("")
 +SVX(R,44,200,120,100,HOLLY)+SVX(R,456,180,130,110,HOLLY,"transform:scaleX(-1)")
 +t("a","Line 1","Merry",166,190,300,108,500,"#d9a73a","UAFSans","line-height:1;letter-spacing:-2px;text-shadow:2px 3px 0 #9a6f1a,4px 7px 8px #0003")
 +t("b","Line 2","Christmas",50,300,540,100,500,"#d8232a","UAFSans","line-height:1;letter-spacing:-2px;text-shadow:2px 3px 0 #8c1018,4px 7px 8px #0003")
 +t("c","Line 3","Happy New Year",90,412,470,50,500,"#d9a73a","UAFSans","line-height:1;text-shadow:1px 2px 0 #9a6f1a,3px 5px 6px #0003")
,640);

/* 29 ---- "IL SUFFIT D'AVOIR DIEU" bold statement */
def("cx9","Statement: bold white on dark red",1080,1049,"cx9",({s,R,P,t,pl})=>
  P(-20,-30,350,380,"#8a8a8a","#b8b8b8",0,"opacity:.35;filter:grayscale(1)")+P(420,470,330,260,"#8a8a8a","#b8b8b8",0,"opacity:.45;filter:grayscale(1)")
 +[[60,300,40,-22],[600,240,44,-30],[120,610,36,-34],[540,420,40,-26],[330,640,34,-30],[690,560,40,-24]].map(([x,y,w,r])=>R(x,y,w,3,"background:#ff9a3a;transform:rotate("+r+"deg);box-shadow:0 0 6px #ff6a00")).join("")
 +t("a","Top line","IL SUFFIT D'AVOIR",0,152,736,34,700,"#fff","UAFSans","text-align:center")
 +t("b","Big word","DIEU",0,268,736,262,400,"#fff","Anton","text-align:center;line-height:1;letter-spacing:2px;text-shadow:0 0 30px #0008")
 +t("c","Middle line","POUR AVOIR",0,520,736,50,400,"#fff","Anton","text-align:center;line-height:1")
 +t("d","Last word","TOUT",0,566,736,112,400,"#ffd400","Anton","text-align:center;line-height:1")
 +pl("cr","Credit tag","Your Brand Name",528,689,100,14,"#e1101c",7,600,"#fff","UAFSans"));

/* 30 ---- convention countdown */
def("cx10","Event: countdown (red, white, blue)",1080,1350,"cx10",({s,R,P,t,pl,LG})=>
  R(0,420,736,500,"background:linear-gradient(#10206600,#102066 38%,#0a1850)")
 +t("n","Big number","07",110,110,560,560,400,"#14367c","Anton","line-height:1;opacity:.97;white-space:nowrap")
 +P(96,500,548,190,"#7d8bb5","#aeb9d6",0,"opacity:.8")
 +LG(46,52,44,44,"#fff")+t("org","Organisation","Church\nName Here",98,54,140,13,700,"#fff","UAFSans","line-height:1.15")
 +t("ev","Event name","conex",204,76,200,70,400,"#14367c","Lobster","line-height:1")
 +t("tl","Event line","Convention\nExcellence",396,92,130,17,700,"#14367c","UAFSans","line-height:1.05")+t("yr","Year","2026",496,90,70,24,800,"#14367c","UAFSans","")
 +t("j","Countdown label","JOUR J-",252,322,260,54,400,"#c8222c","Anton","")
 +t("d1","Date","18 AU 25 OCT.",120,690,420,66,400,"#fff","Anton","line-height:1;white-space:nowrap")
 +R(124,784,300,38,"border:1px solid #fff8")+t("tm","Times","08H30 - 12H00  |  14H00 - 18H30",134,794,290,14.5,500,"#fff","UAFSans","white-space:nowrap")
 +R(452,692,1,130,"background:#fff6")+LG(486,682,112,58,"#fff")
 +t("v1","Venue","AMPHITHÉÂTRE",470,750,200,19,800,"#fff","UAFSans","")+t("v2","Venue name","UNILU",470,770,200,50,400,"#c8222c","Anton","line-height:1")
 +t("ct","Contacts","Tél : +000 000 000 000  +000 000 000 000\ninfo@yourchurch.org  -  contact@yourchurch.org",46,856,420,9.5,500,"#fff","UAFSans","line-height:1.4")
 +t("by","Credit","NAME SURNAME",566,866,150,9,500,"#fff","UAFSans","letter-spacing:.06em"));

/* 31 ---- WELCOME to church */
def("cx11","Church: welcome (heavy type)",1080,607,"cx11",({s,R,t,LG})=>
  LG(314,100,36,32,"#f3e9dd")+t("org","Church name","LIVING FAITH\nCHURCH",354,102,200,9.5,500,"#f3e9dd","UAFSans","line-height:1.15")
 +t("a","Line 1","WELCOME",118,132,500,112,400,"#f3e9dd","ArchivoBlack","line-height:1;letter-spacing:-5px;white-space:nowrap")
 +t("b","Line 2","Church",176,232,380,118,400,"#f3e9dd","ArchivoBlack","line-height:1;letter-spacing:-4px;white-space:nowrap")
 +t("sc","Script word","To",318,168,120,100,400,"#e0603a","SaintD","line-height:1;transform:rotate(-8deg)")
,736);

/* 32 ---- Happy weekend, gold frame */
def("cx12","Weekend: navy with gold frame",1080,1080,"cx12",({s,R,t,pl,LG})=>
  R(26,26,684,684,"border:1px solid #c9a227")+LG(325,36,24,24,"#f5c400")+t("b","Brand","YOUR BRAND\nDIGITAL",352,38,90,8.5,800,"#fff","UAFSans","line-height:1.1")
 +t("a","Light word","Happy",156,246,300,78,200,"#fff","UAFSans","line-height:1")
 +t("w1","Heavy word 1","WEEK",160,290,300,126,400,"#f2f2f2","Anton","line-height:1;white-space:nowrap")+t("w2","Heavy word 2","END",386,290,230,126,400,"#ffcf00","Anton","line-height:1;white-space:nowrap")+R(560,372,28,28,"background:#ffcf00;border-radius:50%")
 +t("s1","Sentence 1","While the world",160,426,150,16,400,"#fff","UAFSans","white-space:nowrap")+pl("s2","Highlight 1","slows down,",296,424,106,24,"#ffcf00",16,500,"#0b1426","UAFSans")+t("s3","Sentence 2","great ideas",408,426,100,16,400,"#fff","UAFSans","white-space:nowrap")+pl("s4","Highlight 2","never sleep.",500,424,106,24,"#eef6f6",16,500,"#0b1426","UAFSans")
 +R(279,535,26,26,"background:#ffcf00;border-radius:50%")+t("i","Italic lines","Enjoy the weekend.\nCome back inspired.",314,531,200,14,400,"#fff","Playfair","font-style:italic;line-height:1.3")
 +t("u","Website","www.yourwebsite.com",0,668,736,12,400,"#fff","UAFSans","text-align:center"));

/* 33 ---- discipline quote, navy + yellow */
def("cx13","Quote: yellow triangle on navy",1080,1080,"cx13",({s,R,P,t,pl,LG})=>
  P(-30,-40,450,520,"#3a3f90","#5a60b8",0,"opacity:.2")
 +LG(342,58,36,30,"#f5c400")+t("br","Brand","YOUR BRAND NAME",0,96,736,10,700,"#fff","UAFSans","text-align:center;opacity:.8;letter-spacing:.04em")
 +R(162,240,78,260,"background:#f5c400;clip-path:polygon(60% 0,100% 100%,0 100%)")
 +R(214,213,290,1,"background:#fff7")+R(500,206,16,16,"background:#f5c400;border-radius:50%")+R(526,210,8,8,"background:#fff;border-radius:50%")+R(542,210,8,8,"background:#fff;border-radius:50%")
 +R(190,532,12,8,"background:#fff;border-radius:50%")+R(172,530,8,8,"background:#fff;border-radius:50%")+R(204,525,20,20,"background:#f5c400;border-radius:50%")+R(226,534,290,1,"background:#fff7")
 +t("l1","Line 1","PAS DE",246,250,340,58,800,"#f5c400","UAFPop","line-height:1;letter-spacing:-2px")+t("l2","Line 2","DISCIPLE",246,314,350,70,800,"#fff","UAFPop","line-height:1;letter-spacing:-2px")+t("l3","Line 3","SANS",246,380,350,64,800,"#fff","UAFPop","line-height:1;letter-spacing:-2px")+t("l4","Line 4","DISCIPLINE",246,436,370,62,800,"#f5c400","UAFPop","line-height:1;letter-spacing:-2px;white-space:nowrap")
 +t("by","Credit","YOUR NAME",0,682,736,13,700,"#9aa0d8","UAFSans","text-align:center;letter-spacing:.06em"));

/* 34 ---- sticker lettering */
def("cx14","Sticker: school of prayer (gradient)",1080,1080,"cx14",({s,R,t,LG})=>
  R(112,168,512,430,"background:linear-gradient(#2a3fe0,#a41fd8);border-radius:60px;box-shadow:0 12px 24px #0003")
 +R(120,500,500,70,"background:#c61fe0;border-radius:0 0 60px 60px")
 +LG(266,200,48,52,"#fff")
 +t("a","Line 1","ÉCOLE DE",130,196,480,150,400,"#fff","Anton","line-height:1;letter-spacing:1px;text-align:center;white-space:nowrap")
 +t("b","Line 2","PRIÈRE",130,332,480,160,400,"#fff","Anton","line-height:1;letter-spacing:1px;text-align:center;white-space:nowrap")
 +t("c","Place and year","PORTO-NOVO 2026",130,508,480,32,400,"#fff","Anton","text-align:center;letter-spacing:1px"));

/* 35 ---- THE WEEK lettering */
def("cx15","Lettering: THE WEEK (orange cross)",1080,1080,"cx15",({s,R,t})=>
  t("a","Word 1","W",80,236,190,330,400,"#a93408","Anton","line-height:1;background:linear-gradient(90deg,#b13a08,#6a1500);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent")
 +t("b","Word 2","EE",258,360,260,230,400,"#4a0a00","Anton","line-height:1")
 +t("c","Word 3","K",516,236,180,330,400,"#a93408","Anton","line-height:1;background:linear-gradient(90deg,#c24a0a,#8a2400);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent")
 +R(236,232,408,6,"background:linear-gradient(90deg,#ff8a2a,#c24a0a);border-radius:3px;box-shadow:0 0 0 2px #fff")
 +R(268,88,6,560,"background:linear-gradient(#ff8a2a,#b13a08);border-radius:3px;transform:rotate(10deg);box-shadow:0 0 0 2px #fff")
 +t("d","Script word","the",312,112,200,136,400,"#f06a14","Yellowtail","line-height:1;text-shadow:0 0 0 #fff"));

/* 36 ---- Welcome to August / new month */
def("cx16","New month: dial (red + green)",1080,1080,"cx16",({s,R,P,t,pl,LG})=>
  R(430,170,300,540,"",'<svg viewBox="0 0 300 540" style="width:100%;height:100%;overflow:visible" fill="none"><path d="M0 0C150 10 250 150 250 270S150 520 0 540" stroke="#14602f" stroke-width="12" stroke-linecap="round" transform="translate(40 -20)"/><path d="M40 90C100 120 140 190 140 270S100 420 40 450" stroke="#c4161c" stroke-width="12" stroke-linecap="round" transform="translate(60 0)"/></svg>')
 +t("n1","Dial 06","06",496,172,50,32,700,"#9a9a9a","UAFPop","transform:rotate(22deg)")+t("n2","Dial 07","07",556,238,50,32,700,"#9a9a9a","UAFPop","transform:rotate(36deg)")+t("n3","Dial 09","09",546,480,60,40,800,"#c4161c","UAFPop","transform:rotate(-24deg)")+t("n4","Dial 10","10",490,545,60,36,700,"#6a6a6a","UAFPop","transform:rotate(-36deg)")
 +LG(414,16,64,66,"#c4161c")+t("o1","Brand name","Brand\n& Name",268,30,150,36,500,"#c4161c","Playfair","line-height:.95")+t("o2","Short name","ABC",398,60,90,34,700,"#14602f","Playfair","")
 +pl("ban","Green banner","YOUR ORGANISATION NAME & ADDRESS HERE",209,108,347,20,"#14602f",10.5,700,"#fff","UAFSans")
 +t("w","Welcome","Welcome to",169,246,260,32,600,"#14602f","UAFPop","")
 +R(114,300,422,130,"background:#fff;border-radius:36px;box-shadow:0 10px 24px #0002")
 +t("m","Month","August",138,328,360,92,800,"#c4161c","UAFPop","line-height:1;letter-spacing:-2px")
 +R(502,304,166,124,"background:linear-gradient(#cc1a1e,#8a0c0c);border-radius:24px;box-shadow:0 8px 16px #0004")+t("dn","Day number","08",512,320,150,88,700,"#fff","UAFPop","text-align:center;line-height:1")
 +t("h1","Heading","Happy New Month",158,472,300,24,700,"#222","UAFPop","")
 +t("p","Paragraph","New Month, New Vision.\nAugust is for refining our systems\nand elevating our impact. Let's\nmake it count.\nGod's in control...",158,500,280,14.5,400,"#333","UAFPop","line-height:1.25")
 +pl("cu","Contact label","CONTACT US",316,641,104,22,"#c4161c",11,700,"#fff","UAFPop","border-radius:5px")
 +t("ph","Phone numbers","0000 000 0000   0000 000 0000   0000 000 0000   0000 000 0000",100,668,560,15,500,"#222","UAFPop","white-space:nowrap")
 +R(0,694,736,8,"background:#c4161c")+R(0,702,736,34,"background:#14602f")
 +t("web","Website","www.yourwebsite.com",84,712,200,13,500,"#fff","UAFPop","")+t("so","Social handle","@yourhandle",276,712,140,13,500,"#fff","UAFPop","")+t("em","Email","info@yourwebsite.com",450,712,200,13,500,"#fff","UAFPop",""));

/* 37 ---- Welcome to December (blue + hat photo) */
def("cx17","New month: December (blue + hat)",1080,1350,"cx17",({s,R,P,t,pl,LG})=>
  R(110,152,46,52,"background:"+ORN("#ff7a7a","#b00018")+";border-radius:50%")+R(572,-6,40,26,"background:"+ORN("#ff7a7a","#b00018")+";border-radius:50%")+R(134,800,46,48,"background:"+ORN("#ff7a7a","#b00018")+";border-radius:50%")
 +SVX(R,420,-30,150,150,STAR4("#e0ddd8"),"opacity:.8")+SVX(R,-10,730,90,90,STAR4("#e0ddd8"),"opacity:.8")
 +SVX(R,10,432,72,72,SNOW("#c9ad78"))+SVX(R,520,748,70,70,SNOW("#c9ad78"))
 +R(606,290,140,40,"background:#2f7a3a;border-radius:50%;transform:rotate(-18deg)")+R(666,690,80,40,"background:#2f7a3a;border-radius:50%;transform:rotate(-35deg)")
 +LG(64,50,44,40,"#1f5ad8")+t("br","Brand","ARTQUANT\nSTUDIOS",110,56,140,19,800,"#1f5ad8","UAFSans","line-height:1")
 +t("tg","Tagline","iDesign | iBrand | iPrint",470,66,220,12,500,"#1f5ad8","UAFSans","text-align:right")
 +t("w","Script","Welcome to",292,166,200,48,400,"#d8232a","SaintD","line-height:1")
 +t("a","Big 1","Dec",166,186,420,214,800,"#1f4fc8","UAFPop","line-height:1;letter-spacing:-6px")
 +t("b","Big 2","ember",168,336,430,108,800,"#1f4fc8","UAFPop","line-height:1;letter-spacing:-4px")
 +P(100,448,400,290,"#d9d9de","#aeaeb8",`${s(120)}px`)
 +R(442,468,222,230,"background:#1347c4;border:3px solid #17b2d0")
 +t("m","Message","Happy\nNew\nMonth!",500,522,160,36,500,"#fff","UAFPop","line-height:1.2")
 +R(0,818,736,74,"background:#1347c4")+R(352,806,56,40,"background:#1347c4;border-radius:50%")
 +t("ph","Phone","+000 000 0000 000",204,844,200,15,600,"#fff","UAFPop","")+t("hd","Handle","@yourhandle",440,846,200,13,500,"#fff","UAFPop",""));

/* 38 ---- December 3D script + big hat */
def("cx18","New month: December (red script)",1080,1350,"cx18",({s,R,P,t,pl,LG})=>
  t("g1","Ghost word 1","DECEMBER",-90,520,640,170,400,"transparent","Anton","line-height:1;-webkit-text-stroke:2px #d9d9d9;transform:rotate(-90deg);transform-origin:0 0;white-space:nowrap")
 +t("g2","Ghost word 2","DECEMBER",70,520,640,170,400,"transparent","Anton","line-height:1;-webkit-text-stroke:2px #e8e0e0;transform:rotate(-90deg);transform-origin:0 0;white-space:nowrap")
 +LG(64,60,34,24,"#111")
 +R(556,60,22,22,"background:#111;border-radius:6px")+t("ig","Handle","yourhandle",588,60,140,15,500,"#111","UAFSans","")
 +t("tl","Tagline","THE\nMAGICAL\nMAGNIFICENT\nMERRY MONTH",124,178,150,12,500,"#111","UAFSans","line-height:1.4;letter-spacing:.2em")
 +P(70,190,620,500,"#e6c3c3","#c28a8a",`${s(220)}px`)
 +R(0,680,736,240,"background:linear-gradient(#f5f5f600,#f5f5f6 60%)")
 +pl("w","Pill","Welcome to",292,744,132,38,"#e8284a",21,600,"#fff","UAFPop","border-radius:10px")
 +t("d","Script word","December",96,752,560,128,400,"#e83a1a","Kaushan","line-height:1;background:linear-gradient(#ff5a3a,#b8081a);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 6px 4px #0003)")
 +t("n","Note","It's the most Wonderful\ntime of the year!",534,708,180,12,600,"#3a0a0a","UAFSans","line-height:1.2;transform:rotate(-8deg)"));

/* 39 ---- Boxing Day */
def("cx19","Holiday: Boxing Day (orange + tree)",1080,1080,"cx19",({s,R,P,t,pl})=>
  R(136,134,26,1,"background:#c8161d")+pl("tag","Brand tag","Brand Name",162,123,100,24,"#c8161d",12,700,"#fff","UAFPop")+R(262,134,14,1,"background:#c8161d")
 +t("so","Social handles","Instagram: yourhandle\nTikTok: yourhandle",470,120,170,11,500,"#111","UAFPop","text-align:right;line-height:1.25")
 +t("h","Heading","Happy\nBoxing\nDay",136,222,260,76,500,"#f26a10","UAFPop","line-height:.98")
 +t("dt","Date","26TH DECEMBER",140,448,260,12.5,600,"#222","UAFSans","letter-spacing:.34em;white-space:nowrap")
 +P(356,148,280,450,"#d6e6d2","#8db98a",`${s(140)}px ${s(140)}px 0 0`)+P(154,476,100,118,"#e6d4d0","#c49a94",`${s(14)}px`)
 +R(128,609,480,78,"background:linear-gradient(90deg,#ff6a00,#9e0a10)")
 +t("c1","Contact title","To Contact Us, Message or Call",192,620,240,9.5,500,"#fff","UAFPop","")
 +t("c2","Phone numbers","0000 000 000 / 0000 000 000\n0000 000 000 / 0000 000 000",192,634,240,13,600,"#fff","UAFPop","line-height:1.2")
 +R(394,632,1,36,"background:#fff9")+R(406,640,22,20,"background:#fff;clip-path:polygon(50% 0,100% 40%,50% 100%,0 40%)")
 +t("ad","Address","Your street address here,\nand a nearby landmark.",437,634,160,9.5,500,"#fff","UAFPop","line-height:1.25"));

/* 40 ---- live broadcast */
def("cx20","Announcement: live now (red + navy)",1080,1080,"cx20",({s,R,P,t,pl,LG})=>
  P(-10,-10,756,650,"#5c2438","#9a4a62",0,"opacity:.5")
 +R(0,0,736,640,"background:linear-gradient(135deg,#0b0f4aaa,#7a1020aa 60%,#1a0d38aa)")
 +t("a","Light line","Nous sommes en",340,254,380,38,300,"#fff","UAFSans","line-height:1;white-space:nowrap")
 +R(433,330,278,50,"background:#d4101c")+R(433,330,56,50,"background:#fff")+R(449,344,22,22,"background:#d4101c;border-radius:50%")
 +t("b","Live word","En direct",503,334,200,36,400,"#fff","UAFSans","line-height:1.2;letter-spacing:.02em")
 +R(-40,612,820,160,"background:#fff;border-radius:50% 50% 0 0 / 100% 100% 0 0")+R(-40,598,820,30,"border-top:7px solid #e0b020;border-radius:50% 50% 0 0 / 100% 100% 0 0")
 +R(24,682,112,30,"background:#143a8a;border-radius:15px")+t("so","Social letters","f   t   in   ig",40,688,100,13,800,"#fff","UAFSans","white-space:nowrap")
 +R(270,682,222,30,"background:#143a8a;border-radius:15px")+t("web","Website","www.yourwebsite.com",290,689,190,13,500,"#fff","UAFSans","")
 +LG(630,626,84,84,"#143a8a")+t("br","Brand","YOUR\nBRAND",640,700,70,7,800,"#c88a10","UAFSans","text-align:center;line-height:1.1;letter-spacing:.1em"));
})();

/* LICH DESIGNERS - new flyer & poster designs.
   Every photo, logo and background picture is a placeholder the user uploads in place
   (double-click it on the page, or use the Placeholders tab). */
(()=>{
let CNT={p:0,l:0,q:0};
const mkH=(w0,d)=>{const K=1080/w0,s=n=>+(n*K).toFixed(1);let np=0,nl=0,nq=0;
 const R=(l,t,w,h,st="",inner="",c="")=>A(`left:${s(l)}px;top:${s(t)}px;width:${s(w)}px;height:${s(h)}px;min-height:${s(h)}px;${st}`,inner,c);
 const X=(l,t,w,st="",inner="",c="")=>A(`left:${s(l)}px;top:${s(t)}px;width:${s(w)}px;${st}`,inner,c);
 const F=(sz,wt=700,col="#111",fam="UAFSans",ex="")=>`font:${wt} ${s(sz)}px/1.12 ${fam};color:${col};${ex}`;
 const rd=r=>typeof r==="number"?s(r)+"px":r;
 const up=k=>d&&d[k]||"";
 /* photo placeholder: a picture frame the user fills in place (or from a form upload) */
 const P=(l,t,w,h,bgc="#d5dcec",ic="#98a6c8",rad=0,st="")=>{const k=++np;CNT.p=Math.max(CNT.p,np);return R(l,t,w,h,st,bx(`inset:0;border-radius:${rd(rad)};background:${bgc};color:${ic}`,ph(up("pic"+k))))};
 /* logo placeholder */
 const LG=(l,t,w,h,col="#18a328",bg="transparent",st="")=>{const k=++nl;CNT.l=Math.max(CNT.l,nl);const q=up("logo"+k);return R(l,t,w,h,st,bx(`inset:0;background:${bg};color:${col}`,q?`<img class="im" src="${q}">`:LGI,"lgp"))};
 /* QR code placeholder */
 const QR=(l,t,w,h,col="#111",bg="#fff",st="")=>{const k=++nq;CNT.q=Math.max(CNT.q,nq);const q=up("qr"+k);return R(l,t,w,h,st,bx(`inset:0;background:${bg};color:${col}`,q?`<img class="im" src="${q}">`:QRI,"lgp"))};
 return{s,R,X,F,P,LG,QR,rd}};
const LGI='<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet"><path d="M50 8l36 12v26c0 24-16 40-36 48C30 86 14 70 14 46V20z" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/><path d="M50 34v30M35 49h30" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>';
const QRI='<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet"><g fill="currentColor"><path d="M4 4h30v30H4zM10 10v18h18V10zM66 4h30v30H66zM72 10v18h18V10zM4 66h30v30H4zM10 72v18h18V72z"/><path d="M14 14h10v10H14zM76 14h10v10H76zM14 76h10v10H14zM42 6h8v8h-8zM54 14h8v8h-8zM42 22h8v8h-8zM42 42h8v8h-8zM58 42h8v8h-8zM74 42h8v8h-8zM90 42h6v8h-6zM6 42h8v8H6zM22 42h8v8h-8zM42 58h8v8h-8zM66 58h8v8h-8zM82 58h8v8h-8zM42 74h8v8h-8zM58 74h8v8h-8zM74 74h8v8h-8zM90 74h6v8h-6zM50 90h8v6h-8zM66 90h8v6h-8z"/></g></svg>';
const fld=(k,l,d,t="text")=>[k,l,t,d];
const BASE={lg:"none",ft:"none"};
const NOPAD=(cls,body)=>wrap(cls,body,"",1);

Object.assign(T,{

/* 1 ---- school admission, green */
dz1:{...BASE,name:"School admission (green)",w:1080,h:1570,f:[
 fld("n1","School name","YOUR SCHOOL NAME"),fld("n2","School type","INTERNATIONAL SCHOOL"),
 fld("addr","Address","Street address, Town, State, Country.","area"),fld("tel","Telephone","Tel: 0800 000 0000, 0800 000 0001"),
 fld("h1","Heading 1","ADMISSIONS"),fld("h2","Heading 2","PROGRESS"),fld("into","Ribbon","INTO"),
 fld("c1","Class 1","NURSERY"),fld("c2","Class 2","PRIMARY"),fld("c3","Class 3","SECONDARY"),
 fld("more","More information (title)","FOR MORE INFORMATION"),fld("phones","Phone numbers","0800 000 0000, 0800 000 0001, 0800 000 0002","area"),
 fld("motto","Motto","...for Moral And Academic Excellence")],
 r:d=>{const{s,R,X,F,P,LG,QR}=mkH(736,d);
  const chip=(c,bg,fc)=>`<div style="flex:1;background:${bg};color:${fc};text-align:center;line-height:${s(26)}px;font:800 ${s(10.5)}px/${s(26)}px UAFSans">${c}</div>`;
  const frame=(l,t,w,h,rot,bc,bw)=>R(l,t,w,h,`transform:rotate(${rot}deg);background:#fff;border:${s(bw)}px solid ${bc};box-shadow:0 ${s(5)}px ${s(12)}px #0005`,bx("inset:0;background:#cfd9c4;color:#8aa07c",ph("")));
  const pin=(x,y)=>R(x-17,y-17,34,34,"border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff7b7b,#d3141b 70%);box-shadow:0 4px 8px #0006");
  const pill=(t,y,bg,fc,txt)=>R(100,y,200,50,`background:${bg};border-radius:${s(30)}px;transform:rotate(-3deg);display:flex;align-items:center;justify-content:center;${F(22,800,fc)}`,e(txt));
  return NOPAD("dz1",
  R(-140,520,430,200,"background:#f3c81f;border-radius:50%;transform:rotate(-8deg)")
 +R(330,430,520,300,"background:#58b83a;border-radius:50%;transform:rotate(-16deg)")
 +R(-120,560,980,640,"background:#1d9a2a;border-radius:60% 40% 0 0 / 12% 9% 0 0")
 +LG(292,66,152,152,"#1d9a2a")
 +X(0,228,736,F(35,900,"#1d9a2a","UAFSans","text-align:center;letter-spacing:.5px"),e(d.n1))
 +X(0,264,736,F(22,800,"#222","UAFSans","text-align:center"),e(d.n2))
 +R(208,291,320,26,"display:flex;overflow:hidden",chip("CRECHE","#2aa22c","#fff")+chip("NURSERY","#17802a","#fff")+chip("PRIMARY","#f4e51a","#17802a")+chip("SECONDARY","#2aa22c","#fff"))
 +X(0,322,736,F(11,700,"#222","UAFSans","text-align:center;line-height:1.3"),br(d.addr)+"<br>"+e(d.tel))
 +X(120,388,380,"transform:rotate(-5deg);transform-origin:0 0",`<div style="${F(50,900,"#1d9a2a","UAFSans","letter-spacing:-1px")}">${e(d.h1)}</div><div style="${F(70,900,"#e0201f","UAFSans","letter-spacing:-1px")}">${e(d.h2)}</div>`)
 +R(160,488,218,46,`background:#e0201f;clip-path:polygon(0 100%,15% 0,100% 0,100% 100%);display:flex;align-items:center;justify-content:center;padding-left:${s(20)}px;${F(25,900,"#fff")}`,e(d.into))
 +frame(72,574,222,172,-4,"#66bb33",7)+frame(284,556,222,236,3,"#fff",8)+frame(448,468,232,250,-8,"#f5e100",7)
 +pin(293,577)+pin(425,533)+pin(558,456)
 +pill(d.c1,812,"#17802a","#fff",d.c1)+pill(d.c2,860,"#f4e51a","#17802a",d.c2)+pill(d.c3,906,"#1ca531","#fff",d.c3)
 +X(345,800,330,"transform:rotate(-4deg);transform-origin:0 0",`<div style="${F(13.5,800,"#f5e100")}">ADDRESS:</div><div style="${F(15.5,700,"#fff")}">${br(d.addr)}</div><div style="${F(11.5,800,"#ffb400")};margin-top:${s(10)}px">${e(d.more)}</div><div style="${F(15.5,700,"#fff")}">${br(d.phones)}</div>`)
 +R(105,932,520,92,`background:#157a24;border-radius:${s(50)}px;transform:rotate(-3deg);display:flex;align-items:center;padding-left:${s(70)}px;${F(22,600,"#fff","UAFSans","font-style:italic")}`,e(d.motto)))}},

/* 2 ---- nursery admission + vacancy, blue */
dz2:{...BASE,name:"Nursery admission + vacancy (blue)",w:1080,h:1080,f:[
 fld("name","School name","YOUR NURSERY & PRIMARY SCHOOL"),fld("addr","Address","Street address, Town,\nState.","area"),fld("motto","Motto","Motto: Quest for Excellence"),
 fld("h1","Heading 1","ADMISSION"),fld("h2","Heading 2","IN PROGRESS"),
 fld("c1","Class 1","CRECHE"),fld("c2","Class 2","KINDERGARTEN"),fld("c3","Class 3","NURSERY"),fld("c4","Class 4","PRIMARY CLASSES"),
 fld("enrol","Enrol line","Enrol your Child for quality and sound education!"),
 fld("vac","Vacancy tag","VACANCY"),fld("need","Vacancy text","Qualified Teachers and Helpers are needed urgently.","area"),
 fld("apply","Apply line","Apply within or call one of the telephone numbers below","area"),fld("tel","Phone numbers","0800 000 0000 | 0800 000 0001 | 0800 000 0002")],
 r:d=>{const{s,R,X,F,P,QR}=mkH(736,d);
  const cell=(l,t,bg,txt)=>R(l,t,168,32,`background:${bg};display:flex;align-items:center;justify-content:center;${F(12.5,800,"#fff")}`,e(txt));
  return NOPAD("dz2",
  R(0,468,736,300,"background:#0b2ba3;border-radius:230px 0 0 0")
 +R(560,330,260,430,"background:#0b2ba3;border-radius:80px 0 0 0")
 +X(0,38,736,F(40,800,"#111","UAFSans","text-align:center;letter-spacing:-.5px"),`<span class="cnd c">${e(d.name)}</span>`)
 +X(0,96,736,F(13,700,"#111","UAFSans","text-align:center;line-height:1.3"),br(d.addr))
 +R(283,132,170,24,`background:#14308f;clip-path:polygon(6% 0,100% 0,94% 100%,0 100%);display:flex;align-items:center;justify-content:center;${F(9.5,700,"#fff")}`,e(d.motto))
 +X(42,200,420,F(64,900,"#111","UAFSans","line-height:.98"),`<span class="cnd">${e(d.h1)}</span><br><span class="cnd">${e(d.h2)}</span>`)
 +cell(42,344,"#f21d1d",d.c1)+cell(214,344,"#7a1c8f",d.c2)+cell(42,380,"#f59a1b",d.c3)+cell(214,380,"#12887f",d.c4)
 +X(42,440,360,F(11.5,700,"#14308f","UAFSans","font-style:italic"),e(d.enrol))
 +R(425,222,270,462,"background:#fff;border-radius:52px")
 +R(434,231,252,444,"background:#0b2ba3;border-radius:44px")
 +P(460,276,198,108,"#c8c2b0","#8b836c",12)+P(460,397,198,108,"#b6c6d9","#7c8fa8",12)+P(460,517,198,108,"#cfd6e6","#8b97b5",12)
 +R(42,522,155,27,`background:#f59a1b;display:flex;align-items:center;justify-content:center;${F(15,800,"#fff")}`,e(d.vac))
 +X(42,562,340,F(17.5,800,"#fff","UAFSans","line-height:1.2"),br(d.need))
 +R(42,626,200,2,"background:#fff")
 +X(42,640,330,F(12.5,700,"#fff","UAFSans","line-height:1.25"),br(d.apply))
 +X(42,683,440,F(18.5,800,"#fff","UAFSans","letter-spacing:-.3px;white-space:nowrap"),e(d.tel)))}},

/* 3 ---- freshers forum, maroon + orange */
dz3:{...BASE,name:"Students forum (maroon + orange)",w:1080,h:1156,f:[
 fld("org","Institution name","YOUR UNIVERSITY COLLEGE"),fld("sub","Council line","STUDENTS REPRESENTATIVE COUNCIL"),
 fld("k1","Banner line","SRC"),fld("k2","Gold tab","FRESHERS"),fld("big","Big word","FORUM"),
 fld("b","Highlights (one per line)","Meet the team\nGet answers to your questions\nConnect with fellow freshers\nGuidance on academic studies & activities","area"),
 fld("dm","Orange title","DON’T MISS THIS OPPORTUNITY TO"),fld("pts","Orange points (one per line)","- Interact with the team and fellow students\n- Address any concerns or questions you may have\n- Get valuable insights into academic and campus life","area"),
 fld("date","Date","SUNDAY, 28TH\nJULY, 2024","area"),fld("time","Time","6:00PM"),fld("join","Join line","Join us online"),fld("link","Link","https://meet.example.com/abc-defg-hij")],
 r:d=>{const{s,R,X,F,P,LG,QR}=mkH(736,d);
  return NOPAD("dz3",
  LG(208,54,52,58,"#7a6a3a")+LG(266,54,52,58,"#4a1a5a")
 +X(326,62,380,F(26,800,"#4a1a5a","UAFSerif","letter-spacing:.5px"),e(d.org))
 +X(326,92,380,F(8.5,700,"#4a1a5a","UAFSans","letter-spacing:.8px"),e(d.sub))
 +R(70,152,595,352,"border-radius:0 0 50% 50% / 0 0 38px 38px;overflow:hidden",bx("inset:0;background:#4a1244;color:#7c2f6e",ph(""))+'<div style="position:absolute;inset:0;background:linear-gradient(160deg,#5c1650d9,#8a1c4bd9)"></div>')
 +X(205,225,150,F(31,800,"#fff"),e(d.k1))
 +R(360,226,215,38,`background:#c4a05a;display:flex;align-items:center;justify-content:center;${F(26,800,"#fff")}`,e(d.k2))
 +X(78,248,520,F(124,900,"#fff","UAFSans","letter-spacing:-4px"),e(d.big))
 +X(156,378,420,F(12.5,600,"#fff","UAFSans","line-height:1.55"),d.b.split("\n").map(x=>"▪ "+e(x)).join("<br>"))
 +R(70,494,325,252,"background:linear-gradient(135deg,#f05a28,#f6a21a)")
 +X(105,576,260,F(11,800,"#4a1244"),e(d.dm))
 +X(105,602,270,F(12.5,700,"#fff","UAFSans","line-height:1.4"),br(d.pts))
 +X(425,540,260,F(30,600,"#4a1244","UAFSans","line-height:1.05;letter-spacing:-.5px"),br(d.date))
 +R(425,607,118,32,`background:#4a1244;display:flex;align-items:center;justify-content:center;${F(17,800,"#fff")}`,e(d.time))
 +X(425,648,280,F(27,400,"#4a1244","UAFSans","letter-spacing:.3px"),e(d.join))
 +LG(425,684,46,46,"#4a8fe8")
 +X(485,690,230,F(12,800,"#4a1244","UAFSans","line-height:1.2;overflow-wrap:anywhere"),e(d.link))
 +R(640,736,96,52,"background:#4a1244;clip-path:polygon(100% 0,100% 100%,0 100%)"))}},

/* 4 ---- conference, white + blue + orange */
dz4:{...BASE,name:"Conference (white + blue)",w:1080,h:1080,f:[
 fld("co","Organiser","YOUR COMPANY\nLIMITED","area"),fld("pre","Presents line","Presents:"),
 fld("t1","Title 1","Grow"),fld("sc","Script word","to"),fld("t2","Title 2","Greatness"),fld("t3","Title 3 (orange)","Conference"),fld("ed","Edition","1.0"),
 fld("th","Theme tag","Theme:"),fld("theme","Theme text","How To Close DEALS That Will Change Your Life.","area"),
 fld("scan","Scan label","SCAN TO REGISTER"),fld("url","Short link","https://bit.ly/xxxxxxx"),
 fld("time","Time","10 AM"),fld("date","Date","July 20, 2024"),fld("venue","Venue","Hotel name, City."),
 fld("ig","Handle","@yourhandle"),fld("mail","Email","info@yourcompany.com"),fld("web","Website","www.yourcompany.com")],
 r:d=>{const{s,R,X,F,P,LG,QR}=mkH(736,d);
  const ico=(l,t,svg)=>R(l,t,30,30,"",`<svg viewBox="0 0 24 24" style="width:100%;height:100%" fill="none" stroke="#f08a1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>`);
  const mini=(l,t,svg)=>R(l,t,15,15,"",`<svg viewBox="0 0 24 24" style="width:100%;height:100%" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>`);
  const th=d.theme.replace(/\b([A-Z]{3,})\b/g,'<b style="color:#f08a1c">$1</b>');
  return NOPAD("dz4",
  R(106,0,153,184,"background:#0a35b5;border-radius:0 0 26px 0")
 +LG(160,34,46,46,"#fff")
 +X(106,118,153,F(10.5,800,"#fff","UAFSans","text-align:center;line-height:1.2"),br(d.co))
 +X(346,114,200,F(16,500,"#444","UAFSans","letter-spacing:.35em;font-style:italic"),e(d.pre))
 +X(150,232,430,F(76,800,"#111","UAFSans","text-align:center;letter-spacing:-2px;line-height:.94"),e(d.t1)+"<br>"+e(d.t2))
 +X(440,186,100,F(70,400,"#f08a1c","UAFSerif","font-style:italic"),e(d.sc))
 +X(200,372,330,F(47,800,"#f08a1c","UAFSans","letter-spacing:-1px"),e(d.t3))
 +R(480,382,52,32,`background:#f08a1c;border-radius:8px;display:flex;align-items:center;justify-content:center;${F(20,800,"#fff")}`,e(d.ed))
 +R(122,432,300,126,"background:#0b36b8;border-radius:0 8px 8px 8px")
 +R(214,423,92,22,`background:#f08a1c;display:flex;align-items:center;justify-content:center;${F(11,800,"#fff")}`,e(d.th))
 +X(155,456,250,F(24,700,"#fff","UAFSans","line-height:1.1"),th)
 +R(462,425,2,134,"background:#d9d9d9")
 +X(494,470,60,F(7.5,700,"#222","UAFSans","line-height:1.2"),e(d.scan))
 +QR(555,443,86,86,"#111","#fff","border:4px solid #8a8a8a;border-radius:6px")
 +R(530,533,112,21,`background:#8a8a8a;border-radius:3px;display:flex;align-items:center;justify-content:center;${F(8.5,700,"#fff")}`,e(d.url))
 +ico(133,610,'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')+X(168,617,100,F(15,700,"#111"),e(d.time))
 +ico(269,610,'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>')+X(308,609,110,F(15,700,"#111","UAFSans","line-height:1.1"),br(d.date.replace(", ",",\n")))
 +ico(425,610,'<path d="M12 21s7-6.2 7-11.2A7 7 0 005 9.8C5 14.800 12 21 12 21z"/><circle cx="12" cy="10" r="2.5"/>')+X(459,609,200,F(15,700,"#111","UAFSans","line-height:1.1"),br(d.venue))
 +mini(110,677,'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/>')+X(129,678,100,F(12.5,600,"#111"),e(d.ig))
 +mini(237,677,'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>')+X(256,678,170,F(12.5,600,"#111"),e(d.mail))
 +mini(447,677,'<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>')+X(466,678,170,F(12.5,600,"#111"),e(d.web)))}},
/* 5 ---- admission open, blue + yellow */
dz5:{...BASE,name:"Admission open (blue + yellow)",w:1080,h:1350,f:[
 fld("org","Institute name","YOUR INSTITUTE NAME\nUNIVERSITY, CITY","area"),fld("a1","Heading 1","Admission"),fld("a2","Heading 2","Open"),fld("ct","Courses tab","Courses"),
 fld("c1","Course 1","PGD in Course Name One"),fld("c2","Course 2","PGD in Course Name Two"),fld("c3","Course 3","PGD in Course Name Three"),fld("c4","Course 4","PGD in Course Name Four"),
 fld("c5","Course 5","PGD in Course Name Five"),fld("c6","Course 6","PGD in Course Name Six"),fld("c7","Course 7","PGD in Course Name Seven, with a longer title"),fld("c8","Course 8","PGD in Course Name Eight, with a longer title"),
 fld("enrol","Button","Enrol Now"),fld("who","Who can apply (title)","Who can apply"),fld("w1","Applicants 1","Applicant group one (ABC)"),fld("w2","Applicants 2","Applicant group two (XYZ)"),
 fld("tel","Phone numbers","0800 000 0000 | 0800 000 0001\n0800 000 0002","area"),fld("web","Website","www.yourinstitute.edu"),fld("dl1","Deadline label","Deadline is"),fld("dl2","Deadline date","15th Sept. 2025")],
 r:d=>{const{s,R,X,F,P,LG,QR}=mkH(736,d);
  const cell=t=>`<div style="border-left:${s(3)}px solid #f7c400;padding:${s(2)}px 0 ${s(10)}px ${s(9)}px;margin:0 ${s(8)}px ${s(12)}px 0;border-bottom:${s(1)}px solid #5b5a47;min-height:${s(52)}px">${e(t)}</div>`;
  return NOPAD("dz5",
  R(0,760,736,170,"background:#f7c400")
 +P(0,0,432,412,"#c3cfe8","#7f93c0",0)
 +LG(443,84,40,40,"#fff")+LG(490,82,44,44,"#fff")
 +X(544,84,180,F(10,800,"#fff","UAFSans","line-height:1.2"),br(d.org))
 +X(432,150,300,F(64,800,"#fff","UAFSans","line-height:.9"),`<span class="cnd">${e(d.a1)}</span>`)
 +X(432,208,300,F(116,900,"#fff","UAFSans","line-height:.9"),`<span class="cnd">${e(d.a2)}</span>`)
 +R(38,377,660,330,"background:#15203d;border-radius:0 0 0 0")
 +R(68,348,225,52,`background:#f7c400;clip-path:polygon(0 0,88% 0,100% 100%,0 100%);display:flex;align-items:center;padding-left:${s(16)}px;${F(34,800,"#0b4fc4")}`,e(d.ct))
 +X(60,418,622,F(13.5,600,"#fff","UAFSans","line-height:1.25;display:grid;grid-template-columns:1fr 1fr 1fr;"),[d.c1,d.c2,d.c3,d.c4,d.c5,d.c6].map(cell).join("")+`<div style="grid-column:span 1.5">${""}</div>`)
 +X(60,556,622,F(13.5,600,"#fff","UAFSans","line-height:1.25;display:grid;grid-template-columns:1.1fr 1.1fr;"),[d.c7,d.c8].map(cell).join(""))
 +R(68,727,250,57,`background:#0b4fc4;border-radius:${s(30)}px;display:flex;align-items:center;justify-content:center;${F(28,800,"#fff")}`,e(d.enrol))
 +R(366,735,332,70,"background:#15203d;border-radius:0 0 28px 28px")
 +X(338,690,60,F(62,900,"#fff"),"✱")
 +X(407,706,280,F(23,800,"#f7c400"),e(d.who))
 +X(407,742,280,F(13,600,"#fff","UAFSans","line-height:1.3"),e(d.w1)+"<br>"+e(d.w2))
 +X(80,818,260,F(13.5,700,"#15203d","UAFSans","line-height:1.35"),br(d.tel))
 +X(80,866,260,F(13.5,700,"#15203d"),e(d.web))
 +R(381,818,2,84,"background:#15203d")
 +X(398,812,320,F(34,800,"#0b4fc4","UAFSans","letter-spacing:-.5px"),e(d.dl1))
 +X(398,848,330,F(40,800,"#0b4fc4","UAFSans","letter-spacing:-.5px"),e(d.dl2)))}},

/* 6 ---- executive positions open */
dz6:{...BASE,name:"Positions open (blue + white)",w:1080,h:1262,f:[
 fld("org","Organisation","YOUR ORGANISATION\nWOMEN IN HEALTH","area"),fld("admin","Right label","NAME-LED\nADMINISTRATION","area"),
 fld("t1","Short name","ORG"),fld("t2","Title 1","Executive"),fld("t3","Title 2","Positions Now Open"),
 fld("intro","Intro","Our organisation would like to inform members about its vacant positions. Positions include the Vice President, General Secretary, Organising & Financial Secretary.","area"),
 fld("bn","Benefits label","BENEFITS"),fld("bl","Benefits (one per line)","Gain leadership and teamwork experience.\nNetwork with like-minded individuals.\nContribute to impactful programs and initiatives.","area"),
 fld("el","Eligibility label","ELIGIBILITY"),fld("elt","Eligibility (one per line)","Passionate and willing members.\nPassionate, committed, and ready to serve.","area"),
 fld("op","Opens label","APPLICATION OPENS"),fld("opd","Opens date","SATURDAY, 20TH. SEPT. 2025"),fld("dl","Deadline label","DEADLINE"),fld("dld","Deadline date","TUESDAY, 23RD. SEPT. 2025"),
 fld("note","Notice","Notice: Late applications will not be reviewed or accepted, therefore apply or fill the forms early.","area"),
 fld("sc","Scan title","SCAN TO APPLY"),fld("or","Or","OR"),fld("fill","Pill","FILL THE GOOGLE FORMS"),fld("link","Link","https://forms.example.com/xxxxxxxx")],
 r:d=>{const{s,R,X,F,P,LG,QR}=mkH(736,d);
  const lab=(l,t,w,bg,txt,sz=10)=>R(l,t,w,23,`background:${bg};display:flex;align-items:center;justify-content:center;${F(sz,800,"#fff")}`,e(txt));
  const ck=t=>t.split("\n").map(x=>"✔&nbsp; "+e(x)).join("<br>");
  return NOPAD("dz6",
  LG(111,68,30,36,"#8a6a2a")+LG(146,68,32,34,"#2a5a9a")+LG(186,66,38,38,"#2a5a9a")
 +X(232,70,200,F(11,800,"#14456f","UAFSans","line-height:1.25"),br(d.org))
 +R(468,72,3,32,"background:#e0a800")
 +X(480,72,200,F(14,800,"#14456f","UAFSans","line-height:1.2"),br(d.admin))
 +R(0,152,736,330,"overflow:hidden",bx("inset:0;background:#2d6089;color:#5086b3",ph(""))+'<div style="position:absolute;inset:0;background:rgba(21,73,122,.9)"></div>')
 +X(0,214,736,F(62,900,"#fff","UAFSans","text-align:center;letter-spacing:-1.5px"),`<span style="color:#ffd400">${e(d.t1)}</span> ${e(d.t2)}`)
 +X(0,276,736,F(62,900,"#fff","UAFSans","text-align:center;letter-spacing:-1.5px"),e(d.t3))
 +X(105,342,526,F(15.5,500,"#fff","UAFSans","text-align:center;line-height:1.28"),br(d.intro))
 +R(130,402,275,2,"background:#fff")+R(407,402,195,2,"background:#e6c200")
 +R(95,531,260,138,"background:#0f3a63")+lab(115,516,114,"#1d5da8",d.bn,11)
 +X(110,547,236,F(12,700,"#fff","UAFSans","line-height:1.38"),ck(d.bl))
 +R(95,692,260,90,"background:#0f3a63")+lab(115,677,114,"#1d5da8",d.el,11)
 +X(110,708,236,F(12,700,"#fff","UAFSans","line-height:1.38"),ck(d.elt))
 +lab(375,530,150,"#1d5da8",d.op,9.5)
 +X(375,556,300,F(14.5,800,"#14456f","UAFSans","letter-spacing:-.4px"),e(d.opd))+R(375,578,262,1,"background:#bbb")
 +lab(375,594,84,"#d92323",d.dl,9.5)
 +X(375,620,300,F(14.5,800,"#14456f","UAFSans","letter-spacing:-.4px"),e(d.dld))+R(375,641,262,1,"background:#bbb")
 +X(375,648,262,F(9,700,"#444","UAFSans","line-height:1.25"),br(d.note))
 +X(370,688,160,F(17.5,900,"#14456f","UAFSans","text-align:center"),e(d.sc))
 +X(370,716,160,F(8,600,"#444","UAFSans","text-align:center"),e(d.or))
 +R(371,736,142,17,`background:#14456f;display:flex;align-items:center;justify-content:center;${F(7.5,800,"#fff")}`,e(d.fill))
 +X(373,758,152,F(11,700,"#333","UAFSans","line-height:1.2;overflow-wrap:anywhere"),e(d.link))
 +QR(537,696,92,92,"#111","#fff"))}},

/* 7 ---- donation / payment details card */
dz7:{...BASE,name:"Donation details (dark blue)",w:1080,h:1080,f:[
 fld("brand","Brand name","YOUR BRAND"),fld("h1","Headline 1","CHANGING LIVES"),fld("h2","Headline 2","BUILDING FUTURES!"),fld("sub","Message","Kindly help us by sending in your donations via"),
 fld("m1","Mobile money 1","0800000000"),fld("n1","Name 1","Account Holder Name"),fld("m2","Mobile money 2","0800000001"),fld("n2","Name 2","Account Holder Name"),
 fld("bank","Bank name","YOUR BANK"),fld("an","Account label","Account number :"),fld("ac","Account number","0000000000"),fld("n3","Name 3","Account Holder Name")],
 r:d=>{const{s,R,X,F,P,LG,QR}=mkH(736,d);
  const word=(t,c1)=>{const w=t.split(" ");return e(w[0])+(w[1]?` <span style="color:${c1}">${e(w.slice(1).join(" "))}</span>`:"")};
  return NOPAD("dz7",
  R(88,127,562,432,"border:2px solid #2c78d6;border-radius:26px")
 +LG(138,86,30,28,"#fff")+X(173,88,200,F(19,800,"#fff","UAFSans","letter-spacing:.2px"),e(d.brand))
 +X(140,172,500,F(41,900,"#fff","UAFSans","letter-spacing:-1.5px;line-height:1.02"),word(d.h1,"#5aa2f0")+"<br>"+word(d.h2,"#5aa2f0"))
 +X(140,260,480,F(15,400,"#fff"),e(d.sub))
 +R(140,396,496,246,"background:#e1f0ff;border-radius:70px 24px 150px 70px")
 +R(190,300,358,216,"background:#2d73d1;border-radius:46px 150px 70px 46px")
 +LG(227,350,38,38,"#fff","#3a86e0","border-radius:6px")+LG(227,406,38,38,"#fff","#3a86e0","border-radius:6px")
 +X(294,346,240,F(27,800,"#fff","UAFSans","letter-spacing:-.3px"),e(d.m1))+X(294,376,240,F(12,400,"#fff","UAFSans","font-style:italic"),e(d.n1))
 +X(294,404,240,F(27,800,"#fff","UAFSans","letter-spacing:-.3px"),e(d.m2))+X(294,434,240,F(12,400,"#fff","UAFSans","font-style:italic"),e(d.n2))
 +LG(228,536,40,40,"#2d73d1","#fff","border-radius:6px")
 +X(272,536,300,F(13,500,"#111"),e(d.bank))+X(272,556,110,F(11.5,500,"#111"),e(d.an))
 +X(366,548,280,F(25,900,"#111","UAFSans","letter-spacing:-.3px"),e(d.ac))+X(366,578,260,F(12,400,"#111","UAFSans","font-style:italic"),e(d.n3)))}},

/* 8 ---- football boots / product promo */
dz8:{...BASE,name:"Product promo (boots, blue)",w:1080,h:1350,f:[
 fld("brand","Brand","YOUR\nBRAND","area"),fld("tag","Tagline","...Premium products, safely curated."),
 fld("h","Headline","Every Goal\nBegins With\nthe Right Boots","area"),fld("sub","Message","Maximum grip. Superior comfort. Unstoppable confidence.","area"),
 fld("disc","Discount","30%"),fld("disc2","Discount word","Discount"),fld("on","Offer line","On every pair available"),
 fld("fb","Social page","Your\nPage","area"),fld("tel","Phone numbers","+000 800 000 0010\n+000 803 000 0011","area"),fld("mail","Email","yourbrand@\ngmail.com","area")],
 r:d=>{const{s,R,X,F,P,LG,QR}=mkH(736,d);
  const ico=(l,t,svg)=>R(l,t,28,28,"",`<svg viewBox="0 0 24 24" style="width:100%;height:100%;fill:#fff">${svg}</svg>`);
  return NOPAD("dz8",
  R(505,0,231,150,"",'<svg viewBox="0 0 231 150" style="width:100%;height:100%" fill="none" stroke="#b9b1f0" stroke-width="10" stroke-linecap="round"><path d="M12 0C22 62 72 84 122 62 162 46 134 8 102 26 70 42 112 112 228 122"/></svg>')
 +LG(72,72,54,58,"#0b14d6")
 +X(130,76,200,F(25,800,"#111","UAFSans","letter-spacing:-.5px;line-height:1"),br(d.brand))
 +X(72,134,230,F(7.5,500,"#0b14d6","UAFSans","font-style:italic"),e(d.tag))
 +R(70,178,336,300,`background:linear-gradient(135deg,#0b14d6,#2c1fb0);border-radius:${s(62)}px ${s(34)}px ${s(100)}px ${s(34)}px`)
 +R(332,430,334,322,`background:linear-gradient(135deg,#1315d1,#2c1fb0);border-radius:${s(34)}px`)
 +R(332,400,76,100,"background:#1a18c6")
 +X(108,222,280,F(31,800,"#fff","UAFSans","letter-spacing:-1px;line-height:1.05"),br(d.h))
 +X(108,364,250,F(16.5,400,"#fff","UAFSans","line-height:1.25"),br(d.sub))
 +P(432,177,233,277,"#c9d8b6","#8aa372",`${s(48)}px ${s(14)}px ${s(86)}px ${s(14)}px`)
 +P(348,497,300,252,"#d8cbb8","#a39078",36)
 +R(91,540,132,132,`border-radius:50%;background:linear-gradient(135deg,#0b14d6,#2c1fb0);border:${s(3)}px solid #fff;box-shadow:0 0 0 ${s(3)}px #2c1fb0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center`,`<div style="${F(38,300,"#fff","UAFSans","letter-spacing:-1px")}">${e(d.disc)}</div><div style="${F(15,800,"#fff")}">${e(d.disc2)}</div>`)
 +R(98,684,46,46,`background:#1c28d6;border-radius:50%;border:${s(3)}px dashed #6f78f5;display:flex;align-items:center;justify-content:center;${F(22,900,"#fff")}`,"✓")
 +X(157,694,210,F(17,400,"#111","UAFSans","font-style:italic"),e(d.on))
 +R(0,796,736,124,`background:linear-gradient(90deg,#0b14d6,#2c1fb0);border-radius:${s(56)}px ${s(56)}px 0 0`)
 +R(110,846,28,28,`background:#fff;border-radius:${s(6)}px;display:flex;align-items:center;justify-content:center;${F(21,900,"#0b14d6")}`,"f")+X(148,845,90,F(15,500,"#fff","UAFSans","line-height:1.1"),br(d.fb))
 +R(228,826,1,66,"background:#ffffff66")+ico(256,846,IC.wa)+X(294,845,170,F(14,500,"#fff","UAFSans","line-height:1.2"),br(d.tel))+R(456,826,1,66,"background:#ffffff66")
 +ico(476,846,IC.mail)+X(514,845,200,F(15.5,500,"#fff","UAFSans","line-height:1.15"),br(d.mail)))}},

/* 9 ---- event with five guests */
dz9:{...BASE,name:"Event with five guests",w:1080,h:1234,f:[
 fld("p1","Guest 1","PST.\nFIRST SURNAME","area"),fld("p2","Guest 2","PST.\nFIRST SURNAME","area"),fld("p3","Guest 3","PST.\nFIRST SURNAME","area"),fld("p4","Guest 4","MIN.\nFIRST NAME","area"),fld("p5","Guest 5","MIN.\nFIRST NAME","area"),
 fld("conv","Convener label","CONVENER"),fld("church","Host name","YOUR CHURCH NAME\nINT’L","area"),fld("pre","Presents","PRESENTS"),
 fld("date","Date","FRI.\n22ND\nAUG","area"),fld("year","Year","2026"),fld("big","Big word","OMEGA"),fld("t2","Event name","PRAISE NIGHT"),
 fld("time","Time","9PM"),fld("prompt","Time tag","PROMPT"),fld("dub","Dubbed tag","DUBBED"),fld("theme","Theme","AS DAVID DANCED"),
 fld("venue","Venue","CHURCH AUDITORIUM\nSTREET NAME,\nTOWN.","area"),fld("enq","Enquiries line","FOR ENQUIRIES CALL OR WHATSAPP"),fld("tel","Phone","0800 000 0000"),fld("tag","Tagline","A NIGHT OF WONDERS")],
 r:d=>{const{s,R,X,F,P,LG,QR}=mkH(736,d);
  const COL=["#f7e51c","#33b5e8","#e8252b","#9a3fd6","#f8a31a"],TX=["#222","#222","#fff","#fff","#222"],G=[d.p1,d.p2,d.p3,d.p4,d.p5];
  const panel=i=>R(i*147.2,0,147.2,400,`background:radial-gradient(circle at 50% 36%,#ffffffaa,transparent 62%),${COL[i]}`,
    `<div style="position:absolute;left:0;right:0;top:${s(8)}px;text-align:center;${F(11,800,TX[i],"UAFSans","line-height:1.1")}">${br(G[i])}</div>`
   +bx(`left:${s(12)}px;right:${s(12)}px;top:${s(56)}px;bottom:0;background:transparent;color:rgba(0,0,0,.2)`,ph(""))
   +`<div style="position:absolute;left:0;right:0;bottom:0;height:${s(130)}px;background:linear-gradient(#f3f2f200,#f3f2f2);pointer-events:none"></div>`);
  return NOPAD("dz9",
  [0,1,2,3,4].map(panel).join("")
 +X(318,378,100,F(8.5,700,"#222","UAFSans","letter-spacing:.12em;text-align:center"),e(d.conv))
 +LG(262,412,36,36,"#b08a30")+X(304,414,180,F(12.5,800,"#222","UAFSans","line-height:1.2"),br(d.church))
 +X(0,462,736,F(9.5,500,"#333","UAFSans","text-align:center;letter-spacing:.7em"),e(d.pre))
 +R(36,486,96,108,"border:2px solid #111;border-radius:14px")
 +X(36,494,96,F(23,900,"#111","UAFSans","text-align:center;line-height:1.02"),br(d.date))
 +R(46,566,76,22,`background:#e8252b;display:flex;align-items:center;justify-content:center;${F(16,900,"#fff")}`,e(d.year))
 +X(140,482,460,F(118,900,"#111","UAFSans","text-align:center;letter-spacing:-5px;line-height:1;background:linear-gradient(90deg,#111 0,#111 17%,#f2a31b 30%,#e8252b 52%,#e0359b 70%,#e8b61e 88%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent"),e(d.big))
 +X(140,590,476,F(40,900,"#111","UAFSans","text-align:center;letter-spacing:-1px"),e(d.t2))
 +X(606,503,116,F(29,900,"#111","UAFSans","text-align:center"),e(d.time))
 +R(614,536,66,17,`background:#f2c31c;display:flex;align-items:center;justify-content:center;${F(8.5,800,"#333")}`,e(d.prompt))
 +R(152,657,428,44,`background:#7b22d6;display:flex;align-items:center;padding-left:${s(64)}px;${F(27,800,"#fff","UAFSans","letter-spacing:.5px")}`,e(d.theme))
 +R(140,672,52,16,`background:#e8252b;display:flex;align-items:center;justify-content:center;${F(8.5,800,"#fff")}`,e(d.dub))
 +R(160,738,26,34,"",'<svg viewBox="0 0 24 32" style="width:100%;height:100%"><path d="M12 1C5.900 1 1 5.900 1 12c0 8 11 19 11 19s11-11 11-19C23 5.900 18.100 1 12 1z" fill="#e8252b"/><circle cx="12" cy="12" r="4.500" fill="#fff"/></svg>')
 +X(192,738,210,F(14,800,"#111","UAFSans","line-height:1.15"),br(d.venue))
 +R(408,744,30,30,"",'<svg viewBox="0 0 24 24" style="width:100%;height:100%;fill:none;stroke:#111;stroke-width:1.6"><circle cx="12" cy="12" r="10"/><path d="M8 8c0 5 4 9 8 8l1-3-3-1-1 1c-1-.5-2-1.500-2.500-2.500l1-1-1-3z" fill="#111"/></svg>')
 +X(444,738,220,F(7.5,500,"#333"),e(d.enq))+X(444,749,220,F(19.5,900,"#111","UAFSans","letter-spacing:-.3px"),e(d.tel))
 +X(0,814,736,F(8.5,600,"#333","UAFSans","text-align:center;letter-spacing:.35em"),e(d.tag)))}},

/* 10 ---- church quote, yellow speech bubble */
dz10:{...BASE,name:"Quote: yellow speech bubble",w:1080,h:1187,f:[
 fld("church","Host name","YOUR CHURCH NAME"),fld("ghost","Big faint words","THE GLORY\nOF GOD","area"),
 fld("quote","Quotation","Isaiah 40:5: “the glory of the Lord shall be revealed, and all flesh shall see it together, for the mouth of the Lord has spoken”","area"),fld("by","Name","Rev. First Name Surname")],
 r:d=>{const{s,R,X,F,P,LG,QR}=mkH(736,d);
  return NOPAD("dz10",
  X(22,28,700,F(158,900,"#ffffff66","UAFSans","line-height:.92;letter-spacing:-6px"),br(d.ghost))
 +LG(331,8,28,28,"#555")+X(362,12,120,F(7,700,"#444","UAFSans","line-height:1.1"),e(d.church))
 +R(103,246,497,272,`background:#f3c01c;border-radius:${s(10)}px`)
 +R(0,150,736,520,"",'<svg viewBox="0 0 736 520" style="width:100%;height:100%" fill="none" stroke="#111" stroke-width="15" stroke-linejoin="round" stroke-linecap="butt"><path d="M103 68H158M262 68H625V474L520 400H420"/><path d="M130 68h0"/></svg>')
 +X(165,172,100,F(150,900,"#111","UAFSerif","line-height:1"),"“")
 +X(332,462,100,F(150,900,"#111","UAFSerif","line-height:1"),"”")
 +X(138,300,430,F(21,700,"#111","UAFSans","text-align:center;line-height:1.28"),br(d.quote))
 +X(120,630,400,F(18,700,"#111","UAFSerif","text-align:center"),e(d.by)))}},

/* 11 ---- quote card, diagonal dark + white */
dz11:{...BASE,name:"Quote card (diagonal)",w:1080,h:1167,f:[fld("title","Title","QUOTE"),fld("body","Quotation","Type your quote here. Replace this sample text with your own words, and keep it short and clear.","area"),fld("by","Author","AUTHOR NAME")],
 r:d=>{const{s,R,X,F,QR}=mkH(735,d);
  const QO='<svg viewBox="0 0 90 62" style="width:100%;height:100%"><path d="M0 0h38v30L20 62H0zM50 0h38v30L70 62H50z" fill="currentColor"/></svg>';
  return NOPAD("dz11",
  R(62,62,611,612,`background:#3f3f42;border-radius:${s(18)}px;overflow:hidden;box-shadow:0 ${s(14)}px ${s(30)}px #0008`,`<div style="position:absolute;inset:0;background:linear-gradient(#fff,#f4f4f4);clip-path:polygon(0 11%,100% 52%,100% 100%,0 100%)"></div>`)
 +R(165,100,164,118,"color:#fff;transform:rotate(180deg);filter:drop-shadow(0 -6px 8px #0007)",QO)
 +X(148,316,320,F(60,900,"#3b3b3d","UAFSans","letter-spacing:-1.5px"),e(d.title))
 +X(148,402,440,F(17.5,400,"#9a9a9a","UAFSans","line-height:1.32;font-style:italic"),br(d.body))
 +X(148,570,320,F(10.5,800,"#333","UAFSans","letter-spacing:.3em"),e(d.by))
 +R(488,538,102,70,"color:#3b3b3d",QO))}},

/* 12 ---- fact card */
dz12:{...BASE,name:"Fact card (white paper)",w:1080,h:1080,f:[fld("title","Title","FACT"),fld("body","Text","Type your fact here. Replace this sample text with your own words.","area")],
 r:d=>{const{s,R,X,F,QR}=mkH(736,d);
  const QO='<svg viewBox="0 0 90 62" style="width:100%;height:100%"><path d="M0 0h38v30L20 62H0zM50 0h38v30L70 62H50z" fill="currentColor"/></svg>';
  return NOPAD("dz12",
  R(210,60,560,560,"background:linear-gradient(135deg,#fff 0 60%,#f1f1f1);transform:rotate(45deg);box-shadow:-14px -14px 30px #00000026")
 +R(-60,520,420,420,"background:#fff;transform:rotate(45deg);box-shadow:14px -14px 30px #00000022")
 +R(276,104,254,226,"color:#333;transform:rotate(180deg)",QO)
 +X(160,336,330,F(106,900,"#333","UAFSans","letter-spacing:-5px;line-height:1"),e(d.title))
 +X(162,462,320,F(15.5,400,"#222","UAFSans","line-height:1.28"),br(d.body))
 +R(358,566,136,94,"color:#333",QO))}},

/* 13 ---- charity poster */
dz13:{...BASE,name:"Charity poster (green + brown)",w:1080,h:1528,f:[
 fld("h1","Headline","CHARITY\nGOODNESS\nWILL SAVE\nTHE WORLD!","area"),fld("h2","Right headline","HELP WE BRING\nGOODNESS ALL\nOVER THE WORLD.","area"),fld("h2s","Right text","To be informed about the details, register on our website now.","area"),
 fld("big","Big word","Help"),fld("desc","Description","Charity, non-profit organization established to help those in need. Buildings such as fountains, schools and hospitals built by a charity or by philanthropists.","area"),
 fld("addr","Address","Street name, Town, Country"),fld("web","Website","www.yourwebsite.org"),fld("brand","Brand","BRAND"),fld("sub","Brand line","WORLD CHARITY")],
 r:d=>{const{s,R,X,F,P,LG,QR}=mkH(636,d);
  return NOPAD("dz13",
  R(-90,372,820,430,"background:#8a4a42;border-radius:50%;transform:rotate(-5deg)")
 +R(-80,676,800,300,"background:#f1ede4;border-radius:50% 50% 0 0 / 22% 22% 0 0;transform:rotate(-3deg)")
 +R(566,-30,110,96,"background:#18a54a;border-radius:50%")
 +R(580,10,34,34,"",'<svg viewBox="0 0 24 24" style="width:100%;height:100%" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>')
 +P(290,188,300,380,"#bfb9ad","#8a8478",0,"filter:grayscale(1)")
 +R(62,222,225,505,`border-radius:${s(112)}px;overflow:hidden`,bx("inset:0;background:linear-gradient(#17a64b,#c3d31f);color:#ffffff77",ph("")))
 +R(232,240,64,64,"background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center",'<svg viewBox="0 0 24 24" style="width:60%;height:60%;fill:#18a54a"><path d="M12 21l-8-8a5 5 0 017-7l1 1 1-1a5 5 0 017 7z"/></svg>')
 +X(68,46,270,F(35,800,"#14a24a","UAFSans","line-height:1.04;letter-spacing:-.5px"),br(d.h1))
 +X(350,64,270,F(22.5,800,"#7a463f","UAFSans","line-height:1.1"),br(d.h2))
 +X(350,150,240,F(11,500,"#555","UAFSans","line-height:1.25"),e(d.h2s))
 +X(60,452,540,F(215,800,"#fff","UAFSans","letter-spacing:-9px;line-height:1"),e(d.big))
 +X(62,757,360,F(10.5,500,"#555","UAFSans","line-height:1.26"),e(d.desc))
 +X(62,812,330,F(13.5,700,"#14a24a"),e(d.addr))+X(62,832,330,F(13.5,800,"#14a24a"),e(d.web))
 +LG(468,694,64,64,"#7a463f")
 +X(436,762,196,F(54,900,"#14a24a","UAFSans","letter-spacing:-1.5px;line-height:1"),e(d.brand))
 +X(440,818,190,F(13,800,"#14a24a","UAFSans","letter-spacing:.2px"),e(d.sub)))}},

/* 14 ---- new week, real estate */
dz14:{...BASE,name:"New week (photo + blue)",w:1080,h:1365,f:[
 fld("script","Script word","It’s a"),fld("w1","Big word 1","new"),fld("w2","Big word 2","week"),fld("sub","Message","Let’s bring you closer to your real estate dreams","area"),
 fld("pri","Card title","We prioritize"),fld("p","Card list (one per line)","Integrity\nClient Satisfaction\nAdaptability\nProfessionalism","area"),
 fld("web","Website","http://www.yourcompany.com"),fld("soc","Social handle","@yourcompany"),fld("addr","Address","Suite 00, Plaza name, Town, City"),fld("mail","Email","yourcompany@gmail.com")],
 r:d=>{const{s,R,X,F,P,QR}=mkH(736,d);
  return NOPAD("dz14",
  R(0,0,736,930,"overflow:hidden",bx("inset:0;background:#c7a995;color:#a98a77",ph(""))+'<div style="position:absolute;inset:0;background:linear-gradient(#0b3fa800 50%,#0b3fa8e0 80%,#0b3fa8)"></div>')
 +X(155,532,200,F(42,400,"#f5e34a","UAFSerif","font-style:italic;transform:rotate(-8deg);transform-origin:0 100%"),e(d.script))
 +X(112,578,330,F(86,800,"#fff","UAFSans","line-height:.88;letter-spacing:-3px"),e(d.w1)+"<br>"+e(d.w2))
 +X(127,736,340,F(12.5,600,"#fff"),e(d.sub))
 +X(470,590,100,F(20,900,"#fff","UAFSans","letter-spacing:-3px"),"››››››››")
 +R(470,621,126,138,`background:linear-gradient(135deg,#fff,#c9b6e8);clip-path:polygon(0 0,100% 0,100% 84%,84% 100%,0 100%);padding:${s(10)}px ${s(12)}px`,`<div style="${F(10,800,"#0b3fa8")}">${e(d.pri)}</div><div style="${F(9.5,700,"#0b3fa8","UAFSans","line-height:1.6")}">${d.p.split("\n").map(x=>"▪ "+e(x)).join("<br>")}</div>`)
 +R(80,811,577,46,"background:#fff")
 +X(113,818,250,F(10,500,"#0b3fa8","UAFSans","line-height:1.55"),e(d.web)+"<br>"+e(d.soc))
 +X(352,818,300,F(10,500,"#0b3fa8","UAFSans","line-height:1.55"),e(d.addr)+"<br>"+e(d.mail)))}},

/* 15 ---- hello monday, green */
dz15:{...BASE,name:"Hello Monday (green + peach)",w:1080,h:1350,f:[
 fld("hello","Greeting","Hello"),fld("m1","Day (part 1)","MON"),fld("m2","Day (part 2)","DAY"),fld("quote","Quote","“Every Monday, you get to TRY AGAIN”","area"),
 fld("note","Note","Don’t Forget To SMILE While You’re At It....","area"),fld("ig","Handle","@yourhandle"),fld("tel","Phone","0800 000 0000")],
 r:d=>{const{s,R,X,F,P,QR}=mkH(736,d);
  return NOPAD("dz15",
  R(446,0,290,920,"background:#f9dcc0;clip-path:polygon(0 0,64% 0,64% 66%,100% 100%,0 100%)")
 +P(165,278,410,642,"#2f7a69","#68a998",`${s(205)}px ${s(205)}px 0 0`)
 +X(228,86,200,F(42,500,"#f9dcc0"),e(d.hello))
 +X(226,124,260,F(100,900,"#f9dcc0","UAFSans","letter-spacing:-3px;line-height:1"),`<span class="cnd">${e(d.m1)}</span>`)
 +X(446,124,200,F(100,900,"#1d5d4e","UAFSans","letter-spacing:-3px;line-height:1"),`<span class="cnd">${e(d.m2)}</span>`)
 +X(468,316,150,F(23,700,"#1d5d4e","UAFSans","line-height:1.2"),br(d.quote))
 +R(104,432,214,164,`background:#f9dcc0;clip-path:polygon(0 0,72% 0,100% -14%,100% 100%,0 100%);transform:rotate(-8deg);padding:${s(26)}px ${s(24)}px;${F(19,700,"#1d5d4e","UAFSans","line-height:1.18")}`,br(d.note))
 +R(158,862,420,44,`border:${s(2)}px solid #f9dcc0;border-radius:${s(24)}px;background:#1d5d4e;display:flex;align-items:center;justify-content:center;${F(15,700,"#f9dcc0")}`,e(d.ig)+"&nbsp;&nbsp;&nbsp;&nbsp;"+e(d.tel)))}},

/* 16 ---- birthday, cut-out portrait */
dz16:{...BASE,name:"Birthday (portrait + red)",w:1080,h:1541,f:[
 fld("tl","Top strip text","HAPPY BIRTHDAY NAME SURNAME"),fld("name","Name","Name"),fld("sur","Surname","SURNAME"),fld("greet","Greeting","Happy\nbirthday","area"),fld("plus","Small tag","PLUS ONE")],
 r:d=>{const{s,R,X,F,P,QR}=mkH(736,d);
  const blob=(l,t,w,h,c,rot)=>R(l,t,w,h,`background:${c};filter:blur(${s(7)}px);border-radius:${s(24)}px;transform:rotate(${rot}deg)`);
  return NOPAD("dz16",
  blob(40,205,110,46,"#e8337f66",-24)+blob(-20,430,100,70,"#f2c31c88",-10)+blob(560,226,64,96,"#7e57d366",18)+blob(572,520,70,40,"#e8337f66",-12)+blob(36,668,76,30,"#f2428866",10)+blob(428,26,50,82,"#3aa0e866",16)+blob(10,40,60,60,"#f2c31c66",0)
 +R(218,0,292,304,"overflow:hidden",bx("inset:0;background:#d4d4d4;color:#a0a0a0;filter:grayscale(1)",ph("")))
 +R(331,0,66,304,`background:#fff;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;${F(14.5,800,"#b31225","UAFSans","letter-spacing:.08em")}`,e(d.tl))
 +R(217,0,2,304,"background:#c8192b")+R(508,0,2,304,"background:#c8192b")
 +P(70,282,572,640,"#e4e0dc","#b4aca4",`${s(286)}px ${s(286)}px 0 0`)
 +X(76,742,580,F(120,400,"#a6101f","UAFSerif","letter-spacing:-3px;line-height:1;text-align:center"),e(d.name))
 +R(290,876,154,30,`background:#a6101f;border-radius:${s(6)}px;display:flex;align-items:center;justify-content:center;${F(14,800,"#fff")}`,e(d.sur))
 +X(106,902,420,F(52,700,"#a6101f","UAFSerif","font-style:italic;line-height:.9;letter-spacing:-1px"),br(d.greet))
 +R(372,918,114,30,"border-top:5px solid #a6101f;border-radius:50% 50% 0 0")
 +X(404,924,90,F(7,700,"#a6101f","UAFSans","letter-spacing:.1em"),e(d.plus)))}},

/* 17 ---- birthday one, purple */
dz17:{...BASE,name:"Birthday “1” (purple)",w:1080,h:1080,f:[fld("hap","Small word","HAPPY"),fld("bd","Script word","Birthday"),fld("name","Name","FIRSTNAME\nSURNAME","area")],
 r:d=>{const{s,R,X,F,P,QR}=mkH(736,d);
  return NOPAD("dz17",
  R(78,84,262,530,"background:linear-gradient(#6a1f9a,#a3157c);clip-path:polygon(48% 0,100% 0,100% 100%,22.5% 100%,22.5% 29%,0 29%,0 22%)")
 +P(404,40,216,236,"#ddd","#bbb",0,"opacity:.2;filter:grayscale(1)")
 +R(150,606,380,20,"background:radial-gradient(#0005,transparent 70%)")
 +P(150,138,372,478,"#e9e3ef","#bbaad0",`${s(186)}px ${s(186)}px 0 0`)
 +R(55,380,48,48,"border:6px solid #7a1fa5;border-radius:50%")+R(36,424,34,34,"border:6px solid #f0a53b;border-radius:50%")+R(72,446,56,56,"border:7px solid #d6168a;border-radius:50%")+R(78,126,16,16,"border:3px solid #7a1fa5;border-radius:50%")
 +R(566,574,120,120,"background:radial-gradient(circle,#fff,#d9aaf966 55%,transparent 70%);border-radius:50%")
 +X(522,338,100,F(11,500,"#444","UAFSans","letter-spacing:.22em"),e(d.hap))
 +X(412,346,300,F(70,800,"#7a1f9f","UAFSerif","font-style:italic;background:linear-gradient(90deg,#6a1f9a,#c4167f);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:-1px"),e(d.bd))
 +X(450,470,130,F(14,800,"#111","UAFSans","line-height:1.1"),br(d.name))
 +R(548,468,46,38,"border:6px solid #e0239a;border-left-color:transparent;border-radius:50%")
 +R(622,296,18,18,"background:#e0561a;border-radius:50%")+R(88,36,10,10,"border:3px solid #7a1fa5;border-radius:50%"))}},

/* 18 ---- birthday +1, colourful */
dz18:{...BASE,name:"Birthday +1 (colourful)",w:1080,h:1350,f:[
 fld("hb","Top line","HAPPY BIRTHDAY"),fld("name","Name","GIDEON"),fld("is","Small word","is"),fld("age","Age","+1"),fld("d","Date","FEB\n8TH","area"),fld("f","Side message","MUM &DAD\nLOVE YOU","area")],
 r:d=>{const{s,R,X,F,P,QR}=mkH(736,d);
  const pal=["#a2cc3a","#ee1f77","#f5ae1b","#f5ae1b","#17b3c5","#f5ae1b","#ee1f77"];
  const nm=[...d.name].map((c,i)=>`<span style="color:${pal[i%pal.length]}">${e(c)}</span>`).join("");
  const petal=(l,t,c,rot)=>R(l,t,150,230,`background:${c};border-radius:${s(46)}px;transform:rotate(${rot}deg)`);
  return NOPAD("dz18",
  X(0,106,736,F(11.5,600,"#111","UAFSans","letter-spacing:.5em;text-align:center"),e(d.hb))
 +X(0,148,736,F(60,700,"#111","UAFSerif","text-align:center;letter-spacing:-1px"),nm+` <span style="font-size:.62em;color:#a8654a">${e(d.is)}</span> <span style="color:#ee1f77">${e(d.age)}</span>`)
 +X(93,372,90,F(11,700,"#111","UAFSans","letter-spacing:.2em;line-height:1.3"),br(d.d))
 +X(530,372,126,F(11,700,"#111","UAFSans","letter-spacing:.15em;line-height:1.3;text-align:right"),br(d.f))
 +petal(84,432,"#ee1f77",-36)+petal(474,432,"#f5ae1b",36)+petal(70,620,"#a2cc3a",-34)+petal(486,640,"#17b3c5",34)
 +P(150,328,436,592,"#e9dccf","#bda690",`${s(218)}px ${s(218)}px 0 0`))}},

/* 19 ---- birthday, framed Birth Day */
dz19:{...BASE,name:"Birthday “Birth Day” (teal frame)",w:1080,h:1296,f:[
 fld("wish","Top line","WISHING YOU A HAPPY"),fld("w1","Big word 1","Birth"),fld("w2","Big word 2","Day"),fld("age","Age tag","+1"),fld("date","Date tag","Nov 28th"),fld("name","Name card","Celebrant\nName","area")],
 r:d=>{const{s,R,X,F,P,QR}=mkH(736,d);
  return NOPAD("dz19",
  R(0,0,736,883,"border:14px solid #0f6288")
 +X(0,80,736,F(15,500,"#0f6288","UAFSans","letter-spacing:.3em;text-align:center"),e(d.wish))
 +X(0,126,736,F(152,900,"#0f6288","UAFSans","text-align:center;letter-spacing:-4px;line-height:1"),e(d.w1))
 +X(0,282,736,F(218,900,"#0f6288","UAFSans","text-align:center;letter-spacing:-8px;line-height:1"),e(d.w2))
 +R(110,230,520,252,"border:1.5px solid #fff;border-radius:50%;transform:rotate(-7deg)")
 +P(204,288,268,582,"#e6edf1","#a7bac6",`${s(134)}px ${s(134)}px 0 0`,"border:6px solid #fff")
 +X(542,596,60,F(30,900,"#222"),e(d.age))
 +R(97,646,150,40,`background:#d9641e;transform:rotate(-2deg);display:flex;align-items:center;justify-content:center;${F(22,800,"#fff")}`,e(d.date))
 +R(465,718,180,72,`background:#fff;transform:rotate(-2deg);box-shadow:0 3px 8px #0003;display:flex;align-items:center;justify-content:center;text-align:center;${F(24,800,"#0f6288","UAFSans","line-height:1.05")}`,br(d.name)))}}

});

/* every new design gets upload fields for its photo / logo / QR placeholders (used by Quick forms) */
Object.keys(T).filter(k=>/^dz\d+$/.test(k)).forEach(k=>{const t=T[k],keep=D;D={lg:"none",ft:"none",bg:"",nh:1};CNT={p:0,l:0,q:0};
 try{t.r(Object.fromEntries(t.f.map(x=>[x[0],x[3]])))}catch(x){}D=keep;
 for(let i=1;i<=CNT.p;i++)t.f.push(["pic"+i,"Photo "+i+" (upload)","file",""]);
 for(let i=1;i<=CNT.l;i++)t.f.push(["logo"+i,"Logo "+i+" (upload)","file",""]);
 for(let i=1;i<=CNT.q;i++)t.f.push(["qr"+i,"QR code "+i+" (upload)","file",""])});
})();

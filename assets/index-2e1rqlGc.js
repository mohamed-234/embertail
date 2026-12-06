const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./w1-B6NXdBAb.js","./LevelBuilder-DURYG4Yg.js","./w2-B15y3Eaa.js","./w3-FOUAQIjx.js","./w4-BGHZwyK2.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Bt={step:1/60,player:{halfWidth:.34,height:1.15,walk:7.2,sprint:10.6,accelGround:70,accelAir:34,accelIce:7,gravity:32,terminal:-30,jump:12.6,doubleJump:11.2,jumpCut:8.5,coyote:.11,jumpBuffer:.13,dashSpeed:19,dashTime:.17,dashCooldown:.7,whipTime:.3,whipCooldown:.42,whipRadius:1.9,slamSpeed:-27,slamRadius:3,maxHp:5,lives:5,invuln:1.8,hurtStun:.32,landGrace:.75,hangDrop:1,climbTime:.2,bounceStomp:10.5,bouncePad:19.5},power:{magnet:15,swift:12,magnetRadius:6,swiftMul:1.28},score:{ember:10,enemy:100,crystal:50,relic:500,boss:2500,noDeath:1e3},camera:{dist:9.5,pitch:.42,height:1.3,autoYaw:1.15},activeRange:48},vo=[0,2,4,5,7,9,11],_o=[0,2,3,5,7,8,10],zl=[0,2,3,5,7,9,10],Ol=[0,1,3,5,7,8,10],Z=-99,Bl={menu:{bpm:84,root:57,scale:vo,chords:[0,5,3,4],lead:[4,Z,7,Z,9,Z,7,4,5,Z,4,Z,2,Z,Z,Z,4,Z,7,Z,11,Z,9,7,9,Z,Z,Z,7,Z,Z,Z],bass:[0,Z,Z,0,Z,Z,0,Z],drums:"........",wave:"triangle",amb:[500,.02]},meadow:{bpm:122,root:60,scale:vo,chords:[0,3,4,0],lead:[0,2,4,Z,7,Z,4,Z,5,4,2,Z,4,Z,Z,Z,0,2,4,Z,7,Z,9,Z,7,5,4,2,0,Z,Z,Z],bass:[0,Z,0,Z,4,Z,0,Z],drums:"k.h.s.h.",wave:"triangle",amb:[900,.025]},aqueduct:{bpm:108,root:57,scale:zl,chords:[0,6,3,4],lead:[0,Z,2,3,Z,4,Z,7,6,Z,4,Z,3,2,Z,Z,0,Z,2,3,Z,4,Z,9,7,Z,6,Z,4,Z,Z,Z],bass:[0,Z,Z,0,4,Z,0,Z],drums:"k..hs..h",wave:"sine",amb:[400,.04]},foundry:{bpm:132,root:52,scale:_o,chords:[0,0,5,4],lead:[0,Z,0,2,3,Z,2,Z,0,Z,0,2,4,3,2,Z,7,Z,5,Z,4,Z,3,Z,2,3,4,2,0,Z,Z,Z],bass:[0,0,Z,0,0,Z,0,7],drums:"k.hsk.hs",wave:"sawtooth",amb:[140,.07]},summit:{bpm:96,root:62,scale:_o,chords:[0,5,2,6],lead:[7,Z,Z,4,Z,Z,2,Z,4,Z,Z,Z,0,Z,Z,Z,7,Z,Z,9,Z,Z,7,Z,4,Z,2,Z,4,Z,Z,Z],bass:[0,Z,Z,Z,4,Z,Z,Z],drums:"k...s..h",wave:"sine",amb:[1400,.06]},boss:{bpm:152,root:50,scale:Ol,chords:[0,1,0,5],lead:[0,Z,0,1,3,Z,1,0,4,Z,3,1,0,Z,7,Z,0,Z,0,1,3,Z,4,5,7,5,4,3,1,Z,0,Z],bass:[0,0,0,7,0,0,7,0],drums:"kshskshs",wave:"square",amb:[200,.03]}},Me=s=>440*Math.pow(2,(s-69)/12);class kl{constructor(){this.ctx=null,this.amb=null,this.ambF=null,this.song=null,this.songName="",this.step=0,this.nextT=0,this.timer=0,this.musicVol=.6,this.sfxVol=.8,this.last={}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination);const n=e.createDynamicsCompressor();n.connect(this.master),this.musicG=e.createGain(),this.sfxG=e.createGain(),this.ambG=e.createGain(),this.musicG.connect(n),this.sfxG.connect(n),this.ambG.connect(this.musicG),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);const i=this.noise.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;this.setVolumes(this.musicVol,this.sfxVol),this.timer=window.setInterval(()=>this.schedule(),60),this.songName&&this.startAmbience()}this.ctx.state==="suspended"&&this.ctx.resume()}setVolumes(t,e){this.musicVol=t,this.sfxVol=e,this.ctx&&(this.musicG.gain.value=t*.5,this.sfxG.gain.value=e*.9)}duck(t){this.ctx&&this.master.gain.setTargetAtTime(t?.25:1,this.ctx.currentTime,.1)}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}music(t){t!==this.songName&&(this.songName=t,this.song=Bl[t]||null,this.step=0,this.ctx&&(this.nextT=this.ctx.currentTime+.1,this.startAmbience()))}startAmbience(){const t=this.ctx,e=this.song;if(this.amb){try{this.amb.stop()}catch{}this.amb=null}e&&(this.amb=t.createBufferSource(),this.amb.buffer=this.noise,this.amb.loop=!0,this.ambF=t.createBiquadFilter(),this.ambF.type="bandpass",this.ambF.frequency.value=e.amb[0],this.ambF.Q.value=.6,this.ambG.gain.value=e.amb[1]*3,this.amb.connect(this.ambF),this.ambF.connect(this.ambG),this.amb.start())}tone(t,e,n,i,r,a,o=n,c=0){const h=this.ctx,d=h.createOscillator(),u=h.createGain();if(d.type=a,d.frequency.setValueAtTime(n,e),o!==n&&d.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+i),u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(r,e+Math.min(.02,i*.3)),u.gain.exponentialRampToValueAtTime(1e-4,e+i),c){const l=h.createBiquadFilter();l.type="lowpass",l.frequency.value=c,d.connect(l),l.connect(u)}else d.connect(u);u.connect(t),d.start(e),d.stop(e+i+.02)}hiss(t,e,n,i,r,a="bandpass",o=r){const c=this.ctx,h=c.createBufferSource(),d=c.createBiquadFilter(),u=c.createGain();h.buffer=this.noise,h.loop=!0,d.type=a,d.frequency.setValueAtTime(r,e),o!==r&&d.frequency.exponentialRampToValueAtTime(o,e+n),u.gain.setValueAtTime(i,e),u.gain.exponentialRampToValueAtTime(1e-4,e+n),h.connect(d),d.connect(u),u.connect(t),h.start(e,Math.random()),h.stop(e+n+.02)}schedule(){const t=this.ctx,e=this.song;if(!t||!e||t.state!=="running")return;const n=60/e.bpm/2;for(this.nextT<t.currentTime-.5&&(this.nextT=t.currentTime+.05);this.nextT<t.currentTime+.2;){const i=this.nextT,r=this.step,a=Math.floor(r/8)%e.chords.length,o=e.chords[a],c=(l,f=0)=>{const g=e.scale.length,v=(l%g+g)%g;return Me(e.root+e.scale[v]+12*(Math.floor(l/g)+f))},h=e.bass[r%8];h!==Z&&this.tone(this.musicG,i,c(o+h,-2),n*1.6,.34,"triangle");const d=e.lead[r%e.lead.length];if(d!==Z&&this.tone(this.musicG,i,c(d+(a%2,0),0),n*1.5,e.wave==="sine"||e.wave==="triangle"?.2:.09,e.wave,void 0,2400),r%8===0)for(const l of[0,2,4])this.tone(this.musicG,i,c(o+l,-1),n*7.5,.05,"sawtooth",void 0,900);const u=e.drums[r%8];u==="k"?this.tone(this.musicG,i,120,.16,.5,"sine",40):u==="s"?this.hiss(this.musicG,i,.12,.2,1800):u==="h"&&this.hiss(this.musicG,i,.04,.08,7e3,"highpass"),this.step++,this.nextT+=n}}sfx(t,e=1){const n=this.ctx;if(!n||n.state!=="running"||this.sfxVol<=0)return;const i=n.currentTime;if(i-(this.last[t]||0)<.035)return;this.last[t]=i;const r=(o,c,h,d="sine",u=o,l=0,f=0)=>this.tone(this.sfxG,i+l,o,c,h*e,d,u,f),a=(o,c,h,d="bandpass",u=h,l=0)=>this.hiss(this.sfxG,i+l,o,c*e,h,d,u);switch(t){case"jump":r(300,.16,.22,"square",620,0,1800);break;case"jump2":r(480,.18,.2,"square",980,0,2400),a(.12,.08,3e3);break;case"land":a(.1,.22,300,"lowpass");break;case"step":a(.045,.1,900+Math.random()*500);break;case"stepIce":a(.05,.08,3800),r(2400,.03,.03);break;case"stepMetal":a(.05,.08,2600),r(900+Math.random()*200,.05,.04,"triangle");break;case"whip":a(.2,.3,900,"bandpass",3800),r(220,.14,.12,"sawtooth",110,0,1200);break;case"dash":a(.22,.28,2400,"bandpass",500);break;case"slam":r(160,.35,.5,"sine",36),a(.3,.4,500,"lowpass",100);break;case"slamStart":r(900,.2,.12,"sawtooth",200,0,2e3);break;case"hurt":r(420,.3,.3,"sawtooth",110,0,1600),a(.12,.2,1200);break;case"die":r(440,.8,.3,"triangle",60),r(330,.8,.2,"sawtooth",50,.1,900);break;case"ember":r(1320+Math.random()*200,.09,.14,"sine"),r(1980,.12,.1,"sine",1980,.05);break;case"relic":[0,4,7,12,16].forEach((o,c)=>r(Me(76+o),.3,.16,"triangle",Me(76+o),c*.07));break;case"heart":r(660,.14,.2,"sine"),r(880,.2,.2,"sine",880,.1);break;case"power":[0,5,7,12].forEach((o,c)=>r(Me(64+o),.22,.16,"square",Me(64+o),c*.06,2600));break;case"crystal":a(.22,.3,5200,"highpass"),r(2600,.2,.1,"triangle",1400),r(3400,.16,.08,"sine",3400,.05);break;case"checkpoint":[0,7,12].forEach((o,c)=>r(Me(62+o),.4,.18,"triangle",Me(62+o),c*.1)),a(.5,.15,800,"bandpass",2400);break;case"stomp":r(240,.14,.3,"square",90,0,1400);break;case"enemyDie":r(520,.22,.2,"square",130,0,2200),a(.2,.18,4200,"highpass");break;case"enemyHit":r(380,.1,.2,"square",240,0,2e3);break;case"clang":r(1250,.3,.16,"triangle"),r(1870,.25,.1,"sine"),a(.05,.2,5e3);break;case"alert":r(880,.07,.1,"square",880,0,3e3),r(1175,.1,.1,"square",1175,.08,3e3);break;case"shoot":r(700,.18,.14,"sawtooth",220,0,2600);break;case"charge":a(.5,.2,300,"lowpass",1200),r(90,.5,.2,"sawtooth",180,0,600);break;case"bonk":r(200,.25,.3,"triangle",70);break;case"bounce":r(220,.3,.28,"sine",880);break;case"crumble":a(.6,.22,400,"lowpass",150);break;case"crusher":r(90,.3,.4,"sine",36),a(.18,.3,800,"lowpass");break;case"fell":r(700,.5,.2,"sine",120);break;case"respawn":r(300,.3,.16,"triangle",900);break;case"bossRoar":r(110,.9,.4,"sawtooth",55,0,700),a(.9,.3,300,"lowpass",900);break;case"bossSlam":r(110,.5,.6,"sine",30),a(.4,.45,400,"lowpass",80);break;case"bossHit":r(180,.4,.4,"square",60,0,1500),[0,3,7].forEach((o,c)=>r(Me(72+o),.2,.14,"triangle",Me(72+o),c*.05));break;case"bossTired":r(500,.6,.18,"triangle",180);break;case"bossTele":a(.3,.2,800,"bandpass",5e3);break;case"bossDown":[12,7,3,0,-5].forEach((o,c)=>r(Me(52+o),.5,.26,"sawtooth",Me(52+o)*.5,c*.16,1400)),a(1.4,.3,2e3,"lowpass",100);break;case"rain":r(1800,.14,.1,"triangle",500),a(.12,.18,3200,"highpass");break;case"win":[0,4,7,12,7,12,16].forEach((o,c)=>r(Me(67+o),.34,.2,"triangle",Me(67+o),c*.13));break;case"lose":[7,5,3,0].forEach((o,c)=>r(Me(55+o),.5,.2,"triangle",Me(55+o),c*.22));break;case"ui":r(660,.06,.12,"square",660,0,2400);break;case"uiBack":r(440,.07,.1,"square",330,0,2e3);break;case"star":r(1046,.25,.18,"triangle"),r(1568,.3,.12,"sine",1568,.06);break;case"achieve":[0,7,12,19].forEach((o,c)=>r(Me(72+o),.3,.14,"triangle",Me(72+o),c*.08));break;case"shieldBreak":a(.3,.3,4200,"highpass"),r(900,.3,.14,"sine",300);break;case"deflect":r(1500,.1,.14,"square",2200,0,4e3);break}}}const xo={Space:"jump",KeyJ:"whip",KeyF:"whip",KeyK:"dash",KeyE:"dash",KeyL:"slam",KeyC:"slam",ControlLeft:"slam",ShiftLeft:"sprint",ShiftRight:"sprint",Escape:"pause",KeyP:"pause"},Hl=[[0,"jump"],[2,"whip"],[1,"dash"],[3,"slam"],[7,"sprint"],[5,"sprint"],[9,"pause"]];class Gl{constructor(t){this.device=matchMedia("(pointer: coarse)").matches?"touch":"keyboard",this.onDevice=()=>{},this.onNav=()=>{},this.sensitivity=1,this.invertX=!1,this.down=new Set,this.heldA=new Set,this.pressedA=new Set,this.padHeld=new Set,this.padPrev=[],this.stickX=0,this.stickY=0,this.padX=0,this.padY=0,this.camDX=0,this.camDY=0,this.padCamX=0,this.padCamY=0,this.dragging=!1,this.lastX=0,this.lastY=0,this.navT=0,window.addEventListener("keydown",e=>{if(e.repeat)return;this.setDevice("keyboard"),this.down.add(e.code);const n=xo[e.code];n&&(this.heldA.add(n),this.pressedA.add(n)),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&!e.target?.matches?.("input,select,button")&&e.preventDefault()}),window.addEventListener("keyup",e=>{this.down.delete(e.code);const n=xo[e.code];n&&this.heldA.delete(n)}),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("mousedown",e=>{this.setDevice("keyboard"),e.button===0&&this.pressedA.add("whip"),e.button===2&&this.pressedA.add("dash"),this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY}),window.addEventListener("mousemove",e=>{this.dragging&&(this.camDX+=e.clientX-this.lastX,this.camDY+=e.clientY-this.lastY,this.lastX=e.clientX,this.lastY=e.clientY)}),window.addEventListener("mouseup",()=>this.dragging=!1),t.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("gamepadconnected",()=>this.setDevice("gamepad"))}setDevice(t){this.device!==t&&(this.device=t,this.onDevice(t))}releaseAll(){this.down.clear(),this.heldA.clear(),this.padHeld.clear(),this.stickX=this.stickY=0,this.dragging=!1}touchStick(t,e){this.setDevice("touch"),this.stickX=t,this.stickY=e}touchPress(t,e){this.setDevice("touch"),e?(this.heldA.add(t),this.pressedA.add(t)):this.heldA.delete(t)}touchLook(t,e){this.camDX+=t*1.6,this.camDY+=e*1.6}poll(t){const e=navigator.getGamepads?navigator.getGamepads():[];let n=null;for(const o of e)if(o&&o.connected){n=o;break}if(this.padX=this.padY=this.padCamX=this.padCamY=0,this.padHeld.clear(),!n)return;const i=o=>Math.abs(o)<.18?0:o;this.padX=i(n.axes[0]||0),this.padY=-i(n.axes[1]||0),this.padCamX=i(n.axes[2]||0),this.padCamY=i(n.axes[3]||0),n.buttons[14]?.pressed&&(this.padX=-1),n.buttons[15]?.pressed&&(this.padX=1),n.buttons[12]?.pressed&&(this.padY=1),n.buttons[13]?.pressed&&(this.padY=-1);let r=this.padX!==0||this.padY!==0;for(const[o,c]of Hl)!!n.buttons[o]?.pressed&&(this.padHeld.add(c),r=!0,this.padPrev[o]||this.pressedA.add(c));this.navT-=t;const a=o=>!!n.buttons[o]?.pressed&&!this.padPrev[o];a(0)&&this.onNav("ok"),a(1)&&this.onNav("back"),this.navT<=0&&Math.abs(this.padY)>.5&&(this.onNav(this.padY>0?"up":"down"),this.navT=.22),Math.abs(this.padY)<.3&&(this.navT=0);for(let o=0;o<n.buttons.length;o++)this.padPrev[o]=n.buttons[o].pressed;r&&this.setDevice("gamepad")}move(){const t=r=>this.down.has(r)?1:0;let e=t("KeyD")+t("ArrowRight")-t("KeyA")-t("ArrowLeft")+this.stickX+this.padX,n=t("KeyW")+t("ArrowUp")-t("KeyS")-t("ArrowDown")+this.stickY+this.padY;const i=Math.hypot(e,n);return i>1&&(e/=i,n/=i),[e,n]}held(t){return this.heldA.has(t)||this.padHeld.has(t)}consume(t){const e=this.pressedA.has(t);return this.pressedA.delete(t),e}clearPressed(){this.pressedA.clear()}look(t){const e=o=>this.down.has(o)?1:0,n=this.sensitivity,i=this.invertX?-1:1,r=((-this.camDX*.006-this.padCamX*2.6*t)*i+(e("KeyQ")-e("KeyR"))*2.2*t)*n,a=(this.camDY*.004+this.padCamY*1.6*t)*n;return this.camDX=this.camDY=0,[r,a]}}const Vl="modulepreload",Wl=function(s,t){return new URL(s,t).href},yo={},gs=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");i=Promise.allSettled(e.map(h=>{if(h=Wl(h,n),h in yo)return;yo[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!n)for(let g=a.length-1;g>=0;g--){const v=a[g];if(v.href===h&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":Vl,d||(f.as="script"),f.crossOrigin="",f.href=h,c&&f.setAttribute("nonce",c),document.head.appendChild(f),d)return new Promise((g,v)=>{f.addEventListener("load",g),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},Gc=["Sunpetal Meadows","Sunken Aqueduct","Gearworks Foundry","Frostspire Summit"],de=[{id:"1-1",name:"First Light",world:1,theme:"meadow",boss:!1},{id:"1-2",name:"Windmill Heights",world:1,theme:"meadow",boss:!1},{id:"1-B",name:"Mossback",world:1,theme:"meadow",boss:!0},{id:"2-1",name:"Sunken Arches",world:2,theme:"aqueduct",boss:!1},{id:"2-2",name:"Cistern Tower",world:2,theme:"aqueduct",boss:!1},{id:"2-B",name:"Tidecoil",world:2,theme:"aqueduct",boss:!0},{id:"3-1",name:"Slag Works",world:3,theme:"foundry",boss:!1},{id:"3-2",name:"Molten Lift",world:3,theme:"foundry",boss:!1},{id:"3-B",name:"Cinderjack",world:3,theme:"foundry",boss:!0},{id:"4-1",name:"Glacier Stair",world:4,theme:"summit",boss:!1},{id:"4-2",name:"The Last Ascent",world:4,theme:"summit",boss:!1},{id:"4-B",name:"The Frost Warden",world:4,theme:"summit",boss:!0}],Xl=[()=>gs(()=>import("./w1-B6NXdBAb.js"),__vite__mapDeps([0,1]),import.meta.url),()=>gs(()=>import("./w2-B15y3Eaa.js"),__vite__mapDeps([2,1]),import.meta.url),()=>gs(()=>import("./w3-FOUAQIjx.js"),__vite__mapDeps([3,1]),import.meta.url),()=>gs(()=>import("./w4-BGHZwyK2.js"),__vite__mapDeps([4,1]),import.meta.url)];async function Yl(s){const t=de.find(i=>i.id===s);if(!t)throw new Error("Unknown level "+s);const n=(await Xl[t.world-1]())["level_"+s.replace("-","_")];if(!n)throw new Error("Level builder missing for "+s);return n()}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Va="170",ql=0,Mo=1,Zl=2,Vc=1,Wc=2,Sn=3,fn=0,Le=1,tn=2,On=0,ti=1,jr=2,So=3,bo=4,$l=5,jn=100,jl=101,Kl=102,Jl=103,Ql=104,th=200,eh=201,nh=202,ih=203,Kr=204,Jr=205,sh=206,rh=207,ah=208,oh=209,ch=210,lh=211,hh=212,uh=213,dh=214,Qr=0,ta=1,ea=2,Ai=3,na=4,ia=5,sa=6,ra=7,Xc=0,fh=1,ph=2,Bn=0,mh=1,gh=2,vh=3,Yc=4,_h=5,xh=6,yh=7,qc=300,Ci=301,Ri=302,aa=303,oa=304,rr=306,tr=1e3,Jn=1001,ca=1002,Ve=1003,Mh=1004,vs=1005,hn=1006,lr=1007,Qn=1008,wn=1009,Zc=1010,$c=1011,hs=1012,Wa=1013,ei=1014,un=1015,us=1016,Xa=1017,Ya=1018,Pi=1020,jc=35902,Kc=1021,Jc=1022,nn=1023,Qc=1024,tl=1025,Ei=1026,Li=1027,qa=1028,Za=1029,el=1030,$a=1031,ja=1033,Xs=33776,Ys=33777,qs=33778,Zs=33779,la=35840,ha=35841,ua=35842,da=35843,fa=36196,pa=37492,ma=37496,ga=37808,va=37809,_a=37810,xa=37811,ya=37812,Ma=37813,Sa=37814,ba=37815,Ea=37816,wa=37817,Ta=37818,Aa=37819,Ca=37820,Ra=37821,$s=36492,Pa=36494,La=36495,nl=36283,Da=36284,Ia=36285,Ua=36286,Sh=3200,bh=3201,il=0,Eh=1,zn="",Fe="srgb",Fi="srgb-linear",ar="linear",te="srgb",ai=7680,Eo=519,wh=512,Th=513,Ah=514,sl=515,Ch=516,Rh=517,Ph=518,Lh=519,wo=35044,hr=35048,To="300 es",bn=2e3,er=2001;class zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ur=Math.PI/180,Na=180/Math.PI;function ds(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[s&255]+we[s>>8&255]+we[s>>16&255]+we[s>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function be(s,t,e){return Math.max(t,Math.min(e,s))}function Dh(s,t){return(s%t+t)%t}function dr(s,t,e){return(1-e)*s+e*t}function Xi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,r,a,o,c,h){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,h)}set(t,e,n,i,r,a,o,c,h){const d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],d=n[4],u=n[7],l=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],M=i[1],E=i[4],_=i[7],L=i[2],w=i[5],A=i[8];return r[0]=a*v+o*M+c*L,r[3]=a*m+o*E+c*w,r[6]=a*p+o*_+c*A,r[1]=h*v+d*M+u*L,r[4]=h*m+d*E+u*w,r[7]=h*p+d*_+u*A,r[2]=l*v+f*M+g*L,r[5]=l*m+f*E+g*w,r[8]=l*p+f*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8];return e*a*d-e*o*h-n*r*d+n*o*c+i*r*h-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8],u=d*a-o*h,l=o*c-d*r,f=h*r-a*c,g=e*u+n*l+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*h-d*n)*v,t[2]=(o*n-i*a)*v,t[3]=l*v,t[4]=(d*e-i*c)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-i*h,i*c,-i*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fr.makeScale(t,e)),this}rotate(t){return this.premultiply(fr.makeRotation(-t)),this}translate(t,e){return this.premultiply(fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fr=new Ft;function rl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ih(){const s=nr("canvas");return s.style.display="block",s}const Ao={};function ss(s){s in Ao||(Ao[s]=!0,console.warn(s))}function Uh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Nh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(s.r=En(s.r),s.g=En(s.g),s.b=En(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?ar:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function En(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Co=[.64,.33,.3,.6,.15,.06],Ro=[.2126,.7152,.0722],Po=[.3127,.329],Lo=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Do=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Fi]:{primaries:Co,whitePoint:Po,transfer:ar,toXYZ:Lo,fromXYZ:Do,luminanceCoefficients:Ro,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:Co,whitePoint:Po,transfer:te,toXYZ:Lo,fromXYZ:Do,luminanceCoefficients:Ro,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}});let oi;class zh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{oi===void 0&&(oi=nr("canvas")),oi.width=t.width,oi.height=t.height;const n=oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=nr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=En(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(En(e[n]/255)*255):e[n]=En(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Oh=0;class al{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(pr(i[a].image)):r.push(pr(i[a]))}else r=pr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function pr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bh=0;class Ae extends zi{constructor(t=Ae.DEFAULT_IMAGE,e=Ae.DEFAULT_MAPPING,n=Jn,i=Jn,r=hn,a=Qn,o=nn,c=wn,h=Ae.DEFAULT_ANISOTROPY,d=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=ds(),this.name="",this.source=new al(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=qc;Ae.DEFAULT_ANISOTROPY=1;class ee{constructor(t=0,e=0,n=0,i=1){ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,h=c[0],d=c[4],u=c[8],l=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(d-l)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+l)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(h+1)/2,_=(f+1)/2,L=(p+1)/2,w=(d+l)/4,A=(u+v)/4,C=(g+m)/4;return E>_&&E>L?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=w/n,r=A/n):_>L?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=C/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=A/r,i=C/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(l-d)*(l-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(l-d)/M,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kh extends zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ae(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new al(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends kh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ol extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hh extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],h=n[i+1],d=n[i+2],u=n[i+3];const l=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=d,t[e+3]=u;return}if(o===1){t[e+0]=l,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==l||h!==f||d!==g){let m=1-o;const p=c*l+h*f+d*g+u*v,M=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const L=Math.sqrt(E),w=Math.atan2(L,p*M);m=Math.sin(m*w)/L,o=Math.sin(o*w)/L}const _=o*M;if(c=c*m+l*_,h=h*m+f*_,d=d*m+g*_,u=u*m+v*_,m===1-o){const L=1/Math.sqrt(c*c+h*h+d*d+u*u);c*=L,h*=L,d*=L,u*=L}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a],l=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+d*u+c*f-h*l,t[e+1]=c*g+d*l+h*u-o*f,t[e+2]=h*g+d*f+o*l-c*u,t[e+3]=d*g-o*u-c*l-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),d=o(i/2),u=o(r/2),l=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=l*d*u+h*f*g,this._y=h*f*u-l*d*g,this._z=h*d*g+l*f*u,this._w=h*d*u-l*f*g;break;case"YXZ":this._x=l*d*u+h*f*g,this._y=h*f*u-l*d*g,this._z=h*d*g-l*f*u,this._w=h*d*u+l*f*g;break;case"ZXY":this._x=l*d*u-h*f*g,this._y=h*f*u+l*d*g,this._z=h*d*g+l*f*u,this._w=h*d*u-l*f*g;break;case"ZYX":this._x=l*d*u-h*f*g,this._y=h*f*u+l*d*g,this._z=h*d*g-l*f*u,this._w=h*d*u+l*f*g;break;case"YZX":this._x=l*d*u+h*f*g,this._y=h*f*u+l*d*g,this._z=h*d*g-l*f*u,this._w=h*d*u-l*f*g;break;case"XZY":this._x=l*d*u-h*f*g,this._y=h*f*u-l*d*g,this._z=h*d*g+l*f*u,this._w=h*d*u+l*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],d=e[6],u=e[10],l=n+o+u;if(l>0){const f=.5/Math.sqrt(l+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-h)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(d-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+h)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-h)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+h)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+a*o+i*h-r*c,this._y=i*d+a*c+r*o-n*h,this._z=r*d+a*h+n*c-i*o,this._w=a*d-n*o-i*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const h=Math.sqrt(c),d=Math.atan2(h,o),u=Math.sin((1-e)*d)/h,l=Math.sin(e*d)/h;return this._w=a*u+this._w*l,this._x=n*u+this._x*l,this._y=i*u+this._y*l,this._z=r*u+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Io.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Io.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*i-o*n),d=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*h+a*u-o*d,this.y=n+c*d+o*h-r*u,this.z=i+c*u+r*d-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mr.copy(this).projectOnVector(t),this.sub(mr)}reflect(t){return this.sub(mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mr=new P,Io=new Oi;class ii{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,je):je.fromBufferAttribute(r,a),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)),_s.applyMatrix4(t.matrixWorld),this.union(_s)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yi),xs.subVectors(this.max,Yi),ci.subVectors(t.a,Yi),li.subVectors(t.b,Yi),hi.subVectors(t.c,Yi),Cn.subVectors(li,ci),Rn.subVectors(hi,li),Hn.subVectors(ci,hi);let e=[0,-Cn.z,Cn.y,0,-Rn.z,Rn.y,0,-Hn.z,Hn.y,Cn.z,0,-Cn.x,Rn.z,0,-Rn.x,Hn.z,0,-Hn.x,-Cn.y,Cn.x,0,-Rn.y,Rn.x,0,-Hn.y,Hn.x,0];return!gr(e,ci,li,hi,xs)||(e=[1,0,0,0,1,0,0,0,1],!gr(e,ci,li,hi,xs))?!1:(ys.crossVectors(Cn,Rn),e=[ys.x,ys.y,ys.z],gr(e,ci,li,hi,xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vn=[new P,new P,new P,new P,new P,new P,new P,new P],je=new P,_s=new ii,ci=new P,li=new P,hi=new P,Cn=new P,Rn=new P,Hn=new P,Yi=new P,xs=new P,ys=new P,Gn=new P;function gr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Gn.fromArray(s,r);const o=i.x*Math.abs(Gn.x)+i.y*Math.abs(Gn.y)+i.z*Math.abs(Gn.z),c=t.dot(Gn),h=e.dot(Gn),d=n.dot(Gn);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>o)return!1}return!0}const Gh=new ii,qi=new P,vr=new P;class Bi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Gh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qi.subVectors(t,this.center);const e=qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(qi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qi.copy(t.center).add(vr)),this.expandByPoint(qi.copy(t.center).sub(vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _n=new P,_r=new P,Ms=new P,Pn=new P,xr=new P,Ss=new P,yr=new P;class cl{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_n.copy(this.origin).addScaledVector(this.direction,e),_n.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){_r.copy(t).add(e).multiplyScalar(.5),Ms.copy(e).sub(t).normalize(),Pn.copy(this.origin).sub(_r);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ms),o=Pn.dot(this.direction),c=-Pn.dot(Ms),h=Pn.lengthSq(),d=Math.abs(1-a*a);let u,l,f,g;if(d>0)if(u=a*c-o,l=a*o-c,g=r*d,u>=0)if(l>=-g)if(l<=g){const v=1/d;u*=v,l*=v,f=u*(u+a*l+2*o)+l*(a*u+l+2*c)+h}else l=r,u=Math.max(0,-(a*l+o)),f=-u*u+l*(l+2*c)+h;else l=-r,u=Math.max(0,-(a*l+o)),f=-u*u+l*(l+2*c)+h;else l<=-g?(u=Math.max(0,-(-a*r+o)),l=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+l*(l+2*c)+h):l<=g?(u=0,l=Math.min(Math.max(-r,-c),r),f=l*(l+2*c)+h):(u=Math.max(0,-(a*r+o)),l=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+l*(l+2*c)+h);else l=a>0?-r:r,u=Math.max(0,-(a*l+o)),f=-u*u+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(_r).addScaledVector(Ms,l),f}intersectSphere(t,e){_n.subVectors(t.center,this.origin);const n=_n.dot(this.direction),i=_n.dot(_n)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,l=this.origin;return h>=0?(n=(t.min.x-l.x)*h,i=(t.max.x-l.x)*h):(n=(t.max.x-l.x)*h,i=(t.min.x-l.x)*h),d>=0?(r=(t.min.y-l.y)*d,a=(t.max.y-l.y)*d):(r=(t.max.y-l.y)*d,a=(t.min.y-l.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-l.z)*u,c=(t.max.z-l.z)*u):(o=(t.max.z-l.z)*u,c=(t.min.z-l.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_n)!==null}intersectTriangle(t,e,n,i,r){xr.subVectors(e,t),Ss.subVectors(n,t),yr.crossVectors(xr,Ss);let a=this.direction.dot(yr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pn.subVectors(this.origin,t);const c=o*this.direction.dot(Ss.crossVectors(Pn,Ss));if(c<0)return null;const h=o*this.direction.dot(xr.cross(Pn));if(h<0||c+h>a)return null;const d=-o*Pn.dot(yr);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,i,r,a,o,c,h,d,u,l,f,g,v,m){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,h,d,u,l,f,g,v,m)}set(t,e,n,i,r,a,o,c,h,d,u,l,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=h,p[6]=d,p[10]=u,p[14]=l,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ui.setFromMatrixColumn(t,0).length(),r=1/ui.setFromMatrixColumn(t,1).length(),a=1/ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),h=Math.sin(i),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const l=a*d,f=a*u,g=o*d,v=o*u;e[0]=c*d,e[4]=-c*u,e[8]=h,e[1]=f+g*h,e[5]=l-v*h,e[9]=-o*c,e[2]=v-l*h,e[6]=g+f*h,e[10]=a*c}else if(t.order==="YXZ"){const l=c*d,f=c*u,g=h*d,v=h*u;e[0]=l+v*o,e[4]=g*o-f,e[8]=a*h,e[1]=a*u,e[5]=a*d,e[9]=-o,e[2]=f*o-g,e[6]=v+l*o,e[10]=a*c}else if(t.order==="ZXY"){const l=c*d,f=c*u,g=h*d,v=h*u;e[0]=l-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*d,e[9]=v-l*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const l=a*d,f=a*u,g=o*d,v=o*u;e[0]=c*d,e[4]=g*h-f,e[8]=l*h+v,e[1]=c*u,e[5]=v*h+l,e[9]=f*h-g,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const l=a*c,f=a*h,g=o*c,v=o*h;e[0]=c*d,e[4]=v-l*u,e[8]=g*u+f,e[1]=u,e[5]=a*d,e[9]=-o*d,e[2]=-h*d,e[6]=f*u+g,e[10]=l-v*u}else if(t.order==="XZY"){const l=a*c,f=a*h,g=o*c,v=o*h;e[0]=c*d,e[4]=-u,e[8]=h*d,e[1]=l*u+v,e[5]=a*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*d,e[10]=v*u+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vh,t,Wh)}lookAt(t,e,n){const i=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Ln.crossVectors(n,Be),Ln.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Ln.crossVectors(n,Be)),Ln.normalize(),bs.crossVectors(Be,Ln),i[0]=Ln.x,i[4]=bs.x,i[8]=Be.x,i[1]=Ln.y,i[5]=bs.y,i[9]=Be.y,i[2]=Ln.z,i[6]=bs.z,i[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],d=n[1],u=n[5],l=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],E=n[7],_=n[11],L=n[15],w=i[0],A=i[4],C=i[8],b=i[12],x=i[1],R=i[5],F=i[9],z=i[13],G=i[2],$=i[6],V=i[10],Q=i[14],X=i[3],rt=i[7],ut=i[11],St=i[15];return r[0]=a*w+o*x+c*G+h*X,r[4]=a*A+o*R+c*$+h*rt,r[8]=a*C+o*F+c*V+h*ut,r[12]=a*b+o*z+c*Q+h*St,r[1]=d*w+u*x+l*G+f*X,r[5]=d*A+u*R+l*$+f*rt,r[9]=d*C+u*F+l*V+f*ut,r[13]=d*b+u*z+l*Q+f*St,r[2]=g*w+v*x+m*G+p*X,r[6]=g*A+v*R+m*$+p*rt,r[10]=g*C+v*F+m*V+p*ut,r[14]=g*b+v*z+m*Q+p*St,r[3]=M*w+E*x+_*G+L*X,r[7]=M*A+E*R+_*$+L*rt,r[11]=M*C+E*F+_*V+L*ut,r[15]=M*b+E*z+_*Q+L*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],d=t[2],u=t[6],l=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-i*h*u-r*o*l+n*h*l+i*o*f-n*c*f)+v*(+e*c*f-e*h*l+r*a*l-i*a*f+i*h*d-r*c*d)+m*(+e*h*u-e*o*f-r*a*u+n*a*f+r*o*d-n*h*d)+p*(-i*o*d-e*c*u+e*o*l+i*a*u-n*a*l+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8],u=t[9],l=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*h-v*l*h+v*c*f-o*m*f-u*c*p+o*l*p,E=g*l*h-d*m*h-g*c*f+a*m*f+d*c*p-a*l*p,_=d*v*h-g*u*h+g*o*f-a*v*f-d*o*p+a*u*p,L=g*u*c-d*v*c-g*o*l+a*v*l+d*o*m-a*u*m,w=e*M+n*E+i*_+r*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=M*A,t[1]=(v*l*r-u*m*r-v*i*f+n*m*f+u*i*p-n*l*p)*A,t[2]=(o*m*r-v*c*r+v*i*h-n*m*h-o*i*p+n*c*p)*A,t[3]=(u*c*r-o*l*r-u*i*h+n*l*h+o*i*f-n*c*f)*A,t[4]=E*A,t[5]=(d*m*r-g*l*r+g*i*f-e*m*f-d*i*p+e*l*p)*A,t[6]=(g*c*r-a*m*r-g*i*h+e*m*h+a*i*p-e*c*p)*A,t[7]=(a*l*r-d*c*r+d*i*h-e*l*h-a*i*f+e*c*f)*A,t[8]=_*A,t[9]=(g*u*r-d*v*r-g*n*f+e*v*f+d*n*p-e*u*p)*A,t[10]=(a*v*r-g*o*r+g*n*h-e*v*h-a*n*p+e*o*p)*A,t[11]=(d*o*r-a*u*r-d*n*h+e*u*h+a*n*f-e*o*f)*A,t[12]=L*A,t[13]=(d*v*i-g*u*i+g*n*l-e*v*l-d*n*m+e*u*m)*A,t[14]=(g*o*i-a*v*i-g*n*c+e*v*c+a*n*m-e*o*m)*A,t[15]=(a*u*i-d*o*i+d*n*c-e*u*c-a*n*l+e*o*l)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,d=r*o;return this.set(h*a+n,h*o-i*c,h*c+i*o,0,h*o+i*c,d*o+n,d*c-i*a,0,h*c-i*o,d*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,d=a+a,u=o+o,l=r*h,f=r*d,g=r*u,v=a*d,m=a*u,p=o*u,M=c*h,E=c*d,_=c*u,L=n.x,w=n.y,A=n.z;return i[0]=(1-(v+p))*L,i[1]=(f+_)*L,i[2]=(g-E)*L,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(l+p))*w,i[6]=(m+M)*w,i[7]=0,i[8]=(g+E)*A,i[9]=(m-M)*A,i[10]=(1-(l+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ui.set(i[0],i[1],i[2]).length();const a=ui.set(i[4],i[5],i[6]).length(),o=ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ke.copy(this);const h=1/r,d=1/a,u=1/o;return Ke.elements[0]*=h,Ke.elements[1]*=h,Ke.elements[2]*=h,Ke.elements[4]*=d,Ke.elements[5]*=d,Ke.elements[6]*=d,Ke.elements[8]*=u,Ke.elements[9]*=u,Ke.elements[10]*=u,e.setFromRotationMatrix(Ke),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=bn){const c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),l=(n+i)/(n-i);let f,g;if(o===bn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===er)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=bn){const c=this.elements,h=1/(e-t),d=1/(n-i),u=1/(a-r),l=(e+t)*h,f=(n+i)*d;let g,v;if(o===bn)g=(a+r)*u,v=-2*u;else if(o===er)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ui=new P,Ke=new Qt,Vh=new P(0,0,0),Wh=new P(1,1,1),Ln=new P,bs=new P,Be=new P,Uo=new Qt,No=new Oi;class sn{constructor(t=0,e=0,n=0,i=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],h=i[5],d=i[9],u=i[2],l=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return No.setFromEuler(this),this.setFromQuaternion(No,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Xh=0;const Fo=new P,di=new Oi,xn=new Qt,Es=new P,Zi=new P,Yh=new P,qh=new Oi,zo=new P(1,0,0),Oo=new P(0,1,0),Bo=new P(0,0,1),ko={type:"added"},Zh={type:"removed"},fi={type:"childadded",child:null},Mr={type:"childremoved",child:null};class ve extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new P,e=new sn,n=new Oi,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Ft}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(zo,t)}rotateY(t){return this.rotateOnAxis(Oo,t)}rotateZ(t){return this.rotateOnAxis(Bo,t)}translateOnAxis(t,e){return Fo.copy(t).applyQuaternion(this.quaternion),this.position.add(Fo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zo,t)}translateY(t){return this.translateOnAxis(Oo,t)}translateZ(t){return this.translateOnAxis(Bo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Es.copy(t):Es.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Zi,Es,this.up):xn.lookAt(Es,Zi,this.up),this.quaternion.setFromRotationMatrix(xn),i&&(xn.extractRotation(i.matrixWorld),di.setFromRotationMatrix(xn),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ko),fi.child=t,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zh),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ko),fi.child=t,this.dispatchEvent(fi),fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,t,Yh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){const u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),h=a(t.textures),d=a(t.images),u=a(t.shapes),l=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const h in o){const d=o[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new P(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Je=new P,yn=new P,Sr=new P,Mn=new P,pi=new P,mi=new P,Ho=new P,br=new P,Er=new P,wr=new P,Tr=new ee,Ar=new ee,Cr=new ee;class en{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Je.subVectors(t,e),i.cross(Je);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Je.subVectors(i,e),yn.subVectors(n,e),Sr.subVectors(t,e);const a=Je.dot(Je),o=Je.dot(yn),c=Je.dot(Sr),h=yn.dot(yn),d=yn.dot(Sr),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const l=1/u,f=(h*c-o*d)*l,g=(a*d-o*c)*l;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mn.x),c.addScaledVector(a,Mn.y),c.addScaledVector(o,Mn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Tr.setScalar(0),Ar.setScalar(0),Cr.setScalar(0),Tr.fromBufferAttribute(t,e),Ar.fromBufferAttribute(t,n),Cr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Tr,r.x),a.addScaledVector(Ar,r.y),a.addScaledVector(Cr,r.z),a}static isFrontFacing(t,e,n,i){return Je.subVectors(n,e),yn.subVectors(t,e),Je.cross(yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Je.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return en.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;pi.subVectors(i,n),mi.subVectors(r,n),br.subVectors(t,n);const c=pi.dot(br),h=mi.dot(br);if(c<=0&&h<=0)return e.copy(n);Er.subVectors(t,i);const d=pi.dot(Er),u=mi.dot(Er);if(d>=0&&u<=d)return e.copy(i);const l=c*u-d*h;if(l<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(pi,a);wr.subVectors(t,r);const f=pi.dot(wr),g=mi.dot(wr);if(g>=0&&f<=g)return e.copy(r);const v=f*h-c*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(mi,o);const m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return Ho.subVectors(r,i),o=(u-d)/(u-d+(f-g)),e.copy(i).addScaledVector(Ho,o);const p=1/(m+v+l);return a=v*p,o=l*p,e.copy(n).addScaledVector(pi,a).addScaledVector(mi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Rr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=Dh(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rr(a,r,t+1/3),this.g=Rr(a,r,t),this.b=Rr(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=hl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}copyLinearToSRGB(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Zt.fromWorkingColorSpace(Te.copy(this),t),Math.round(be(Te.r*255,0,255))*65536+Math.round(be(Te.g*255,0,255))*256+Math.round(be(Te.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Te.copy(this),e);const n=Te.r,i=Te.g,r=Te.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,h;const d=(o+a)/2;if(o===a)c=0,h=0;else{const u=a-o;switch(h=d<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Fe){Zt.fromWorkingColorSpace(Te.copy(this),t);const e=Te.r,n=Te.g,i=Te.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(ws);const n=dr(Dn.h,ws.h,e),i=dr(Dn.s,ws.s,e),r=dr(Dn.l,ws.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Te=new Ct;Ct.NAMES=hl;let $h=0;class ki extends zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=ds(),this.name="",this.blending=ti,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=Jr,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ti&&(n.blending=this.blending),this.side!==fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==Jr&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Di extends ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new P,Ts=new mt;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wo,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ts.fromBufferAttribute(this,e),Ts.applyMatrix3(t),this.setXY(e,Ts.x,Ts.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wo&&(t.usage=this.usage),t}}class ul extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class dl extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let jh=0;const Ye=new Qt,Pr=new ve,gi=new P,ke=new ii,$i=new ii,ye=new P;class De extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rl(t)?dl:ul)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return Pr.lookAt(t),Pr.updateMatrix(),this.applyMatrix4(Pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];ke.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];$i.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(ke.min,$i.min),ke.expandByPoint(ye),ye.addVectors(ke.max,$i.max),ke.expandByPoint(ye)):(ke.expandByPoint($i.min),ke.expandByPoint($i.max))}ke.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)ye.fromBufferAttribute(o,h),c&&(gi.fromBufferAttribute(t,h),ye.add(gi)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;const h=new P,d=new P,u=new P,l=new mt,f=new mt,g=new mt,v=new P,m=new P;function p(C,b,x){h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,b),u.fromBufferAttribute(n,x),l.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,x),d.sub(h),u.sub(h),f.sub(l),g.sub(l);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(R),o[C].add(v),o[b].add(v),o[x].add(v),c[C].add(m),c[b].add(m),c[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,b=M.length;C<b;++C){const x=M[C],R=x.start,F=x.count;for(let z=R,G=R+F;z<G;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const E=new P,_=new P,L=new P,w=new P;function A(C){L.fromBufferAttribute(i,C),w.copy(L);const b=o[C];E.copy(b),E.sub(L.multiplyScalar(L.dot(b))).normalize(),_.crossVectors(w,b);const R=_.dot(c[C])<0?-1:1;a.setXYZW(C,E.x,E.y,E.z,R)}for(let C=0,b=M.length;C<b;++C){const x=M[C],R=x.start,F=x.count;for(let z=R,G=R+F;z<G;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,f=n.count;l<f;l++)n.setXYZ(l,0,0,0);const i=new P,r=new P,a=new P,o=new P,c=new P,h=new P,d=new P,u=new P;if(t)for(let l=0,f=t.count;l<f;l+=3){const g=t.getX(l+0),v=t.getX(l+1),m=t.getX(l+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),o.add(d),c.add(d),h.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let l=0,f=e.count;l<f;l+=3)i.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),a.fromBufferAttribute(e,l+2),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),n.setXYZ(l+0,d.x,d.y,d.z),n.setXYZ(l+1,d.x,d.y,d.z),n.setXYZ(l+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,c){const h=o.array,d=o.itemSize,u=o.normalized,l=new h.constructor(c.length*d);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let p=0;p<d;p++)l[g++]=h[f++]}return new ze(l,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],h=t(c,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const c=[],h=r[o];for(let d=0,u=h.length;d<u;d++){const l=h[d],f=t(l,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const h=n[c];t.data.attributes[c]=h.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],d=[];for(let u=0,l=h.length;u<l;u++){const f=h[u];d.push(f.toJSON(t.data))}d.length>0&&(i[c]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const d=i[h];this.setAttribute(h,d.clone(e))}const r=t.morphAttributes;for(const h in r){const d=[],u=r[h];for(let l=0,f=u.length;l<f;l++)d.push(u[l].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,d=a.length;h<d;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Go=new Qt,Vn=new cl,As=new Bi,Vo=new P,Cs=new P,Rs=new P,Ps=new P,Lr=new P,Ls=new P,Wo=new P,Ds=new P;class ie extends ve{constructor(t=new De,e=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Ls.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const d=o[c],u=r[c];d!==0&&(Lr.fromBufferAttribute(u,t),a?Ls.addScaledVector(Lr,d):Ls.addScaledVector(Lr.sub(e),d))}e.add(Ls)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(r),Vn.copy(t.ray).recast(t.near),!(As.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(As,Vo)===null||Vn.origin.distanceToSquared(Vo)>(t.far-t.near)**2))&&(Go.copy(r).invert(),Vn.copy(t.ray).applyMatrix4(Go),!(n.boundingBox!==null&&Vn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,l=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=l.length;g<v;g++){const m=l[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,L=E;_<L;_+=3){const w=o.getX(_),A=o.getX(_+1),C=o.getX(_+2);i=Is(this,p,t,n,h,d,u,w,A,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),E=o.getX(m+1),_=o.getX(m+2);i=Is(this,a,t,n,h,d,u,M,E,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=l.length;g<v;g++){const m=l[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,L=E;_<L;_+=3){const w=_,A=_+1,C=_+2;i=Is(this,p,t,n,h,d,u,w,A,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,E=m+1,_=m+2;i=Is(this,a,t,n,h,d,u,M,E,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Kh(s,t,e,n,i,r,a,o){let c;if(t.side===Le?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===fn,o),c===null)return null;Ds.copy(o),Ds.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Ds);return h<e.near||h>e.far?null:{distance:h,point:Ds.clone(),object:s}}function Is(s,t,e,n,i,r,a,o,c,h){s.getVertexPosition(o,Cs),s.getVertexPosition(c,Rs),s.getVertexPosition(h,Ps);const d=Kh(s,t,e,n,Cs,Rs,Ps,Wo);if(d){const u=new P;en.getBarycoord(Wo,Cs,Rs,Ps,u),i&&(d.uv=en.getInterpolatedAttribute(i,o,c,h,u,new mt)),r&&(d.uv1=en.getInterpolatedAttribute(r,o,c,h,u,new mt)),a&&(d.normal=en.getInterpolatedAttribute(a,o,c,h,u,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const l={a:o,b:c,c:h,normal:new P,materialIndex:0};en.getNormal(Cs,Rs,Ps,l.normal),d.face=l,d.barycoord=u}return d}class Hi extends De{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],h=[],d=[],u=[];let l=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(u,2));function g(v,m,p,M,E,_,L,w,A,C,b){const x=_/A,R=L/C,F=_/2,z=L/2,G=w/2,$=A+1,V=C+1;let Q=0,X=0;const rt=new P;for(let ut=0;ut<V;ut++){const St=ut*R-z;for(let kt=0;kt<$;kt++){const ne=kt*x-F;rt[v]=ne*M,rt[m]=St*E,rt[p]=G,h.push(rt.x,rt.y,rt.z),rt[v]=0,rt[m]=0,rt[p]=w>0?1:-1,d.push(rt.x,rt.y,rt.z),u.push(kt/A),u.push(1-ut/C),Q+=1}}for(let ut=0;ut<C;ut++)for(let St=0;St<A;St++){const kt=l+St+$*ut,ne=l+St+$*(ut+1),q=l+(St+1)+$*(ut+1),nt=l+(St+1)+$*ut;c.push(kt,ne,nt),c.push(ne,q,nt),X+=6}o.addGroup(f,X,b),f+=X,l+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ii(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Re(s){const t={};for(let e=0;e<s.length;e++){const n=Ii(s[e]);for(const i in n)t[i]=n[i]}return t}function Jh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Qh={clone:Ii,merge:Re};var tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Jh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class pl extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new P,Xo=new mt,Yo=new mt;class Ge extends pl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,Xo,Yo),e.subVectors(Yo,Xo)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/h,i*=a.width/c,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vi=-90,_i=1;class nu extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ge(vi,_i,t,e);i.layers=this.layers,this.add(i);const r=new Ge(vi,_i,t,e);r.layers=this.layers,this.add(r);const a=new Ge(vi,_i,t,e);a.layers=this.layers,this.add(a);const o=new Ge(vi,_i,t,e);o.layers=this.layers,this.add(o);const c=new Ge(vi,_i,t,e);c.layers=this.layers,this.add(c);const h=new Ge(vi,_i,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const h of e)this.remove(h);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,h,d]=this.children,u=t.getRenderTarget(),l=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(u,l,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ml extends Ae{constructor(t,e,n,i,r,a,o,c,h,d){t=t!==void 0?t:[],e=e!==void 0?e:Ci,super(t,e,n,i,r,a,o,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class iu extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ml(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Hi(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:On});r.uniforms.tEquirect.value=e;const a=new ie(i,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=hn),new nu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Dr=new P,su=new P,ru=new Ft;class Zn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Dr.subVectors(n,e).cross(su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Dr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ru.getNormalMatrix(t),i=this.coplanarPoint(Dr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wn=new Bi,Us=new P;class Ka{constructor(t=new Zn,e=new Zn,n=new Zn,i=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],h=i[4],d=i[5],u=i[6],l=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],M=i[13],E=i[14],_=i[15];if(n[0].setComponents(c-r,l-h,m-f,_-p).normalize(),n[1].setComponents(c+r,l+h,m+f,_+p).normalize(),n[2].setComponents(c+a,l+d,m+g,_+M).normalize(),n[3].setComponents(c-a,l-d,m-g,_-M).normalize(),n[4].setComponents(c-o,l-u,m-v,_-E).normalize(),e===bn)n[5].setComponents(c+o,l+u,m+v,_+E).normalize();else if(e===er)n[5].setComponents(o,u,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){return Wn.center.set(0,0,0),Wn.radius=.7071067811865476,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Us.x=i.normal.x>0?t.max.x:t.min.x,Us.y=i.normal.y>0?t.max.y:t.min.y,Us.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Us)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gl(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function au(s){const t=new WeakMap;function e(o,c){const h=o.array,d=o.usage,u=h.byteLength,l=s.createBuffer();s.bindBuffer(c,l),s.bufferData(c,h,d),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:l,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){const d=c.array,u=c.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,d);else{u.sort((f,g)=>f.start-g.start);let l=0;for(let f=1;f<u.length;f++){const g=u[l],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++l,u[l]=v)}u.length=l+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(h,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:i,remove:r,update:a}}class si extends De{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),h=o+1,d=c+1,u=t/o,l=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const M=p*l-a;for(let E=0;E<h;E++){const _=E*u-r;g.push(_,-M,0),v.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const E=M+h*p,_=M+h*(p+1),L=M+1+h*(p+1),w=M+1+h*p;f.push(E,_,w),f.push(_,L,w)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.widthSegments,t.heightSegments)}}var ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ru=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Du=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Iu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ou=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ku=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$u=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ju=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ku=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ju=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Qu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ed=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ad=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,od=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ld=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ud=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ed=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ld=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Id=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Fd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Od=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$d=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ef=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,af=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const of=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_f=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ef=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Tf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Af=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Df=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,If=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ff=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Of=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ot={alphahash_fragment:ou,alphahash_pars_fragment:cu,alphamap_fragment:lu,alphamap_pars_fragment:hu,alphatest_fragment:uu,alphatest_pars_fragment:du,aomap_fragment:fu,aomap_pars_fragment:pu,batching_pars_vertex:mu,batching_vertex:gu,begin_vertex:vu,beginnormal_vertex:_u,bsdfs:xu,iridescence_fragment:yu,bumpmap_pars_fragment:Mu,clipping_planes_fragment:Su,clipping_planes_pars_fragment:bu,clipping_planes_pars_vertex:Eu,clipping_planes_vertex:wu,color_fragment:Tu,color_pars_fragment:Au,color_pars_vertex:Cu,color_vertex:Ru,common:Pu,cube_uv_reflection_fragment:Lu,defaultnormal_vertex:Du,displacementmap_pars_vertex:Iu,displacementmap_vertex:Uu,emissivemap_fragment:Nu,emissivemap_pars_fragment:Fu,colorspace_fragment:zu,colorspace_pars_fragment:Ou,envmap_fragment:Bu,envmap_common_pars_fragment:ku,envmap_pars_fragment:Hu,envmap_pars_vertex:Gu,envmap_physical_pars_fragment:Qu,envmap_vertex:Vu,fog_vertex:Wu,fog_pars_vertex:Xu,fog_fragment:Yu,fog_pars_fragment:qu,gradientmap_pars_fragment:Zu,lightmap_pars_fragment:$u,lights_lambert_fragment:ju,lights_lambert_pars_fragment:Ku,lights_pars_begin:Ju,lights_toon_fragment:td,lights_toon_pars_fragment:ed,lights_phong_fragment:nd,lights_phong_pars_fragment:id,lights_physical_fragment:sd,lights_physical_pars_fragment:rd,lights_fragment_begin:ad,lights_fragment_maps:od,lights_fragment_end:cd,logdepthbuf_fragment:ld,logdepthbuf_pars_fragment:hd,logdepthbuf_pars_vertex:ud,logdepthbuf_vertex:dd,map_fragment:fd,map_pars_fragment:pd,map_particle_fragment:md,map_particle_pars_fragment:gd,metalnessmap_fragment:vd,metalnessmap_pars_fragment:_d,morphinstance_vertex:xd,morphcolor_vertex:yd,morphnormal_vertex:Md,morphtarget_pars_vertex:Sd,morphtarget_vertex:bd,normal_fragment_begin:Ed,normal_fragment_maps:wd,normal_pars_fragment:Td,normal_pars_vertex:Ad,normal_vertex:Cd,normalmap_pars_fragment:Rd,clearcoat_normal_fragment_begin:Pd,clearcoat_normal_fragment_maps:Ld,clearcoat_pars_fragment:Dd,iridescence_pars_fragment:Id,opaque_fragment:Ud,packing:Nd,premultiplied_alpha_fragment:Fd,project_vertex:zd,dithering_fragment:Od,dithering_pars_fragment:Bd,roughnessmap_fragment:kd,roughnessmap_pars_fragment:Hd,shadowmap_pars_fragment:Gd,shadowmap_pars_vertex:Vd,shadowmap_vertex:Wd,shadowmask_pars_fragment:Xd,skinbase_vertex:Yd,skinning_pars_vertex:qd,skinning_vertex:Zd,skinnormal_vertex:$d,specularmap_fragment:jd,specularmap_pars_fragment:Kd,tonemapping_fragment:Jd,tonemapping_pars_fragment:Qd,transmission_fragment:tf,transmission_pars_fragment:ef,uv_pars_fragment:nf,uv_pars_vertex:sf,uv_vertex:rf,worldpos_vertex:af,background_vert:of,background_frag:cf,backgroundCube_vert:lf,backgroundCube_frag:hf,cube_vert:uf,cube_frag:df,depth_vert:ff,depth_frag:pf,distanceRGBA_vert:mf,distanceRGBA_frag:gf,equirect_vert:vf,equirect_frag:_f,linedashed_vert:xf,linedashed_frag:yf,meshbasic_vert:Mf,meshbasic_frag:Sf,meshlambert_vert:bf,meshlambert_frag:Ef,meshmatcap_vert:wf,meshmatcap_frag:Tf,meshnormal_vert:Af,meshnormal_frag:Cf,meshphong_vert:Rf,meshphong_frag:Pf,meshphysical_vert:Lf,meshphysical_frag:Df,meshtoon_vert:If,meshtoon_frag:Uf,points_vert:Nf,points_frag:Ff,shadow_vert:zf,shadow_frag:Of,sprite_vert:Bf,sprite_frag:kf},it={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},cn={basic:{uniforms:Re([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Re([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Re([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Re([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Re([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Re([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Re([it.points,it.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Re([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Re([it.common,it.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Re([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Re([it.sprite,it.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Re([it.common,it.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Re([it.lights,it.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};cn.physical={uniforms:Re([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const Ns={r:0,b:0,g:0},Xn=new sn,Hf=new Qt;function Gf(s,t,e,n,i,r,a){const o=new Ct(0);let c=r===!0?0:1,h,d,u=null,l=0,f=null;function g(M){let E=M.isScene===!0?M.background:null;return E&&E.isTexture&&(E=(M.backgroundBlurriness>0?e:t).get(E)),E}function v(M){let E=!1;const _=g(M);_===null?p(o,c):_&&_.isColor&&(p(_,1),E=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,E){const _=g(E);_&&(_.isCubeTexture||_.mapping===rr)?(d===void 0&&(d=new ie(new Hi(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ii(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Xn.copy(E.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Hf.makeRotationFromEuler(Xn)),d.material.toneMapped=Zt.getTransfer(_.colorSpace)!==te,(u!==_||l!==_.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,u=_,l=_.version,f=s.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new ie(new si(2,2),new rn({name:"BackgroundMaterial",uniforms:Ii(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=Zt.getTransfer(_.colorSpace)!==te,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||l!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,l=_.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function p(M,E){M.getRGB(Ns,fl(s)),n.buffers.color.setClear(Ns.r,Ns.g,Ns.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),c=E,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:v,addToRenderList:m}}function Vf(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=l(null);let r=i,a=!1;function o(x,R,F,z,G){let $=!1;const V=u(z,F,R);r!==V&&(r=V,h(r.object)),$=f(x,z,F,G),$&&g(x,z,F,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(x,R,F,z),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return s.createVertexArray()}function h(x){return s.bindVertexArray(x)}function d(x){return s.deleteVertexArray(x)}function u(x,R,F){const z=F.wireframe===!0;let G=n[x.id];G===void 0&&(G={},n[x.id]=G);let $=G[R.id];$===void 0&&($={},G[R.id]=$);let V=$[z];return V===void 0&&(V=l(c()),$[z]=V),V}function l(x){const R=[],F=[],z=[];for(let G=0;G<e;G++)R[G]=0,F[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:z,object:x,attributes:{},index:null}}function f(x,R,F,z){const G=r.attributes,$=R.attributes;let V=0;const Q=F.getAttributes();for(const X in Q)if(Q[X].location>=0){const ut=G[X];let St=$[X];if(St===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(St=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(St=x.instanceColor)),ut===void 0||ut.attribute!==St||St&&ut.data!==St.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function g(x,R,F,z){const G={},$=R.attributes;let V=0;const Q=F.getAttributes();for(const X in Q)if(Q[X].location>=0){let ut=$[X];ut===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(ut=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(ut=x.instanceColor));const St={};St.attribute=ut,ut&&ut.data&&(St.data=ut.data),G[X]=St,V++}r.attributes=G,r.attributesNum=V,r.index=z}function v(){const x=r.newAttributes;for(let R=0,F=x.length;R<F;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){const F=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;F[x]=1,z[x]===0&&(s.enableVertexAttribArray(x),z[x]=1),G[x]!==R&&(s.vertexAttribDivisor(x,R),G[x]=R)}function M(){const x=r.newAttributes,R=r.enabledAttributes;for(let F=0,z=R.length;F<z;F++)R[F]!==x[F]&&(s.disableVertexAttribArray(F),R[F]=0)}function E(x,R,F,z,G,$,V){V===!0?s.vertexAttribIPointer(x,R,F,G,$):s.vertexAttribPointer(x,R,F,z,G,$)}function _(x,R,F,z){v();const G=z.attributes,$=F.getAttributes(),V=R.defaultAttributeValues;for(const Q in $){const X=$[Q];if(X.location>=0){let rt=G[Q];if(rt===void 0&&(Q==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),Q==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),rt!==void 0){const ut=rt.normalized,St=rt.itemSize,kt=t.get(rt);if(kt===void 0)continue;const ne=kt.buffer,q=kt.type,nt=kt.bytesPerElement,xt=q===s.INT||q===s.UNSIGNED_INT||rt.gpuType===Wa;if(rt.isInterleavedBufferAttribute){const at=rt.data,Rt=at.stride,It=rt.offset;if(at.isInstancedInterleavedBuffer){for(let Ht=0;Ht<X.locationSize;Ht++)p(X.location+Ht,at.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ht=0;Ht<X.locationSize;Ht++)m(X.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let Ht=0;Ht<X.locationSize;Ht++)E(X.location+Ht,St/X.locationSize,q,ut,Rt*nt,(It+St/X.locationSize*Ht)*nt,xt)}else{if(rt.isInstancedBufferAttribute){for(let at=0;at<X.locationSize;at++)p(X.location+at,rt.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let at=0;at<X.locationSize;at++)m(X.location+at);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let at=0;at<X.locationSize;at++)E(X.location+at,St/X.locationSize,q,ut,St*nt,St/X.locationSize*at*nt,xt)}}else if(V!==void 0){const ut=V[Q];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(X.location,ut);break;case 3:s.vertexAttrib3fv(X.location,ut);break;case 4:s.vertexAttrib4fv(X.location,ut);break;default:s.vertexAttrib1fv(X.location,ut)}}}}M()}function L(){C();for(const x in n){const R=n[x];for(const F in R){const z=R[F];for(const G in z)d(z[G].object),delete z[G];delete R[F]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const F in R){const z=R[F];for(const G in z)d(z[G].object),delete z[G];delete R[F]}delete n[x.id]}function A(x){for(const R in n){const F=n[R];if(F[x.id]===void 0)continue;const z=F[x.id];for(const G in z)d(z[G].object),delete z[G];delete F[x.id]}}function C(){b(),a=!0,r!==i&&(r=i,h(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Wf(s,t,e){let n;function i(h){n=h}function r(h,d){s.drawArrays(n,h,d),e.update(d,n,1)}function a(h,d,u){u!==0&&(s.drawArraysInstanced(n,h,d,u),e.update(d,n,u))}function o(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function c(h,d,u,l){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],d[g],l[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,d,0,l,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v]*l[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Xf(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==nn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==wn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==un&&!C)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const u=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:l,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:_,vertexTextures:L,maxSamples:w}}function Yf(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Zn,o=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){const f=u.length!==0||l||n!==0||i;return i=l,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){e=d(u,l,0)},this.setState=function(u,l,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?d(null):h();else{const M=r?0:n,E=M*4;let _=p.clippingState||null;c.value=_,_=d(g,l,E,f);for(let L=0;L!==E;++L)_[L]=e[L];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,l,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,M=l.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,_=f;E!==v;++E,_+=4)a.copy(u[E]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function qf(s){let t=new WeakMap;function e(a,o){return o===aa?a.mapping=Ci:o===oa&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===aa||o===oa)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const h=new iu(c.height);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class vl extends pl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const bi=4,qo=[.125,.215,.35,.446,.526,.582],Kn=20,Ir=new vl,Zo=new Ct;let Ur=null,Nr=0,Fr=0,zr=!1;const $n=(1+Math.sqrt(5))/2,xi=1/$n,$o=[new P(-$n,xi,0),new P($n,xi,0),new P(-xi,0,$n),new P(xi,0,$n),new P(0,$n,-xi),new P(0,$n,xi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class jo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ur=this._renderer.getRenderTarget(),Nr=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ur,Nr,Fr),this._renderer.xr.enabled=zr,t.scissorTest=!1,Fs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ci||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ur=this._renderer.getRenderTarget(),Nr=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:us,format:nn,colorSpace:Fi,depthBuffer:!1},i=Ko(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ko(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zf(r)),this._blurMaterial=$f(r,t,e)}return i}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Ir)}_sceneToCubeUV(t,e,n,i){const o=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,l=d.toneMapping;d.getClearColor(Zo),d.toneMapping=Bn,d.autoClear=!1;const f=new Di({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),g=new ie(new Hi,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Zo),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,c[p],0),o.lookAt(h[p],0,0)):M===1?(o.up.set(0,0,c[p]),o.lookAt(0,h[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,h[p]));const E=this._cubeSize;Fs(i,M*E,p>2?E:0,E,E),d.setRenderTarget(i),v&&d.render(g,o),d.render(t,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=l,d.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ci||t.mapping===Ri;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jo());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Fs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ir)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$o[(i-r-1)%$o.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new ie(this._lodPlanes[i],h),l=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Kn-1),v=r/g,m=isFinite(r)?1+Math.floor(d*v):Kn;m>Kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kn}`);const p=[];let M=0;for(let A=0;A<Kn;++A){const C=A/v,b=Math.exp(-C*C/2);p.push(b),A===0?M+=b:A<m&&(M+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;l.envMap.value=t.texture,l.samples.value=m,l.weights.value=p,l.latitudinal.value=a==="latitudinal",o&&(l.poleAxis.value=o);const{_lodMax:E}=this;l.dTheta.value=g,l.mipInt.value=E-n;const _=this._sizeLods[i],L=3*_*(i>E-bi?i-E+bi:0),w=4*(this._cubeSize-_);Fs(e,L,w,3*_,2*_),c.setRenderTarget(e),c.render(u,Ir)}}function Zf(s){const t=[],e=[],n=[];let i=s;const r=s-bi+1+qo.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-bi?c=qo[a-s+bi-1]:a===0&&(c=0),n.push(c);const h=1/(o-2),d=-h,u=1+h,l=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),E=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,C=w>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];M.set(b,v*g*w),E.set(l,m*g*w);const x=[w,w,w,w,w,w];_.set(x,p*g*w)}const L=new De;L.setAttribute("position",new ze(M,v)),L.setAttribute("uv",new ze(E,m)),L.setAttribute("faceIndex",new ze(_,p)),t.push(L),i>bi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ko(s,t,e){const n=new ni(s,t,e);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function $f(s,t,e){const n=new Float32Array(Kn),i=new P(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Jo(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Qo(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Ja(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jf(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,h=c===aa||c===oa,d=c===Ci||c===Ri;if(h||d){let u=t.get(o);const l=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==l)return e===null&&(e=new jo(s)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return h&&f&&f.height>0||d&&f&&i(f)?(e===null&&(e=new jo(s)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const h=6;for(let d=0;d<h;d++)o[d]!==void 0&&c++;return c===h}function r(o){const c=o.target;c.removeEventListener("dispose",r);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Kf(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ss("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Jf(s,t,e,n){const i={},r=new WeakMap;function a(u){const l=u.target;l.index!==null&&t.remove(l.index);for(const g in l.attributes)t.remove(l.attributes[g]);for(const g in l.morphAttributes){const v=l.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}l.removeEventListener("dispose",a),delete i[l.id];const f=r.get(l);f&&(t.remove(f),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function o(u,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,e.memory.geometries++),l}function c(u){const l=u.attributes;for(const g in l)t.update(l[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function h(u){const l=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let E=0,_=M.length;E<_;E+=3){const L=M[E+0],w=M[E+1],A=M[E+2];l.push(L,w,w,A,A,L)}}else if(g!==void 0){const M=g.array;v=g.version;for(let E=0,_=M.length/3-1;E<_;E+=3){const L=E+0,w=E+1,A=E+2;l.push(L,w,w,A,A,L)}}else return;const m=new(rl(l)?dl:ul)(l,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function d(u){const l=r.get(u);if(l){const f=u.index;f!==null&&l.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function Qf(s,t,e){let n;function i(l){n=l}let r,a;function o(l){r=l.type,a=l.bytesPerElement}function c(l,f){s.drawElements(n,f,r,l*a),e.update(f,n,1)}function h(l,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,l*a,g),e.update(f,n,g))}function d(l,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,l,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(l,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)h(l[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,l,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function tp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ep(s,t,e){const n=new WeakMap,i=new ee;function r(a,o,c){const h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let l=n.get(o);if(l===void 0||l.count!==u){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};l!==void 0&&l.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let E=0;f===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let _=o.attributes.position.count*E,L=1;_>t.maxTextureSize&&(L=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const w=new Float32Array(_*L*4*u),A=new ol(w,_,L,u);A.type=un,A.needsUpdate=!0;const C=E*4;for(let x=0;x<u;x++){const R=m[x],F=p[x],z=M[x],G=_*L*4*x;for(let $=0;$<R.count;$++){const V=$*C;f===!0&&(i.fromBufferAttribute(R,$),w[G+V+0]=i.x,w[G+V+1]=i.y,w[G+V+2]=i.z,w[G+V+3]=0),g===!0&&(i.fromBufferAttribute(F,$),w[G+V+4]=i.x,w[G+V+5]=i.y,w[G+V+6]=i.z,w[G+V+7]=0),v===!0&&(i.fromBufferAttribute(z,$),w[G+V+8]=i.x,w[G+V+9]=i.y,w[G+V+10]=i.z,w[G+V+11]=z.itemSize===4?i.w:1)}}l={count:u,texture:A,size:new mt(_,L)},n.set(o,l),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",h)}c.getUniforms().setValue(s,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",l.size)}return{update:r}}function np(s,t,e,n){let i=new WeakMap;function r(c){const h=n.render.frame,d=c.geometry,u=t.get(c,d);if(i.get(u)!==h&&(t.update(u),i.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,h))),c.isSkinnedMesh){const l=c.skeleton;i.get(l)!==h&&(l.update(),i.set(l,h))}return u}function a(){i=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}class _l extends Ae{constructor(t,e,n,i,r,a,o,c,h,d=Ei){if(d!==Ei&&d!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ei&&(n=ei),n===void 0&&d===Li&&(n=Pi),super(null,i,r,a,o,c,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ve,this.minFilter=c!==void 0?c:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const xl=new Ae,tc=new _l(1,1),yl=new ol,Ml=new Hh,Sl=new ml,ec=[],nc=[],ic=new Float32Array(16),sc=new Float32Array(9),rc=new Float32Array(4);function Gi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ec[i];if(r===void 0&&(r=new Float32Array(i),ec[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function _e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function or(s,t){let e=nc[t];e===void 0&&(e=new Int32Array(t),nc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ip(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2fv(this.addr,t),xe(e,t)}}function rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;s.uniform3fv(this.addr,t),xe(e,t)}}function ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4fv(this.addr,t),xe(e,t)}}function op(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;rc.set(n),s.uniformMatrix2fv(this.addr,!1,rc),xe(e,n)}}function cp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;sc.set(n),s.uniformMatrix3fv(this.addr,!1,sc),xe(e,n)}}function lp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;ic.set(n),s.uniformMatrix4fv(this.addr,!1,ic),xe(e,n)}}function hp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function up(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2iv(this.addr,t),xe(e,t)}}function dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3iv(this.addr,t),xe(e,t)}}function fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4iv(this.addr,t),xe(e,t)}}function pp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function mp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2uiv(this.addr,t),xe(e,t)}}function gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3uiv(this.addr,t),xe(e,t)}}function vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4uiv(this.addr,t),xe(e,t)}}function _p(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(tc.compareFunction=sl,r=tc):r=xl,e.setTexture2D(t||r,i)}function xp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ml,i)}function yp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Sl,i)}function Mp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yl,i)}function Sp(s){switch(s){case 5126:return ip;case 35664:return sp;case 35665:return rp;case 35666:return ap;case 35674:return op;case 35675:return cp;case 35676:return lp;case 5124:case 35670:return hp;case 35667:case 35671:return up;case 35668:case 35672:return dp;case 35669:case 35673:return fp;case 5125:return pp;case 36294:return mp;case 36295:return gp;case 36296:return vp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return yp;case 36289:case 36303:case 36311:case 36292:return Mp}}function bp(s,t){s.uniform1fv(this.addr,t)}function Ep(s,t){const e=Gi(t,this.size,2);s.uniform2fv(this.addr,e)}function wp(s,t){const e=Gi(t,this.size,3);s.uniform3fv(this.addr,e)}function Tp(s,t){const e=Gi(t,this.size,4);s.uniform4fv(this.addr,e)}function Ap(s,t){const e=Gi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cp(s,t){const e=Gi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Rp(s,t){const e=Gi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Pp(s,t){s.uniform1iv(this.addr,t)}function Lp(s,t){s.uniform2iv(this.addr,t)}function Dp(s,t){s.uniform3iv(this.addr,t)}function Ip(s,t){s.uniform4iv(this.addr,t)}function Up(s,t){s.uniform1uiv(this.addr,t)}function Np(s,t){s.uniform2uiv(this.addr,t)}function Fp(s,t){s.uniform3uiv(this.addr,t)}function zp(s,t){s.uniform4uiv(this.addr,t)}function Op(s,t,e){const n=this.cache,i=t.length,r=or(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||xl,r[a])}function Bp(s,t,e){const n=this.cache,i=t.length,r=or(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ml,r[a])}function kp(s,t,e){const n=this.cache,i=t.length,r=or(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Sl,r[a])}function Hp(s,t,e){const n=this.cache,i=t.length,r=or(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||yl,r[a])}function Gp(s){switch(s){case 5126:return bp;case 35664:return Ep;case 35665:return wp;case 35666:return Tp;case 35674:return Ap;case 35675:return Cp;case 35676:return Rp;case 5124:case 35670:return Pp;case 35667:case 35671:return Lp;case 35668:case 35672:return Dp;case 35669:case 35673:return Ip;case 5125:return Up;case 36294:return Np;case 36295:return Fp;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return kp;case 36289:case 36303:case 36311:case 36292:return Hp}}class Vp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sp(e.type)}}class Wp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gp(e.type)}}class Xp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Or=/(\w+)(\])?(\[|\.)?/g;function ac(s,t){s.seq.push(t),s.map[t.id]=t}function Yp(s,t,e){const n=s.name,i=n.length;for(Or.lastIndex=0;;){const r=Or.exec(n),a=Or.lastIndex;let o=r[1];const c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===i){ac(e,h===void 0?new Vp(o,s,t):new Wp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Xp(o),ac(e,u)),e=u}}}class js{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Yp(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function oc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const qp=37297;let Zp=0;function $p(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const cc=new Ft;function jp(s){Zt._getMatrix(cc,Zt.workingColorSpace,s);const t=`mat3( ${cc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case ar:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function lc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+$p(s.getShaderSource(t),a)}else return i}function Kp(s,t){const e=jp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jp(s,t){let e;switch(t){case mh:e="Linear";break;case gh:e="Reinhard";break;case vh:e="Cineon";break;case Yc:e="ACESFilmic";break;case xh:e="AgX";break;case yh:e="Neutral";break;case _h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zs=new P;function Qp(){Zt.getLuminanceCoefficients(zs);const s=zs.x.toFixed(4),t=zs.y.toFixed(4),e=zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function em(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function rs(s){return s!==""}function hc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const im=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(s){return s.replace(im,rm)}const sm=new Map;function rm(s,t){let e=Ot[t];if(e===void 0){const n=sm.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fa(e)}const am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(s){return s.replace(am,om)}function om(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function fc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function cm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Vc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Wc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Sn&&(t="SHADOWMAP_TYPE_VSM"),t}function lm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ci:case Ri:t="ENVMAP_TYPE_CUBE";break;case rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ri:t="ENVMAP_MODE_REFRACTION";break}return t}function um(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Xc:t="ENVMAP_BLENDING_MULTIPLY";break;case fh:t="ENVMAP_BLENDING_MIX";break;case ph:t="ENVMAP_BLENDING_ADD";break}return t}function dm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function fm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=cm(e),h=lm(e),d=hm(e),u=um(e),l=dm(e),f=tm(e),g=em(r),v=i.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rs).join(`
`),p.length>0&&(p+=`
`)):(m=[fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),p=[fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Bn?Jp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Kp("linearToOutputTexel",e.outputColorSpace),Qp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rs).join(`
`)),a=Fa(a),a=hc(a,e),a=uc(a,e),o=Fa(o),o=hc(o,e),o=uc(o,e),a=dc(a),o=dc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===To?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===To?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=M+m+a,_=M+p+o,L=oc(i,i.VERTEX_SHADER,E),w=oc(i,i.FRAGMENT_SHADER,_);i.attachShader(v,L),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(R){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(v).trim(),z=i.getShaderInfoLog(L).trim(),G=i.getShaderInfoLog(w).trim();let $=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,L,w);else{const Q=lc(i,L,"vertex"),X=lc(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+Q+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||G==="")&&(V=!1);V&&(R.diagnostics={runnable:$,programLog:F,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(L),i.deleteShader(w),C=new js(i,v),b=nm(i,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(v,qp)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=w,this}let pm=0;class mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new gm(t),e.set(t,n)),n}}class gm{constructor(t){this.id=pm++,this.code=t,this.usedTimes=0}}function vm(s,t,e,n,i,r,a){const o=new ll,c=new mm,h=new Set,d=[],u=i.logarithmicDepthBuffer,l=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function m(b,x,R,F,z){const G=F.fog,$=z.geometry,V=b.isMeshStandardMaterial?F.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),X=Q&&Q.mapping===rr?Q.image.height:null,rt=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,St=ut!==void 0?ut.length:0;let kt=0;$.morphAttributes.position!==void 0&&(kt=1),$.morphAttributes.normal!==void 0&&(kt=2),$.morphAttributes.color!==void 0&&(kt=3);let ne,q,nt,xt;if(rt){const Jt=cn[rt];ne=Jt.vertexShader,q=Jt.fragmentShader}else ne=b.vertexShader,q=b.fragmentShader,c.update(b),nt=c.getVertexShaderID(b),xt=c.getFragmentShaderID(b);const at=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),It=z.isInstancedMesh===!0,Ht=z.isBatchedMesh===!0,ue=!!b.map,Yt=!!b.matcap,pe=!!Q,N=!!b.aoMap,We=!!b.lightMap,Vt=!!b.bumpMap,Wt=!!b.normalMap,wt=!!b.displacementMap,ae=!!b.emissiveMap,Et=!!b.metalnessMap,T=!!b.roughnessMap,y=b.anisotropy>0,O=b.clearcoat>0,j=b.dispersion>0,J=b.iridescence>0,Y=b.sheen>0,yt=b.transmission>0,ot=y&&!!b.anisotropyMap,dt=O&&!!b.clearcoatMap,qt=O&&!!b.clearcoatNormalMap,tt=O&&!!b.clearcoatRoughnessMap,ft=J&&!!b.iridescenceMap,Tt=J&&!!b.iridescenceThicknessMap,Pt=Y&&!!b.sheenColorMap,pt=Y&&!!b.sheenRoughnessMap,Xt=!!b.specularMap,zt=!!b.specularColorMap,se=!!b.specularIntensityMap,D=yt&&!!b.transmissionMap,st=yt&&!!b.thicknessMap,W=!!b.gradientMap,K=!!b.alphaMap,ht=b.alphaTest>0,ct=!!b.alphaHash,Ut=!!b.extensions;let fe=Bn;b.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(fe=s.toneMapping);const Ee={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:q,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:xt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&z._colorsTexture!==null,instancing:It,instancingColor:It&&z.instanceColor!==null,instancingMorph:It&&z.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Fi,alphaToCoverage:!!b.alphaToCoverage,map:ue,matcap:Yt,envMap:pe,envMapMode:pe&&Q.mapping,envMapCubeUVHeight:X,aoMap:N,lightMap:We,bumpMap:Vt,normalMap:Wt,displacementMap:l&&wt,emissiveMap:ae,normalMapObjectSpace:Wt&&b.normalMapType===Eh,normalMapTangentSpace:Wt&&b.normalMapType===il,metalnessMap:Et,roughnessMap:T,anisotropy:y,anisotropyMap:ot,clearcoat:O,clearcoatMap:dt,clearcoatNormalMap:qt,clearcoatRoughnessMap:tt,dispersion:j,iridescence:J,iridescenceMap:ft,iridescenceThicknessMap:Tt,sheen:Y,sheenColorMap:Pt,sheenRoughnessMap:pt,specularMap:Xt,specularColorMap:zt,specularIntensityMap:se,transmission:yt,transmissionMap:D,thicknessMap:st,gradientMap:W,opaque:b.transparent===!1&&b.blending===ti&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:ht,alphaHash:ct,combine:b.combine,mapUv:ue&&v(b.map.channel),aoMapUv:N&&v(b.aoMap.channel),lightMapUv:We&&v(b.lightMap.channel),bumpMapUv:Vt&&v(b.bumpMap.channel),normalMapUv:Wt&&v(b.normalMap.channel),displacementMapUv:wt&&v(b.displacementMap.channel),emissiveMapUv:ae&&v(b.emissiveMap.channel),metalnessMapUv:Et&&v(b.metalnessMap.channel),roughnessMapUv:T&&v(b.roughnessMap.channel),anisotropyMapUv:ot&&v(b.anisotropyMap.channel),clearcoatMapUv:dt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(b.sheenRoughnessMap.channel),specularMapUv:Xt&&v(b.specularMap.channel),specularColorMapUv:zt&&v(b.specularColorMap.channel),specularIntensityMapUv:se&&v(b.specularIntensityMap.channel),transmissionMapUv:D&&v(b.transmissionMap.channel),thicknessMapUv:st&&v(b.thicknessMap.channel),alphaMapUv:K&&v(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Wt||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(ue||K),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:kt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:ue&&b.map.isVideoTexture===!0&&Zt.getTransfer(b.map.colorSpace)===te,decodeVideoTextureEmissive:ae&&b.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(b.emissiveMap.colorSpace)===te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===tn,flipSided:b.side===Le,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=h.has(1),Ee.vertexUv2s=h.has(2),Ee.vertexUv3s=h.has(3),h.clear(),Ee}function p(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)x.push(R),x.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(x,b),E(x,b),x.push(s.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function M(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function E(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const x=g[b.type];let R;if(x){const F=cn[x];R=Qh.clone(F.uniforms)}else R=b.uniforms;return R}function L(b,x){let R;for(let F=0,z=d.length;F<z;F++){const G=d[F];if(G.cacheKey===x){R=G,++R.usedTimes;break}}return R===void 0&&(R=new fm(s,x,b,r),d.push(R)),R}function w(b){if(--b.usedTimes===0){const x=d.indexOf(b);d[x]=d[d.length-1],d.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:L,releaseProgram:w,releaseShaderCache:A,programs:d,dispose:C}}function _m(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function xm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function pc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function mc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,l,f,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:l,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=l,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,l,f,g,v,m){const p=a(u,l,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,l,f,g,v,m){const p=a(u,l,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function h(u,l){e.length>1&&e.sort(u||xm),n.length>1&&n.sort(l||pc),i.length>1&&i.sort(l||pc)}function d(){for(let u=t,l=s.length;u<l;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:d,sort:h}}function ym(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new mc,s.set(n,[a])):i>=r.length?(a=new mc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Mm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ct};break;case"SpotLight":e={position:new P,direction:new P,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Sm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let bm=0;function Em(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function wm(s){const t=new Mm,e=Sm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new P);const i=new P,r=new Qt,a=new Qt;function o(h){let d=0,u=0,l=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,E=0,_=0,L=0,w=0,A=0;h.sort(Em);for(let b=0,x=h.length;b<x;b++){const R=h[b],F=R.color,z=R.intensity,G=R.distance,$=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=F.r*z,u+=F.g*z,l+=F.b*z;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],z);A++}else if(R.isDirectionalLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,X=e.get(R);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=V,f++}else if(R.isSpotLight){const V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(F).multiplyScalar(z),V.distance=G,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[v]=V;const Q=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,Q.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=Q.matrix,R.castShadow){const X=e.get(R);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=$,_++}v++}else if(R.isRectAreaLight){const V=t.get(R);V.color.copy(F).multiplyScalar(z),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){const V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const Q=R.shadow,X=e.get(R);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=R.shadow.matrix,E++}n.point[g]=V,g++}else if(R.isHemisphereLight){const V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(z),V.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=l;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==E||C.numSpotShadows!==_||C.numSpotMaps!==L||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=_+L-w,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=E,C.numSpotShadows=_,C.numSpotMaps=L,C.numLightProbes=A,n.version=bm++)}function c(h,d){let u=0,l=0,f=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,M=h.length;p<M;p++){const E=h[p];if(E.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(E.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(E.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(E.width*.5,0,0),_.halfHeight.set(0,E.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const _=n.point[l];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(m),l++}else if(E.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(E.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function gc(s){const t=new wm(s),e=[],n=[];function i(d){h.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function a(d){n.push(d)}function o(){t.setup(e)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Tm(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new gc(s),t.set(i,[o])):r>=a.length?(o=new gc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Am extends ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cm extends ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Lm(s,t,e){let n=new Ka;const i=new mt,r=new mt,a=new ee,o=new Am({depthPacking:bh}),c=new Cm,h={},d=e.maxTextureSize,u={[fn]:Le,[Le]:fn,[tn]:tn},l=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Rm,fragmentShader:Pm}),f=l.clone();f.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ie(g,l),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vc;let p=this.type;this.render=function(w,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=s.getRenderTarget(),x=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),F=s.state;F.setBlending(On),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=p!==Sn&&this.type===Sn,G=p===Sn&&this.type!==Sn;for(let $=0,V=w.length;$<V;$++){const Q=w[$],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const rt=X.getFrameExtents();if(i.multiply(rt),r.copy(X.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/rt.x),i.x=r.x*rt.x,X.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/rt.y),i.y=r.y*rt.y,X.mapSize.y=r.y)),X.map===null||z===!0||G===!0){const St=this.type!==Sn?{minFilter:Ve,magFilter:Ve}:{};X.map!==null&&X.map.dispose(),X.map=new ni(i.x,i.y,St),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ut=X.getViewportCount();for(let St=0;St<ut;St++){const kt=X.getViewport(St);a.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),F.viewport(a),X.updateMatrices(Q,St),n=X.getFrustum(),_(A,C,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===Sn&&M(X,C),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,x,R)};function M(w,A){const C=t.update(v);l.defines.VSM_SAMPLES!==w.blurSamples&&(l.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,l.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ni(i.x,i.y)),l.uniforms.shadow_pass.value=w.map.texture,l.uniforms.resolution.value=w.mapSize,l.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,C,l,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,C,f,v,null)}function E(w,A,C,b){let x=null;const R=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const F=x.uuid,z=A.uuid;let G=h[F];G===void 0&&(G={},h[F]=G);let $=G[z];$===void 0&&($=x.clone(),G[z]=$,A.addEventListener("dispose",L)),x=$}if(x.visible=A.visible,x.wireframe=A.wireframe,b===Sn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=s.properties.get(x);F.light=C}return x}function _(w,A,C,b,x){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Sn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const z=t.update(w),G=w.material;if(Array.isArray(G)){const $=z.groups;for(let V=0,Q=$.length;V<Q;V++){const X=$[V],rt=G[X.materialIndex];if(rt&&rt.visible){const ut=E(w,rt,b,x);w.onBeforeShadow(s,w,A,C,z,ut,X),s.renderBufferDirect(C,null,z,ut,w,X),w.onAfterShadow(s,w,A,C,z,ut,X)}}}else if(G.visible){const $=E(w,G,b,x);w.onBeforeShadow(s,w,A,C,z,$,null),s.renderBufferDirect(C,null,z,$,w,null),w.onAfterShadow(s,w,A,C,z,$,null)}}const F=w.children;for(let z=0,G=F.length;z<G;z++)_(F[z],A,C,b,x)}function L(w){w.target.removeEventListener("dispose",L);for(const C in h){const b=h[C],x=w.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}const Dm={[Qr]:ta,[ea]:sa,[na]:ra,[Ai]:ia,[ta]:Qr,[sa]:ea,[ra]:na,[ia]:Ai};function Im(s,t){function e(){let D=!1;const st=new ee;let W=null;const K=new ee(0,0,0,0);return{setMask:function(ht){W!==ht&&!D&&(s.colorMask(ht,ht,ht,ht),W=ht)},setLocked:function(ht){D=ht},setClear:function(ht,ct,Ut,fe,Ee){Ee===!0&&(ht*=fe,ct*=fe,Ut*=fe),st.set(ht,ct,Ut,fe),K.equals(st)===!1&&(s.clearColor(ht,ct,Ut,fe),K.copy(st))},reset:function(){D=!1,W=null,K.set(-1,0,0,0)}}}function n(){let D=!1,st=!1,W=null,K=null,ht=null;return{setReversed:function(ct){if(st!==ct){const Ut=t.get("EXT_clip_control");st?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const fe=ht;ht=null,this.setClear(fe)}st=ct},getReversed:function(){return st},setTest:function(ct){ct?at(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(ct){W!==ct&&!D&&(s.depthMask(ct),W=ct)},setFunc:function(ct){if(st&&(ct=Dm[ct]),K!==ct){switch(ct){case Qr:s.depthFunc(s.NEVER);break;case ta:s.depthFunc(s.ALWAYS);break;case ea:s.depthFunc(s.LESS);break;case Ai:s.depthFunc(s.LEQUAL);break;case na:s.depthFunc(s.EQUAL);break;case ia:s.depthFunc(s.GEQUAL);break;case sa:s.depthFunc(s.GREATER);break;case ra:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ct}},setLocked:function(ct){D=ct},setClear:function(ct){ht!==ct&&(st&&(ct=1-ct),s.clearDepth(ct),ht=ct)},reset:function(){D=!1,W=null,K=null,ht=null,st=!1}}}function i(){let D=!1,st=null,W=null,K=null,ht=null,ct=null,Ut=null,fe=null,Ee=null;return{setTest:function(Jt){D||(Jt?at(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(Jt){st!==Jt&&!D&&(s.stencilMask(Jt),st=Jt)},setFunc:function(Jt,Ze,mn){(W!==Jt||K!==Ze||ht!==mn)&&(s.stencilFunc(Jt,Ze,mn),W=Jt,K=Ze,ht=mn)},setOp:function(Jt,Ze,mn){(ct!==Jt||Ut!==Ze||fe!==mn)&&(s.stencilOp(Jt,Ze,mn),ct=Jt,Ut=Ze,fe=mn)},setLocked:function(Jt){D=Jt},setClear:function(Jt){Ee!==Jt&&(s.clearStencil(Jt),Ee=Jt)},reset:function(){D=!1,st=null,W=null,K=null,ht=null,ct=null,Ut=null,fe=null,Ee=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,h=new WeakMap;let d={},u={},l=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,E=null,_=null,L=null,w=null,A=new Ct(0,0,0),C=0,b=!1,x=null,R=null,F=null,z=null,G=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Q=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Q>=2);let rt=null,ut={};const St=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),ne=new ee().fromArray(St),q=new ee().fromArray(kt);function nt(D,st,W,K){const ht=new Uint8Array(4),ct=s.createTexture();s.bindTexture(D,ct),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<W;Ut++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(st+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return ct}const xt={};xt[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(Ai),Vt(!1),Wt(Mo),at(s.CULL_FACE),N(On);function at(D){d[D]!==!0&&(s.enable(D),d[D]=!0)}function Rt(D){d[D]!==!1&&(s.disable(D),d[D]=!1)}function It(D,st){return u[D]!==st?(s.bindFramebuffer(D,st),u[D]=st,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=st),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=st),!0):!1}function Ht(D,st){let W=f,K=!1;if(D){W=l.get(st),W===void 0&&(W=[],l.set(st,W));const ht=D.textures;if(W.length!==ht.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,Ut=ht.length;ct<Ut;ct++)W[ct]=s.COLOR_ATTACHMENT0+ct;W.length=ht.length,K=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,K=!0);K&&s.drawBuffers(W)}function ue(D){return g!==D?(s.useProgram(D),g=D,!0):!1}const Yt={[jn]:s.FUNC_ADD,[jl]:s.FUNC_SUBTRACT,[Kl]:s.FUNC_REVERSE_SUBTRACT};Yt[Jl]=s.MIN,Yt[Ql]=s.MAX;const pe={[th]:s.ZERO,[eh]:s.ONE,[nh]:s.SRC_COLOR,[Kr]:s.SRC_ALPHA,[ch]:s.SRC_ALPHA_SATURATE,[ah]:s.DST_COLOR,[sh]:s.DST_ALPHA,[ih]:s.ONE_MINUS_SRC_COLOR,[Jr]:s.ONE_MINUS_SRC_ALPHA,[oh]:s.ONE_MINUS_DST_COLOR,[rh]:s.ONE_MINUS_DST_ALPHA,[lh]:s.CONSTANT_COLOR,[hh]:s.ONE_MINUS_CONSTANT_COLOR,[uh]:s.CONSTANT_ALPHA,[dh]:s.ONE_MINUS_CONSTANT_ALPHA};function N(D,st,W,K,ht,ct,Ut,fe,Ee,Jt){if(D===On){v===!0&&(Rt(s.BLEND),v=!1);return}if(v===!1&&(at(s.BLEND),v=!0),D!==$l){if(D!==m||Jt!==b){if((p!==jn||_!==jn)&&(s.blendEquation(s.FUNC_ADD),p=jn,_=jn),Jt)switch(D){case ti:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jr:s.blendFunc(s.ONE,s.ONE);break;case So:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ti:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case So:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,E=null,L=null,w=null,A.set(0,0,0),C=0,m=D,b=Jt}return}ht=ht||st,ct=ct||W,Ut=Ut||K,(st!==p||ht!==_)&&(s.blendEquationSeparate(Yt[st],Yt[ht]),p=st,_=ht),(W!==M||K!==E||ct!==L||Ut!==w)&&(s.blendFuncSeparate(pe[W],pe[K],pe[ct],pe[Ut]),M=W,E=K,L=ct,w=Ut),(fe.equals(A)===!1||Ee!==C)&&(s.blendColor(fe.r,fe.g,fe.b,Ee),A.copy(fe),C=Ee),m=D,b=!1}function We(D,st){D.side===tn?Rt(s.CULL_FACE):at(s.CULL_FACE);let W=D.side===Le;st&&(W=!W),Vt(W),D.blending===ti&&D.transparent===!1?N(On):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const K=D.stencilWrite;o.setTest(K),K&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){x!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),x=D)}function Wt(D){D!==ql?(at(s.CULL_FACE),D!==R&&(D===Mo?s.cullFace(s.BACK):D===Zl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),R=D}function wt(D){D!==F&&(V&&s.lineWidth(D),F=D)}function ae(D,st,W){D?(at(s.POLYGON_OFFSET_FILL),(z!==st||G!==W)&&(s.polygonOffset(st,W),z=st,G=W)):Rt(s.POLYGON_OFFSET_FILL)}function Et(D){D?at(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function T(D){D===void 0&&(D=s.TEXTURE0+$-1),rt!==D&&(s.activeTexture(D),rt=D)}function y(D,st,W){W===void 0&&(rt===null?W=s.TEXTURE0+$-1:W=rt);let K=ut[W];K===void 0&&(K={type:void 0,texture:void 0},ut[W]=K),(K.type!==D||K.texture!==st)&&(rt!==W&&(s.activeTexture(W),rt=W),s.bindTexture(D,st||xt[D]),K.type=D,K.texture=st)}function O(){const D=ut[rt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){ne.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ne.copy(D))}function pt(D){q.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function Xt(D,st){let W=h.get(st);W===void 0&&(W=new WeakMap,h.set(st,W));let K=W.get(D);K===void 0&&(K=s.getUniformBlockIndex(st,D.name),W.set(D,K))}function zt(D,st){const K=h.get(st).get(D);c.get(st)!==K&&(s.uniformBlockBinding(st,K,D.__bindingPointIndex),c.set(st,K))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},rt=null,ut={},u={},l=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,E=null,_=null,L=null,w=null,A=new Ct(0,0,0),C=0,b=!1,x=null,R=null,F=null,z=null,G=null,ne.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Rt,bindFramebuffer:It,drawBuffers:Ht,useProgram:ue,setBlending:N,setMaterial:We,setFlipSided:Vt,setCullFace:Wt,setLineWidth:wt,setPolygonOffset:ae,setScissorTest:Et,activeTexture:T,bindTexture:y,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:J,texImage2D:ft,texImage3D:Tt,updateUBOMapping:Xt,uniformBlockBinding:zt,texStorage2D:qt,texStorage3D:tt,texSubImage2D:Y,texSubImage3D:yt,compressedTexSubImage2D:ot,compressedTexSubImage3D:dt,scissor:Pt,viewport:pt,reset:se}}function vc(s,t,e,n){const i=Um(n);switch(e){case Kc:return s*t;case Qc:return s*t;case tl:return s*t*2;case qa:return s*t/i.components*i.byteLength;case Za:return s*t/i.components*i.byteLength;case el:return s*t*2/i.components*i.byteLength;case $a:return s*t*2/i.components*i.byteLength;case Jc:return s*t*3/i.components*i.byteLength;case nn:return s*t*4/i.components*i.byteLength;case ja:return s*t*4/i.components*i.byteLength;case Xs:case Ys:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qs:case Zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ha:case da:return Math.max(s,16)*Math.max(t,8)/4;case la:case ua:return Math.max(s,8)*Math.max(t,8)/2;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $s:case Pa:case La:return Math.ceil(s/4)*Math.ceil(t/4)*16;case nl:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ia:case Ua:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Um(s){switch(s){case wn:case Zc:return{byteLength:1,components:1};case hs:case $c:case us:return{byteLength:2,components:1};case Xa:case Ya:return{byteLength:2,components:4};case ei:case Wa:case un:return{byteLength:4,components:1};case jc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Nm(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,d=new WeakMap;let u;const l=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return f?new OffscreenCanvas(T,y):nr("canvas")}function v(T,y,O){let j=1;const J=Et(T);if((J.width>O||J.height>O)&&(j=O/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(j*J.width),yt=Math.floor(j*J.height);u===void 0&&(u=g(Y,yt));const ot=y?g(Y,yt):u;return ot.width=Y,ot.height=yt,ot.getContext("2d").drawImage(T,0,0,Y,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+yt+")."),ot}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(T,y,O,j,J=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=y;if(y===s.RED&&(O===s.FLOAT&&(Y=s.R32F),O===s.HALF_FLOAT&&(Y=s.R16F),O===s.UNSIGNED_BYTE&&(Y=s.R8)),y===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.R8UI),O===s.UNSIGNED_SHORT&&(Y=s.R16UI),O===s.UNSIGNED_INT&&(Y=s.R32UI),O===s.BYTE&&(Y=s.R8I),O===s.SHORT&&(Y=s.R16I),O===s.INT&&(Y=s.R32I)),y===s.RG&&(O===s.FLOAT&&(Y=s.RG32F),O===s.HALF_FLOAT&&(Y=s.RG16F),O===s.UNSIGNED_BYTE&&(Y=s.RG8)),y===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RG8UI),O===s.UNSIGNED_SHORT&&(Y=s.RG16UI),O===s.UNSIGNED_INT&&(Y=s.RG32UI),O===s.BYTE&&(Y=s.RG8I),O===s.SHORT&&(Y=s.RG16I),O===s.INT&&(Y=s.RG32I)),y===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),O===s.UNSIGNED_INT&&(Y=s.RGB32UI),O===s.BYTE&&(Y=s.RGB8I),O===s.SHORT&&(Y=s.RGB16I),O===s.INT&&(Y=s.RGB32I)),y===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),O===s.UNSIGNED_INT&&(Y=s.RGBA32UI),O===s.BYTE&&(Y=s.RGBA8I),O===s.SHORT&&(Y=s.RGBA16I),O===s.INT&&(Y=s.RGBA32I)),y===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),y===s.RGBA){const yt=J?ar:Zt.getTransfer(j);O===s.FLOAT&&(Y=s.RGBA32F),O===s.HALF_FLOAT&&(Y=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Y=yt===te?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(T,y){let O;return T?y===null||y===ei||y===Pi?O=s.DEPTH24_STENCIL8:y===un?O=s.DEPTH32F_STENCIL8:y===hs&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ei||y===Pi?O=s.DEPTH_COMPONENT24:y===un?O=s.DEPTH_COMPONENT32F:y===hs&&(O=s.DEPTH_COMPONENT16),O}function L(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ve&&T.minFilter!==hn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function w(T){const y=T.target;y.removeEventListener("dispose",w),C(y),y.isVideoTexture&&d.delete(y)}function A(T){const y=T.target;y.removeEventListener("dispose",A),x(y)}function C(T){const y=n.get(T);if(y.__webglInit===void 0)return;const O=T.source,j=l.get(O);if(j){const J=j[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(T),Object.keys(j).length===0&&l.delete(O)}n.remove(T)}function b(T){const y=n.get(T);s.deleteTexture(y.__webglTexture);const O=T.source,j=l.get(O);delete j[y.__cacheKey],a.memory.textures--}function x(T){const y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let J=0;J<y.__webglFramebuffer[j].length;J++)s.deleteFramebuffer(y.__webglFramebuffer[j][J]);else s.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)s.deleteFramebuffer(y.__webglFramebuffer[j]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=T.textures;for(let j=0,J=O.length;j<J;j++){const Y=n.get(O[j]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(O[j])}n.remove(T)}let R=0;function F(){R=0}function z(){const T=R;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),R+=1,T}function G(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function $(T,y){const O=n.get(T);if(T.isVideoTexture&&wt(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,T,y);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+y)}function V(T,y){const O=n.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+y)}function Q(T,y){const O=n.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,y);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+y)}function X(T,y){const O=n.get(T);if(T.version>0&&O.__version!==T.version){nt(O,T,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+y)}const rt={[tr]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[ca]:s.MIRRORED_REPEAT},ut={[Ve]:s.NEAREST,[Mh]:s.NEAREST_MIPMAP_NEAREST,[vs]:s.NEAREST_MIPMAP_LINEAR,[hn]:s.LINEAR,[lr]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},St={[wh]:s.NEVER,[Lh]:s.ALWAYS,[Th]:s.LESS,[sl]:s.LEQUAL,[Ah]:s.EQUAL,[Ph]:s.GEQUAL,[Ch]:s.GREATER,[Rh]:s.NOTEQUAL};function kt(T,y){if(y.type===un&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===hn||y.magFilter===lr||y.magFilter===vs||y.magFilter===Qn||y.minFilter===hn||y.minFilter===lr||y.minFilter===vs||y.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,rt[y.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,rt[y.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,rt[y.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ut[y.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ut[y.minFilter]),y.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,St[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ve||y.minFilter!==vs&&y.minFilter!==Qn||y.type===un&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ne(T,y){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",w));const j=y.source;let J=l.get(j);J===void 0&&(J={},l.set(j,J));const Y=G(y);if(Y!==T.__cacheKey){J[Y]===void 0&&(J[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[Y].usedTimes++;const yt=J[T.__cacheKey];yt!==void 0&&(J[T.__cacheKey].usedTimes--,yt.usedTimes===0&&b(y)),T.__cacheKey=Y,T.__webglTexture=J[Y].texture}return O}function q(T,y,O){let j=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=s.TEXTURE_3D);const J=ne(T,y),Y=y.source;e.bindTexture(j,T.__webglTexture,s.TEXTURE0+O);const yt=n.get(Y);if(Y.version!==yt.__version||J===!0){e.activeTexture(s.TEXTURE0+O);const ot=Zt.getPrimaries(Zt.workingColorSpace),dt=y.colorSpace===zn?null:Zt.getPrimaries(y.colorSpace),qt=y.colorSpace===zn||ot===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let tt=v(y.image,!1,i.maxTextureSize);tt=ae(y,tt);const ft=r.convert(y.format,y.colorSpace),Tt=r.convert(y.type);let Pt=E(y.internalFormat,ft,Tt,y.colorSpace,y.isVideoTexture);kt(j,y);let pt;const Xt=y.mipmaps,zt=y.isVideoTexture!==!0,se=yt.__version===void 0||J===!0,D=Y.dataReady,st=L(y,tt);if(y.isDepthTexture)Pt=_(y.format===Li,y.type),se&&(zt?e.texStorage2D(s.TEXTURE_2D,1,Pt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Pt,tt.width,tt.height,0,ft,Tt,null));else if(y.isDataTexture)if(Xt.length>0){zt&&se&&e.texStorage2D(s.TEXTURE_2D,st,Pt,Xt[0].width,Xt[0].height);for(let W=0,K=Xt.length;W<K;W++)pt=Xt[W],zt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,Tt,pt.data):e.texImage2D(s.TEXTURE_2D,W,Pt,pt.width,pt.height,0,ft,Tt,pt.data);y.generateMipmaps=!1}else zt?(se&&e.texStorage2D(s.TEXTURE_2D,st,Pt,tt.width,tt.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,Tt,tt.data)):e.texImage2D(s.TEXTURE_2D,0,Pt,tt.width,tt.height,0,ft,Tt,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){zt&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,Pt,Xt[0].width,Xt[0].height,tt.depth);for(let W=0,K=Xt.length;W<K;W++)if(pt=Xt[W],y.format!==nn)if(ft!==null)if(zt){if(D)if(y.layerUpdates.size>0){const ht=vc(pt.width,pt.height,y.format,y.type);for(const ct of y.layerUpdates){const Ut=pt.data.subarray(ct*ht/pt.data.BYTES_PER_ELEMENT,(ct+1)*ht/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ct,pt.width,pt.height,1,ft,Ut)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Pt,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,pt.width,pt.height,tt.depth,ft,Tt,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Pt,pt.width,pt.height,tt.depth,0,ft,Tt,pt.data)}else{zt&&se&&e.texStorage2D(s.TEXTURE_2D,st,Pt,Xt[0].width,Xt[0].height);for(let W=0,K=Xt.length;W<K;W++)pt=Xt[W],y.format!==nn?ft!==null?zt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Pt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,Tt,pt.data):e.texImage2D(s.TEXTURE_2D,W,Pt,pt.width,pt.height,0,ft,Tt,pt.data)}else if(y.isDataArrayTexture)if(zt){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,Pt,tt.width,tt.height,tt.depth),D)if(y.layerUpdates.size>0){const W=vc(tt.width,tt.height,y.format,y.type);for(const K of y.layerUpdates){const ht=tt.data.subarray(K*W/tt.data.BYTES_PER_ELEMENT,(K+1)*W/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,tt.width,tt.height,1,ft,Tt,ht)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Tt,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,tt.width,tt.height,tt.depth,0,ft,Tt,tt.data);else if(y.isData3DTexture)zt?(se&&e.texStorage3D(s.TEXTURE_3D,st,Pt,tt.width,tt.height,tt.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Tt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,tt.width,tt.height,tt.depth,0,ft,Tt,tt.data);else if(y.isFramebufferTexture){if(se)if(zt)e.texStorage2D(s.TEXTURE_2D,st,Pt,tt.width,tt.height);else{let W=tt.width,K=tt.height;for(let ht=0;ht<st;ht++)e.texImage2D(s.TEXTURE_2D,ht,Pt,W,K,0,ft,Tt,null),W>>=1,K>>=1}}else if(Xt.length>0){if(zt&&se){const W=Et(Xt[0]);e.texStorage2D(s.TEXTURE_2D,st,Pt,W.width,W.height)}for(let W=0,K=Xt.length;W<K;W++)pt=Xt[W],zt?D&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,ft,Tt,pt):e.texImage2D(s.TEXTURE_2D,W,Pt,ft,Tt,pt);y.generateMipmaps=!1}else if(zt){if(se){const W=Et(tt);e.texStorage2D(s.TEXTURE_2D,st,Pt,W.width,W.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,Tt,tt)}else e.texImage2D(s.TEXTURE_2D,0,Pt,ft,Tt,tt);m(y)&&p(j),yt.__version=Y.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function nt(T,y,O){if(y.image.length!==6)return;const j=ne(T,y),J=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+O);const Y=n.get(J);if(J.version!==Y.__version||j===!0){e.activeTexture(s.TEXTURE0+O);const yt=Zt.getPrimaries(Zt.workingColorSpace),ot=y.colorSpace===zn?null:Zt.getPrimaries(y.colorSpace),dt=y.colorSpace===zn||yt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const qt=y.isCompressedTexture||y.image[0].isCompressedTexture,tt=y.image[0]&&y.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!qt&&!tt?ft[K]=v(y.image[K],!0,i.maxCubemapSize):ft[K]=tt?y.image[K].image:y.image[K],ft[K]=ae(y,ft[K]);const Tt=ft[0],Pt=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),Xt=E(y.internalFormat,Pt,pt,y.colorSpace),zt=y.isVideoTexture!==!0,se=Y.__version===void 0||j===!0,D=J.dataReady;let st=L(y,Tt);kt(s.TEXTURE_CUBE_MAP,y);let W;if(qt){zt&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,st,Xt,Tt.width,Tt.height);for(let K=0;K<6;K++){W=ft[K].mipmaps;for(let ht=0;ht<W.length;ht++){const ct=W[ht];y.format!==nn?Pt!==null?zt?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,ct.width,ct.height,Pt,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,Xt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,ct.width,ct.height,Pt,pt,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,Xt,ct.width,ct.height,0,Pt,pt,ct.data)}}}else{if(W=y.mipmaps,zt&&se){W.length>0&&st++;const K=Et(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,st,Xt,K.width,K.height)}for(let K=0;K<6;K++)if(tt){zt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,Pt,pt,ft[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,ft[K].width,ft[K].height,0,Pt,pt,ft[K].data);for(let ht=0;ht<W.length;ht++){const Ut=W[ht].image[K].image;zt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,Ut.width,Ut.height,Pt,pt,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,Xt,Ut.width,Ut.height,0,Pt,pt,Ut.data)}}else{zt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Pt,pt,ft[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,Pt,pt,ft[K]);for(let ht=0;ht<W.length;ht++){const ct=W[ht];zt?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,Pt,pt,ct.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,Xt,Pt,pt,ct.image[K])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),Y.__version=J.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function xt(T,y,O,j,J,Y){const yt=r.convert(O.format,O.colorSpace),ot=r.convert(O.type),dt=E(O.internalFormat,yt,ot,O.colorSpace),qt=n.get(y),tt=n.get(O);if(tt.__renderTarget=y,!qt.__hasExternalTextures){const ft=Math.max(1,y.width>>Y),Tt=Math.max(1,y.height>>Y);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,dt,ft,Tt,y.depth,0,yt,ot,null):e.texImage2D(J,Y,dt,ft,Tt,0,yt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Wt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,J,tt.__webglTexture,0,Vt(y)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,J,tt.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(T,y,O){if(s.bindRenderbuffer(s.RENDERBUFFER,T),y.depthBuffer){const j=y.depthTexture,J=j&&j.isDepthTexture?j.type:null,Y=_(y.stencilBuffer,J),yt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=Vt(y);Wt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,Y,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,Y,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Y,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,T)}else{const j=y.textures;for(let J=0;J<j.length;J++){const Y=j[J],yt=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),dt=E(Y.internalFormat,yt,ot,Y.colorSpace),qt=Vt(y);O&&Wt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,dt,y.width,y.height):Wt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,dt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,dt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);const J=j.__webglTexture,Y=Vt(y);if(y.depthTexture.format===Ei)Wt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(y.depthTexture.format===Li)Wt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function It(T){const y=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=j}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Rt(y.__webglFramebuffer,T)}else if(O){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=s.createRenderbuffer(),at(y.__webglDepthbuffer[j],T,!1);else{const J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),at(y.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(T,y,O){const j=n.get(T);y!==void 0&&xt(j.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&It(T)}function ue(T){const y=T.texture,O=n.get(T),j=n.get(y);T.addEventListener("dispose",A);const J=T.textures,Y=T.isWebGLCubeRenderTarget===!0,yt=J.length>1;if(yt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=y.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ot]=[];for(let dt=0;dt<y.mipmaps.length;dt++)O.__webglFramebuffer[ot][dt]=s.createFramebuffer()}else O.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)O.__webglFramebuffer[ot]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(yt)for(let ot=0,dt=J.length;ot<dt;ot++){const qt=n.get(J[ot]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&Wt(T)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ot=0;ot<J.length;ot++){const dt=J[ot];O.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ot]);const qt=r.convert(dt.format,dt.colorSpace),tt=r.convert(dt.type),ft=E(dt.internalFormat,qt,tt,dt.colorSpace,T.isXRRenderTarget===!0),Tt=Vt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,ft,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,O.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),at(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),kt(s.TEXTURE_CUBE_MAP,y);for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0)for(let dt=0;dt<y.mipmaps.length;dt++)xt(O.__webglFramebuffer[ot][dt],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt);else xt(O.__webglFramebuffer[ot],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(y)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ot=0,dt=J.length;ot<dt;ot++){const qt=J[ot],tt=n.get(qt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),kt(s.TEXTURE_2D,qt),xt(O.__webglFramebuffer,T,qt,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),m(qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,j.__webglTexture),kt(ot,y),y.mipmaps&&y.mipmaps.length>0)for(let dt=0;dt<y.mipmaps.length;dt++)xt(O.__webglFramebuffer[dt],T,y,s.COLOR_ATTACHMENT0,ot,dt);else xt(O.__webglFramebuffer,T,y,s.COLOR_ATTACHMENT0,ot,0);m(y)&&p(ot),e.unbindTexture()}T.depthBuffer&&It(T)}function Yt(T){const y=T.textures;for(let O=0,j=y.length;O<j;O++){const J=y[O];if(m(J)){const Y=M(T),yt=n.get(J).__webglTexture;e.bindTexture(Y,yt),p(Y),e.unbindTexture()}}}const pe=[],N=[];function We(T){if(T.samples>0){if(Wt(T)===!1){const y=T.textures,O=T.width,j=T.height;let J=s.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(T),ot=y.length>1;if(ot)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[dt]);const qt=n.get(y[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,O,j,0,0,O,j,J,s.NEAREST),c===!0&&(pe.length=0,N.length=0,pe.push(s.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(pe.push(Y),N.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[dt]);const qt=n.get(y[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Vt(T){return Math.min(i.maxSamples,T.samples)}function Wt(T){const y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function wt(T){const y=a.render.frame;d.get(T)!==y&&(d.set(T,y),T.update())}function ae(T,y){const O=T.colorSpace,j=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Fi&&O!==zn&&(Zt.getTransfer(O)===te?(j!==nn||J!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Et(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=Ht,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Wt}function Fm(s,t){function e(n,i=zn){let r;const a=Zt.getTransfer(i);if(n===wn)return s.UNSIGNED_BYTE;if(n===Xa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return s.BYTE;if(n===$c)return s.SHORT;if(n===hs)return s.UNSIGNED_SHORT;if(n===Wa)return s.INT;if(n===ei)return s.UNSIGNED_INT;if(n===un)return s.FLOAT;if(n===us)return s.HALF_FLOAT;if(n===Kc)return s.ALPHA;if(n===Jc)return s.RGB;if(n===nn)return s.RGBA;if(n===Qc)return s.LUMINANCE;if(n===tl)return s.LUMINANCE_ALPHA;if(n===Ei)return s.DEPTH_COMPONENT;if(n===Li)return s.DEPTH_STENCIL;if(n===qa)return s.RED;if(n===Za)return s.RED_INTEGER;if(n===el)return s.RG;if(n===$a)return s.RG_INTEGER;if(n===ja)return s.RGBA_INTEGER;if(n===Xs||n===Ys||n===qs||n===Zs)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ha||n===ua||n===da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fa||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fa||n===pa)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===va||n===_a||n===xa||n===ya||n===Ma||n===Sa||n===ba||n===Ea||n===wa||n===Ta||n===Aa||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$s||n===Pa||n===La)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$s)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===Da||n===Ia||n===Ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$s)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class zm extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Se extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Om={type:"move"};class Br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],l=d.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&l>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&l<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Bm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,km=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Hm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ae,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new rn({vertexShader:Bm,fragmentShader:km,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gm extends zi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,h=null,d=null,u=null,l=null,f=null,g=null;const v=new Hm,m=e.getContextAttributes();let p=null,M=null;const E=[],_=[],L=new mt;let w=null;const A=new Ge;A.viewport=new ee;const C=new Ge;C.viewport=new ee;const b=[A,C],x=new zm;let R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let nt=E[q];return nt===void 0&&(nt=new Br,E[q]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(q){let nt=E[q];return nt===void 0&&(nt=new Br,E[q]=nt),nt.getGripSpace()},this.getHand=function(q){let nt=E[q];return nt===void 0&&(nt=new Br,E[q]=nt),nt.getHandSpace()};function z(q){const nt=_.indexOf(q.inputSource);if(nt===-1)return;const xt=E[nt];xt!==void 0&&(xt.update(q.inputSource,q.frame,h||a),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",$);for(let q=0;q<E.length;q++){const nt=_[q];nt!==null&&(_[q]=null,E[q].disconnect(nt))}R=null,F=null,v.reset(),t.setRenderTarget(p),f=null,l=null,u=null,i=null,M=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return l!==null?l:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ni(f.framebufferWidth,f.framebufferHeight,{format:nn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,xt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Li:Ei,xt=m.stencil?Pi:ei);const Rt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(i,e),l=u.createProjectionLayer(Rt),i.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),M=new ni(l.textureWidth,l.textureHeight,{format:nn,type:wn,depthTexture:new _l(l.textureWidth,l.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await i.requestReferenceSpace(o),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(q){for(let nt=0;nt<q.removed.length;nt++){const xt=q.removed[nt],at=_.indexOf(xt);at>=0&&(_[at]=null,E[at].disconnect(xt))}for(let nt=0;nt<q.added.length;nt++){const xt=q.added[nt];let at=_.indexOf(xt);if(at===-1){for(let It=0;It<E.length;It++)if(It>=_.length){_.push(xt),at=It;break}else if(_[It]===null){_[It]=xt,at=It;break}if(at===-1)break}const Rt=E[at];Rt&&Rt.connect(xt)}}const V=new P,Q=new P;function X(q,nt,xt){V.setFromMatrixPosition(nt.matrixWorld),Q.setFromMatrixPosition(xt.matrixWorld);const at=V.distanceTo(Q),Rt=nt.projectionMatrix.elements,It=xt.projectionMatrix.elements,Ht=Rt[14]/(Rt[10]-1),ue=Rt[14]/(Rt[10]+1),Yt=(Rt[9]+1)/Rt[5],pe=(Rt[9]-1)/Rt[5],N=(Rt[8]-1)/Rt[0],We=(It[8]+1)/It[0],Vt=Ht*N,Wt=Ht*We,wt=at/(-N+We),ae=wt*-N;if(nt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ae),q.translateZ(wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Rt[10]===-1)q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Et=Ht+wt,T=ue+wt,y=Vt-ae,O=Wt+(at-ae),j=Yt*ue/T*Et,J=pe*ue/T*Et;q.projectionMatrix.makePerspective(y,O,j,J,Et,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function rt(q,nt){nt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(nt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let nt=q.near,xt=q.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),x.near=C.near=A.near=nt,x.far=C.far=A.far=xt,(R!==x.near||F!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,F=x.far),A.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,x.layers.mask=A.layers.mask|C.layers.mask;const at=q.parent,Rt=x.cameras;rt(x,at);for(let It=0;It<Rt.length;It++)rt(Rt[It],at);Rt.length===2?X(x,A,C):x.projectionMatrix.copy(A.projectionMatrix),ut(q,x,at)};function ut(q,nt,xt){xt===null?q.matrix.copy(nt.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(nt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Na*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(l===null&&f===null))return c},this.setFoveation=function(q){c=q,l!==null&&(l.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let St=null;function kt(q,nt){if(d=nt.getViewerPose(h||a),g=nt,d!==null){const xt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let at=!1;xt.length!==x.cameras.length&&(x.cameras.length=0,at=!0);for(let It=0;It<xt.length;It++){const Ht=xt[It];let ue=null;if(f!==null)ue=f.getViewport(Ht);else{const pe=u.getViewSubImage(l,Ht);ue=pe.viewport,It===0&&(t.setRenderTargetTextures(M,pe.colorTexture,l.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(M))}let Yt=b[It];Yt===void 0&&(Yt=new Ge,Yt.layers.enable(It),Yt.viewport=new ee,b[It]=Yt),Yt.matrix.fromArray(Ht.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ht.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ue.x,ue.y,ue.width,ue.height),It===0&&(x.matrix.copy(Yt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),at===!0&&x.cameras.push(Yt)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const It=u.getDepthInformation(xt[0]);It&&It.isValid&&It.texture&&v.init(t,It,i.renderState)}}for(let xt=0;xt<E.length;xt++){const at=_[xt],Rt=E[xt];at!==null&&Rt!==void 0&&Rt.update(at,nt,h||a)}St&&St(q,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const ne=new gl;ne.setAnimationLoop(kt),this.setAnimationLoop=function(q){St=q},this.dispose=function(){}}}const Yn=new sn,Vm=new Qt;function Wm(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,fl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,E,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),l(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,E):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Le&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Le&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),E=M.envMap,_=M.envMapRotation;E&&(m.envMap.value=E,Yn.copy(_),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(Yn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function l(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Xm(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){const _=E.program;n.uniformBlockBinding(M,_)}function h(M,E){let _=i[M.id];_===void 0&&(g(M),_=d(M),i[M.id]=_,M.addEventListener("dispose",m));const L=E.program;n.updateUBOMapping(M,L);const w=t.render.frame;r[M.id]!==w&&(l(M),r[M.id]=w)}function d(M){const E=u();M.__bindingPointIndex=E;const _=s.createBuffer(),L=M.__size,w=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,L,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(M){const E=i[M.id],_=M.uniforms,L=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,A=_.length;w<A;w++){const C=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,x=C.length;b<x;b++){const R=C[b];if(f(R,w,b,L)===!0){const F=R.__offset,z=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let $=0;$<z.length;$++){const V=z[$],Q=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,F+G,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,E,_,L){const w=M.value,A=E+"_"+_;if(L[A]===void 0)return typeof w=="number"||typeof w=="boolean"?L[A]=w:L[A]=w.clone(),!0;{const C=L[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return L[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(M){const E=M.uniforms;let _=0;const L=16;for(let A=0,C=E.length;A<C;A++){const b=Array.isArray(E[A])?E[A]:[E[A]];for(let x=0,R=b.length;x<R;x++){const F=b[x],z=Array.isArray(F.value)?F.value:[F.value];for(let G=0,$=z.length;G<$;G++){const V=z[G],Q=v(V),X=_%L,rt=X%Q.boundary,ut=X+rt;_+=rt,ut!==0&&L-ut<Q.storage&&(_+=L-ut),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=Q.storage}}}const w=_%L;return w>0&&(_+=L-w),M.__size=_,M.__cache={},this}function v(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function m(M){const E=M.target;E.removeEventListener("dispose",m);const _=a.indexOf(E.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:c,update:h,dispose:p}}class Ym{constructor(t={}){const{canvas:e=Ih(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Bn,this.toneMappingExposure=1;const _=this;let L=!1,w=0,A=0,C=null,b=-1,x=null;const R=new ee,F=new ee;let z=null;const G=new Ct(0);let $=0,V=e.width,Q=e.height,X=1,rt=null,ut=null;const St=new ee(0,0,V,Q),kt=new ee(0,0,V,Q);let ne=!1;const q=new Ka;let nt=!1,xt=!1;const at=new Qt,Rt=new Qt,It=new P,Ht=new ee,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function pe(){return C===null?X:1}let N=n;function We(S,I){return e.getContext(S,I)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Va}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){const I="webgl2";if(N=We(I,S),N===null)throw We(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Vt,Wt,wt,ae,Et,T,y,O,j,J,Y,yt,ot,dt,qt,tt,ft,Tt,Pt,pt,Xt,zt,se,D;function st(){Vt=new Kf(N),Vt.init(),zt=new Fm(N,Vt),Wt=new Xf(N,Vt,t,zt),wt=new Im(N,Vt),Wt.reverseDepthBuffer&&l&&wt.buffers.depth.setReversed(!0),ae=new tp(N),Et=new _m,T=new Nm(N,Vt,wt,Et,Wt,zt,ae),y=new qf(_),O=new jf(_),j=new au(N),se=new Vf(N,j),J=new Jf(N,j,ae,se),Y=new np(N,J,j,ae),Pt=new ep(N,Wt,T),tt=new Yf(Et),yt=new vm(_,y,O,Vt,Wt,se,tt),ot=new Wm(_,Et),dt=new ym,qt=new Tm(Vt),Tt=new Gf(_,y,O,wt,Y,f,c),ft=new Lm(_,Y,Wt),D=new Xm(N,ae,Wt,wt),pt=new Wf(N,Vt,ae),Xt=new Qf(N,Vt,ae),ae.programs=yt.programs,_.capabilities=Wt,_.extensions=Vt,_.properties=Et,_.renderLists=dt,_.shadowMap=ft,_.state=wt,_.info=ae}st();const W=new Gm(_,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const S=Vt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Vt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(V,Q,!1))},this.getSize=function(S){return S.set(V,Q)},this.setSize=function(S,I,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,Q=I,e.width=Math.floor(S*X),e.height=Math.floor(I*X),k===!0&&(e.style.width=S+"px",e.style.height=I+"px"),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(V*X,Q*X).floor()},this.setDrawingBufferSize=function(S,I,k){V=S,Q=I,X=k,e.width=Math.floor(S*k),e.height=Math.floor(I*k),this.setViewport(0,0,S,I)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(St)},this.setViewport=function(S,I,k,H){S.isVector4?St.set(S.x,S.y,S.z,S.w):St.set(S,I,k,H),wt.viewport(R.copy(St).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(kt)},this.setScissor=function(S,I,k,H){S.isVector4?kt.set(S.x,S.y,S.z,S.w):kt.set(S,I,k,H),wt.scissor(F.copy(kt).multiplyScalar(X).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(S){wt.setScissorTest(ne=S)},this.setOpaqueSort=function(S){rt=S},this.setTransparentSort=function(S){ut=S},this.getClearColor=function(S){return S.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(S=!0,I=!0,k=!0){let H=0;if(S){let U=!1;if(C!==null){const et=C.texture.format;U=et===ja||et===$a||et===Za}if(U){const et=C.texture.type,lt=et===wn||et===ei||et===hs||et===Pi||et===Xa||et===Ya,gt=Tt.getClearColor(),vt=Tt.getClearAlpha(),Lt=gt.r,Nt=gt.g,_t=gt.b;lt?(g[0]=Lt,g[1]=Nt,g[2]=_t,g[3]=vt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Lt,v[1]=Nt,v[2]=_t,v[3]=vt,N.clearBufferiv(N.COLOR,0,v))}else H|=N.COLOR_BUFFER_BIT}I&&(H|=N.DEPTH_BUFFER_BIT),k&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),dt.dispose(),qt.dispose(),Et.dispose(),y.dispose(),O.dispose(),Y.dispose(),se.dispose(),D.dispose(),yt.dispose(),W.dispose(),W.removeEventListener("sessionstart",co),W.removeEventListener("sessionend",lo),kn.stop()};function K(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const S=ae.autoReset,I=ft.enabled,k=ft.autoUpdate,H=ft.needsUpdate,U=ft.type;st(),ae.autoReset=S,ft.enabled=I,ft.autoUpdate=k,ft.needsUpdate=H,ft.type=U}function ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ut(S){const I=S.target;I.removeEventListener("dispose",Ut),fe(I)}function fe(S){Ee(S),Et.remove(S)}function Ee(S){const I=Et.get(S).programs;I!==void 0&&(I.forEach(function(k){yt.releaseProgram(k)}),S.isShaderMaterial&&yt.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,k,H,U,et){I===null&&(I=ue);const lt=U.isMesh&&U.matrixWorld.determinant()<0,gt=Ul(S,I,k,H,U);wt.setMaterial(H,lt);let vt=k.index,Lt=1;if(H.wireframe===!0){if(vt=J.getWireframeAttribute(k),vt===void 0)return;Lt=2}const Nt=k.drawRange,_t=k.attributes.position;let $t=Nt.start*Lt,re=(Nt.start+Nt.count)*Lt;et!==null&&($t=Math.max($t,et.start*Lt),re=Math.min(re,(et.start+et.count)*Lt)),vt!==null?($t=Math.max($t,0),re=Math.min(re,vt.count)):_t!=null&&($t=Math.max($t,0),re=Math.min(re,_t.count));const oe=re-$t;if(oe<0||oe===1/0)return;se.setup(U,H,gt,k,vt);let Ie,jt=pt;if(vt!==null&&(Ie=j.get(vt),jt=Xt,jt.setIndex(Ie)),U.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*pe()),jt.setMode(N.LINES)):jt.setMode(N.TRIANGLES);else if(U.isLine){let Mt=H.linewidth;Mt===void 0&&(Mt=1),wt.setLineWidth(Mt*pe()),U.isLineSegments?jt.setMode(N.LINES):U.isLineLoop?jt.setMode(N.LINE_LOOP):jt.setMode(N.LINE_STRIP)}else U.isPoints?jt.setMode(N.POINTS):U.isSprite&&jt.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)jt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))jt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Mt=U._multiDrawStarts,gn=U._multiDrawCounts,Kt=U._multiDrawCount,$e=vt?j.get(vt).bytesPerElement:1,ri=Et.get(H).currentProgram.getUniforms();for(let Oe=0;Oe<Kt;Oe++)ri.setValue(N,"_gl_DrawID",Oe),jt.render(Mt[Oe]/$e,gn[Oe])}else if(U.isInstancedMesh)jt.renderInstances($t,oe,U.count);else if(k.isInstancedBufferGeometry){const Mt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,gn=Math.min(k.instanceCount,Mt);jt.renderInstances($t,oe,gn)}else jt.render($t,oe)};function Jt(S,I,k){S.transparent===!0&&S.side===tn&&S.forceSinglePass===!1?(S.side=Le,S.needsUpdate=!0,ms(S,I,k),S.side=fn,S.needsUpdate=!0,ms(S,I,k),S.side=tn):ms(S,I,k)}this.compile=function(S,I,k=null){k===null&&(k=S),p=qt.get(k),p.init(I),E.push(p),k.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),S!==k&&S.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const H=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const et=U.material;if(et)if(Array.isArray(et))for(let lt=0;lt<et.length;lt++){const gt=et[lt];Jt(gt,k,U),H.add(gt)}else Jt(et,k,U),H.add(et)}),E.pop(),p=null,H},this.compileAsync=function(S,I,k=null){const H=this.compile(S,I,k);return new Promise(U=>{function et(){if(H.forEach(function(lt){Et.get(lt).currentProgram.isReady()&&H.delete(lt)}),H.size===0){U(S);return}setTimeout(et,10)}Vt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Ze=null;function mn(S){Ze&&Ze(S)}function co(){kn.stop()}function lo(){kn.start()}const kn=new gl;kn.setAnimationLoop(mn),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(S){Ze=S,W.setAnimationLoop(S),S===null?kn.stop():kn.start()},W.addEventListener("sessionstart",co),W.addEventListener("sessionend",lo),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(I),I=W.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,I,C),p=qt.get(S,E.length),p.init(I),E.push(p),Rt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),q.setFromProjectionMatrix(Rt),xt=this.localClippingEnabled,nt=tt.init(this.clippingPlanes,xt),m=dt.get(S,M.length),m.init(),M.push(m),W.enabled===!0&&W.isPresenting===!0){const et=_.xr.getDepthSensingMesh();et!==null&&cr(et,I,-1/0,_.sortObjects)}cr(S,I,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,ut),Yt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Yt&&Tt.addToRenderList(m,S),this.info.render.frame++,nt===!0&&tt.beginShadows();const k=p.state.shadowsArray;ft.render(k,S,I),nt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,U=m.transmissive;if(p.setupLights(),I.isArrayCamera){const et=I.cameras;if(U.length>0)for(let lt=0,gt=et.length;lt<gt;lt++){const vt=et[lt];uo(H,U,S,vt)}Yt&&Tt.render(S);for(let lt=0,gt=et.length;lt<gt;lt++){const vt=et[lt];ho(m,S,vt,vt.viewport)}}else U.length>0&&uo(H,U,S,I),Yt&&Tt.render(S),ho(m,S,I);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(_,S,I),se.resetDefaultState(),b=-1,x=null,E.pop(),E.length>0?(p=E[E.length-1],nt===!0&&tt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function cr(S,I,k,H){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)k=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){H&&Ht.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Rt);const lt=Y.update(S),gt=S.material;gt.visible&&m.push(S,lt,gt,k,Ht.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){const lt=Y.update(S),gt=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ht.copy(S.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ht.copy(lt.boundingSphere.center)),Ht.applyMatrix4(S.matrixWorld).applyMatrix4(Rt)),Array.isArray(gt)){const vt=lt.groups;for(let Lt=0,Nt=vt.length;Lt<Nt;Lt++){const _t=vt[Lt],$t=gt[_t.materialIndex];$t&&$t.visible&&m.push(S,lt,$t,k,Ht.z,_t)}}else gt.visible&&m.push(S,lt,gt,k,Ht.z,null)}}const et=S.children;for(let lt=0,gt=et.length;lt<gt;lt++)cr(et[lt],I,k,H)}function ho(S,I,k,H){const U=S.opaque,et=S.transmissive,lt=S.transparent;p.setupLightsView(k),nt===!0&&tt.setGlobalState(_.clippingPlanes,k),H&&wt.viewport(R.copy(H)),U.length>0&&ps(U,I,k),et.length>0&&ps(et,I,k),lt.length>0&&ps(lt,I,k),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function uo(S,I,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new ni(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?us:wn,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const et=p.state.transmissionRenderTarget[H.id],lt=H.viewport||R;et.setSize(lt.z,lt.w);const gt=_.getRenderTarget();_.setRenderTarget(et),_.getClearColor(G),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),Yt&&Tt.render(k);const vt=_.toneMapping;_.toneMapping=Bn;const Lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),nt===!0&&tt.setGlobalState(_.clippingPlanes,H),ps(S,k,H),T.updateMultisampleRenderTarget(et),T.updateRenderTargetMipmap(et),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let _t=0,$t=I.length;_t<$t;_t++){const re=I[_t],oe=re.object,Ie=re.geometry,jt=re.material,Mt=re.group;if(jt.side===tn&&oe.layers.test(H.layers)){const gn=jt.side;jt.side=Le,jt.needsUpdate=!0,fo(oe,k,H,Ie,jt,Mt),jt.side=gn,jt.needsUpdate=!0,Nt=!0}}Nt===!0&&(T.updateMultisampleRenderTarget(et),T.updateRenderTargetMipmap(et))}_.setRenderTarget(gt),_.setClearColor(G,$),Lt!==void 0&&(H.viewport=Lt),_.toneMapping=vt}function ps(S,I,k){const H=I.isScene===!0?I.overrideMaterial:null;for(let U=0,et=S.length;U<et;U++){const lt=S[U],gt=lt.object,vt=lt.geometry,Lt=H===null?lt.material:H,Nt=lt.group;gt.layers.test(k.layers)&&fo(gt,I,k,vt,Lt,Nt)}}function fo(S,I,k,H,U,et){S.onBeforeRender(_,I,k,H,U,et),S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(_,I,k,H,S,et),U.transparent===!0&&U.side===tn&&U.forceSinglePass===!1?(U.side=Le,U.needsUpdate=!0,_.renderBufferDirect(k,I,H,U,S,et),U.side=fn,U.needsUpdate=!0,_.renderBufferDirect(k,I,H,U,S,et),U.side=tn):_.renderBufferDirect(k,I,H,U,S,et),S.onAfterRender(_,I,k,H,U,et)}function ms(S,I,k){I.isScene!==!0&&(I=ue);const H=Et.get(S),U=p.state.lights,et=p.state.shadowsArray,lt=U.state.version,gt=yt.getParameters(S,U.state,et,I,k),vt=yt.getProgramCacheKey(gt);let Lt=H.programs;H.environment=S.isMeshStandardMaterial?I.environment:null,H.fog=I.fog,H.envMap=(S.isMeshStandardMaterial?O:y).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Lt===void 0&&(S.addEventListener("dispose",Ut),Lt=new Map,H.programs=Lt);let Nt=Lt.get(vt);if(Nt!==void 0){if(H.currentProgram===Nt&&H.lightsStateVersion===lt)return mo(S,gt),Nt}else gt.uniforms=yt.getUniforms(S),S.onBeforeCompile(gt,_),Nt=yt.acquireProgram(gt,vt),Lt.set(vt,Nt),H.uniforms=gt.uniforms;const _t=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(_t.clippingPlanes=tt.uniform),mo(S,gt),H.needsLights=Fl(S),H.lightsStateVersion=lt,H.needsLights&&(_t.ambientLightColor.value=U.state.ambient,_t.lightProbe.value=U.state.probe,_t.directionalLights.value=U.state.directional,_t.directionalLightShadows.value=U.state.directionalShadow,_t.spotLights.value=U.state.spot,_t.spotLightShadows.value=U.state.spotShadow,_t.rectAreaLights.value=U.state.rectArea,_t.ltc_1.value=U.state.rectAreaLTC1,_t.ltc_2.value=U.state.rectAreaLTC2,_t.pointLights.value=U.state.point,_t.pointLightShadows.value=U.state.pointShadow,_t.hemisphereLights.value=U.state.hemi,_t.directionalShadowMap.value=U.state.directionalShadowMap,_t.directionalShadowMatrix.value=U.state.directionalShadowMatrix,_t.spotShadowMap.value=U.state.spotShadowMap,_t.spotLightMatrix.value=U.state.spotLightMatrix,_t.spotLightMap.value=U.state.spotLightMap,_t.pointShadowMap.value=U.state.pointShadowMap,_t.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Nt,H.uniformsList=null,Nt}function po(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=js.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function mo(S,I){const k=Et.get(S);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function Ul(S,I,k,H,U){I.isScene!==!0&&(I=ue),T.resetTextureUnits();const et=I.fog,lt=H.isMeshStandardMaterial?I.environment:null,gt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Fi,vt=(H.isMeshStandardMaterial?O:y).get(H.envMap||lt),Lt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Nt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),_t=!!k.morphAttributes.position,$t=!!k.morphAttributes.normal,re=!!k.morphAttributes.color;let oe=Bn;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(oe=_.toneMapping);const Ie=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,jt=Ie!==void 0?Ie.length:0,Mt=Et.get(H),gn=p.state.lights;if(nt===!0&&(xt===!0||S!==x)){const Xe=S===x&&H.id===b;tt.setState(H,S,Xe)}let Kt=!1;H.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==gn.state.version||Mt.outputColorSpace!==gt||U.isBatchedMesh&&Mt.batching===!1||!U.isBatchedMesh&&Mt.batching===!0||U.isBatchedMesh&&Mt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Mt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Mt.instancing===!1||!U.isInstancedMesh&&Mt.instancing===!0||U.isSkinnedMesh&&Mt.skinning===!1||!U.isSkinnedMesh&&Mt.skinning===!0||U.isInstancedMesh&&Mt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Mt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Mt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Mt.instancingMorph===!1&&U.morphTexture!==null||Mt.envMap!==vt||H.fog===!0&&Mt.fog!==et||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==tt.numPlanes||Mt.numIntersection!==tt.numIntersection)||Mt.vertexAlphas!==Lt||Mt.vertexTangents!==Nt||Mt.morphTargets!==_t||Mt.morphNormals!==$t||Mt.morphColors!==re||Mt.toneMapping!==oe||Mt.morphTargetsCount!==jt)&&(Kt=!0):(Kt=!0,Mt.__version=H.version);let $e=Mt.currentProgram;Kt===!0&&($e=ms(H,I,U));let ri=!1,Oe=!1,Vi=!1;const ce=$e.getUniforms(),an=Mt.uniforms;if(wt.useProgram($e.program)&&(ri=!0,Oe=!0,Vi=!0),H.id!==b&&(b=H.id,Oe=!0),ri||x!==S){wt.buffers.depth.getReversed()?(at.copy(S.projectionMatrix),Nh(at),Fh(at),ce.setValue(N,"projectionMatrix",at)):ce.setValue(N,"projectionMatrix",S.projectionMatrix),ce.setValue(N,"viewMatrix",S.matrixWorldInverse);const Tn=ce.map.cameraPosition;Tn!==void 0&&Tn.setValue(N,It.setFromMatrixPosition(S.matrixWorld)),Wt.logarithmicDepthBuffer&&ce.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ce.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,Oe=!0,Vi=!0)}if(U.isSkinnedMesh){ce.setOptional(N,U,"bindMatrix"),ce.setOptional(N,U,"bindMatrixInverse");const Xe=U.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ce.setValue(N,"boneTexture",Xe.boneTexture,T))}U.isBatchedMesh&&(ce.setOptional(N,U,"batchingTexture"),ce.setValue(N,"batchingTexture",U._matricesTexture,T),ce.setOptional(N,U,"batchingIdTexture"),ce.setValue(N,"batchingIdTexture",U._indirectTexture,T),ce.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&ce.setValue(N,"batchingColorTexture",U._colorsTexture,T));const Wi=k.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&Pt.update(U,k,$e),(Oe||Mt.receiveShadow!==U.receiveShadow)&&(Mt.receiveShadow=U.receiveShadow,ce.setValue(N,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(an.envMap.value=vt,an.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&I.environment!==null&&(an.envMapIntensity.value=I.environmentIntensity),Oe&&(ce.setValue(N,"toneMappingExposure",_.toneMappingExposure),Mt.needsLights&&Nl(an,Vi),et&&H.fog===!0&&ot.refreshFogUniforms(an,et),ot.refreshMaterialUniforms(an,H,X,Q,p.state.transmissionRenderTarget[S.id]),js.upload(N,po(Mt),an,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(js.upload(N,po(Mt),an,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ce.setValue(N,"center",U.center),ce.setValue(N,"modelViewMatrix",U.modelViewMatrix),ce.setValue(N,"normalMatrix",U.normalMatrix),ce.setValue(N,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Xe=H.uniformsGroups;for(let Tn=0,An=Xe.length;Tn<An;Tn++){const go=Xe[Tn];D.update(go,$e),D.bind(go,$e)}}return $e}function Nl(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Fl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,I,k){Et.get(S.texture).__webglTexture=I,Et.get(S.depthTexture).__webglTexture=k;const H=Et.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,I){const k=Et.get(S);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,k=0){C=S,w=I,A=k;let H=!0,U=null,et=!1,lt=!1;if(S){const vt=Et.get(S);if(vt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(N.FRAMEBUFFER,null),H=!1;else if(vt.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(vt.__hasExternalTextures)T.rebindTextures(S,Et.get(S.texture).__webglTexture,Et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const _t=S.depthTexture;if(vt.__boundDepthTexture!==_t){if(_t!==null&&Et.has(_t)&&(S.width!==_t.image.width||S.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}const Lt=S.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(lt=!0);const Nt=Et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Nt[I])?U=Nt[I][k]:U=Nt[I],et=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?U=Et.get(S).__webglMultisampledFramebuffer:Array.isArray(Nt)?U=Nt[k]:U=Nt,R.copy(S.viewport),F.copy(S.scissor),z=S.scissorTest}else R.copy(St).multiplyScalar(X).floor(),F.copy(kt).multiplyScalar(X).floor(),z=ne;if(wt.bindFramebuffer(N.FRAMEBUFFER,U)&&H&&wt.drawBuffers(S,U),wt.viewport(R),wt.scissor(F),wt.setScissorTest(z),et){const vt=Et.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,vt.__webglTexture,k)}else if(lt){const vt=Et.get(S.texture),Lt=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.__webglTexture,k||0,Lt)}b=-1},this.readRenderTargetPixels=function(S,I,k,H,U,et,lt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){wt.bindFramebuffer(N.FRAMEBUFFER,gt);try{const vt=S.texture,Lt=vt.format,Nt=vt.type;if(!Wt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-H&&k>=0&&k<=S.height-U&&N.readPixels(I,k,H,U,zt.convert(Lt),zt.convert(Nt),et)}finally{const vt=C!==null?Et.get(C).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(S,I,k,H,U,et,lt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){const vt=S.texture,Lt=vt.format,Nt=vt.type;if(!Wt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=S.width-H&&k>=0&&k<=S.height-U){wt.bindFramebuffer(N.FRAMEBUFFER,gt);const _t=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.bufferData(N.PIXEL_PACK_BUFFER,et.byteLength,N.STREAM_READ),N.readPixels(I,k,H,U,zt.convert(Lt),zt.convert(Nt),0);const $t=C!==null?Et.get(C).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,$t);const re=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Uh(N,re,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,et),N.deleteBuffer(_t),N.deleteSync(re),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,I=null,k=0){S.isTexture!==!0&&(ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,S=arguments[1]);const H=Math.pow(2,-k),U=Math.floor(S.image.width*H),et=Math.floor(S.image.height*H),lt=I!==null?I.x:0,gt=I!==null?I.y:0;T.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,k,0,0,lt,gt,U,et),wt.unbindTexture()},this.copyTextureToTexture=function(S,I,k=null,H=null,U=0){S.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],I=arguments[2],U=arguments[3]||0,k=null);let et,lt,gt,vt,Lt,Nt,_t,$t,re;const oe=S.isCompressedTexture?S.mipmaps[U]:S.image;k!==null?(et=k.max.x-k.min.x,lt=k.max.y-k.min.y,gt=k.isBox3?k.max.z-k.min.z:1,vt=k.min.x,Lt=k.min.y,Nt=k.isBox3?k.min.z:0):(et=oe.width,lt=oe.height,gt=oe.depth||1,vt=0,Lt=0,Nt=0),H!==null?(_t=H.x,$t=H.y,re=H.z):(_t=0,$t=0,re=0);const Ie=zt.convert(I.format),jt=zt.convert(I.type);let Mt;I.isData3DTexture?(T.setTexture3D(I,0),Mt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(T.setTexture2DArray(I,0),Mt=N.TEXTURE_2D_ARRAY):(T.setTexture2D(I,0),Mt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const gn=N.getParameter(N.UNPACK_ROW_LENGTH),Kt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),$e=N.getParameter(N.UNPACK_SKIP_PIXELS),ri=N.getParameter(N.UNPACK_SKIP_ROWS),Oe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,oe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,oe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Lt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Nt);const Vi=S.isDataArrayTexture||S.isData3DTexture,ce=I.isDataArrayTexture||I.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const an=Et.get(S),Wi=Et.get(I),Xe=Et.get(an.__renderTarget),Tn=Et.get(Wi.__renderTarget);wt.bindFramebuffer(N.READ_FRAMEBUFFER,Xe.__webglFramebuffer),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tn.__webglFramebuffer);for(let An=0;An<gt;An++)Vi&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.get(S).__webglTexture,U,Nt+An),S.isDepthTexture?(ce&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.get(I).__webglTexture,U,re+An),N.blitFramebuffer(vt,Lt,et,lt,_t,$t,et,lt,N.DEPTH_BUFFER_BIT,N.NEAREST)):ce?N.copyTexSubImage3D(Mt,U,_t,$t,re+An,vt,Lt,et,lt):N.copyTexSubImage2D(Mt,U,_t,$t,re+An,vt,Lt,et,lt);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ce?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Mt,U,_t,$t,re,et,lt,gt,Ie,jt,oe.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Mt,U,_t,$t,re,et,lt,gt,Ie,oe.data):N.texSubImage3D(Mt,U,_t,$t,re,et,lt,gt,Ie,jt,oe):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,_t,$t,et,lt,Ie,jt,oe.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,_t,$t,oe.width,oe.height,Ie,oe.data):N.texSubImage2D(N.TEXTURE_2D,U,_t,$t,et,lt,Ie,jt,oe);N.pixelStorei(N.UNPACK_ROW_LENGTH,gn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),N.pixelStorei(N.UNPACK_SKIP_ROWS,ri),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Oe),U===0&&I.generateMipmaps&&N.generateMipmap(Mt),wt.unbindTexture()},this.copyTextureToTexture3D=function(S,I,k=null,H=null,U=0){return S.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,S=arguments[2],I=arguments[3],U=arguments[4]||0),ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,I,k,H,U)},this.initRenderTarget=function(S){Et.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),wt.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,wt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Qa{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new Qa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qm extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Zm extends Ae{constructor(t=null,e=1,n=1,i,r,a,o,c,h=Ve,d=Ve,u,l){super(null,a,o,c,h,d,i,r,u,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _c extends ze{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const yi=new Qt,xc=new Qt,Os=[],yc=new ii,$m=new Qt,ji=new ie,Ki=new Bi;class za extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$m)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),yc.copy(t.boundingBox).applyMatrix4(yi),this.boundingBox.union(yc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),Ki.copy(t.boundingSphere).applyMatrix4(yi),this.boundingSphere.union(Ki)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ji.geometry=this.geometry,ji.material=this.material,ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ki.copy(this.boundingSphere),Ki.applyMatrix4(n),t.ray.intersectsSphere(Ki)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,yi),xc.multiplyMatrices(n,yi),ji.matrixWorld=xc,ji.raycast(t,Os);for(let a=0,o=Os.length;a<o;a++){const c=Os[a];c.instanceId=r,c.object=this,e.push(c)}Os.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zm(new Float32Array(i*this.count),i,this.count,qa,un));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class jm extends ki{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Mc=new Qt,Oa=new cl,Bs=new Bi,ks=new P;class Km extends ve{constructor(t=new De,e=new jm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(i),Bs.radius+=r,t.ray.intersectsSphere(Bs)===!1)return;Mc.copy(i).invert(),Oa.copy(t.ray).applyMatrix4(Mc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=n.index,u=n.attributes.position;if(h!==null){const l=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=l,v=f;g<v;g++){const m=h.getX(g);ks.fromBufferAttribute(u,m),Sc(ks,m,c,i,t,e,this)}}else{const l=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=l,v=f;g<v;g++)ks.fromBufferAttribute(u,g),Sc(ks,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sc(s,t,e,n,i,r,a){const o=Oa.distanceSqToPoint(s);if(o<e){const c=new P;Oa.closestPointToPoint(s,c),c.applyMatrix4(n);const h=i.ray.origin.distanceTo(c);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class bl extends Ae{constructor(t,e,n,i,r,a,o,c,h){super(t,e,n,i,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const d=n[i],l=n[i+1]-d,f=(a-d)/l;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new mt:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],r=[],a=[],o=new P,c=new Qt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let h=Number.MAX_VALUE;const d=Math.abs(i[0].x),u=Math.abs(i[0].y),l=Math.abs(i[0].z);d<=h&&(h=d,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),l<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(be(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(be(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class to extends pn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new mt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),l=c-this.aX,f=h-this.aY;c=l*d-f*u+this.aX,h=l*u+f*d+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Jm extends to{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function eo(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){i(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,d,u){let l=(a-r)/h-(o-r)/(h+d)+(o-a)/d,f=(o-a)/d-(c-a)/(d+u)+(c-o)/u;l*=d,f*=d,i(a,o,l,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Hs=new P,kr=new eo,Hr=new eo,Gr=new eo;class Qm extends pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,d;this.closed||o>0?h=i[(o-1)%r]:(Hs.subVectors(i[0],i[1]).add(i[0]),h=Hs);const u=i[o%r],l=i[(o+1)%r];if(this.closed||o+2<r?d=i[(o+2)%r]:(Hs.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=Hs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(l),f),m=Math.pow(l.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),kr.initNonuniformCatmullRom(h.x,u.x,l.x,d.x,g,v,m),Hr.initNonuniformCatmullRom(h.y,u.y,l.y,d.y,g,v,m),Gr.initNonuniformCatmullRom(h.z,u.z,l.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(kr.initCatmullRom(h.x,u.x,l.x,d.x,this.tension),Hr.initCatmullRom(h.y,u.y,l.y,d.y,this.tension),Gr.initCatmullRom(h.z,u.z,l.z,d.z,this.tension));return n.set(kr.calc(c),Hr.calc(c),Gr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function t0(s,t){const e=1-s;return e*e*t}function e0(s,t){return 2*(1-s)*s*t}function n0(s,t){return s*s*t}function as(s,t,e,n){return t0(s,t)+e0(s,e)+n0(s,n)}function i0(s,t){const e=1-s;return e*e*e*t}function s0(s,t){const e=1-s;return 3*e*e*s*t}function r0(s,t){return 3*(1-s)*s*s*t}function a0(s,t){return s*s*s*t}function os(s,t,e,n,i){return i0(s,t)+s0(s,e)+r0(s,n)+a0(s,i)}class El extends pn{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(os(t,i.x,r.x,a.x,o.x),os(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class o0 extends pn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(os(t,i.x,r.x,a.x,o.x),os(t,i.y,r.y,a.y,o.y),os(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wl extends pn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c0 extends pn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tl extends pn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(as(t,i.x,r.x,a.x),as(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class l0 extends pn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(as(t,i.x,r.x,a.x),as(t,i.y,r.y,a.y),as(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Al extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],h=i[a],d=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(bc(o,c.x,h.x,d.x,u.x),bc(o,c.y,h.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new mt().fromArray(i))}return this}}var Ec=Object.freeze({__proto__:null,ArcCurve:Jm,CatmullRomCurve3:Qm,CubicBezierCurve:El,CubicBezierCurve3:o0,EllipseCurve:to,LineCurve:wl,LineCurve3:c0,QuadraticBezierCurve:Tl,QuadraticBezierCurve3:l0,SplineCurve:Al});class h0 extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){const d=c[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ec[i.type]().fromJSON(i))}return this}}class u0 extends h0{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new wl(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Tl(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new El(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Al(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const h=new to(t,e,n,i,r,a,o,c);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class no extends De{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=be(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],h=[],d=1/e,u=new P,l=new mt,f=new P,g=new P,v=new P;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=e;M++){const E=n+M*d*i,_=Math.sin(E),L=Math.cos(E);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*L,a.push(u.x,u.y,u.z),l.x=M/e,l.y=w/(t.length-1),o.push(l.x,l.y);const A=c[3*w+0]*_,C=c[3*w+1],b=c[3*w+0]*L;h.push(A,C,b)}}for(let M=0;M<e;M++)for(let E=0;E<t.length-1;E++){const _=E+M*t.length,L=_,w=_+t.length,A=_+t.length+1,C=_+1;r.push(L,w,C),r.push(A,C,w)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new no(t.points,t.segments,t.phiStart,t.phiLength)}}class io extends no{constructor(t=1,e=1,n=4,i=8){const r=new u0;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new io(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ui extends De{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const h=this;i=Math.floor(i),r=Math.floor(r);const d=[],u=[],l=[],f=[];let g=0;const v=[],m=n/2;let p=0;M(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(f,2));function M(){const _=new P,L=new P;let w=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const b=[],x=C/r,R=x*(e-t)+t;for(let F=0;F<=i;F++){const z=F/i,G=z*c+o,$=Math.sin(G),V=Math.cos(G);L.x=R*$,L.y=-x*n+m,L.z=R*V,u.push(L.x,L.y,L.z),_.set($,A,V).normalize(),l.push(_.x,_.y,_.z),f.push(z,1-x),b.push(g++)}v.push(b)}for(let C=0;C<i;C++)for(let b=0;b<r;b++){const x=v[b][C],R=v[b+1][C],F=v[b+1][C+1],z=v[b][C+1];(t>0||b!==0)&&(d.push(x,R,z),w+=3),(e>0||b!==r-1)&&(d.push(R,F,z),w+=3)}h.addGroup(p,w,0),p+=w}function E(_){const L=g,w=new mt,A=new P;let C=0;const b=_===!0?t:e,x=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*x,0),l.push(0,x,0),f.push(.5,.5),g++;const R=g;for(let F=0;F<=i;F++){const G=F/i*c+o,$=Math.cos(G),V=Math.sin(G);A.x=b*V,A.y=m*x,A.z=b*$,u.push(A.x,A.y,A.z),l.push(0,x,0),w.x=$*.5+.5,w.y=V*.5*x+.5,f.push(w.x,w.y),g++}for(let F=0;F<i;F++){const z=L+F,G=R+F;_===!0?d.push(G,G+1,z):d.push(G+1,G,z),C+=3}h.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ti extends Ui{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ti(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fs extends De{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),h(n),d(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const E=new P,_=new P,L=new P;for(let w=0;w<e.length;w+=3)f(e[w+0],E),f(e[w+1],_),f(e[w+2],L),c(E,_,L,M)}function c(M,E,_,L){const w=L+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const b=M.clone().lerp(_,C/w),x=E.clone().lerp(_,C/w),R=w-C;for(let F=0;F<=R;F++)F===0&&C===w?A[C][F]=b:A[C][F]=b.clone().lerp(x,F/R)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){const x=Math.floor(b/2);b%2===0?(l(A[C][x+1]),l(A[C+1][x]),l(A[C][x])):(l(A[C][x+1]),l(A[C+1][x+1]),l(A[C+1][x]))}}function h(M){const E=new P;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(M),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function d(){const M=new P;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];const _=m(M)/2/Math.PI+.5,L=p(M)/Math.PI+.5;a.push(_,1-L)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const E=a[M+0],_=a[M+2],L=a[M+4],w=Math.max(E,_,L),A=Math.min(E,_,L);w>.9&&A<.1&&(E<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),L<.2&&(a[M+4]+=1))}}function l(M){r.push(M.x,M.y,M.z)}function f(M,E){const _=M*3;E.x=t[_+0],E.y=t[_+1],E.z=t[_+2]}function g(){const M=new P,E=new P,_=new P,L=new P,w=new mt,A=new mt,C=new mt;for(let b=0,x=0;b<r.length;b+=9,x+=6){M.set(r[b+0],r[b+1],r[b+2]),E.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),w.set(a[x+0],a[x+1]),A.set(a[x+2],a[x+3]),C.set(a[x+4],a[x+5]),L.copy(M).add(E).add(_).divideScalar(3);const R=m(L);v(w,x+0,M,R),v(A,x+2,E,R),v(C,x+4,_,R)}}function v(M,E,_,L){L<0&&M.x===1&&(a[E]=M.x-1),_.x===0&&_.z===0&&(a[E]=L/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.vertices,t.indices,t.radius,t.details)}}class so extends fs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new so(t.radius,t.detail)}}class ro extends fs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ro(t.radius,t.detail)}}class ao extends fs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ao(t.radius,t.detail)}}class Ni extends De{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let h=0;const d=[],u=new P,l=new P,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],E=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){const w=L/e;u.x=-t*Math.cos(i+w*r)*Math.sin(a+E*o),u.y=t*Math.cos(a+E*o),u.z=t*Math.sin(i+w*r)*Math.sin(a+E*o),g.push(u.x,u.y,u.z),l.copy(u).normalize(),v.push(l.x,l.y,l.z),m.push(w+_,1-E),M.push(h++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const E=d[p][M+1],_=d[p][M],L=d[p+1][M],w=d[p+1][M+1];(p!==0||a>0)&&f.push(E,_,w),(p!==n-1||c<Math.PI)&&f.push(_,L,w)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ir extends De{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],h=[],d=new P,u=new P,l=new P;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),l.subVectors(u,d).normalize(),c.push(l.x,l.y,l.z),h.push(g/i),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,M=(i+1)*f+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ir(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ba extends ki{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class oo extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class d0 extends oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vr=new Qt,wc=new P,Tc=new P;class Cl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(wc),Tc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tc),e.updateMatrixWorld(),Vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ac=new Qt,Ji=new P,Wr=new P;class f0 extends Cl{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ji.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ji),Wr.copy(n.position),Wr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wr),n.updateMatrixWorld(),i.makeTranslation(-Ji.x,-Ji.y,-Ji.z),Ac.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac)}}class p0 extends oo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new f0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class m0 extends Cl{constructor(){super(new vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class g0 extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new m0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Va);const Pe=Math.PI*2,Qe=(s,t,e)=>s<t?t:s>e?e:s,Rl=(s,t,e)=>s+(t-s)*e,le=(s,t,e,n)=>Rl(s,t,1-Math.exp(-e*n)),Mi=(s,t,e)=>s<t?Math.min(s+e,t):Math.max(s-e,t),Pl=(s,t)=>{let e=(t-s)%Pe;return e>Math.PI&&(e-=Pe),e<-Math.PI&&(e+=Pe),e},cs=(s,t,e,n)=>s+Pl(s,t)*(1-Math.exp(-e*n));function sr(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const ka={meadow:{skyTop:4165600,skyHorizon:13626111,skyBottom:11065536,fog:12575474,fogNear:45,fogFar:170,sun:16773580,sunI:2.6,sunDir:[.5,1,.35],hemiSky:13625599,hemiGround:4876842,hemiI:.95,sea:14676991,sea2:11195630,seaGlow:0,top:"grass",side:"dirt",accent:16765773,motes:16773792,moteMode:"drift",mountain:9420968,exposure:1},aqueduct:{skyTop:2776444,skyHorizon:15910810,skyBottom:3836554,fog:10273984,fogNear:40,fogFar:150,sun:16767400,sunI:2.3,sunDir:[-.55,.8,.3],hemiSky:12576480,hemiGround:2771530,hemiI:.9,sea:3119784,sea2:8380632,seaGlow:.15,top:"stoneTop",side:"stoneSide",accent:5828824,motes:13172720,moteMode:"rise",mountain:6262678,exposure:1},foundry:{skyTop:1445916,skyHorizon:8008736,skyBottom:2755592,fog:3808280,fogNear:30,fogFar:130,sun:16758916,sunI:1.9,sunDir:[.3,.9,-.4],hemiSky:9071210,hemiGround:6956048,hemiI:1.1,sea:16734740,sea2:16765498,seaGlow:1,top:"metalTop",side:"metalSide",accent:16751146,motes:16752704,moteMode:"rise",mountain:2759196,exposure:1.15},summit:{skyTop:2572412,skyHorizon:14216447,skyBottom:10273e3,fog:13624054,fogNear:38,fogFar:150,sun:15398143,sunI:2.4,sunDir:[-.4,.9,-.3],hemiSky:14479359,hemiGround:6981288,hemiI:1,sea:15923455,sea2:12375792,seaGlow:0,top:"iceTop",side:"iceSide",accent:8382207,motes:16777215,moteMode:"fall",mountain:9087184,exposure:1}},v0={ground:["grass","dirt"],stone:["stoneTop","stoneSide"],metal:["metalTop","metalSide"],ice:["iceTop","iceSide"],wood:["wood","wood"]},_0="varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",x0=`uniform vec3 top, hor, bot, sunDir, sunCol; varying vec3 vDir;
void main(){ vec3 d = normalize(vDir); float h = d.y;
  vec3 c = h > 0.0 ? mix(hor, top, pow(h, 0.55)) : mix(hor, bot, pow(-h, 0.45));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  c += sunCol * (pow(s, 220.0) * 1.4 + pow(s, 12.0) * 0.22);
  gl_FragColor = vec4(c, 1.0); }`,y0="varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",M0=`uniform vec3 c1, c2, fogCol, camPos; uniform float time, glow, fogNear, fogFar; varying vec3 vW;
float n(vec2 p){ return sin(p.x*0.21+time*0.6)*sin(p.y*0.17-time*0.45) + 0.5*sin(p.x*0.53-time*0.9+p.y*0.31) + 0.25*sin(p.y*1.1+time*1.3+p.x*0.7); }
void main(){ float v = n(vW.xz)*0.5+0.5; float veins = smoothstep(0.62, 0.9, v);
  vec3 c = mix(c1, c2, veins*(0.6+glow*0.4)+v*0.25);
  float d = distance(camPos, vW); float f = smoothstep(fogNear*1.5, fogFar*2.2, d);
  c = mix(c, fogCol, f*(1.0-glow*0.5));
  gl_FragColor = vec4(c, 1.0); }`;class S0{constructor(t){this.canvas=t,this.scene=new qm,this.camera=new Ge(60,1,.3,600),this.quality="high",this.setting="auto",this.theme=ka.meadow,this.sun=new g0(16777215,2),this.hemi=new d0(16777215,4473924,1),this.backdrop=new Se,this.clouds=[],this.scale=1,this.fpsAcc=0,this.fpsN=0,this.goodT=0,this.fps=60,this.contextLost=!1,this.onContextChange=()=>{},this.gl=new Ym({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1}),this.gl.outputColorSpace=Fe,this.gl.toneMapping=Yc,this.gl.shadowMap.type=Wc,t.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.contextLost=!0,this.onContextChange(!0)}),t.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.onContextChange(!1)}),this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=120;const e=this.sun.shadow.camera;e.left=-26,e.right=26,e.top=26,e.bottom=-26,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,this.scene.add(this.sun,this.sun.target,this.hemi),this.sky=new ie(new Ni(500,24,16),new rn({vertexShader:_0,fragmentShader:x0,side:Le,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ct},hor:{value:new Ct},bot:{value:new Ct},sunDir:{value:new P},sunCol:{value:new Ct}}})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.sea=new ie(new si(1400,1400).rotateX(-Math.PI/2),new rn({vertexShader:y0,fragmentShader:M0,fog:!1,uniforms:{c1:{value:new Ct},c2:{value:new Ct},fogCol:{value:new Ct},camPos:{value:new P},time:{value:0},glow:{value:0},fogNear:{value:40},fogFar:{value:150}}})),this.scene.add(this.sky,this.sea,this.backdrop),this.scene.fog=new Qa(16777215,40,150),this.detect(),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),250))}detect(){const t=matchMedia("(pointer: coarse)").matches,e=navigator.hardwareConcurrency||4,n=Math.min(screen.width,screen.height)<500;return t?n||e<=4?"low":"medium":e<=2?"medium":"high"}setQuality(t){this.setting=t,this.quality=t==="auto"?this.detect():t,this.scale=1,this.applyQuality()}applyQuality(){const t=this.quality,e=t!=="low";this.gl.shadowMap.enabled!==e&&(this.gl.shadowMap.enabled=e,this.scene.traverse(i=>{const r=i.material;r&&!Array.isArray(r)&&(r.needsUpdate=!0)})),this.sun.castShadow=e;const n=t==="high"?2048:1024;this.sun.shadow.mapSize.x!==n&&(this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.resize()}resize(){const t=window.innerWidth,e=window.innerHeight,n=this.quality==="high"?2:this.quality==="medium"?1.5:1;this.gl.setPixelRatio(Math.min(window.devicePixelRatio||1,n)*this.scale),this.gl.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=t<e?78:60,this.camera.updateProjectionMatrix()}get density(){return this.quality==="high"?1:this.quality==="medium"?.6:.3}get particleBudget(){return this.quality==="high"?900:this.quality==="medium"?500:260}setTheme(t,e){const n=this.theme=ka[t],i=this.sky.material.uniforms;i.top.value.setHex(n.skyTop),i.hor.value.setHex(n.skyHorizon),i.bot.value.setHex(n.skyBottom),i.sunDir.value.set(...n.sunDir).normalize(),i.sunCol.value.setHex(n.sun);const r=this.scene.fog;r.color.setHex(n.fog),r.near=n.fogNear,r.far=n.fogFar,this.camera.far=600,this.sun.color.setHex(n.sun),this.sun.intensity=n.sunI,this.hemi.color.setHex(n.hemiSky),this.hemi.groundColor.setHex(n.hemiGround),this.hemi.intensity=n.hemiI,this.gl.toneMappingExposure=n.exposure;const a=this.sea.material.uniforms;a.c1.value.setHex(n.sea),a.c2.value.setHex(n.sea2),a.fogCol.value.setHex(n.fog),a.glow.value=n.seaGlow,a.fogNear.value=n.fogNear,a.fogFar.value=n.fogFar,this.sea.position.y=e;for(const l of[...this.backdrop.children]){this.backdrop.remove(l);const f=l;f.geometry.dispose(),f.material.dispose()}this.clouds.length=0;const o=sr(t.length*131+7),c=new Ct(n.mountain).lerp(new Ct(n.skyHorizon),.45),h=new Di({color:c,fog:!1});for(let l=0;l<16;l++){const f=l/16*Math.PI*2+o()*.3,g=300+o()*110,v=90+o()*140,m=t==="foundry"?new Ui(8+o()*10,18+o()*20,v,6):new Ti(60+o()*70,v,5+(o()*3|0)),p=new ie(m,h.clone());p.material.color.lerp(new Ct(n.skyHorizon),o()*.35),p.position.set(Math.cos(f)*g,e+v/2-12,Math.sin(f)*g),p.rotation.y=o()*6,this.backdrop.add(p)}h.dispose();const d=new Di({color:t==="foundry"?4860454:16777215,transparent:!0,opacity:t==="foundry"?.5:.8,fog:!1,depthWrite:!1}),u=new Ni(1,10,8);for(let l=0;l<14;l++){const f=new ie(u,d);f.scale.set(30+o()*40,6+o()*6,16+o()*18),f.position.set((o()-.5)*520,e+70+o()*90,(o()-.5)*520),f.userData.sp=1+o()*2,this.backdrop.add(f),this.clouds.push(f)}}update(t,e,n){const i=this.camera.position;this.sky.position.copy(i),this.sea.position.x=Math.round(n.x/20)*20,this.sea.position.z=Math.round(n.z/20)*20,this.backdrop.position.set(n.x,0,n.z);const r=this.sea.material.uniforms;r.time.value=e,r.camPos.value.copy(i);for(const o of this.clouds)o.position.x+=o.userData.sp*t,o.position.x>280&&(o.position.x=-280);const a=this.theme.sunDir;this.sun.target.position.copy(n),this.sun.position.set(n.x+a[0]*50,n.y+a[1]*50,n.z+a[2]*50),this.fpsAcc+=t,this.fpsN++,this.fpsAcc>=1&&(this.fps=this.fpsN/this.fpsAcc,this.fpsAcc=0,this.fpsN=0,this.setting==="auto"&&(this.fps<48?(this.goodT=0,this.scale>.62?(this.scale=Math.max(.6,this.scale-.12),this.resize()):this.quality!=="low"&&(this.quality=this.quality==="high"?"medium":"low",this.scale=.85,this.applyQuality())):this.fps>57&&this.scale<1&&++this.goodT>4&&(this.goodT=0,this.scale=Math.min(1,this.scale+.1),this.resize())))}render(){this.contextLost||this.gl.render(this.scene,this.camera)}}const At=256;function Ne(s,t,e,n,i,r,a=.5){for(let o=0;o<e;o++){const c=n+t()*(i-n),h=t()*At,d=t()*At;s.globalAlpha=a*(.4+t()*.6),s.fillStyle=r[t()*r.length|0];for(const u of[-At,0,At])for(const l of[-At,0,At])s.beginPath(),s.ellipse(h+u,d+l,c,c*(.5+t()*.5),t()*3,0,7),s.fill()}s.globalAlpha=1}function qe(s,t){s.fillStyle=t,s.fillRect(0,0,At,At)}function Cc(s,t,e,n,i,r){const a=At/e,o=At/n;for(let c=0;c<e;c++)for(let h=-1;h<n;h++){const d=c%2*o*.5;s.globalAlpha=.1+t()*.16,s.fillStyle=t()>.5?"#000":"#fff",s.fillRect(h*o+d+2,c*a+2,o-4,a-4),s.globalAlpha=.55,s.strokeStyle=i,s.lineWidth=3,s.strokeRect(h*o+d+1.5,c*a+1.5,o-3,a-3),s.globalAlpha=.25,s.strokeStyle=r,s.lineWidth=1.5,s.beginPath(),s.moveTo(h*o+d+4,c*a+4.5),s.lineTo(h*o+d+o-4,c*a+4.5),s.stroke()}s.globalAlpha=1}const Ll={grass:(s,t)=>{qe(s,"#5fae3c"),Ne(s,t,90,8,30,["#4c9a30","#74c44a","#58a838","#86cf58"],.5);for(let e=0;e<900;e++){s.strokeStyle=t()>.5?"#3f8a2a":"#9ada62",s.globalAlpha=.5,s.lineWidth=1.4;const n=t()*At,i=t()*At;s.beginPath(),s.moveTo(n,i),s.lineTo(n+t()*4-2,i-4-t()*5),s.stroke()}s.globalAlpha=1;for(let e=0;e<26;e++)s.fillStyle=["#fff3a8","#ffffff","#ffc6e0"][t()*3|0],s.beginPath(),s.arc(t()*At,t()*At,1.6,0,7),s.fill()},dirt:(s,t)=>{qe(s,"#8a5a3c"),Ne(s,t,70,8,34,["#7a4c30","#9c6a48","#6e4229"],.55);for(let e=0;e<6;e++){s.strokeStyle="#5c3824",s.globalAlpha=.35,s.lineWidth=2+t()*3;const n=t()*At;s.beginPath(),s.moveTo(0,n),s.bezierCurveTo(80,n+t()*30-15,170,n+t()*30-15,At,n),s.stroke()}s.globalAlpha=1,Ne(s,t,40,2,6,["#b89070","#5a3620"],.6)},stoneTop:(s,t)=>{qe(s,"#b9b39d"),Ne(s,t,60,8,30,["#a9a48e","#c9c4ae","#9d9a88"],.5),Cc(s,t,4,4,"#6f6b5c","#f2efdf"),Ne(s,t,30,6,16,["#6f9a58"],.22)},stoneSide:(s,t)=>{qe(s,"#9a957f"),Ne(s,t,60,8,30,["#8a866f","#aaa58f"],.5),Cc(s,t,6,3,"#5a574a","#e2dfcf"),Ne(s,t,20,10,24,["#4f7a6a"],.25)},metalTop:(s,t)=>{qe(s,"#6c727c"),Ne(s,t,50,10,40,["#5c626c","#7c838e","#646a74"],.5);for(let e=0;e<2;e++)for(let n=0;n<2;n++){s.strokeStyle="#3a3e46",s.lineWidth=4,s.strokeRect(n*128+2,e*128+2,124,124),s.fillStyle="#b8bec8";for(const[i,r]of[[14,14],[114,14],[14,114],[114,114]])s.beginPath(),s.arc(n*128+i,e*128+r,4,0,7),s.fill()}s.globalAlpha=.25,s.strokeStyle="#d9a23a",s.lineWidth=2;for(let e=-At;e<At;e+=22)s.beginPath(),s.moveTo(e,0),s.lineTo(e+At,At),s.stroke();s.globalAlpha=1},metalSide:(s,t)=>{qe(s,"#4a4f58"),Ne(s,t,50,10,40,["#3e434b","#575d67"],.5);for(let e=0;e<At;e+=64)s.fillStyle="#353941",s.fillRect(e,0,6,At);s.fillStyle="#c8862a",s.globalAlpha=.8,s.fillRect(0,0,At,10),s.globalAlpha=1;for(let e=16;e<At;e+=32)s.fillStyle="#9aa0aa",s.beginPath(),s.arc(e,26,3.5,0,7),s.fill();Ne(s,t,26,6,20,["#7a4a2a"],.3)},iceTop:(s,t)=>{qe(s,"#e6f4fb"),Ne(s,t,60,10,40,["#d2ebf8","#f6fcff","#c4e2f4"],.6),s.strokeStyle="#a8d4ee",s.globalAlpha=.6,s.lineWidth=1.5;for(let e=0;e<14;e++){let n=t()*At,i=t()*At;s.beginPath(),s.moveTo(n,i);for(let r=0;r<4;r++)n+=t()*50-25,i+=t()*50-25,s.lineTo(n,i);s.stroke()}s.globalAlpha=1},iceSide:(s,t)=>{qe(s,"#8fb6d4"),Ne(s,t,70,10,40,["#7ba6c8","#a8cbe4","#6a96ba"],.55),s.fillStyle="#f2faff",s.fillRect(0,0,At,16),Ne(s,t,30,6,14,["#f2faff"],.5)},wood:(s,t)=>{qe(s,"#a8763c");for(let e=0;e<At;e+=64){s.fillStyle=t()>.5?"#9a6a34":"#b68244",s.fillRect(0,e,At,62),s.fillStyle="#5c3a18",s.fillRect(0,e+62,At,2);for(let n=0;n<7;n++){s.strokeStyle="#7a5226",s.globalAlpha=.5,s.lineWidth=1.2;const i=e+6+t()*50;s.beginPath(),s.moveTo(0,i),s.bezierCurveTo(80,i+5,170,i-5,At,i),s.stroke()}s.globalAlpha=1}},crumble:(s,t)=>{qe(s,"#b7a58a"),Ne(s,t,50,8,30,["#a79478","#c7b69c"],.5),s.strokeStyle="#4a3c2c",s.lineWidth=2.5;for(let e=0;e<9;e++){let n=t()*At,i=t()*At;s.beginPath(),s.moveTo(n,i);for(let r=0;r<5;r++)n+=t()*70-35,i+=t()*70-35,s.lineTo(n,i);s.stroke()}},conveyor:s=>{qe(s,"#3a3f48"),s.fillStyle="#f0b83a";for(let t=0;t<At;t+=64)s.beginPath(),s.moveTo(At/2,t+8),s.lineTo(At-40,t+44),s.lineTo(At-70,t+44),s.lineTo(At/2,t+24),s.lineTo(70,t+44),s.lineTo(40,t+44),s.closePath(),s.fill();s.fillStyle="#23262c",s.fillRect(0,0,14,At),s.fillRect(At-14,0,14,At)},hazard:s=>{qe(s,"#2c2f36"),s.fillStyle="#f2c230";for(let t=-At;t<At*2;t+=64)s.beginPath(),s.moveTo(t,0),s.lineTo(t+32,0),s.lineTo(t+32-At,At),s.lineTo(t-At,At),s.fill()}},Rc=new Map;function Ha(s){let t=Rc.get(s);if(!t){const e=document.createElement("canvas");e.width=e.height=At;const n=e.getContext("2d");Ll[s](n,sr(s.length*7919+s.charCodeAt(0)*31)),t=new bl(e),t.wrapS=t.wrapT=tr,t.colorSpace=Fe,t.anisotropy=4,Rc.set(s,t)}return t}const Xr=Object.keys(Ll);let Yr=null;function b0(){if(Yr)return Yr;const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Yr=new bl(s)}const Qi=(s,t)=>!!s.data.levels[t]?.done,Ks=[{id:"first",name:"First Light",desc:"Relight your first beacon.",test:s=>Qi(s,"1-1")},{id:"e100",name:"Warm Glow",desc:"Collect 100 embers in total.",test:s=>s.data.stats.embers>=100},{id:"e500",name:"Bonfire",desc:"Collect 500 embers in total.",test:s=>s.data.stats.embers>=500},{id:"k25",name:"Thaw Patrol",desc:"Defeat 25 enemies.",test:s=>s.data.stats.kills>=25},{id:"k100",name:"Meltdown",desc:"Defeat 100 enemies.",test:s=>s.data.stats.kills>=100},{id:"relics",name:"Relic Hunter",desc:"Find all 3 relics in one level.",test:(s,t)=>!!t&&!t.boss&&t.relicsAll},{id:"allrelics",name:"Archivist",desc:"Find every relic in the game.",test:s=>s.totalRelics()>=de.filter(t=>!t.boss).length*3},{id:"nohit",name:"Untouchable",desc:"Finish a level without taking damage.",test:(s,t)=>!!t&&t.hits===0&&t.deaths===0},{id:"par",name:"Wildfire",desc:"Beat a level under its target time.",test:(s,t)=>!!t&&t.time<=t.par},{id:"boss1",name:"Stone Breaker",desc:"Defeat Mossback.",test:s=>Qi(s,"1-B")},{id:"boss2",name:"Tide Turner",desc:"Defeat Tidecoil.",test:s=>Qi(s,"2-B")},{id:"boss3",name:"Furnace Quencher",desc:"Defeat Cinderjack.",test:s=>Qi(s,"3-B")},{id:"boss4",name:"Emberheart",desc:"Defeat the Frost Warden and relight the final beacon.",test:s=>Qi(s,"4-B")},{id:"flawless",name:"Flawless Duel",desc:"Beat a boss without losing a life.",test:(s,t)=>!!t&&t.boss&&t.deaths===0},{id:"stars",name:"Constellation",desc:"Earn 30 stars.",test:s=>s.totalStars()>=30}];function Pc(s,t){const e=[];for(const n of Ks)!s.data.achievements[n.id]&&n.test(s,t)&&(s.data.achievements[n.id]=Date.now(),e.push(n));return e.length&&s.persist(),e}const Lc="embertail.save.v1",qr=()=>({v:1,unlocked:1,last:de[0].id,levels:{},settings:{music:.6,sfx:.8,quality:"auto",shake:!0,touch:"auto",sensitivity:1,invertX:!1},achievements:{},stats:{embers:0,kills:0,deaths:0,playtime:0}});class E0{constructor(){this.data=qr(),this.available=!0}load(){try{const t=localStorage.getItem(Lc);if(!t)return;const e=JSON.parse(t);if(!e||e.v!==1||typeof e!="object")return;const n=qr();this.data={v:1,unlocked:Math.max(1,Math.min(de.length,Number(e.unlocked)||1)),last:de.some(r=>r.id===e.last)?e.last:n.last,levels:typeof e.levels=="object"&&e.levels?e.levels:{},settings:{...n.settings,...e.settings||{}},achievements:typeof e.achievements=="object"&&e.achievements?e.achievements:{},stats:{...n.stats,...e.stats||{}}};const i=this.data.settings;i.music=Math.max(0,Math.min(1,Number(i.music)))||0,i.sfx=Math.max(0,Math.min(1,Number(i.sfx)))||0,["auto","low","medium","high"].includes(i.quality)||(i.quality="auto")}catch{this.available=!1}}persist(){try{localStorage.setItem(Lc,JSON.stringify(this.data))}catch{this.available=!1}}reset(){const t=this.data.settings;this.data=qr(),this.data.settings=t,this.persist()}record(t){return this.data.levels[t]||{done:!1,best:0,time:0,relics:[],stars:0}}isUnlocked(t){return!0}complete(t,e,n,i,r){const a=this.record(t),o=de.findIndex(h=>h.id===t),c=e>a.best;return this.data.levels[t]={done:!0,best:Math.max(a.best,e),time:a.time>0?Math.min(a.time,n):n,relics:i.map((h,d)=>h||!!a.relics[d]),stars:Math.max(a.stars,r)},this.data.unlocked=Math.max(this.data.unlocked,Math.min(de.length,o+2)),this.data.last=de[Math.min(de.length-1,o+1)].id,this.persist(),c}totalRelics(){let t=0;for(const e in this.data.levels)t+=this.data.levels[e].relics.filter(Boolean).length;return t}totalStars(){let t=0;for(const e in this.data.levels)t+=this.data.levels[e].stars;return t}}class w0{constructor(){this.map=new Map}on(t,e){const n=this.map.get(t);return n?n.push(e):this.map.set(t,[e]),this}emit(t,...e){const n=this.map.get(t);if(n)for(let i=0;i<n.length;i++)n[i](...e)}clear(){this.map.clear()}}const Un=8,ln=1e-4,Dc=.5;function T0(s,t,e,n,i,r,a,o="normal"){return{id:s,kind:o,active:!0,dynamic:!1,cvx:0,cvz:0,stamp:0,minX:t-i/2,maxX:t+i/2,minY:e-r,maxY:e,minZ:n-a/2,maxZ:n+a/2}}function A0(s,t){return{x:0,y:0,z:0,hw:s,h:t,vx:0,vy:0,vz:0,onGround:!1,ground:null,hitWall:!1,hitCeil:!1}}class C0{constructor(){this.grid=new Map,this.dynamics=[],this.all=[],this.stamp=1,this.scratch=[]}key(t,e){return(t+2048)*4096+(e+2048)}add(t,e=!1){if(t.dynamic=e,this.all.push(t),e){this.dynamics.push(t);return}const n=Math.floor(t.minX/Un),i=Math.floor(t.maxX/Un),r=Math.floor(t.minZ/Un),a=Math.floor(t.maxZ/Un);for(let o=n;o<=i;o++)for(let c=r;c<=a;c++){const h=this.key(o,c),d=this.grid.get(h);d?d.push(t):this.grid.set(h,[t])}}query(t,e,n,i){const r=this.scratch;r.length=0;const a=++this.stamp,o=Math.floor(t/Un),c=Math.floor(e/Un),h=Math.floor(n/Un),d=Math.floor(i/Un);for(let u=o;u<=c;u++)for(let l=h;l<=d;l++){const f=this.grid.get(this.key(u,l));if(f)for(let g=0;g<f.length;g++){const v=f[g];v.stamp!==a&&v.active&&(v.stamp=a,r.push(v))}}for(let u=0;u<this.dynamics.length;u++){const l=this.dynamics[u];l.active&&l.maxX>=t&&l.minX<=e&&l.maxZ>=n&&l.minZ<=i&&r.push(l)}return r}groundBelow(t,e,n){const i=this.query(t,t,n,n);let r=-1/0;for(let a=0;a<i.length;a++){const o=i[a];t>=o.minX&&t<=o.maxX&&n>=o.minZ&&n<=o.maxZ&&o.maxY<=e+.05&&o.maxY>r&&(r=o.maxY)}return r}}function Js(s,t){return s.x+s.hw>t.minX+ln&&s.x-s.hw<t.maxX-ln&&s.z+s.hw>t.minZ+ln&&s.z-s.hw<t.maxZ-ln&&s.y+s.h>t.minY+ln&&s.y<t.maxY-ln}function Qs(s,t){if(!Js(s,t))return!1;const e=s.x+s.hw-t.minX,n=t.maxX-(s.x-s.hw),i=s.z+s.hw-t.minZ,r=t.maxZ-(s.z-s.hw),a=s.y+s.h-t.minY,o=t.maxY-s.y,c=Math.min(e,n,i,r,a,o);return c===o?(s.y=t.maxY,s.vy<0&&(s.vy=0)):c===a?(s.y=t.minY-s.h,s.vy>0&&(s.vy=0)):c===e?s.x=t.minX-s.hw:c===n?s.x=t.maxX+s.hw:c===i?s.z=t.minZ-s.hw:s.z=t.maxZ+s.hw,!0}function Ic(s,t,e){const n=t.onGround,i=Math.abs(t.vx*e)+Math.abs(t.vz*e)+t.hw+.6,r=s.query(t.x-i,t.x+i,t.z-i,t.z+i).slice();t.hitWall=!1,t.hitCeil=!1;const a=t.vx*e;t.x+=a;for(let d=0;d<r.length;d++){const u=r[d];if(Js(t,u)){if(n&&u.maxY-t.y<=Dc&&t.vy<=0){t.y=u.maxY;continue}if(a>0)t.x=u.minX-t.hw;else if(a<0)t.x=u.maxX+t.hw;else{Qs(t,u);continue}t.vx=0,t.hitWall=!0}}const o=t.vz*e;t.z+=o;for(let d=0;d<r.length;d++){const u=r[d];if(Js(t,u)){if(n&&u.maxY-t.y<=Dc&&t.vy<=0){t.y=u.maxY;continue}if(o>0)t.z=u.minZ-t.hw;else if(o<0)t.z=u.maxZ+t.hw;else{Qs(t,u);continue}t.vz=0,t.hitWall=!0}}const c=t.vy*e,h=t.y;t.y+=c,t.onGround=!1,t.ground=null;for(let d=0;d<r.length;d++){const u=r[d];Js(t,u)&&(c<=0&&h>=u.maxY-.35?(t.y=u.maxY,t.vy=0,t.onGround=!0,t.ground=u):c>0&&h+t.h<=u.minY+.35?(t.y=u.minY-t.h,t.vy=0,t.hitCeil=!0):Qs(t,u))}if(!t.onGround&&c<=0&&t.vy<=0)for(let d=0;d<r.length;d++){const u=r[d];if(Math.abs(t.y-u.maxY)<=.02&&t.x+t.hw>u.minX+ln&&t.x-t.hw<u.maxX-ln&&t.z+t.hw>u.minZ+ln&&t.z-t.hw<u.maxZ-ln){t.y=u.maxY,t.vy=0,t.onGround=!0,t.ground=u;break}}}class R0{constructor(t){this.spec=t,this.yaw=Math.PI,this.phase=0,this.state="sleep",this.t=0,this.attack=null,this.atkIdx=0,this.atkCount=0,this.rings=[],this.rain=[],this.sweepOn=!1,this.sweepAng=0,this.sweepDir=1,this.sweepLen=13,this.cdx=0,this.cdz=0,this.flash=0,this.radius=1.9,this.height=3.6,this.fired=0,this.seed=1,this.lastWhip=-1,this.x=t.x,this.y=t.y,this.z=t.z,this.hp=this.maxHp=t.hp;for(let e=0;e<4;e++)this.rings.push({x:0,z:0,r:0,speed:0,max:0,active:!1});for(let e=0;e<10;e++)this.rain.push({x:0,z:0,t:0,active:!1})}get vulnerable(){return this.state==="tired"}get dangerous(){return this.state==="idle"||this.state==="telegraph"||this.state==="attack"||this.state==="phase"}get defeated(){return this.state==="dying"||this.state==="dead"}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}set(t){this.state=t,this.t=0}ring(t){const e=this.rings.find(n=>!n.active);e&&(e.x=this.x,e.z=this.z,e.r=1.5,e.speed=t,e.max=22,e.active=!0)}reset(){for(const t of this.rings)t.active=!1;for(const t of this.rain)t.active=!1;this.sweepOn=!1,this.atkCount=0,!this.defeated&&this.state!=="sleep"&&this.set("idle")}hit(t){if(this.state!=="tired")return!1;if(this.hp--,this.flash=.35,t.ev.emit("bossHit",this.x,this.y,this.z,this.hp/this.maxHp),this.hp<=0){this.set("dying");for(const e of this.rings)e.active=!1;for(const e of this.rain)e.active=!1;this.sweepOn=!1,t.ev.emit("bossDying",this.x,this.y,this.z)}else this.set("hurt");return!0}update(t,e){this.t+=t,this.flash>0&&(this.flash-=t);const n=e.player.body,i=this.spec.bounds,r=n.x-this.x,a=n.z-this.z,o=Math.hypot(r,a)||1,c=this.phase;for(const h of this.rings)h.active&&(h.r+=h.speed*t,h.r>h.max&&(h.active=!1));for(const h of this.rain)h.active&&(h.t-=t,h.t<=0&&(h.active=!1,e.ev.emit("rainHit",h.x,this.y,h.z),Math.hypot(n.x-h.x,n.z-h.z)<1.7&&n.y<this.y+3&&e.player.hurt(h.x,h.z)));switch(this.state){case"sleep":n.x>i[0]&&n.x<i[1]&&n.z>i[2]&&n.z<i[3]&&n.y>this.y-1&&(this.set("intro"),e.ev.emit("bossStart",this.spec.name));return;case"intro":this.yaw=cs(this.yaw,Math.atan2(-r,-a),5,t),this.t>2.2&&this.set("idle");return;case"idle":{if(this.yaw=cs(this.yaw,Math.atan2(-r,-a),6,t),this.spec.kind==="warden")this.t-t<=0&&this.atkCount>0&&(e.ev.emit("bossTeleport",this.x,this.y,this.z),this.x=i[0]+3+this.rand()*(i[1]-i[0]-6),this.z=i[2]+3+this.rand()*(i[3]-i[2]-6),e.ev.emit("bossTeleport",this.x,this.y,this.z));else if(o>5){const h=this.spec.speed*(1+c*.2)*t;this.x=Qe(this.x+r/o*h,i[0]+2,i[1]-2),this.z=Qe(this.z+a/o*h,i[2]+2,i[3]-2)}if(this.t>1.25-c*.25){const h=this.spec.phases[Math.min(c,this.spec.phases.length-1)];this.attack=h[this.atkIdx++%h.length],this.set("telegraph"),e.ev.emit("bossTelegraph",this.x,this.y,this.z,this.attack)}return}case"telegraph":if(this.yaw=cs(this.yaw,Math.atan2(-r,-a),8,t),this.t>.85-c*.1){if(this.fired=0,this.attack==="charge"&&(this.cdx=r/o,this.cdz=a/o),this.attack==="sweep"&&(this.sweepOn=!0,this.sweepAng=Math.atan2(r,a)+Math.PI*.6*this.sweepDir,this.sweepDir=-this.sweepDir),this.attack==="rain"){const h=4+c*2;for(let d=0;d<h;d++){const u=this.rain[d],l=this.rand()*Pe,f=d===0?0:2+this.rand()*5.5;u.x=Qe(n.x+Math.cos(l)*f,i[0]+1,i[1]-1),u.z=Qe(n.z+Math.sin(l)*f,i[2]+1,i[3]-1),u.t=1.15+d*.16,u.active=!0}e.ev.emit("rainMark")}this.set("attack"),e.ev.emit("bossAttack",this.x,this.y,this.z,this.attack)}return;case"attack":{let h=!1;switch(this.attack){case"slam":this.fired===0&&this.t>.4&&(this.fired=1,this.ring(9+c),e.ev.emit("bossSlam",this.x,this.y,this.z)),this.fired===1&&c>=1&&this.t>.95&&(this.fired=2,this.ring(11+c),e.ev.emit("bossSlam",this.x,this.y,this.z)),h=this.t>(c>=1?1.5:1);break;case"volley":{const d=1+c;if(this.fired<d&&this.t>.15+this.fired*.55){const u=3+this.fired%2,l=Math.atan2(r,a),f=10+c;for(let g=0;g<u;g++){const v=l+(g-(u-1)/2)*.3;e.shoot(this.x+Math.sin(v)*2,this.y+1.1,this.z+Math.cos(v)*2,Math.sin(v)*f,0,Math.cos(v)*f)}this.fired++,e.ev.emit("enemyShoot",this.x,this.y+1.5,this.z)}h=this.t>.5+d*.55;break}case"charge":{const d=(14+c*2)*t,u=this.x+this.cdx*d,l=this.z+this.cdz*d;this.x=Qe(u,i[0]+2,i[1]-2),this.z=Qe(l,i[2]+2,i[3]-2),(this.x!==u||this.z!==l)&&(e.ev.emit("bossSlam",this.x,this.y,this.z),h=!0),this.t>1.3&&(h=!0);break}case"rain":h=this.t>1.2;break;case"summon":if(this.fired===0&&this.t>.4){this.fired=1;const d=e.enemies.filter(u=>u.minion&&u.alive).length;for(let u=0;u<2&&d+u<3;u++){const l=this.rand()*Pe;e.spawnMinion(this.spec.kind==="warden"||this.spec.kind==="colossus"?"hopper":"frostling",Qe(this.x+Math.cos(l)*4,i[0]+1,i[1]-1),this.y,Qe(this.z+Math.sin(l)*4,i[2]+1,i[3]-1),i)}}h=this.t>.9;break;case"sweep":this.sweepAng+=(1.55+c*.25)*-this.sweepDir*t,this.t>3&&(this.sweepOn=!1,h=!0);break;default:h=!0}h&&(this.atkCount++,this.atkCount>=2+c?(this.atkCount=0,this.set("tired"),e.ev.emit("bossTired",this.x,this.y,this.z)):this.set("idle"));return}case"tired":this.t>3-c*.35&&this.set("idle");return;case"hurt":if(this.t>.9){const h=Math.min(2,Math.floor((1-this.hp/this.maxHp)*3));h>this.phase?(this.phase=h,this.atkIdx=0,this.set("phase"),this.ring(12),e.ev.emit("bossPhase",this.x,this.y,this.z,h)):this.set("idle")}return;case"phase":this.t>1.3&&this.set("idle");return;case"dying":this.t>2.2&&(this.set("dead"),e.ev.emit("bossDefeated",this.x,this.y,this.z));return}}touch(t){const e=t.player,n=e.body;if(e.dead||this.defeated||this.state==="sleep")return;const i=n.y<this.y+.75;for(const c of this.rings)if(c.active&&i){const h=Math.hypot(n.x-c.x,n.z-c.z);Math.abs(h-c.r)<.5&&e.hurt(c.x,c.z)}const r=n.x-this.x,a=n.z-this.z,o=Math.hypot(r,a);if(this.sweepOn&&i&&o>1.2&&o<this.sweepLen){const c=Math.sin(this.sweepAng),h=Math.cos(this.sweepAng),d=r*c+a*h;Math.abs(r*h-a*c)<.5&&(d>0||this.phase>=2)&&e.hurt(n.x-h,n.z+c)}if(o<this.radius+.3&&n.y<this.y+this.height)if(n.y>this.y+this.height*.6&&n.vy<0||e.slamming){const h=e.slamming;this.vulnerable?this.hit(t):t.ev.emit("clang",this.x,this.y+this.height,this.z),e.bounce(12),n.vx=r/(o||1)*7,n.vz=a/(o||1)*7,h&&t.ev.emit("slamLand",n.x,n.y,n.z)}else if(this.dangerous)e.hurt(this.x,this.z);else{const h=o||1;n.x=this.x+r/h*(this.radius+.32),n.z=this.z+a/h*(this.radius+.32)}}}const P0={frostling:{hp:1,radius:.55,height:.9,speed:1.5,chase:2.7,detect:6},spikeback:{hp:1,radius:.65,height:.8,speed:1.3,chase:0,detect:0,spiky:!0},bat:{hp:1,radius:.55,height:.7,speed:1.2,chase:9,detect:8,flying:!0},spitter:{hp:1,radius:.6,height:1.2,speed:0,chase:0,detect:15},guard:{hp:2,radius:.65,height:1.3,speed:1.3,chase:2.3,detect:6.5},charger:{hp:2,radius:.75,height:1.1,speed:1.4,chase:10,detect:8.5},hopper:{hp:1,radius:.55,height:.9,speed:3.2,chase:4,detect:7}};class Uc{constructor(t,e=t.bounds){this.bounds=e,this.yaw=0,this.state="patrol",this.t=0,this.age=Math.random()*10,this.dir=1,this.vy=0,this.air=!1,this.tx=0,this.ty=0,this.tz=0,this.flash=0,this.removed=!1,this.lastWhip=-1,this.minion=!1,this.type=t.type,this.st=P0[t.type],this.x=this.homeX=t.x,this.y=this.homeY=t.y,this.z=this.homeZ=t.z,this.hp=this.st.hp,this.axisX=e[1]-e[0]>=e[3]-e[2],this.yaw=this.axisX?-Math.PI/2:0}get alive(){return this.state!=="dying"&&!this.removed}get dangerous(){return this.state!=="stunned"&&this.state!=="dying"}blocks(t,e){if(this.type==="charger")return this.state==="attack";if(this.type==="guard"&&this.state!=="stunned"){const n=Math.atan2(-(t-this.x),-(e-this.z));return Math.abs(Pl(this.yaw,n))<1}return!1}damage(t,e,n,i){if(this.alive)if(this.hp-=t,this.flash=.25,this.hp<=0)this.state="dying",this.t=0,e.ev.emit("enemyDie",this.x,this.y,this.z,this.type);else{this.state="stunned",this.t=-.4;const r=this.x-n,a=this.z-i,o=Math.hypot(r,a)||1;this.move(r/o*1.2,a/o*1.2),e.ev.emit("enemyHit",this.x,this.y,this.z,this.type)}}move(t,e){const n=this.bounds,i=Qe(this.x+t,n[0],n[1]),r=Qe(this.z+e,n[2],n[3]),a=i!==this.x+t||r!==this.z+e;return this.x=i,this.z=r,a}face(t,e,n,i=10){t*t+e*e>1e-6&&(this.yaw=cs(this.yaw,Math.atan2(-t,-e),i,n))}set(t){this.state=t,this.t=0}patrol(t){const e=this.st.speed*this.dir*t;(this.axisX?this.move(e,0):this.move(0,e))&&(this.dir=-this.dir),this.face(this.axisX?this.dir:0,this.axisX?0:this.dir,t,6)}update(t,e){if(this.t+=t,this.age+=t,this.flash>0&&(this.flash-=t),this.state==="dying"){this.t>.45&&(this.removed=!0);return}const n=e.player.body,i=n.x-this.x,r=n.z-this.z,a=n.y-this.y,o=Math.hypot(i,r),c=this.bounds,h=!e.player.dead&&!e.player.safe&&o<this.st.detect&&Math.abs(a)<3.2&&(this.st.flying||this.type==="spitter"||n.x>c[0]-1.5&&n.x<c[1]+1.5&&n.z>c[2]-1.5&&n.z<c[3]+1.5);if(this.state==="stunned"){this.t>1.5&&this.set("patrol");return}switch(this.type){case"spikeback":this.patrol(t);break;case"frostling":case"guard":h?(this.state!=="chase"&&(this.set("chase"),e.ev.emit("enemyAlert",this.x,this.y,this.z,this.type)),this.face(i,r,t,this.type==="guard"?4.5:10),o>.7&&this.t>.7&&this.move(i/o*this.st.chase*t,r/o*this.st.chase*t)):(this.state==="chase"&&this.set("patrol"),this.patrol(t));break;case"hopper":{if(this.air)this.vy-=28*t,this.y+=this.vy*t,this.move(this.tx*t,this.tz*t),this.y<=this.homeY&&(this.y=this.homeY,this.air=!1,this.t=0,e.ev.emit("enemyLand",this.x,this.y,this.z));else if(this.t>(h?.9:1.2)){let d=this.axisX?this.dir:0,u=this.axisX?0:this.dir,l=this.st.speed;h&&o>.1?(d=i/o,u=r/o,l=this.st.chase):(this.axisX?this.dir>0?c[1]-this.x:this.x-c[0]:this.dir>0?c[3]-this.z:this.z-c[2])<1.5&&(this.dir=-this.dir,d=-d,u=-u),this.tx=d*l,this.tz=u*l,this.vy=9,this.air=!0,this.face(d,u,1,100)}break}case"charger":if(this.state==="patrol")this.patrol(t),h&&(this.set("telegraph"),e.ev.emit("enemyAlert",this.x,this.y,this.z,this.type));else if(this.state==="telegraph"){if(this.face(i,r,t,12),this.t>1){const d=o||1;this.tx=i/d,this.tz=r/d,this.set("attack"),e.ev.emit("enemyCharge",this.x,this.y,this.z)}}else this.state==="attack"&&(this.move(this.tx*this.st.chase*t,this.tz*this.st.chase*t)||this.t>1.6)&&(this.set("stunned"),this.t=0,e.ev.emit("enemyBonk",this.x,this.y,this.z));break;case"spitter":if(o>.1&&o<this.st.detect&&this.face(i,r,t,5),this.state==="patrol")h&&Math.abs(a)<6&&this.t>.6&&this.set("telegraph");else if(this.state==="telegraph"){if(this.t>.95){const d=this.x,u=this.y+.9,l=this.z,f=n.x-d,g=n.y+.5-u,v=n.z-l,m=Math.hypot(f,g,v)||1;e.shoot(d,u,l,f/m*8,g/m*8,v/m*8),e.ev.emit("enemyShoot",d,u,l),this.set("recover")}}else this.t>1.7&&this.set("patrol");break;case"bat":if(this.state==="patrol")this.x=this.homeX+Math.sin(this.age*.9)*1.4,this.z=this.homeZ+Math.cos(this.age*.7)*1.4,this.y=this.homeY+Math.sin(this.age*2.2)*.25,this.face(i,r,t,4),h&&this.t>1&&(this.set("telegraph"),e.ev.emit("enemyAlert",this.x,this.y,this.z,this.type));else if(this.state==="telegraph")this.face(i,r,t,14),this.y+=t*1.2,this.t>.85&&(this.tx=n.x,this.ty=n.y+.3,this.tz=n.z,this.set("attack"));else{const d=this.state==="recover",u=d?this.homeX:this.tx,l=d?this.homeY:this.ty,f=d?this.homeZ:this.tz,g=u-this.x,v=l-this.y,m=f-this.z,p=Math.hypot(g,v,m),M=(d?4.5:this.st.chase)*t;p<=M||this.t>2.5?(this.set(d?"patrol":"recover"),d&&(this.age=0,this.homeX=this.x,this.homeZ=this.z-1.4)):(this.x+=g/p*M,this.y+=v/p*M,this.z+=m/p*M,this.face(g,m,t,10))}break}}}const Gt=Bt.player;class L0{constructor(t){this.ev=t,this.body=A0(Gt.halfWidth,Gt.height),this.yaw=0,this.hp=Gt.maxHp,this.dead=!1,this.victory=!1,this.invuln=0,this.hurtT=0,this.jumpsLeft=2,this.coyote=0,this.buffer=0,this.dashT=0,this.dashCd=0,this.airDashUsed=!1,this.dashX=0,this.dashZ=0,this.whipT=0,this.whipCd=0,this.whipId=0,this.slamming=!1,this.slamRecover=0,this.landT=0,this.sprinting=!1,this.shield=!1,this.magnetT=0,this.swiftT=0,this.anim="idle",this.animT=0,this.speed=0,this.stepDist=0,this.cutDone=!1,this.hang=null,this.hangNX=0,this.hangNZ=0,this.hangOX=0,this.hangOZ=0,this.hangT=0,this.climbT=0,this.grabCd=0,this.grace=0,this.airT=0}get safe(){return this.hang!==null||this.climbT>0}place(t,e,n,i){const r=this.body;r.x=t,r.y=e,r.z=n,r.vx=r.vy=r.vz=0,r.onGround=!1,r.ground=null,this.yaw=i,this.dashT=0,this.whipT=0,this.slamming=!1,this.hurtT=0,this.jumpsLeft=2,this.hang=null,this.climbT=0,this.airT=0}hurt(t,e,n=!1){if(this.dead||this.victory||!n&&(this.invuln>0||this.dashT>0||this.grace>0||this.safe))return!1;this.hang=null,this.climbT=0;const i=this.body;let r=i.x-t,a=i.z-e;const o=Math.hypot(r,a)||1;return r/=o,a/=o,this.invuln=Gt.invuln,this.slamming=!1,this.dashT=0,this.whipT=0,this.shield?(this.shield=!1,i.vx=r*6,i.vz=a*6,i.vy=6,this.ev.emit("shieldBreak",i.x,i.y,i.z),!1):(this.hp--,i.vx=r*8.5,i.vz=a*8.5,i.vy=7.5,i.onGround=!1,this.hurtT=Gt.hurtStun,this.ev.emit("playerHurt",i.x,i.y,i.z,this.hp),this.hp<=0&&this.kill(),!0)}kill(){this.dead||(this.dead=!0,this.hp=0,this.setAnim("dead"),this.ev.emit("playerDied",this.body.x,this.body.y,this.body.z))}bounce(t){this.body.vy=t,this.body.onGround=!1,this.jumpsLeft=1,this.airDashUsed=!1,this.slamming=!1,this.cutDone=!0}setAnim(t){this.anim!==t&&(this.anim=t,this.animT=0)}update(t,e,n){const i=this.body;if(this.animT+=t,this.invuln>0&&(this.invuln-=t),this.dashCd>0&&(this.dashCd-=t),this.whipCd>0&&(this.whipCd-=t),this.magnetT>0&&(this.magnetT-=t),this.swiftT>0&&(this.swiftT-=t),this.landT>0&&(this.landT-=t),this.slamRecover>0&&(this.slamRecover-=t),this.grace>0&&(this.grace-=t),this.grabCd>0&&(this.grabCd-=t),this.dead||this.victory){i.vx=Mi(i.vx,0,30*t),i.vz=Mi(i.vz,0,30*t),i.vy=Math.max(i.vy-Gt.gravity*t,Gt.terminal),Ic(n,i,t),this.setAnim(this.dead?"dead":"victory");return}if(this.hang&&this.updateLedge(t,e))return;const r=i.onGround;r?this.airT=0:this.airT+=t;const a=this.hurtT<=0&&this.slamRecover<=0;this.hurtT>0&&(this.hurtT-=t),i.onGround?(this.coyote=Gt.coyote,this.jumpsLeft=2,this.airDashUsed=!1):this.coyote-=t,e.jump?this.buffer=Gt.jumpBuffer:this.buffer-=t;let o=a?e.mx:0,c=a?e.mz:0;const h=Math.hypot(o,c);h>1&&(o/=h,c/=h),this.sprinting=e.sprint&&h>.2;const d=(this.sprinting?Gt.sprint:Gt.walk)*(this.swiftT>0?Bt.power.swiftMul:1),l=(i.onGround&&i.ground?.kind==="ice"?Gt.accelIce:i.onGround?Gt.accelGround:Gt.accelAir)*t;if(this.dashT>0?(this.dashT-=t,i.vx=this.dashX*Gt.dashSpeed,i.vz=this.dashZ*Gt.dashSpeed,i.vy=0,this.dashT<=0&&(i.vx*=.55,i.vz*=.55)):this.hurtT<=0&&(this.slamming?(i.vx=Mi(i.vx,0,60*t),i.vz=Mi(i.vz,0,60*t)):(i.vx=Mi(i.vx,o*d,l),i.vz=Mi(i.vz,c*d,l))),h>.1&&this.dashT<=0&&(this.yaw=cs(this.yaw,Math.atan2(-o,-c),16,t)),a&&e.dash&&this.dashCd<=0&&this.dashT<=0&&!this.slamming&&(i.onGround||!this.airDashUsed)){if(h>.2){this.dashX=o/(h>1?1:h),this.dashZ=c/(h>1?1:h);const g=Math.hypot(this.dashX,this.dashZ);this.dashX/=g,this.dashZ/=g,this.yaw=Math.atan2(-this.dashX,-this.dashZ)}else this.dashX=-Math.sin(this.yaw),this.dashZ=-Math.cos(this.yaw);this.dashT=Gt.dashTime,this.dashCd=Gt.dashCooldown,i.onGround||(this.airDashUsed=!0),this.ev.emit("dash",i.x,i.y,i.z)}a&&this.buffer>0&&!this.slamming&&(this.coyote>0?(i.vy=Gt.jump,this.jumpsLeft=1,this.coyote=0,this.buffer=0,this.cutDone=!1,this.dashT=0,i.onGround=!1,this.ev.emit("jump",i.x,i.y,i.z,1)):this.jumpsLeft>0&&!r&&(i.vy=Gt.doubleJump,this.jumpsLeft=0,this.buffer=0,this.cutDone=!1,this.dashT=0,this.ev.emit("jump",i.x,i.y,i.z,2))),!e.jumpHeld&&!this.cutDone&&i.vy>Gt.jumpCut&&!i.onGround&&(i.vy=Gt.jumpCut,this.cutDone=!0),a&&e.slam&&!i.onGround&&!this.slamming&&this.dashT<=0&&(this.slamming=!0,i.vy=Gt.slamSpeed,i.vx=0,i.vz=0,this.ev.emit("slamStart",i.x,i.y,i.z)),a&&e.whip&&this.whipCd<=0&&!this.slamming&&(this.whipT=Gt.whipTime,this.whipCd=Gt.whipCooldown,this.whipId++,this.ev.emit("whip",i.x,i.y,i.z)),this.whipT>0&&(this.whipT-=t),this.dashT<=0&&(i.vy=Math.max(i.vy-Gt.gravity*t,this.slamming?Gt.slamSpeed:Gt.terminal));const f=i.vy;if(i.onGround&&i.ground?.kind==="conveyor"&&(i.x+=i.ground.cvx*t,i.z+=i.ground.cvz*t),Ic(n,i,t),i.onGround&&!r&&(this.slamming?(this.slamming=!1,this.slamRecover=.22,this.ev.emit("slamLand",i.x,i.y,i.z)):f<-6&&(this.landT=.16,this.ev.emit("land",i.x,i.y,i.z,f)),this.airT>.3&&(this.grace=Math.max(this.grace,Gt.landGrace)),i.ground?.kind==="bounce"&&(this.bounce(Gt.bouncePad),this.ev.emit("bouncePad",i.x,i.y,i.z))),!i.onGround&&a&&i.vy<-.5&&this.grabCd<=0&&this.dashT<=0&&!this.slamming&&this.tryGrab(n,o,c),this.hang){this.setAnim("hang");return}this.speed=Math.hypot(i.vx,i.vz),i.onGround&&this.speed>1&&(this.stepDist+=this.speed*t,this.stepDist>(this.sprinting?2.3:1.9)&&(this.stepDist=0,this.ev.emit("step",i.x,i.y,i.z,i.ground?.kind??"normal"))),this.hurtT>0?this.setAnim("hurt"):this.slamming||this.slamRecover>0?this.setAnim("slam"):this.dashT>0?this.setAnim("dash"):this.whipT>0?this.setAnim("whip"):i.onGround?this.landT>0?this.setAnim("land"):this.speed>8.4?this.setAnim("run"):this.speed>.6?this.setAnim("walk"):this.setAnim("idle"):this.setAnim(i.vy>0?"jump":"fall")}tryGrab(t,e,n){const i=this.body,r=i.hw,a=.16;let o=null,c=0,h=0;for(const f of t.query(i.x-r-.2,i.x+r+.2,i.z-r-.2,i.z+r+.2)){if(f.kind==="bounce"||f.maxY<i.y+.45||f.maxY>i.y+i.h+.3)continue;let g=0,v=0;i.z>f.minZ&&i.z<f.maxZ&&(Math.abs(i.x+r-f.minX)<a?g=-1:Math.abs(i.x-r-f.maxX)<a&&(g=1)),!g&&i.x>f.minX&&i.x<f.maxX&&(Math.abs(i.z+r-f.minZ)<a?v=-1:Math.abs(i.z-r-f.maxZ)<a&&(v=1)),!(!g&&!v)&&(-(e*g+n*v)<.2&&-(i.vx*g+i.vz*v)<.5&&!i.hitWall||(!o||f.maxY>o.maxY)&&(o=f,c=g,h=v))}if(!o)return;const d=i.x-c*(r+.45),u=i.z-h*(r+.45),l=o.maxY;for(const f of t.query(d-r,d+r,u-r,u+r))if(f!==o&&f.maxX>d-r&&f.minX<d+r&&f.maxZ>u-r&&f.minZ<u+r&&f.maxY>l+.05&&f.minY<l+i.h)return;this.hang=o,this.hangNX=c,this.hangNZ=h,this.hangT=0,this.climbT=0,c?i.x=c<0?o.minX-r:o.maxX+r:i.z=h<0?o.minZ-r:o.maxZ+r,this.hangOX=i.x-o.minX,this.hangOZ=i.z-o.minZ,i.y=l-Gt.hangDrop,i.vx=i.vy=i.vz=0,i.onGround=!1,i.ground=null,this.yaw=Math.atan2(c,h),this.jumpsLeft=1,this.airDashUsed=!1,this.whipT=0,this.ev.emit("grab",i.x,l,i.z)}updateLedge(t,e){const n=this.body,i=this.hang,r=this.hangNX,a=this.hangNZ;if(!i.active)return this.hang=null,this.climbT=0,this.grabCd=.3,!1;const o=i.minX+this.hangOX,c=i.minZ+this.hangOZ;if(n.vx=n.vy=n.vz=0,n.onGround=!1,this.climbT>0){this.climbT-=t;const d=1-Math.max(0,this.climbT)/Gt.climbTime,u=Math.min(1,d/.6),l=Math.max(0,(d-.6)/.4);return n.y=i.maxY-Gt.hangDrop*(1-u)+.02*u,n.x=o-r*(n.hw+.45)*l,n.z=c-a*(n.hw+.45)*l,this.setAnim("climb"),this.climbT<=0&&(this.hang=null,this.grace=Gt.landGrace,this.jumpsLeft=2,this.airT=0),!0}this.hangT+=t,n.x=o,n.z=c,n.y=i.maxY-Gt.hangDrop,this.setAnim("hang");const h=-(e.mx*r+e.mz*a);if(e.jump||e.jumpHeld||h>.5)this.climbT=Gt.climbTime,this.ev.emit("climb",n.x,i.maxY,n.z);else if((h<-.5||e.slam)&&this.hangT>.12)return this.hang=null,this.grabCd=.45,!1;return!0}}class D0{constructor(t){this.data=t,this.ev=new w0,this.phys=new C0,this.movers=[],this.crumbles=[],this.hazards=[],this.winds=[],this.pickups=[],this.checkpoints=[],this.enemies=[],this.projectiles=[],this.boss=null,this.time=0,this.lives=Bt.player.lives,this.score=0,this.embers=0,this.kills=0,this.deaths=0,this.hits=0,this.totalEmbers=0,this.finished=!1,this.over=!1,this.deadT=0,this.windOn=!0,this.player=new L0(this.ev),this.relics=new Array(t.relicCount).fill(!1);let e=1;for(const n of t.solids){const i=T0(e++,n.x,n.y,n.z,n.sx,n.sy,n.sz,n.kind);n.conveyor&&(i.cvx=n.conveyor.vx,i.cvz=n.conveyor.vz);const r=!!n.mover||n.kind==="crumble";this.phys.add(i,r),n.mover&&this.movers.push({solid:i,spec:n,bx:n.x,by:n.y,bz:n.z,dx:0,dy:0,dz:0}),n.kind==="crumble"&&this.crumbles.push({solid:i,t:0,state:0,shake:0})}for(const n of t.hazards)this.hazards.push({spec:n,x:"x"in n?n.x:0,y:n.y,z:"z"in n?n.z:0,on:n.type!=="fire",warn:!1,k:0});this.winds=t.winds;for(const n of t.pickups)this.pickups.push({spec:n,x:n.x,y:n.y,z:n.z,taken:!1}),n.type==="ember"&&this.totalEmbers++;for(const n of t.checkpoints)this.checkpoints.push({spec:n,lit:!1});for(const n of t.enemies)this.enemies.push(new Uc(n));for(let n=0;n<48;n++)this.projectiles.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,active:!1});t.boss&&(this.boss=new R0(t.boss)),this.goalOpen=!t.boss,this.respawnAt=t.spawn,this.player.place(t.spawn.x,t.spawn.y,t.spawn.z,t.spawn.yaw),this.updateMovers(0)}shoot(t,e,n,i,r,a){const o=this.projectiles.find(c=>!c.active);o&&(o.x=t,o.y=e,o.z=n,o.vx=i,o.vy=r,o.vz=a,o.life=3.2,o.active=!0)}spawnMinion(t,e,n,i,r){const a=new Uc({type:t,x:e,y:n,z:i,bounds:r});a.minion=!0,this.enemies.push(a),this.ev.emit("enemySpawn",a)}addScore(t){this.score+=t}updateMovers(t){const e=this.player.body;for(const n of this.movers){const i=n.spec.mover,r=.5-.5*Math.cos(Pe*(this.time/i.period+i.phase)),a=n.bx+i.dx*r,o=n.by+i.dy*r,c=n.bz+i.dz*r,h=n.solid,d=(h.minX+h.maxX)/2,u=(h.minZ+h.maxZ)/2;n.dx=a-d,n.dy=o-h.maxY,n.dz=c-u,h.minX+=n.dx,h.maxX+=n.dx,h.minZ+=n.dz,h.maxZ+=n.dz,h.minY+=n.dy,h.maxY+=n.dy,t>0&&(e.ground===h?(e.x+=n.dx,e.z+=n.dz,e.y=h.maxY):Qs(e,h))}}updateCrumbles(t){const e=this.player.body.ground;for(const n of this.crumbles)n.state===0?e===n.solid&&(n.state=1,n.t=0,this.ev.emit("crumbleStart",n)):n.state===1?(n.t+=t,n.shake=n.t,n.t>.65&&(n.state=2,n.t=0,n.solid.active=!1,this.ev.emit("crumbleFall",n))):(n.t+=t,n.t>3.6&&(n.state=0,n.t=0,n.shake=0,n.solid.active=!0,this.ev.emit("crumbleBack",n)))}respawn(){const t=this.respawnAt,e=this.player;e.place(t.x,t.y+.05,t.z,t.yaw),e.invuln=2;for(const n of this.projectiles)n.active=!1;this.boss?.reset(),this.ev.emit("respawn",t.x,t.y,t.z,t.yaw)}collect(t){const e=this.player,n=Bt.score,i=t.spec;if(!(i.type==="heart"&&e.hp>=Bt.player.maxHp)){switch(t.taken=!0,i.type){case"ember":this.embers++,this.addScore(n.ember);break;case"relic":this.relics[i.index]=!0,this.addScore(n.relic);break;case"heart":e.hp++;break;case"power":i.power==="shield"?e.shield=!0:i.power==="magnet"?e.magnetT=Bt.power.magnet:e.swiftT=Bt.power.swift;break}this.ev.emit("pickup",t,t.x,t.y,t.z)}}breakCrystal(t){t.taken=!0,this.embers+=5,this.addScore(Bt.score.crystal+5*Bt.score.ember),this.ev.emit("crystalBreak",t,t.x,t.y,t.z)}step(t,e){if(this.over||this.finished){this.time+=0,this.player.update(t,e,this.phys);return}this.time+=t;const n=this.player,i=n.body;this.updateMovers(t),this.updateCrumbles(t);for(const u of this.winds)if((u.period<=0||this.time%u.period<u.period*.6)&&i.x>u.minX&&i.x<u.maxX&&i.y>u.minY&&i.y<u.maxY&&i.z>u.minZ&&i.z<u.maxZ&&!n.dead){const f=i.onGround?.35:1;i.x+=u.fx*f*t,i.z+=u.fz*f*t,u.fy>0&&!n.slamming&&(i.vy=Math.min(i.vy+(u.fy+Bt.player.gravity)*t,9.5))}const r=n.slamming;n.update(t,e,this.phys);const a=r&&!n.slamming&&i.onGround;if(n.dead){if(this.deadT+=t,this.deadT>1.7){if(this.deadT=0,this.deaths++,this.lives--,this.lives<0){this.over=!0,this.ev.emit("gameOver");return}n.dead=!1,n.hp=Bt.player.maxHp,n.anim="idle",this.respawn()}}else i.y<this.data.killY&&(this.ev.emit("fell",i.x,i.y,i.z),n.hp--,this.hits++,n.hp<=0?(n.kill(),i.vx=i.vz=0):(this.respawn(),this.ev.emit("playerHurt",i.x,i.y,i.z,n.hp)));for(const u of this.hazards){const l=u.spec;if(l.type==="spikes")!n.dead&&i.x+i.hw>l.minX&&i.x-i.hw<l.maxX&&i.z+i.hw>l.minZ&&i.z-i.hw<l.maxZ&&i.y<l.y+.45&&i.y>l.y-.3&&n.hurt(i.x-i.vx,i.z-i.vz)&&(this.hits++,i.vy=9);else if(l.type==="fire"){const f=((this.time/l.period+l.phase)%1+1)%1;u.on=f>.55,u.warn=f>.38&&!u.on,u.k=u.on?Math.min(1,(f-.55)*12):0,u.on&&!n.dead&&Math.hypot(i.x-l.x,i.z-l.z)<.85&&i.y<l.y+3&&i.y+i.h>l.y&&n.hurt(l.x,l.z)&&this.hits++}else if(l.type==="saw"){const f=.5-.5*Math.cos(Pe*(this.time/l.period+l.phase));u.x=l.x+l.dx*f,u.z=l.z+l.dz*f,u.k=this.time,!n.dead&&Math.hypot(i.x-u.x,i.z-u.z)<1.05&&i.y<l.y+1.3&&i.y+i.h>l.y-.2&&n.hurt(u.x,u.z)&&this.hits++}else{const f=((this.time/l.period+l.phase)%1+1)%1,g=u.k;u.warn=f>.42&&f<.55,u.k=f<.55?0:f<.6?(f-.55)/.05:f<.78?1:1-(f-.78)/.22,g<1&&u.k>=1&&this.ev.emit("crusherHit",l.x,l.y,l.z);const v=l.y+(1-u.k)*3.6;!n.dead&&i.x+i.hw>l.x-l.sx/2&&i.x-i.hw<l.x+l.sx/2&&i.z+i.hw>l.z-l.sz/2&&i.z-i.hw<l.z+l.sz/2&&i.y+i.h>v&&i.y<v+2.5&&f>=.55&&f<.78&&n.hurt(i.x-i.vx,i.z-i.vz)&&this.hits++}}const o=n.whipT>0;for(const u of this.pickups){if(u.taken)continue;const l=i.x-u.x,f=i.y+.6-u.y,g=i.z-u.z,v=l*l+f*f+g*g;if(u.spec.type==="crystal"){const m=Math.hypot(l,g);if(o&&m<Bt.player.whipRadius+.3&&Math.abs(f)<1.8||a&&m<Bt.player.slamRadius)this.breakCrystal(u);else if(m<.95&&f>-1.4&&f<.9&&!n.dead){const p=m||1;i.x=u.x+l/p*.95,i.z=u.z+g/p*.95}continue}if(!n.dead){if(u.spec.type==="ember"&&n.magnetT>0&&v<Bt.power.magnetRadius**2){const m=Math.sqrt(v)||1,p=16*t;u.x+=l/m*p,u.y+=f/m*p,u.z+=g/m*p}v<1.15&&this.collect(u)}}for(const u of this.checkpoints)!u.lit&&Math.hypot(i.x-u.spec.x,i.z-u.spec.z)<2&&Math.abs(i.y-u.spec.y)<2.5&&!n.dead&&(u.lit=!0,this.respawnAt=u.spec,n.hp<Bt.player.maxHp&&n.hp++,this.ev.emit("checkpoint",u,u.spec.x,u.spec.y,u.spec.z));const c=this.data.goal;this.goalOpen&&!n.dead&&Math.hypot(i.x-c.x,i.z-c.z)<1.9&&Math.abs(i.y-c.y)<3&&(this.finished=!0,n.victory=!0,this.ev.emit("goal",c.x,c.y,c.z));const h=Bt.activeRange*Bt.activeRange,d=Bt.player;for(let u=this.enemies.length-1;u>=0;u--){const l=this.enemies[u];if(l.removed){this.enemies.splice(u,1),this.ev.emit("enemyRemoved",l);continue}const f=i.x-l.x,g=i.z-l.z;if(f*f+g*g>h||(l.update(t,this),!l.alive))continue;const v=Math.hypot(f,g),m=i.y-l.y;if(o&&l.lastWhip!==n.whipId&&v<d.whipRadius+l.st.radius*.5&&m>-1.6&&m<l.st.height+.8){if(l.lastWhip=n.whipId,l.blocks(i.x,i.z)){this.ev.emit("clang",l.x,l.y+.8,l.z);const M=v||1;i.vx=f/M*7,i.vz=g/M*7}else this.hitEnemy(l,1);continue}if(a&&v<d.slamRadius&&Math.abs(m)<1.5){this.hitEnemy(l,2);continue}if(n.dead||v>l.st.radius+i.hw||m>l.st.height||m<-i.h)continue;(n.slamming||i.vy<-1&&m>l.st.height*.45)&&!l.st.spiky?(this.hitEnemy(l,n.slamming?2:1),n.bounce(e.jumpHeld?13:d.bounceStomp),this.ev.emit("stomp",l.x,l.y+l.st.height,l.z)):l.dangerous&&n.hurt(l.x,l.z)&&this.hits++}if(this.boss){const u=this.boss;if(u.update(t,this),!u.defeated&&u.state!=="sleep"){const l=i.x-u.x,f=i.z-u.z,g=Math.hypot(l,f);if(o&&u.lastWhip!==n.whipId&&g<d.whipRadius+u.radius&&i.y<u.y+u.height){if(u.lastWhip=n.whipId,!u.hit(this)){this.ev.emit("clang",u.x,u.y+1.5,u.z);const m=g||1;i.vx=l/m*9,i.vz=f/m*9}}else a&&g<d.slamRadius+u.radius&&u.vulnerable&&u.hit(this);const v=n.hp;u.touch(this),n.hp<v&&this.hits++}if(u.state==="dead"&&!this.goalOpen){this.goalOpen=!0,this.addScore(Bt.score.boss);for(const l of this.enemies)l.alive&&l.damage(9,this,l.x,l.z)}}for(const u of this.projectiles){if(!u.active)continue;u.x+=u.vx*t,u.y+=u.vy*t,u.z+=u.vz*t,u.life-=t;const l=i.x-u.x,f=i.y+.55-u.y,g=i.z-u.z,v=Math.hypot(l,f,g);u.life<=0?u.active=!1:o&&v<d.whipRadius?(u.active=!1,this.ev.emit("deflect",u.x,u.y,u.z),this.addScore(20)):v<.75&&!n.dead&&(u.active=!1,n.hurt(u.x-u.vx,u.z-u.vz)&&this.hits++)}}hitEnemy(t,e){const n=this.player.body;t.damage(e,this,n.x,n.z),t.alive||(this.kills++,this.addScore(Bt.score.enemy))}}const Nc=()=>({mx:0,mz:0,jump:!1,jumpHeld:!1,sprint:!1,whip:!1,dash:!1,slam:!1}),bt=s=>document.getElementById(s),I0=["loading","menu","levels","achievements","settings","how","pause","complete","gameover","confirm","fatal"],ls=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;class U0{constructor(t,e,n){this.act=t,this.save=e,this.input=n,this.stack=[],this.current="loading",this.hintT=0,this.bannerT=0,this.cache={},this.confirmCb=null;const i=(o,c,h="ui")=>bt(o).addEventListener("click",()=>{t.sound(h),c()});i("btnContinue",()=>t.continueGame()),i("btnPlay",()=>{this.save.data.unlocked>1||Object.keys(this.save.data.levels).length?this.confirm("Start a new game?","You will begin again from the first level. Your records, relics and achievements are kept.",()=>t.newGame()):t.newGame()}),i("btnLevels",()=>this.open("levels")),i("btnAch",()=>this.open("achievements")),i("btnSettings",()=>this.open("settings")),i("btnHow",()=>this.open("how")),i("btnResume",()=>t.resume()),i("btnRestart",()=>t.restart()),i("btnPauseSettings",()=>this.open("settings")),i("btnPauseHow",()=>this.open("how")),i("btnQuit",()=>t.quit(),"uiBack"),i("btnNext",()=>t.next()),i("btnReplay",()=>t.restart()),i("btnCompleteMenu",()=>t.quit(),"uiBack"),i("btnRetry",()=>t.restart()),i("btnOverMenu",()=>t.quit(),"uiBack"),i("pauseBtn",()=>t.pause()),i("btnFullscreen",()=>{const o=document,c=document.documentElement;o.fullscreenElement||o.webkitFullscreenElement?(o.exitFullscreen||o.webkitExitFullscreen)?.call(o):(c.requestFullscreen||c.webkitRequestFullscreen)?.call(c)}),i("btnReset",()=>this.confirm("Reset all progress?","This erases unlocked levels, high scores, relics and achievements. Settings are kept. This cannot be undone.",()=>{t.resetProgress(),this.toast("Progress reset")})),i("confirmYes",()=>{const o=this.confirmCb;this.back(),o?.()}),i("confirmNo",()=>this.back(),"uiBack"),document.querySelectorAll("[data-back]").forEach(o=>o.addEventListener("click",()=>{t.sound("uiBack"),this.back()}));const r=this.save.data.settings,a=(o,c,h)=>{const d=bt(o),u=c();typeof u=="boolean"?d.checked=u:d.value=u,d.addEventListener("input",()=>{h(d),this.save.persist(),t.settingsChanged()}),d.addEventListener("change",()=>t.sound("ui"))};a("setMusic",()=>String(Math.round(r.music*100)),o=>r.music=+o.value/100),a("setSfx",()=>String(Math.round(r.sfx*100)),o=>r.sfx=+o.value/100),a("setQuality",()=>r.quality,o=>r.quality=o.value),a("setSens",()=>String(Math.round(r.sensitivity*100)),o=>r.sensitivity=+o.value/100),a("setInvert",()=>r.invertX,o=>r.invertX=o.checked),a("setShake",()=>r.shake,o=>r.shake=o.checked),a("setTouch",()=>r.touch,o=>r.touch=o.value),bt("saveNote").textContent=this.save.available?"Progress saves automatically on this device.":"This browser is blocking storage, so progress cannot be saved.",this.initTouch(),n.onNav=o=>this.nav(o),window.addEventListener("keydown",o=>{o.code==="Escape"&&this.stack.length&&(t.sound("uiBack"),this.back(),o.stopImmediatePropagation())},!0)}show(t){this.stack.length=0,this.set(t)}set(t){for(const n of I0)bt(n).classList.toggle("hidden",n!==t);this.current=t||"",t==="menu"&&this.refreshMenu(),t==="levels"&&this.renderLevels(),t==="achievements"&&this.renderAchievements();const e=t&&bt(t).querySelector(".btn.primary:not(.hidden), .btn");e&&this.input.device==="gamepad"&&e.focus()}open(t){this.stack.push(this.current),this.set(t)}back(){const t=this.stack.pop();t!==void 0&&this.set(t||null)}get screen(){return this.current}confirm(t,e,n){bt("confirmTitle").textContent=t,bt("confirmText").textContent=e,this.confirmCb=n,this.open("confirm")}fatal(t){bt("fatalText").textContent=t,this.show("fatal")}loading(t,e){bt("loadFill").style.width=Math.round(t*100)+"%",e&&(bt("loadMsg").textContent=e)}fade(t){return bt("fade").classList.toggle("on",t),new Promise(e=>setTimeout(e,t?360:0))}nav(t){if(!this.current)return;const n=[...bt(this.current).querySelectorAll("button:not([disabled]), input, select")].filter(r=>r.offsetParent!==null);if(!n.length)return;const i=n.indexOf(document.activeElement);t==="ok"?i>=0?n[i].click():n[0].focus():t==="back"?this.stack.length?this.back():this.current==="pause"&&this.act.resume():n[(i+(t==="down"?1:-1)+n.length)%n.length]?.focus()}refreshMenu(){const t=this.save.data,e=t.unlocked>1||Object.keys(t.levels).length>0;bt("btnContinue").classList.toggle("hidden",!e),bt("btnPlay").classList.toggle("primary",!e);const n=de.find(r=>r.id===t.last);e&&n&&(bt("btnContinue").textContent=`Continue  ·  ${n.id} ${n.name}`);const i=Object.values(t.levels).filter(r=>r.done).length;bt("menuStats").textContent=e?`${i}/${de.length} levels · ${this.save.totalStars()}/${de.length*3} stars · ${this.save.totalRelics()} relics · ${Object.keys(t.achievements).length}/${Ks.length} achievements`:"An original game. Keyboard, touch and controller supported."}renderLevels(){const t=bt("levelGrid");t.innerHTML="",Gc.forEach((e,n)=>{const i=document.createElement("div");i.className="world",i.innerHTML=`<h3>World ${n+1} · ${e}</h3>`,de.forEach((r,a)=>{if(r.world!==n+1)return;const o=this.save.record(r.id),c=this.save.isUnlocked(a),h=document.createElement("button");h.className="btn lvl"+(c?"":" locked")+(r.boss?" boss":""),h.disabled=!c;const d="★".repeat(o.stars)+"☆".repeat(3-o.stars),u=c?o.done?`Best ${o.best.toLocaleString()} · ${ls(o.time)}${r.boss?"":` · Relics ${o.relics.filter(Boolean).length}/3`}`:"Not finished yet":"Locked — finish the previous level";h.innerHTML=`<span>${r.boss?"BOSS":r.id} · ${r.name}</span><span class="st">${c?d:"🔒"}</span><small>${u}</small>`,h.addEventListener("click",()=>{this.act.sound("ui"),this.act.play(r.id)}),i.appendChild(h)}),t.appendChild(i)})}renderAchievements(){const t=this.save.data.achievements,e=bt("achGrid");e.innerHTML="";for(const n of Ks){const i=document.createElement("div");i.className="ach"+(t[n.id]?" got":""),i.innerHTML=`<b>${t[n.id]?"🏆 ":""}${n.name}</b><span>${n.desc}</span>`,e.appendChild(i)}bt("achCount").textContent=`${Object.keys(t).length}/${Ks.length}`}results(t){bt("completeTitle").textContent=t.title,bt("results").innerHTML=t.rows.map(([n,i])=>`<tr><td>${n}</td><td>${i}</td></tr>`).join("")+`<tr class="total"><td>Total${t.newBest?" — new best!":""}</td><td>${t.total.toLocaleString()}</td></tr>`,bt("completeNote").textContent=t.note,bt("btnNext").classList.toggle("hidden",!t.hasNext);const e=[...bt("stars").children];e.forEach(n=>n.classList.remove("on")),this.show("complete"),e.forEach((n,i)=>{i<t.stars&&setTimeout(()=>{n.classList.add("on"),this.act.sound("star")},350+i*380)})}hud(t){bt("hud").classList.toggle("hidden",!t),t||bt("bossBar").classList.add("hidden"),this.cache={}}put(t,e){this.cache[t]!==e&&(this.cache[t]=e,bt(t).textContent=String(e))}banner(t,e,n,i){bt("bannerWorld").textContent=t.toUpperCase(),bt("bannerName").textContent=e,bt("bannerSub").textContent=n,bt("banner").classList.remove("hidden"),this.bannerT=2.6,bt("hint").textContent=i,bt("hint").classList.toggle("hidden",!i),this.hintT=9}boss(t,e=1){bt("bossBar").classList.toggle("hidden",t===null),t&&(bt("bossName").textContent=t),bt("bossFill").style.width=Math.max(0,e*100)+"%"}updateHud(t,e,n){const i=t.player;this.put("livesN",Math.max(0,t.lives)),this.put("embersN",t.embers),this.put("embersT","/"+t.totalEmbers),this.put("scoreN",t.score.toLocaleString()),this.put("timeN",ls(t.time));const r=i.hp+"|"+Bt.player.maxHp;this.cache.hearts!==r&&(this.cache.hearts=r,bt("hearts").innerHTML=Array.from({length:Bt.player.maxHp},(c,h)=>`<i class="${h<i.hp?"":"off"}"></i>`).join(""));const a=t.relics.join();this.cache.relics!==a&&(this.cache.relics=a,bt("relicSlots").innerHTML=t.relics.map(c=>`<i class="${c?"on":""}"></i>`).join(""),bt("relicSlots").classList.toggle("hidden",t.relics.length===0)),bt("pwShield").classList.toggle("hidden",!i.shield);const o=(c,h,d)=>{const u=bt(c);u.classList.toggle("hidden",h<=0),h>0&&u.querySelector("i").style.setProperty("--p",Math.round(h/d*100)+"%")};o("pwMagnet",i.magnetT,Bt.power.magnet),o("pwSwift",i.swiftT,Bt.power.swift),bt("progressFill").style.width=Math.round(n*100)+"%",this.bannerT>0&&(this.bannerT-=e)<=0&&bt("banner").classList.add("hidden"),this.hintT>0&&(this.hintT-=e)<=0&&bt("hint").classList.add("hidden")}toast(t){const e=document.createElement("div");e.className="toast",e.innerHTML=t,bt("toasts").appendChild(e),setTimeout(()=>e.remove(),3500)}touch(t){bt("touch").classList.toggle("hidden",!t),bt("rotate").classList.toggle("hidden",!(t&&window.innerHeight>window.innerWidth))}initTouch(){const t=bt("stick"),e=bt("knob"),n=this.input;let i=null;const r=d=>{const u=t.getBoundingClientRect(),l=u.width/2;let f=(d.clientX-u.left-l)/l,g=(d.clientY-u.top-l)/l;const v=Math.hypot(f,g);v>1&&(f/=v,g/=v),e.style.transform=`translate(${f*l*.6}px, ${g*l*.6}px)`,n.touchStick(f,-g),n.touchPress("sprint",Math.hypot(f,g)>.93)};t.addEventListener("touchstart",d=>{d.preventDefault();const u=d.changedTouches[0];i=u.identifier,r(u)},{passive:!1}),t.addEventListener("touchmove",d=>{d.preventDefault();for(const u of d.changedTouches)u.identifier===i&&r(u)},{passive:!1});const a=d=>{for(const u of d.changedTouches)u.identifier===i&&(i=null,e.style.transform="",n.touchStick(0,0),n.touchPress("sprint",!1))};t.addEventListener("touchend",a),t.addEventListener("touchcancel",a);for(const[d,u]of[["tJump","jump"],["tWhip","whip"],["tDash","dash"],["tSlam","slam"]]){const l=bt(d);l.addEventListener("touchstart",g=>{g.preventDefault(),l.classList.add("on"),n.touchPress(u,!0)},{passive:!1});const f=g=>{g.preventDefault(),l.classList.remove("on"),n.touchPress(u,!1)};l.addEventListener("touchend",f),l.addEventListener("touchcancel",f)}const o=bt("game"),c=new Map;o.addEventListener("touchstart",d=>{d.preventDefault();for(const u of d.changedTouches)c.set(u.identifier,[u.clientX,u.clientY])},{passive:!1}),o.addEventListener("touchmove",d=>{d.preventDefault();for(const u of d.changedTouches){const l=c.get(u.identifier);l&&(n.touchLook(u.clientX-l[0],u.clientY-l[1]),l[0]=u.clientX,l[1]=u.clientY)}},{passive:!1});const h=d=>{for(const u of d.changedTouches)c.delete(u.identifier)};o.addEventListener("touchend",h),o.addEventListener("touchcancel",h),window.addEventListener("resize",()=>{bt("touch").classList.contains("hidden")||this.touch(!0)})}}class N0{constructor(){this.yaw=0,this.pitch=Bt.camera.pitch,this.dist=Bt.camera.dist,this.target=new P,this.ready=!1,this.manualT=0}snap(t,e,n,i){this.target.set(t,e+Bt.camera.height,n),this.yaw=i,this.pitch=Bt.camera.pitch,this.ready=!0}basis(){const t=Math.sin(this.yaw),e=Math.cos(this.yaw);return[-t,-e,e,-t]}update(t,e,n,i,r,a,o,c,h,d,u){this.ready||this.snap(n,i,r,this.yaw),(c!==0||h!==0)&&(this.manualT=1.2),this.manualT-=e,this.yaw+=c,this.pitch=Qe(this.pitch+h,.12,1.15),this.manualT<=0&&(this.yaw-=o*Bt.camera.autoYaw*e,this.pitch=le(this.pitch,d?.55:Bt.camera.pitch,1.2,e));const l=this.target,f=i+Bt.camera.height;l.x=le(l.x,n,14,e),l.z=le(l.z,r,14,e);const g=f-l.y;l.y=le(l.y,f,a?9:g<-2.5||g>3?8:2.2,e),this.dist=le(this.dist,d?14:Bt.camera.dist*(t.aspect<1?1.15:1),3,e);const v=Math.cos(this.pitch),m=Math.sin(this.pitch);t.position.set(l.x+Math.sin(this.yaw)*v*this.dist,l.y+m*this.dist,l.z+Math.cos(this.yaw)*v*this.dist),u>0&&(t.position.x+=(Math.random()-.5)*u,t.position.y+=(Math.random()-.5)*u,t.position.z+=(Math.random()-.5)*u),t.lookAt(l.x,l.y+.3,l.z)}}const Fc={},Ce=(s,t)=>Fc[s]||(Fc[s]=t()),He={sphere:()=>Ce("sphere",()=>new Ni(1,20,14)),low:()=>Ce("low",()=>new ro(1,1)),rock:()=>Ce("rock",()=>new so(1,0)),box:()=>Ce("box",()=>new Hi(1,1,1)),cone:()=>Ce("cone",()=>new Ti(1,1,14).translate(0,.5,0)),cone6:()=>Ce("cone6",()=>new Ti(1,1,6).translate(0,.5,0)),cone4:()=>Ce("cone4",()=>new Ti(1,1,4).translate(0,.5,0)),cyl:()=>Ce("cyl",()=>new Ui(1,1,1,16).translate(0,.5,0)),limb:()=>Ce("limb",()=>new io(1,2,4,10).translate(0,-2,0).scale(1,.25,1)),torus:()=>Ce("torus",()=>new ir(1,.22,8,20)),ring:()=>Ce("ring",()=>new ir(1,.06,6,40).rotateX(Math.PI/2)),oct:()=>Ce("oct",()=>new ao(1,0)),dome:()=>Ce("dome",()=>new Ni(1,18,10,0,Math.PI*2,0,Math.PI/2)),disc:()=>Ce("disc",()=>new Ui(1,1,.12,20)),plane:()=>Ce("plane",()=>new si(1,1))},zc=new Map;function dn(s,t={}){const e=s+"|"+JSON.stringify(t);let n=zc.get(e);return n||(t.basic?n=new Di({color:s,transparent:t.opacity!==void 0||!!t.add,opacity:t.opacity??1,blending:t.add?jr:ti,depthWrite:!(t.add||t.opacity!==void 0),side:t.double?tn:fn,fog:!t.add}):n=new Ba({color:s,roughness:t.rough??.75,metalness:t.metal??0,emissive:t.em??0,emissiveIntensity:t.emI??1,flatShading:!!t.flat,transparent:t.opacity!==void 0,opacity:t.opacity??1,side:t.double?tn:fn}),zc.set(e,n)),n}const F0=new Di({color:16777215});function B(s,t,e,n={}){const{p:i,s:r,r:a,shadow:o,...c}=n,h=new ie(He[t](),dn(e,c));return i&&h.position.set(i[0],i[1],i[2]),r!==void 0&&(typeof r=="number"?h.scale.setScalar(r):h.scale.set(r[0],r[1],r[2])),a&&h.rotation.set(a[0],a[1],a[2]),h.castShadow=o??!(c.basic||c.add),s.add(h),h}function Dt(s,t,e){const n=new Se;return t&&n.position.set(t[0],t[1],t[2]),s.add(n),n}function Dl(s,t){!!s.userData.flash!==t&&(s.userData.flash=t,s.traverse(e=>{const n=e;n.isMesh&&(t?(n.userData.mat=n.material,n.material=F0):n.userData.mat&&(n.material=n.userData.mat))}))}function Gs(s,t,e,n,i,r){for(const a of[-1,1])B(s,"sphere",r,{s:[i,i*.7,i*.5],p:[n*a,t,e],em:r,emI:2,shadow:!1})}const z0={golem:s=>{const t=Dt(s,[0,1.5,0]);B(t,"rock",8025192,{s:[1.5,1.4,1.3],flat:!0}),B(t,"dome",6270524,{s:[1.45,.8,1.25],p:[0,.7,.1],flat:!0});for(let r=0;r<6;r++)B(t,"sphere",16765773,{s:.09,p:[Math.cos(r)*1.1,1.05+Math.sin(r*3)*.15,Math.sin(r)*.9],shadow:!1});const e=Dt(t,[0,1.25,-.5]);B(e,"rock",9077880,{s:[.6,.5,.55],flat:!0}),Gs(e,.05,-.45,.22,.12,16769354);const n=r=>{const a=Dt(t,[1.5*r,.5,-.1]);return B(a,"rock",6972504,{s:[.5,.9,.5],p:[0,-.7,0],flat:!0}),B(a,"rock",9077880,{s:.7,p:[0,-1.6,0],flat:!0}),a},i=[B(s,"rock",6972504,{s:[.6,.6,.7],p:[-.7,.4,0],flat:!0}),B(s,"rock",6972504,{s:[.6,.6,.7],p:[.7,.4,0],flat:!0})];return{body:t,head:e,armL:n(-1),armR:n(1),extra:i,glow:16769354}},serpent:s=>{const t=Dt(s,[0,0,0]),e=[];for(let a=0;a<9;a++){const o=1-a*.07,c=B(t,"sphere",a%2?3119784:2058888,{s:[o,o*.9,o],p:[0,.6+a*.36,0],rough:.3});B(c,"cone4",8380632,{s:[.12,.6,.5],p:[0,.6,.5],r:[.6,0,0],shadow:!1}),e.push(c)}const n=Dt(t,[0,3.9,-.3]);B(n,"sphere",3125432,{s:[.75,.6,1],rough:.3}),B(n,"sphere",14678256,{s:[.6,.3,.8],p:[0,-.25,-.15]}),Gs(n,.2,-.75,.36,.16,16773754);const i=B(n,"cone4",8380632,{s:[.5,1,.08],p:[-.6,.2,.2],r:[0,0,1.2]}),r=B(n,"cone4",8380632,{s:[.5,1,.08],p:[.6,.2,.2],r:[0,0,-1.2]});for(const a of[-1,1])B(n,"cone6",16777215,{s:[.07,.3,.07],p:[.25*a,-.3,-.8],r:[Math.PI,0,0]});return{body:t,head:n,armL:i,armR:r,extra:e,glow:8388584}},colossus:s=>{const t=Dt(s,[0,1.3,0]);B(t,"cyl",5922924,{s:[1.3,2,1.2],p:[0,-.6,0],metal:.6,rough:.45}),B(t,"dome",8028816,{s:[1.3,.7,1.2],p:[0,1.4,0],metal:.6,rough:.4});const e=B(t,"box",16747034,{s:[1.3,.8,.2],p:[0,.2,-1.12],em:16734720,emI:2.2,shadow:!1});for(let a=0;a<4;a++)B(t,"box",2764342,{s:[.1,.85,.26],p:[-.45+a*.3,.2,-1.14]});const n=Dt(t,[0,1.5,-.7]);B(n,"box",3817032,{s:[1.3,.34,.5],metal:.5}),Gs(n,0,-.27,.3,.14,16756768);for(const a of[-1,1])B(t,"cyl",3817032,{s:[.26,1,.26],p:[.8*a,1.5,.5],metal:.5}),B(t,"cyl",16747034,{s:[.2,.06,.2],p:[.8*a,2.5,.5],em:16734720,emI:2,shadow:!1});const i=a=>{const o=Dt(t,[1.5*a,.9,0]);return B(o,"sphere",13141546,{s:.42,metal:.5}),B(o,"cyl",9082024,{s:[.2,1.1,.2],p:[0,-1.2,0],metal:.7,rough:.3}),B(o,"box",3817032,{s:[.7,.6,.7],p:[0,-1.5,0],metal:.5}),o},r=[B(s,"box",2303532,{s:[.7,.7,2.3],p:[-1,.35,0]}),B(s,"box",2303532,{s:[.7,.7,2.3],p:[1,.35,0]}),e];return{body:t,head:n,armL:i(-1),armR:i(1),extra:r,glow:16752688}},warden:s=>{const t=Dt(s,[0,1.2,0]);B(t,"cone",3820172,{s:[1.4,3,1.4],p:[0,-.9,0],rough:.6}),B(t,"cone",12576511,{s:[1.5,.9,1.5],p:[0,-1,0],rough:.2,opacity:.7}),B(t,"sphere",2767472,{s:[.9,.5,.8],p:[0,1.1,0]});const e=Dt(t,[0,1.75,-.1]);B(e,"sphere",1712192,{s:[.55,.6,.55]}),B(e,"dome",3820172,{s:[.66,.7,.68],p:[0,-.05,.08]}),Gs(e,.02,-.5,.2,.11,9433343);for(let o=0;o<7;o++){const c=o/7*Math.PI-Math.PI/2;B(e,"cone6",14677759,{s:[.09,.5+o%2*.25,.09],p:[Math.sin(c)*.5,.5,Math.cos(c)*.3-.1],r:[0,0,-Math.sin(c)*.5],rough:.1,em:4892888,emI:.6})}const n=Dt(t,[-1,.9,0]);B(n,"limb",3820172,{s:[.2,1.2,.2]}),B(n,"sphere",12576511,{s:.22,p:[0,-1.3,0]});const i=Dt(t,[1,.9,0]);B(i,"limb",3820172,{s:[.2,1.2,.2]});const r=Dt(i,[0,-1.25,0]);B(r,"cyl",14677759,{s:[.07,3.2,.07],p:[0,-1.2,-.2],rough:.2});const a=B(r,"oct",9433343,{s:.36,p:[0,2.3,-.2],em:4903167,emI:2.5,shadow:!1});return{body:t,head:e,armL:n,armR:i,extra:[a],glow:9433343}}};class O0{constructor(t){this.boss=t,this.root=new Se,this.fx=new Se,this.rings=[],this.marks=[],this.shards=[],this.t=0,this.rig=z0[t.spec.kind](this.root);const e=this.rig.glow;for(let n=0;n<t.rings.length;n++){const i=new ie(He.ring(),dn(e,{basic:!0,add:!0}));i.visible=!1,this.fx.add(i),this.rings.push(i)}for(let n=0;n<t.rain.length;n++){const i=new ie(He.disc(),dn(16730682,{basic:!0,opacity:.45}));i.visible=!1,this.fx.add(i),this.marks.push(i);const r=new ie(He.cone6(),dn(e,{em:e,emI:1.5}));r.visible=!1,this.fx.add(r),this.shards.push(r)}this.beam=new ie(He.box(),dn(e,{basic:!0,add:!0})),this.beam.visible=!1,this.fx.add(this.beam),this.halo=B(this.root,"ring",16777215,{basic:!0,add:!0,s:2.6,p:[0,.15,0],shadow:!1}),this.stars=Dt(this.root,[0,4.4,0]);for(let n=0;n<4;n++)B(this.stars,"oct",16773754,{s:.22,p:[Math.cos(n*1.57)*1.1,0,Math.sin(n*1.57)*1.1],basic:!0,shadow:!1})}update(t){const e=this.boss,n=this.rig,i=e.spec.kind;this.t+=t;const r=this.t,a=e.state;this.root.position.set(e.x,e.y,e.z),this.root.rotation.y=e.yaw,Dl(this.root,e.flash>0);const o=a==="telegraph",c=a==="attack",h=a==="tired";let d=0,u=0,l=Math.sin(r*2)*.06,f=1,g=0;a==="sleep"&&(u=.5,l=0),a==="intro"&&(d=2.6*Math.min(1,e.t),g=.05),o&&(d=e.attack==="slam"||e.attack==="rain"?2.8:1.2,g=.04,u=e.attack==="charge"?-.35:0),c&&(d=e.attack==="slam"?e.t<.4?2.8:-.4:e.attack==="sweep"?1.5:.6,u=e.attack==="charge"?.5:e.attack==="slam"&&e.t>.4?.4:0),h&&(u=.55,d=-.3,l=Math.sin(r*6)*.03),a==="hurt"&&(u=-.5,d=1.5),a==="phase"&&(d=2.9,g=.1,f=1.1),a==="dying"&&(g=.14,f=Math.max(.01,1-Math.max(0,e.t-.8)/1.4),u=.3),a==="dead"&&(f=.001);const v=i==="warden"?1.9+Math.sin(r*1.6)*.25:i==="serpent"?0:i==="golem"?1.5:1.3;if(n.body.position.set((Math.random()-.5)*g,v+l+(i==="golem"&&c&&e.attack==="slam"&&e.t<.4?Math.sin(e.t/.4*Math.PI)*2:0),(Math.random()-.5)*g),n.body.rotation.x=le(n.body.rotation.x,-u*(i==="serpent"?.5:1),8,t),n.armL.rotation.x=le(n.armL.rotation.x,-d,10,t),n.armR.rotation.x=le(n.armR.rotation.x,-d,10,t),i==="serpent")n.extra.forEach((m,p)=>{m.position.x=Math.sin(r*2.2+p*.6)*(.25+p*.05),m.position.z=Math.cos(r*1.7+p*.5)*.2}),n.head.position.x=Math.sin(r*2.2+5.4)*.7,n.head.position.y=3.9-(h?1.6:0)+(o?.5:0),n.head.rotation.x=le(n.head.rotation.x,h?.7:o?-.4:0,8,t);else if(i==="colossus"){const m=n.extra[2];m.scale.y=.8+Math.sin(r*9)*.06}else i==="warden"?n.extra[0].rotation.y=r*3:i==="golem"&&(n.extra[0].position.z=Math.sin(r*4)*(a==="idle"?.3:0),n.extra[1].position.z=-Math.sin(r*4)*(a==="idle"?.3:0));if(this.root.scale.setScalar(f),this.halo.visible=h,this.halo.scale.setScalar(2.6+Math.sin(r*8)*.2),this.stars.visible=h,this.stars.rotation.y=r*4,e.rings.forEach((m,p)=>{const M=this.rings[p];M.visible=m.active,m.active&&(M.position.set(m.x,e.y+.3,m.z),M.scale.set(m.r,5,m.r))}),e.rain.forEach((m,p)=>{const M=this.marks[p],E=this.shards[p];if(M.visible=E.visible=m.active,m.active){M.position.set(m.x,e.y+.08,m.z);const _=1-Math.min(1,m.t/1.2);M.scale.set(1.7*(.4+_*.6),.3,1.7*(.4+_*.6)),E.position.set(m.x,e.y+1.2+m.t*22,m.z),E.scale.set(.5,-2.4,.5)}}),this.beam.visible=e.sweepOn,e.sweepOn){const m=e.phase>=2,p=e.sweepLen*(m?2:1);this.beam.scale.set(.5,.5,p);const M=m?0:e.sweepLen/2;this.beam.position.set(e.x+Math.sin(e.sweepAng)*M,e.y+.4,e.z+Math.cos(e.sweepAng)*M),this.beam.rotation.y=e.sweepAng}}}const Zr=9426160,Nn=4886208,Fn=2767462,Ga=16773754,ts=16734778,on=15923455,Oc=9082024;function qn(s,t,e,n,i=.07,r=!0){for(const a of[-1,1])B(s,"sphere",Ga,{s:[i,i*1.2,i*.6],p:[n*a,t,e],em:Ga,emI:.8,shadow:!1}),B(s,"sphere",1315868,{s:i*.5,p:[n*a,t,e-i*.45],shadow:!1}),r&&B(s,"box",1315868,{s:[i*2.2,i*.5,i*.6],p:[n*a,t+i*1.25,e-i*.2],r:[0,0,.45*a],shadow:!1})}const B0={frostling:()=>{const s=new Se,t=Dt(s,[0,.45,0]);B(t,"sphere",Zr,{s:[.5,.45,.48],rough:.35}),B(t,"sphere",on,{s:[.36,.3,.3],p:[0,-.1,-.22]}),qn(t,.12,-.42,.17);for(let i=0;i<5;i++)B(t,"cone6",on,{s:[.08,.3-Math.abs(i-2)*.05,.08],p:[(i-2)*.14,.36,.05],r:[.3,0,-(i-2)*.22],rough:.2});const e=B(s,"sphere",Nn,{s:[.16,.1,.22],p:[-.22,.08,-.05]}),n=B(s,"sphere",Nn,{s:[.16,.1,.22],p:[.22,.08,-.05]});return{root:s,body:t,a:e,b:n}},spikeback:()=>{const s=new Se,t=Dt(s,[0,.1,0]);B(t,"dome",Fn,{s:[.62,.6,.68],flat:!0});for(let n=0;n<11;n++){const i=n/11*6.283,r=n%2?.34:.14;B(t,"cone6",ts,{s:[.09,.34,.09],p:[Math.cos(i)*r*1.3,.5-r*.5,Math.sin(i)*r*1.3],r:[Math.sin(i)*r*2.4,0,-Math.cos(i)*r*2.4],em:8002056})}B(t,"cone6",ts,{s:[.1,.38,.1],p:[0,.56,0],em:8002056});const e=Dt(t,[0,.16,-.6]);return B(e,"sphere",Zr,{s:[.22,.18,.22]}),qn(e,.05,-.18,.09,.05),{root:s,body:t,a:e}},bat:()=>{const s=new Se,t=Dt(s,[0,.35,0]);B(t,"sphere",Fn,{s:[.3,.32,.3]}),qn(t,.06,-.26,.11,.07),B(t,"cone4",Fn,{s:[.08,.24,.06],p:[-.16,.24,0]}),B(t,"cone4",Fn,{s:[.08,.24,.06],p:[.16,.24,0]}),B(t,"cone6",on,{s:[.04,.1,.04],p:[-.06,-.12,-.26],r:[Math.PI,0,0]}),B(t,"cone6",on,{s:[.04,.1,.04],p:[.06,-.12,-.26],r:[Math.PI,0,0]});const e=n=>{const i=Dt(t,[.22*n,.05,0]);return B(i,"box",Nn,{s:[.7,.03,.42],p:[.36*n,0,0],rough:.4}),B(i,"cone4",Nn,{s:[.12,.3,.02],p:[.6*n,0,.22],r:[Math.PI/2,0,0]}),i};return{root:s,body:t,a:e(-1),b:e(1)}},spitter:()=>{const s=new Se;B(s,"cyl",Nn,{s:[.4,.2,.4]}),B(s,"cyl",Fn,{s:[.14,.7,.14],p:[0,.15,0]});const t=Dt(s,[0,.95,0]);B(t,"sphere",Zr,{s:[.42,.4,.42],rough:.3});const e=B(t,"cyl",Fn,{s:[.2,.3,.2],p:[0,0,-.3],r:[-Math.PI/2,0,0]});B(t,"sphere",ts,{s:.12,p:[0,0,-.52],em:ts,emI:1.2,shadow:!1}),qn(t,.22,-.3,.16,.06);for(let n=0;n<4;n++)B(t,"cone4",on,{s:[.1,.26,.04],p:[Math.cos(n*1.57)*.3,.3,Math.sin(n*1.57)*.3+.05],r:[Math.sin(n*1.57)*.7,0,-Math.cos(n*1.57)*.7]});return{root:s,body:t,a:e}},guard:()=>{const s=new Se,t=Dt(s,[0,.55,0]);B(t,"cyl",Oc,{s:[.36,.6,.3],p:[0,-.2,0],metal:.5,rough:.4}),B(t,"sphere",Nn,{s:[.3,.28,.3],p:[0,.55,0]}),B(t,"dome",Oc,{s:[.33,.3,.33],p:[0,.6,0],metal:.5,rough:.4}),B(t,"cone6",ts,{s:[.06,.3,.06],p:[0,.88,0]}),qn(t,.52,-.27,.11,.055);const e=Dt(t,[0,.1,-.42]);B(e,"cyl",5926028,{s:[.5,.08,.62],r:[Math.PI/2,0,0],p:[0,0,0],metal:.6,rough:.3}),B(e,"cyl",Ga,{s:[.16,.1,.16],r:[Math.PI/2,0,0],p:[0,0,0],em:16752672,emI:.6});const n=B(s,"sphere",Fn,{s:[.15,.1,.2],p:[-.18,.08,0]}),i=B(s,"sphere",Fn,{s:[.15,.1,.2],p:[.18,.08,0]});return{root:s,body:t,a:e,b:n,c:i}},charger:()=>{const s=new Se,t=Dt(s,[0,.55,0]);B(t,"sphere",6966412,{s:[.55,.5,.75]}),B(t,"sphere",on,{s:[.5,.3,.5],p:[0,.3,.1]});const e=Dt(t,[0,.05,-.62]);B(e,"sphere",4863080,{s:[.34,.32,.34]}),qn(e,.1,-.28,.14,.065);for(const i of[-1,1])B(e,"torus",15918792,{s:[.2,.2,.3],p:[.3*i,.18,.02],r:[0,Math.PI/2,0],rough:.5}),B(e,"cone6",15918792,{s:[.07,.26,.07],p:[.3*i,.1,-.24],r:[-1.3,0,0]});const n=[];for(const[i,r]of[[-.3,-.4],[.3,-.4],[-.3,.4],[.3,.4]]){const a=Dt(s,[i,.36,r]);B(a,"limb",4863080,{s:[.1,.34,.1]}),n.push(a)}return{root:s,body:t,a:e,b:n[0],c:n[1],d:n[2]}},hopper:()=>{const s=new Se,t=Dt(s,[0,.4,0]);B(t,"sphere",on,{s:[.42,.42,.5],rough:.9}),B(t,"sphere",on,{s:.14,p:[0,.05,.48]}),qn(t,.14,-.4,.15,.065);const e=B(t,"limb",on,{s:[.08,.5,.05],p:[-.14,.34,.05],r:[Math.PI+.3,0,.15]}),n=B(t,"limb",on,{s:[.08,.5,.05],p:[.14,.34,.05],r:[Math.PI+.3,0,-.15]});B(e,"limb",16756928,{s:[.5,.8,.4],p:[0,-.08,-.6],shadow:!1}),B(n,"limb",16756928,{s:[.5,.8,.4],p:[0,-.08,-.6],shadow:!1});const i=B(s,"sphere",Nn,{s:[.14,.09,.3],p:[-.24,.07,.05]}),r=B(s,"sphere",Nn,{s:[.14,.09,.3],p:[.24,.07,.05]});return{root:s,body:t,a:e,b:n,c:i,d:r}}};class k0{constructor(t){this.e=t,this.rig=B0[t.type]()}get root(){return this.rig.root}update(t){const e=this.e,n=this.rig,i=e.age,r=n.root;r.position.set(e.x,e.y,e.z),r.rotation.y=e.yaw,Dl(r,e.flash>0);let a=1,o=1,c=0;const h=e.state==="telegraph";if(e.state==="dying"){const u=Math.min(1,e.t/.45);a=Math.max(.02,1-u),o=1+u*.6}else e.state==="stunned"?(c=Math.sin(i*9)*.18,r.rotation.y=e.yaw+Math.sin(i*5)*.3):h&&(a=1+Math.sin(e.t*30)*.06,o=1.08);const d=Math.sin(i*9);switch(e.type){case"frostling":n.body.position.y=.45+Math.abs(d)*.07,n.body.rotation.z=d*.1,n.a.position.z=-.05+d*.12,n.b.position.z=-.05-d*.12;break;case"spikeback":n.body.rotation.z=Math.sin(i*5)*.05,n.a.position.z=-.6+Math.sin(i*3)*.04;break;case"bat":{const u=Math.sin(i*(e.state==="attack"?30:16))*.8;n.a.rotation.z=u,n.b.rotation.z=-u,n.body.rotation.x=e.state==="attack"?-.6:0;break}case"spitter":n.body.rotation.x=le(n.body.rotation.x,h?.35:e.state==="recover"&&e.t<.2?-.5:0,14,t),h&&(o=1+e.t*.3);break;case"guard":n.body.position.y=.55+Math.abs(d)*.04,n.b.position.z=d*.12,n.c.position.z=-d*.12,n.a.rotation.x=e.state==="stunned"?1.2:0;break;case"charger":{const u=e.state==="attack"?22:8,l=Math.sin(i*u)*(e.state==="attack"?.9:.4);n.b.rotation.x=l,n.c.rotation.x=-l,n.d.rotation.x=-l,n.a.rotation.x=le(n.a.rotation.x,h||e.state==="attack"?.5:0,12,t),n.body.position.z=h?-Math.abs(Math.sin(e.t*14))*.12:0;break}case"hopper":e.air?(a=1.2,o=.9,n.c.position.y=.07-.1,n.d.position.y=-.03):(a=.82+Math.min(.18,e.t*.4),n.c.position.y=n.d.position.y=.07);break}r.rotation.z=c,r.scale.set(o,a,o)}}const H0=`attribute float size; attribute vec4 tint; varying vec4 vT; uniform float scale;
void main(){ vT = tint; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; }`,G0="uniform sampler2D map; varying vec4 vT; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vT.rgb, vT.a * t.a); if (gl_FragColor.a < 0.01) discard; }";class V0{constructor(t){this.head=0,this.c1=new Ct,this.c2=new Ct,this.geo=new De,this.n=t,this.pos=new Float32Array(t*3),this.tint=new Float32Array(t*4),this.size=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.base=new Float32Array(t),this.geo.setAttribute("position",new ze(this.pos,3).setUsage(hr)),this.geo.setAttribute("tint",new ze(this.tint,4).setUsage(hr)),this.geo.setAttribute("size",new ze(this.size,1).setUsage(hr));const e=new rn({vertexShader:H0,fragmentShader:G0,transparent:!0,depthWrite:!1,uniforms:{map:{value:b0()},scale:{value:600}}});this.points=new Km(this.geo,e),this.points.frustumCulled=!1,this.points.renderOrder=5}setScale(t){this.points.material.uniforms.scale.value=t*.9}one(t,e,n,i,r,a,o,c,h,d=0,u=0){const l=this.head;this.head=(this.head+1)%this.n,this.pos[l*3]=t,this.pos[l*3+1]=e,this.pos[l*3+2]=n,this.vel[l*3]=i,this.vel[l*3+1]=r,this.vel[l*3+2]=a,this.tint[l*4]=o.r,this.tint[l*4+1]=o.g,this.tint[l*4+2]=o.b,this.tint[l*4+3]=1,this.life[l]=this.max[l]=c,this.base[l]=h,this.grav[l]=d,this.drag[l]=u}burst(t,e,n,i){this.c1.setHex(i.color),i.color2!==void 0&&this.c2.setHex(i.color2);const r=new Ct;for(let a=0;a<i.n;a++){const o=Math.random()*6.283,c=(Math.random()-.5)*(i.spread??3.14),h=i.speed*(.4+Math.random()*.6);r.copy(this.c1),i.color2!==void 0&&r.lerp(this.c2,Math.random()),this.one(t,e,n,Math.cos(o)*Math.cos(c)*h,Math.sin(c)*h+(i.up??0),Math.sin(o)*Math.cos(c)*h,r,i.life*(.6+Math.random()*.4),i.size*(.6+Math.random()*.6),i.gravity??0,i.drag??0)}}update(t){const{pos:e,vel:n,life:i,max:r,tint:a,size:o,grav:c,drag:h,base:d}=this;for(let u=0;u<this.n;u++){if(i[u]<=0)continue;if(i[u]-=t,i[u]<=0){a[u*4+3]=0,o[u]=0;continue}const l=1-h[u]*t;n[u*3]*=l,n[u*3+2]*=l,n[u*3+1]=n[u*3+1]*l-c[u]*t,e[u*3]+=n[u*3]*t,e[u*3+1]+=n[u*3+1]*t,e[u*3+2]+=n[u*3+2]*t;const f=i[u]/r[u];a[u*4+3]=Math.min(1,f*2.2),o[u]=d[u]*(.4+.6*f)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.tint.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0}clear(){this.life.fill(0),this.size.fill(0),this.tint.fill(0)}dispose(){this.geo.dispose(),this.points.material.dispose()}}const Si=15759912,W0=13130264,es=16773336,ns=3810328,Bc=3127464,X0=16761402;class Y0{constructor(){this.root=new Se,this.tail=[],this.tailTip=new P,this.phase=0,this.spin=0,this.t=0,this.light=new p0(16756800,0,9,2);const t=this.body=Dt(this.root,[0,.5,0]),e=this.torso=Dt(t);B(e,"sphere",Si,{s:[.27,.32,.24],p:[0,.12,0]}),B(e,"sphere",es,{s:[.2,.25,.16],p:[0,.08,-.11]}),B(e,"torus",Bc,{s:[.2,.2,.3],p:[0,.36,0],r:[Math.PI/2,0,0]}),this.scarfTail=B(e,"box",Bc,{s:[.12,.04,.42],p:[.1,.34,.3]});const n=this.head=Dt(e,[0,.52,-.02]);B(n,"sphere",Si,{s:[.29,.26,.27],p:[0,.1,0]}),B(n,"sphere",es,{s:[.2,.14,.16],p:[0,0,-.17]}),B(n,"cone",es,{s:[.1,.22,.1],p:[0,0,-.2],r:[-Math.PI/2,0,0]}),B(n,"sphere",ns,{s:.045,p:[0,.02,-.43]});for(const c of[-1,1])B(n,"sphere",1708560,{s:[.05,.07,.04],p:[.12*c,.14,-.23]}),B(n,"sphere",16777215,{s:.018,p:[.13*c,.17,-.265],basic:!0}),B(n,"sphere",es,{s:[.1,.07,.08],p:[.22*c,.02,-.06]});this.earL=B(n,"cone4",Si,{s:[.1,.26,.07],p:[-.16,.28,.02],r:[0,0,.25]}),this.earR=B(n,"cone4",Si,{s:[.1,.26,.07],p:[.16,.28,.02],r:[0,0,-.25]}),B(this.earL,"cone4",ns,{s:[.6,.45,.6],p:[0,.6,0]}),B(this.earR,"cone4",ns,{s:[.6,.45,.6],p:[0,.6,0]});const i=c=>{const h=Dt(e,[.25*c,.3,0]);return B(h,"limb",Si,{s:[.075,.3,.075]}),B(h,"sphere",ns,{s:.085,p:[0,-.32,0]}),h};this.armL=i(-1),this.armR=i(1);const r=c=>{const h=Dt(t,[.13*c,-.1,0]);return B(h,"limb",W0,{s:[.09,.32,.09]}),B(h,"sphere",ns,{s:[.1,.07,.15],p:[0,-.36,-.04]}),h};this.legL=r(-1),this.legR=r(1);let a=e;const o=[.13,.17,.14];for(let c=0;c<3;c++){const h=Dt(a,c===0?[0,-.02,.2]:[0,0,.24]);B(h,"sphere",c===2?es:Si,{s:[o[c],o[c],.2],p:[0,0,.12]}),this.tail.push(h),a=h}this.flame=B(this.tail[2],"cone",X0,{s:[.13,.36,.13],p:[0,0,.22],r:[Math.PI/2,0,0],em:16747034,emI:2.2,shadow:!1}),B(this.flame,"cone",16774336,{s:[.55,.6,.55],basic:!0,shadow:!1}),this.shield=B(this.root,"sphere",8378623,{s:.85,p:[0,.6,0],basic:!0,opacity:.28,shadow:!1}),this.shield.visible=!1,this.root.add(this.light),this.light.position.set(0,.8,.5)}update(t,e,n,i,r){this.t+=e;const a=t.anim,o=this.t,c=t.animT;this.root.position.set(n,i,r),this.phase+=t.speed*e*1.55;const h=Math.sin(this.phase),d=Math.cos(this.phase);let u=0,l=0,f=0,g=0,v=.12,m=0,p=0,M=0,E=Math.sin(o*2.2)*.35,_=-.5,L=1,w=0,A=0;switch(a){case"idle":l=Math.sin(o*2.4)*.012,M=Math.sin(o*1.1)*.06,f=g=.05;break;case"walk":case"run":{const F=a==="run"?1.15:.75;m=h*F,p=-h*F,f=-h*F*.9,g=h*F*.9,l=Math.abs(d)*.05*F,u=a==="run"?.32:.12,_=a==="run"?-.1:-.35,E=h*.3;break}case"jump":m=.9,p=.4,f=g=-2.4,v=.5,_=.5,u=.1,L=1.08;break;case"fall":m=-.3,p=.3,f=g=-1.2,v=1.1,_=-1,M=.15;break;case"land":L=.72,m=p=.5,v=.8;break;case"whip":v=1.3,_=.1,u=.15,m=.3,p=-.3;break;case"dash":u=1.15,f=g=1.4,m=p=-1,_=.2,A=.1;break;case"slam":w=t.slamming?c*16:0,L=t.slamming?.85:.6,m=p=1.6,f=g=-.6,v=.3;break;case"hang":f=g=-3,v=.25,m=.25+Math.sin(o*3)*.12,p=-.1-Math.sin(o*3)*.12,_=-.9,E=Math.sin(o*2.2)*.35,M=-.3;break;case"climb":f=g=-1.6+c*3,v=.4,m=1.1,p=.3,u=.45,_=.3;break;case"hurt":u=-.6,f=g=-2,v=1,m=.6,p=-.4,M=-.4;break;case"dead":u=-Math.min(1.5,c*4),v=1.2,L=Math.max(.01,1-Math.max(0,c-.7)*1.4),_=-1.2;break;case"victory":{const F=Math.abs(Math.sin(c*5));A=F*.45,f=g=-2.8,v=.6,m=F*.5,p=F*.5,E=Math.sin(c*12)*.8;break}}const C=18,b=this.body,x=this.torso;b.position.y=le(b.position.y,.5+l+A-(1-L)*.2,C,e),b.scale.y=le(b.scale.y,L,22,e),b.scale.x=b.scale.z=le(b.scale.x,1+(1-L)*.5,22,e),x.rotation.x=a==="slam"&&t.slamming?w:le(x.rotation.x%Pe,-u,C,e),this.head.rotation.x=le(this.head.rotation.x,M+u*.5,C,e),this.armL.rotation.x=le(this.armL.rotation.x,f,C,e),this.armR.rotation.x=le(this.armR.rotation.x,g,C,e),this.armL.rotation.z=le(this.armL.rotation.z,-v,C,e),this.armR.rotation.z=le(this.armR.rotation.z,v,C,e),this.legL.rotation.x=le(this.legL.rotation.x,m,C,e),this.legR.rotation.x=le(this.legR.rotation.x,p,C,e);for(let F=0;F<3;F++)this.tail[F].rotation.x=le(this.tail[F].rotation.x,_*(F===0?.8:.5),10,e),this.tail[F].rotation.y=le(this.tail[F].rotation.y,E*(.5+F*.3),10,e);this.earL.rotation.x=this.earR.rotation.x=le(this.earL.rotation.x,u*.6+(a==="fall"?-.4:0),10,e),this.scarfTail.rotation.x=Math.sin(o*6)*.15+u*.5,this.scarfTail.rotation.y=Math.sin(o*4.3)*.2,a==="whip"?this.spin=c/.3*Pe:this.spin=Rl(this.spin,0,1),this.root.rotation.y=t.yaw+this.spin+(a==="victory"?c*3:0);const R=1+Math.sin(o*23)*.12+Math.sin(o*37)*.08;this.flame.scale.set(.13*R,.36*(a==="whip"||a==="dash"?1.9:1)*R,.13*R),this.light.intensity=5*R,this.flame.getWorldPosition(this.tailTip),this.body.visible=!(t.invuln>0&&!t.dead&&Math.floor(o*18)%2===0),this.shield.visible=t.shield,t.shield&&this.shield.scale.setScalar(.85+Math.sin(o*5)*.04)}}class q0{constructor(){this.pos=[],this.nor=[],this.uv=[],this.idx=[]}quad(t,e,n,i,r){const a=this.pos.length/3,o=e[0]-t[0],c=e[1]-t[1],h=e[2]-t[2],d=i[0]-t[0],u=i[1]-t[1],l=i[2]-t[2];let f=c*l-h*u,g=h*d-o*l,v=o*u-c*d;const m=Math.hypot(f,g,v)||1;f/=m,g/=m,v/=m,this.pos.push(...t,...e,...n,...i);for(let p=0;p<4;p++)this.nor.push(f,g,v);this.uv.push(...r),this.idx.push(a,a+1,a+2,a,a+2,a+3)}build(){const t=new De;return t.setAttribute("position",new he(this.pos,3)),t.setAttribute("normal",new he(this.nor,3)),t.setAttribute("uv",new he(this.uv,2)),t.setIndex(this.idx),t}}class kc{constructor(){this.map=new Map,this.d=new ve}add(t,e,n,i,r,a,o,c,h,d=0,u=0,l=0){const f=t+e+JSON.stringify(n);let g=this.map.get(f);g||this.map.set(f,g={geo:t,color:e,o:n,m:[]}),this.d.position.set(i,r,a),this.d.scale.set(o,c,h),this.d.rotation.set(u,d,l),this.d.updateMatrix(),g.m.push(this.d.matrix.clone())}build(t,e){for(const n of this.map.values()){const i=new za(He[n.geo](),dn(n.color,n.o),n.m.length);n.m.forEach((r,a)=>i.setMatrixAt(a,r)),i.castShadow=e,i.receiveShadow=!0,t.add(i)}}}const ge=4,Hc=new Qt,Vs=new Oi,Ws=new P,is=new P,Z0=new sn;class $0{constructor(t,e){this.sim=t,this.r=e,this.group=new Se,this.player=new Y0,this.owned=[],this.movers=[],this.crumbles=new Map,this.pads=[],this.convTex=null,this.emberList=[],this.items=new Map,this.hazards=[],this.cps=[],this.enemies=new Map,this.boss=null,this.time=0,this.moteAcc=0,this.col=new Ct,this.shake=0;const n=t.data;this.theme=ka[n.theme],this.particles=new V0(e.particleBudget),this.particles.setScale(window.innerHeight),this.group.add(this.particles.points,this.player.root),this.blob=new ie(He.disc(),dn(0,{basic:!0,opacity:.32})),this.blob.renderOrder=2,this.group.add(this.blob),this.buildPlatforms(),this.buildDecor(),this.buildHazards(),this.buildPickups(),this.buildMarkers();for(const i of t.enemies)this.addEnemy(i);t.boss&&(this.boss=new O0(t.boss),this.group.add(this.boss.root,this.boss.fx)),this.shots=new za(He.low(),dn(this.theme.accent,{em:this.theme.accent,emI:2}),t.projectiles.length),this.shots.frustumCulled=!1,this.group.add(this.shots),this.bind()}own(t){return this.owned.push(t),t}tmat(t,e={}){return this.own(new Ba({map:Ha(t),roughness:t.startsWith("ice")?.35:.85,metalness:t.startsWith("metal")?.35:0,...e}))}buildPlatforms(){const t=this.theme,e=sr(this.sim.data.id.charCodeAt(0)*97+this.sim.data.id.charCodeAt(2)),n=new Map,i=r=>n.get(r)||(n.set(r,new q0),n.get(r));for(const r of this.sim.data.solids){if(r.mover||r.kind==="crumble"||r.kind==="bounce"||r.kind==="conveyor"){this.buildSpecial(r);continue}const[a,o]=r.style?v0[r.style]:[t.top,t.side],c=i(a),h=i(o),d=r.x-r.sx/2,u=r.x+r.sx/2,l=r.z-r.sz/2,f=r.z+r.sz/2,g=r.y,v=r.y-r.sy,m=.13,p=.32,M=d-m,E=u+m,_=l-m,L=f+m,w=g-p;c.quad([M,g,L],[E,g,L],[E,g,_],[M,g,_],[M/ge,-L/ge,E/ge,-L/ge,E/ge,-_/ge,M/ge,-_/ge]);const A=(b,x)=>[b/ge,.02,x/ge,.02,x/ge,.1,b/ge,.1];c.quad([M,w,L],[E,w,L],[E,g,L],[M,g,L],A(M,E)),c.quad([E,w,_],[M,w,_],[M,g,_],[E,g,_],A(E,M)),c.quad([E,w,L],[E,w,_],[E,g,_],[E,g,L],A(L,_)),c.quad([M,w,_],[M,w,L],[M,g,L],[M,g,_],A(_,L)),h.quad([M,w,_],[E,w,_],[E,w,L],[M,w,L],[0,0,1,0,1,.2,0,.2]);const C=(b,x,R,F)=>[b/ge,R/ge,x/ge,R/ge,x/ge,F/ge,b/ge,F/ge];if(h.quad([d,v,f],[u,v,f],[u,w,f],[d,w,f],C(d,u,v,w)),h.quad([u,v,l],[d,v,l],[d,w,l],[u,w,l],C(u,d,v,w)),h.quad([u,v,f],[u,v,l],[u,w,l],[u,w,f],C(f,l,v,w)),h.quad([d,v,l],[d,v,f],[d,w,f],[d,w,l],C(l,f,v,w)),r.island){const b=Math.min(r.sx,r.sz)*.5+1.2+e()*1.5,x=.3+e()*.15,R=r.x+(e()-.5)*r.sx*.2,F=r.z+(e()-.5)*r.sz*.2,z=v-b,G=R-r.sx*x/2,$=R+r.sx*x/2,V=F-r.sz*x/2,Q=F+r.sz*x/2;h.quad([G,z,Q],[$,z,Q],[u,v,f],[d,v,f],C(d,u,z,v)),h.quad([$,z,V],[G,z,V],[d,v,l],[u,v,l],C(u,d,z,v)),h.quad([$,z,Q],[$,z,V],[u,v,l],[u,v,f],C(f,l,z,v)),h.quad([G,z,V],[G,z,Q],[d,v,f],[d,v,l],C(l,f,z,v)),h.quad([G,z,V],[$,z,V],[$,z,Q],[G,z,Q],[0,0,.3,0,.3,.3,0,.3])}else h.quad([d,v,l],[u,v,l],[u,v,f],[d,v,f],[0,0,1,0,1,1,0,1])}for(const[r,a]of n){const o=new ie(this.own(a.build()),this.tmat(r));o.receiveShadow=!0,o.castShadow=!0,this.group.add(o)}}buildSpecial(t){const e=this.theme;if(t.kind==="bounce"){const r=Dt(this.group,[t.x,t.y,t.z]);B(r,"cyl",15918792,{s:[t.sx*.22,1,t.sx*.22],p:[0,-t.sy-.4,0]});const a=Dt(r,[0,-t.sy,0]);B(a,"dome",15222842,{s:[t.sx*.56,t.sy,t.sx*.56],rough:.4});for(let o=0;o<6;o++)B(a,"sphere",16774880,{s:[.2,.06,.2],p:[Math.cos(o*1.05)*t.sx*.32,t.sy*.82,Math.sin(o*1.05)*t.sx*.32],shadow:!1});B(a,"ring",e.accent,{s:t.sx*.5,p:[0,.05,0],basic:!0,add:!0}),this.pads.push({g:a,s:t,t:1});return}if(t.kind==="conveyor"){const r=new ie(He.box(),this.tmat("metalSide"));r.scale.set(t.sx,t.sy,t.sz),r.position.set(t.x,t.y-t.sy/2-.01,t.z),r.castShadow=r.receiveShadow=!0,this.group.add(r),this.convTex||(this.convTex=this.own(Ha("conveyor").clone()),this.convTex.needsUpdate=!0);const a=Math.max(t.sx,t.sz);Math.min(t.sx,t.sz);const o=Math.abs(t.conveyor.vz)>0,c=this.own(new si(o?t.sx:t.sz,o?t.sz:t.sx).rotateX(-Math.PI/2)),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setY(u,h.getY(u)*a/2.5);const d=new ie(c,this.own(new Ba({map:this.convTex,roughness:.6,metalness:.3})));d.position.set(t.x,t.y+.005,t.z),d.rotation.y=Math.atan2(-t.conveyor.vx,-t.conveyor.vz),d.receiveShadow=!0,this.group.add(d);return}const n=t.kind==="crumble"?"crumble":this.sim.data.theme==="foundry"?"metalTop":"wood",i=new ie(He.box(),this.tmat(n));if(i.scale.set(t.sx,t.sy,t.sz),i.position.set(t.x,t.y-t.sy/2,t.z),i.castShadow=i.receiveShadow=!0,this.group.add(i),t.kind==="crumble"){const r=this.sim.crumbles.find(a=>Math.abs((a.solid.minX+a.solid.maxX)/2-t.x)<.01&&Math.abs(a.solid.maxY-t.y)<.01&&Math.abs((a.solid.minZ+a.solid.maxZ)/2-t.z)<.01);r&&this.crumbles.set(r,i),i.userData.y=i.position.y}else B(i,"box",e.accent,{s:[.9,.3,.9],p:[0,-.55,0],em:e.accent,emI:1.6,shadow:!1}),this.movers.push(i)}buildDecor(){const t=this.sim.data,e=t.theme,n=sr(t.id.charCodeAt(0)*331+t.id.charCodeAt(2)*17),i=this.r.density,r=new kc,a=(h,d,u)=>{const l=n(),f=.7+n()*.7,g=n()*6;if(e==="meadow")if(l<.6)for(let v=0;v<3;v++)r.add("cone6",v?5020208:8834904,{},h+(n()-.5)*.3,d,u+(n()-.5)*.3,.07,.3+n()*.3,.07,g,(n()-.5)*.4,(n()-.5)*.4);else l<.85?(r.add("cyl",5020208,{},h,d,u,.025,.35*f,.025),r.add("low",[16769354,16747200,16777215,11832575][n()*4|0],{},h,d+.38*f,u,.1,.07,.1)):r.add("rock",10131082,{flat:!0},h,d+.08,u,.25*f,.18*f,.22*f,g);else if(e==="aqueduct")if(l<.5)for(let v=0;v<2;v++)r.add("cone6",5212778,{},h+(n()-.5)*.3,d,u+(n()-.5)*.3,.06,.3+n()*.25,.06,g,(n()-.5)*.5,0);else l<.75?r.add("disc",5818560,{rough:.1,opacity:.7},h,d+.012,u,.4*f,.1,.3*f,g):r.add("rock",12170141,{flat:!0},h,d+.1,u,.25*f,.2*f,.25*f,g);else e==="foundry"?l<.45?r.add("cyl",10133674,{metal:.6,rough:.4},h,d,u,.07,.07,.07):l<.75?(r.add("cyl",4869976,{metal:.5},h,d,u,.16,.3*f,.16),r.add("cyl",16747034,{em:16734720,emI:2},h,d+.3*f,u,.11,.03,.11)):r.add("box",5914672,{metal:.3},h,d+.12,u,.3*f,.24,.3*f,g):l<.5?r.add("dome",16777215,{rough:.9},h,d,u,.4*f,.16*f,.34*f,g):l<.8?r.add("cone6",12577279,{rough:.1,em:2779802,emI:.5},h,d,u,.1,.45*f,.1,g,(n()-.5)*.5,(n()-.5)*.5):r.add("rock",10138828,{flat:!0},h,d+.08,u,.25*f,.18*f,.22*f,g)},o=(h,d,u,l)=>{if(e==="meadow")r.add("cyl",6965804,{},h,d,u,.22*l,2.2*l,.22*l),r.add("low",5020208,{flat:!0},h,d+2.9*l,u,1.5*l,1.2*l,1.5*l,n()*6),r.add("low",7652426,{flat:!0},h+.5*l,d+3.6*l,u+.2*l,1*l,.85*l,1*l,n()*6);else if(e==="aqueduct")r.add("cyl",12170141,{},h,d,u,.5*l,(2.5+n()*3)*l,.5*l),r.add("box",11117710,{},h,d+.15,u,1.4*l,.3,1.4*l);else if(e==="foundry"){const f=(3+n()*4)*l;r.add("cyl",4869976,{metal:.5},h,d,u,.55*l,f,.55*l),r.add("cyl",16747034,{em:16734720,emI:2},h,d+f,u,.42*l,.08,.42*l),r.add("torus",13141546,{metal:.5},h,d+f*.6,u,.6*l,.6*l,.6*l,0,Math.PI/2)}else{r.add("cyl",5914672,{},h,d,u,.16*l,.9*l,.16*l);for(let f=0;f<3;f++)r.add("cone6",f%2?15398655:4160090,{flat:!0},h,d+(.7+f*.85)*l,u,(1.2-f*.3)*l,1.4*l,(1.2-f*.3)*l,f)}};for(const h of t.solids){if(h.mover||h.kind!=="normal"&&h.kind!=="ice")continue;const d=Math.min(40,Math.round(h.sx*h.sz*.3*i));for(let u=0;u<d;u++)a(h.x+(n()-.5)*(h.sx-.3),h.y,h.z+(n()-.5)*(h.sz-.3))}const c=Math.round(26*i)+6;for(let h=0,d=0;h<c&&d<400;d++){const u=t.solids[n()*t.solids.length|0],l=n()*Pe,f=17+n()*34,g=u.x+Math.cos(l)*f,v=u.z+Math.sin(l)*f,m=u.y-5+n()*12,p=3.5+n()*6;t.solids.some(M=>Math.abs(M.x-g)<M.sx/2+p/2+12&&Math.abs(M.z-v)<M.sz/2+p/2+12)||(h++,r.add("cyl",e==="meadow"?6270524:e==="aqueduct"?12170141:e==="foundry"?6054508:15135995,{flat:!0},g,m-.5,v,p/2,.5,p/2,n()*6),r.add("cone6",e==="meadow"?9067068:e==="aqueduct"?9078383:e==="foundry"?4080459:8103624,{flat:!0},g,m-.5,v,p/2*.96,-(p*.6+2),p/2*.96,n()*6),o(g+(n()-.5)*p*.3,m,v+(n()-.5)*p*.3,.8+n()*.6),p>6&&o(g+p*.25,m,v-p*.2,.6+n()*.4))}r.build(this.group,this.r.quality==="high")}buildHazards(){const t=new kc;for(const e of this.sim.hazards){const n=e.spec;if(n.type==="spikes"){const i=Math.max(1,Math.round((n.maxX-n.minX)/.55)),r=Math.max(1,Math.round((n.maxZ-n.minZ)/.55));t.add("box",2895670,{metal:.4},(n.minX+n.maxX)/2,n.y+.03,(n.minZ+n.maxZ)/2,n.maxX-n.minX,.06,n.maxZ-n.minZ);for(let a=0;a<i;a++)for(let o=0;o<r;o++)t.add("cone6",14212582,{metal:.7,rough:.25},n.minX+(a+.5)*(n.maxX-n.minX)/i,n.y,n.minZ+(o+.5)*(n.maxZ-n.minZ)/r,.14,.5,.14)}else if(n.type==="fire"){const i=Dt(this.group,[n.x,n.y,n.z]);B(i,"cyl",2895670,{s:[.55,.12,.55],metal:.5}),B(i,"cyl",16747034,{s:[.32,.14,.32],em:16734720,emI:1.5,shadow:!1});const r=Dt(i);B(r,"cone",16742938,{s:[.7,3.2,.7],basic:!0,opacity:.75,shadow:!1}),B(r,"cone",16769354,{s:[.4,2.3,.4],basic:!0,add:!0,shadow:!1}),this.hazards.push({h:e,o:i,o2:r})}else if(n.type==="saw"){Math.hypot(n.dx,n.dz),t.add("box",2895670,{metal:.5},n.x+n.dx/2,n.y+.02,n.z+n.dz/2,Math.abs(n.dx)+.3||.2,.05,Math.abs(n.dz)+.3||.2);const i=Dt(this.group,[n.x,n.y+.55,n.z]),r=Dt(i);r.rotation.x=Math.PI/2,Math.abs(n.dz)>Math.abs(n.dx)&&(i.rotation.y=Math.PI/2),B(r,"disc",14212582,{s:[.8,.7,.8],metal:.8,rough:.2});for(let a=0;a<10;a++)B(r,"cone4",14212582,{s:[.16,.3,.05],p:[Math.cos(a*.628)*.78,0,Math.sin(a*.628)*.78],r:[0,-a*.628,-Math.PI/2],metal:.8,rough:.2});B(r,"disc",15222842,{s:[.3,.9,.3],em:8002056}),this.hazards.push({h:e,o:i,o2:r})}else{const i=Dt(this.group,[n.x,n.y,n.z]),r=new ie(He.box(),this.tmat("hazard"));r.scale.set(n.sx*.96,2.4,n.sz*.96),r.castShadow=!0,i.add(r),B(i,"cyl",4869976,{s:[.25,12,.25],p:[0,5,0],metal:.6}),this.hazards.push({h:e,o:i,o2:r})}}for(const e of this.sim.winds)if(e.fy>0){const n=new ie(He.cyl(),dn(16777215,{basic:!0,opacity:.1,double:!0}));n.scale.set((e.maxX-e.minX)/2,e.maxY-e.minY,(e.maxZ-e.minZ)/2),n.position.set((e.minX+e.maxX)/2,e.minY,(e.minZ+e.maxZ)/2),this.group.add(n)}t.build(this.group,!0)}buildPickups(){this.theme.accent,this.emberList=this.sim.pickups.filter(t=>t.spec.type==="ember"),this.embers=new za(He.oct(),dn(16756784,{em:16742928,emI:1.6,rough:.3}),Math.max(1,this.emberList.length)),this.embers.frustumCulled=!1,this.group.add(this.embers);for(const t of this.sim.pickups){const e=t.spec;if(e.type==="ember")continue;const n=Dt(this.group,[t.x,t.y,t.z]);if(e.type==="relic")B(n,"oct",16769354,{s:[.34,.5,.34],em:16752656,emI:1.2,metal:.6,rough:.2}),B(n,"ring",16774848,{s:.6,basic:!0,add:!0}),B(n,"ring",16774848,{s:.6,basic:!0,add:!0,r:[Math.PI/2,0,0]});else if(e.type==="heart"){for(const i of[-1,1])B(n,"sphere",16730730,{s:.2,p:[.13*i,.1,0],em:10489904,emI:.8});B(n,"cone",16730730,{s:[.3,.42,.2],p:[0,.06,0],r:[Math.PI,0,0],em:10489904,emI:.8})}else if(e.type==="power"){const i=e.power==="shield"?5814527:e.power==="magnet"?14183167:16769354;B(n,"sphere",i,{s:.3,em:i,emI:.9,rough:.2}),B(n,"sphere",16777215,{s:.42,basic:!0,opacity:.22,shadow:!1}),e.power==="shield"?B(n,"dome",16777215,{s:[.2,.26,.08],p:[0,-.08,-.26],basic:!0,shadow:!1}):e.power==="magnet"?B(n,"torus",16777215,{s:.16,p:[0,0,-.26],basic:!0,shadow:!1}):B(n,"cone4",16777215,{s:[.12,.34,.04],p:[0,-.16,-.28],basic:!0,shadow:!1}),B(n,"ring",i,{s:.55,basic:!0,add:!0})}else{for(let i=0;i<4;i++)B(n,"cone6",11068671,{s:[.22-i*.03,1.2-i*.22,.22-i*.03],p:[Math.cos(i*1.9)*.3*Math.min(1,i),0,Math.sin(i*1.9)*.3*Math.min(1,i)],r:[Math.sin(i*1.9)*.3*Math.min(1,i),0,-Math.cos(i*1.9)*.3*Math.min(1,i)],em:2788040,emI:.9,rough:.1,opacity:.88});B(n,"sphere",16756784,{s:.12,p:[0,.5,0],em:16742928,emI:2.5,shadow:!1})}this.items.set(t,n)}}brazier(t,e){const n=Dt(t);B(n,"cyl",6972504,{s:[.2*e,1.1*e,.2*e],flat:!0}),B(n,"cyl",9077880,{s:[.5*e,.14*e,.5*e],flat:!0}),B(n,"dome",4866104,{s:[.52*e,.4*e,.52*e],p:[0,1.45*e,0],r:[Math.PI,0,0],metal:.5,double:!0});const i=Dt(n,[0,1.4*e,0]);return B(i,"cone",16747034,{s:[.4*e,1.1*e,.4*e],basic:!0,opacity:.85,shadow:!1}),B(i,"cone",16771466,{s:[.22*e,.7*e,.22*e],basic:!0,add:!0,shadow:!1}),i.visible=!1,{g:n,f:i}}buildMarkers(){for(const n of this.sim.checkpoints){const{g:i,f:r}=this.brazier(this.group,1);i.position.set(n.spec.x,n.spec.y,n.spec.z),B(i,"ring",this.theme.accent,{s:1.5,p:[0,.06,0],basic:!0,add:!0}),this.cps.push({g:i,flame:r,lit:!1})}const t=this.sim.data.goal;this.goal=Dt(this.group,[t.x,t.y,t.z]),B(this.goal,"cyl",9077880,{s:[1.6,.35,1.6],flat:!0}),B(this.goal,"cyl",10131082,{s:[1.1,.7,1.1],flat:!0});const e=this.brazier(this.goal,2.4);e.g.position.y=.7,this.goalFlame=e.f,B(this.goal,"ring",16769354,{s:1.9,p:[0,.4,0],basic:!0,add:!0}),this.goalLock=B(this.goal,"cone6",11068671,{s:[1.5,5.2,1.5],p:[0,.6,0],rough:.1,opacity:.55,em:2788040,emI:.5,shadow:!1}),this.goal.visible=this.sim.goalOpen}addEnemy(t){const e=new k0(t);this.enemies.set(t,e),this.group.add(e.root)}bind(){const t=this.sim.ev,e=this.particles,n=this.theme.accent,i=this.sim.data.theme==="summit"?16777215:this.sim.data.theme==="foundry"?9076856:15260864;t.on("jump",(r,a,o,c)=>e.burst(r,a+.1,o,c===2?{n:14,color:16761402,color2:16774848,speed:2.5,life:.45,size:.3,spread:.6,up:-1}:{n:6,color:i,speed:1.6,life:.35,size:.3,spread:.3})),t.on("land",(r,a,o)=>e.burst(r,a+.05,o,{n:9,color:i,speed:2.4,life:.4,size:.34,spread:.3})),t.on("step",(r,a,o)=>e.burst(r,a+.05,o,{n:2,color:i,speed:.8,life:.3,size:.22,spread:.4})),t.on("dash",(r,a,o)=>e.burst(r,a+.5,o,{n:16,color:16747034,color2:16771466,speed:2.2,life:.4,size:.4})),t.on("whip",(r,a,o)=>{for(let c=0;c<18;c++){const h=c/18*Pe;e.one(r+Math.cos(h)*1.3,a+.55,o+Math.sin(h)*1.3,Math.cos(h)*3.5,.4,Math.sin(h)*3.5,this.col.setHex(c%2?16747034:16771466),.32,.42,0,3)}}),t.on("slamLand",(r,a,o)=>{this.shake=.45;for(let c=0;c<30;c++){const h=c/30*Pe;e.one(r,a+.15,o,Math.cos(h)*9,.6,Math.sin(h)*9,this.col.setHex(c%3?16747034:16774848),.4,.55,0,4)}e.burst(r,a+.1,o,{n:14,color:i,speed:4,life:.6,size:.5,spread:.5,up:2,gravity:6})}),t.on("playerHurt",(r,a,o)=>{this.shake=.35,e.burst(r,a+.6,o,{n:16,color:16730698,color2:16777215,speed:4,life:.5,size:.36})}),t.on("playerDied",(r,a,o)=>e.burst(r,a+.6,o,{n:40,color:16747034,color2:4868682,speed:5,life:.9,size:.45,up:2,gravity:4})),t.on("shieldBreak",(r,a,o)=>e.burst(r,a+.6,o,{n:26,color:8378623,color2:16777215,speed:6,life:.5,size:.36})),t.on("respawn",(r,a,o)=>e.burst(r,a+.6,o,{n:26,color:16761402,color2:16777215,speed:3,life:.7,size:.4,up:2})),t.on("pickup",(r,a,o,c)=>{const h=r.spec.type;e.burst(a,o,c,h==="ember"?{n:6,color:16756784,color2:16774848,speed:2,life:.35,size:.26}:{n:30,color:h==="heart"?16730730:h==="relic"?16769354:n,color2:16777215,speed:5,life:.7,size:.4});const d=this.items.get(r);d&&(d.visible=!1)}),t.on("crystalBreak",(r,a,o,c)=>{e.burst(a,o+.5,c,{n:26,color:11068671,color2:16777215,speed:5,life:.6,size:.36,up:2,gravity:9}),e.burst(a,o+.6,c,{n:8,color:16756784,speed:3,life:.5,size:.34,up:3});const h=this.items.get(r);h&&(h.visible=!1)}),t.on("checkpoint",(r,a,o,c)=>e.burst(a,o+1.5,c,{n:40,color:16747034,color2:16771466,speed:4.5,life:.8,size:.45,up:3})),t.on("goal",(r,a,o)=>{for(let c=0;c<4;c++)e.burst(r,a+3+c,o,{n:40,color:16761402,color2:16777215,speed:7,life:1.4,size:.5,up:4,gravity:3})}),t.on("enemyDie",(r,a,o)=>e.burst(r,a+.4,o,{n:22,color:12577279,color2:16777215,speed:4.5,life:.55,size:.42,up:1.5,gravity:6})),t.on("enemyHit",(r,a,o)=>e.burst(r,a+.5,o,{n:10,color:16777215,speed:3.5,life:.3,size:.32})),t.on("stomp",(r,a,o)=>e.burst(r,a,o,{n:10,color:16774848,speed:3.5,life:.3,size:.32,spread:.3})),t.on("clang",(r,a,o)=>e.burst(r,a,o,{n:12,color:16774848,color2:16777215,speed:6,life:.25,size:.26})),t.on("deflect",(r,a,o)=>e.burst(r,a,o,{n:10,color:n,color2:16777215,speed:4,life:.3,size:.3})),t.on("enemyBonk",(r,a,o)=>{e.burst(r,a+.8,o,{n:12,color:16773754,speed:3,life:.5,size:.3})}),t.on("enemyAlert",(r,a,o,c)=>e.burst(r,a+(c==="bat"?.9:1.5),o,{n:5,color:16734778,speed:1,life:.4,size:.34,up:1.5})),t.on("enemyShoot",(r,a,o)=>e.burst(r,a,o,{n:8,color:n,speed:2.5,life:.3,size:.3})),t.on("enemySpawn",r=>{this.addEnemy(r),e.burst(r.x,r.y+.5,r.z,{n:20,color:12577279,speed:3,life:.6,size:.4,up:2})}),t.on("enemyRemoved",r=>{const a=this.enemies.get(r);a&&(this.group.remove(a.root),this.enemies.delete(r))}),t.on("bouncePad",(r,a,o)=>{const c=this.pads.find(h=>Math.abs(h.s.x-r)<h.s.sx&&Math.abs(h.s.z-o)<h.s.sz);c&&(c.t=0),e.burst(r,a,o,{n:12,color:n,color2:16777215,speed:3,life:.4,size:.34,up:3})}),t.on("crumbleFall",r=>{const a=r.solid;e.burst((a.minX+a.maxX)/2,a.maxY,(a.minZ+a.maxZ)/2,{n:14,color:12035466,speed:2.5,life:.6,size:.4,gravity:9})}),t.on("crusherHit",(r,a,o)=>{e.burst(r,a+.1,o,{n:14,color:i,speed:5,life:.4,size:.4,spread:.2});const c=this.sim.player.body;Math.hypot(c.x-r,c.z-o)<12&&(this.shake=Math.max(this.shake,.18))}),t.on("bossSlam",(r,a,o)=>{this.shake=.6,e.burst(r,a+.2,o,{n:40,color:i,color2:n,speed:8,life:.7,size:.6,spread:.3,up:2,gravity:6})}),t.on("rainHit",(r,a,o)=>{e.burst(r,a+.2,o,{n:14,color:n,color2:16777215,speed:5,life:.45,size:.4,up:2,gravity:8})}),t.on("bossHit",(r,a,o)=>{this.shake=.5,e.burst(r,a+2,o,{n:50,color:16769354,color2:16777215,speed:9,life:.7,size:.5})}),t.on("bossTeleport",(r,a,o)=>e.burst(r,a+2,o,{n:40,color:n,color2:16777215,speed:5,life:.6,size:.5})),t.on("bossPhase",(r,a,o)=>{this.shake=.8,e.burst(r,a+2,o,{n:70,color:16734778,color2:n,speed:10,life:.9,size:.6})}),t.on("bossDying",()=>{this.shake=1}),t.on("bossDefeated",(r,a,o)=>{this.shake=1;for(let c=0;c<3;c++)e.burst(r,a+1+c,o,{n:60,color:16769354,color2:16777215,speed:10,life:1.4,size:.6,up:3,gravity:4})})}update(t,e,n,i){const r=this.sim,a=this.particles,o=r.player,c=this.time+=t;if(this.player.update(o,t,e,n,i),this.shake>0&&(this.shake=Math.max(0,this.shake-t*1.8)),o.whipT>0||o.dashT>0||o.slamming){const l=this.player.tailTip;a.one(l.x,l.y,l.z,Math.random()-.5,1,Math.random()-.5,this.col.setHex(Math.random()>.5?16747034:16771466),.35,.5)}else if(Math.random()<t*14){const l=this.player.tailTip;a.one(l.x,l.y,l.z,0,.9,0,this.col.setHex(16756784),.4,.22)}if(o.swiftT>0&&o.speed>2&&Math.random()<t*30&&a.one(e,n+.3,i,0,.5,0,this.col.setHex(16769354),.4,.3),o.magnetT>0&&Math.random()<t*14){const l=Math.random()*Pe;a.one(e+Math.cos(l)*1.2,n+.6,i+Math.sin(l)*1.2,-Math.cos(l)*2,0,-Math.sin(l)*2,this.col.setHex(14183167),.5,.26)}const h=r.phys.groundBelow(e,n+.2,i);if(this.blob.visible=h>-1e6&&!o.dead,this.blob.visible){const l=Math.max(.25,1-(n-h)*.09);this.blob.position.set(e,h+.03,i),this.blob.scale.set(.5*l,.1,.5*l)}for(let l=0;l<r.movers.length;l++){const f=r.movers[l].solid;this.movers[l].position.set((f.minX+f.maxX)/2,(f.minY+f.maxY)/2,(f.minZ+f.maxZ)/2)}for(const[l,f]of this.crumbles){const g=f.userData.y;l.state===0?(f.visible=!0,f.position.y=g,f.rotation.z=0,Math.min(1,f.scale.y/l.solid.maxY||1)):l.state===1?(f.rotation.z=Math.sin(c*60)*.03,f.position.y=g+Math.sin(c*47)*.03):(f.position.y=g-l.t*l.t*16,f.visible=l.t<1.2)}for(const l of this.pads)l.t=Math.min(1,l.t+t*4),l.g.scale.y=1-Math.sin(l.t*Math.PI)*.45*(1-l.t)*2;this.convTex&&(this.convTex.offset.y-=t*1.3);for(const{h:l,o:f,o2:g}of this.hazards){const v=l.spec;v.type==="fire"?(g.visible=l.on,l.on&&g.scale.set(1+Math.sin(c*40)*.1,l.k*(1+Math.sin(c*31)*.08),1+Math.cos(c*37)*.1),l.warn&&Math.random()<t*40&&a.one(v.x,v.y+.2,v.z,(Math.random()-.5)*1.5,2+Math.random()*2,(Math.random()-.5)*1.5,this.col.setHex(16756784),.35,.24,4),l.on&&Math.random()<t*30&&a.one(v.x,v.y+2.6,v.z,Math.random()-.5,2,Math.random()-.5,this.col.setHex(4868682),.6,.5)):v.type==="saw"?(f.position.x=l.x,f.position.z=l.z,g.rotation.z=c*14,Math.random()<t*12&&a.one(l.x,v.y+.1,l.z,(Math.random()-.5)*3,2.5,(Math.random()-.5)*3,this.col.setHex(16771466),.25,.16,9)):v.type==="crusher"&&(g.position.y=(1-l.k)*3.6+1.2+(l.warn?Math.sin(c*70)*.05:0))}for(const l of r.winds){if(Math.abs((l.minX+l.maxX)/2-e)>30||Math.abs((l.minZ+l.maxZ)/2-i)>30)continue;if((l.period<=0||r.time%l.period<l.period*.6)&&Math.random()<t*(l.fy>0?26:34)){const g=l.minX+Math.random()*(l.maxX-l.minX),v=l.minZ+Math.random()*(l.maxZ-l.minZ);l.fy>0?a.one(g,l.minY+4+Math.random()*3,v,0,8,0,this.col.setHex(16777215),.9,.22):a.one(g-l.fx*.4,l.minY+.6+Math.random()*2.2,v-l.fz*.4,l.fx*2.2,0,l.fz*2.2,this.col.setHex(16777215),.6,.2)}}for(let l=0;l<this.emberList.length;l++){const f=this.emberList[l];f.taken?is.setScalar(0):is.set(.2,.3,.2),Ws.set(f.x,f.y+Math.sin(c*3+l)*.1,f.z),Vs.setFromEuler(Z0.set(0,c*2.5+l,0)),this.embers.setMatrixAt(l,Hc.compose(Ws,Vs,is))}this.embers.instanceMatrix.needsUpdate=!0;for(const[l,f]of this.items)l.taken||(l.spec.type!=="crystal"&&(f.rotation.y=c*1.8,f.position.y=l.y+Math.sin(c*2.4+l.x)*.12),l.spec.type==="relic"&&Math.random()<t*8&&a.one(l.x+(Math.random()-.5),l.y+(Math.random()-.5),l.z+(Math.random()-.5),0,.6,0,this.col.setHex(16771466),.7,.2));if(r.checkpoints.forEach((l,f)=>{const g=this.cps[f];g.flame.visible=l.lit,l.lit&&(g.flame.scale.set(1+Math.sin(c*20+f)*.12,1+Math.sin(c*27+f)*.15,1+Math.cos(c*23)*.12),Math.random()<t*10&&a.one(l.spec.x,l.spec.y+2.2,l.spec.z,(Math.random()-.5)*.6,1.8,(Math.random()-.5)*.6,this.col.setHex(16756784),.7,.22))}),this.goal.visible=r.goalOpen||!!r.boss,r.boss&&(this.goal.visible=r.goalOpen),this.goalLock.visible=!1,this.goalFlame.visible=r.finished,r.finished)this.goalFlame.scale.set(1+Math.sin(c*20)*.12,1.2+Math.sin(c*27)*.2,1+Math.cos(c*23)*.12),Math.random()<t*30&&a.one(r.data.goal.x,r.data.goal.y+5,r.data.goal.z,(Math.random()-.5)*3,4,(Math.random()-.5)*3,this.col.setHex(16761402),1.2,.35,2);else if(r.goalOpen&&Math.random()<t*10){const l=Math.random()*Pe;a.one(r.data.goal.x+Math.cos(l)*1.8,r.data.goal.y+.3,r.data.goal.z+Math.sin(l)*1.8,0,2.2,0,this.col.setHex(16769354),1,.26)}const d=60*60;for(const[l,f]of this.enemies){const g=(l.x-e)**2+(l.z-i)**2<d;f.root.visible=g,g&&f.update(t)}this.boss?.update(t);const u=r.boss;u&&u.state==="tired"&&Math.random()<t*20&&a.one(u.x+(Math.random()-.5)*3,u.y+3.5+Math.random(),u.z+(Math.random()-.5)*3,0,1,0,this.col.setHex(16773754),.6,.3),u&&u.state==="dying"&&Math.random()<t*60&&a.burst(u.x+(Math.random()-.5)*3,u.y+Math.random()*3.5,u.z+(Math.random()-.5)*3,{n:5,color:this.theme.accent,color2:16777215,speed:4,life:.5,size:.4});for(let l=0;l<r.projectiles.length;l++){const f=r.projectiles[l];is.setScalar(f.active?.3+Math.sin(c*30+l)*.04:0),Ws.set(f.x,f.y,f.z),Vs.identity(),this.shots.setMatrixAt(l,Hc.compose(Ws,Vs,is)),f.active&&Math.random()<t*30&&a.one(f.x,f.y,f.z,0,0,0,this.col.setHex(this.theme.accent),.3,.3)}for(this.shots.instanceMatrix.needsUpdate=!0,this.moteAcc+=t*18*this.r.density;this.moteAcc>1;){this.moteAcc--;const l=this.theme.moteMode,f=Math.random()*Pe,g=4+Math.random()*22;a.one(e+Math.cos(f)*g,n+(l==="fall"?6+Math.random()*6:-2+Math.random()*8),i+Math.sin(f)*g,(Math.random()-.5)*(l==="fall"?2:.6),l==="rise"?1.2:l==="fall"?-2.2:.15,(Math.random()-.5)*.6,this.col.setHex(this.theme.motes),3.5,l==="fall"?.16:.13)}a.update(t)}dispose(){this.sim.ev.clear(),this.group.traverse(t=>{const e=t;e.isInstancedMesh&&e.dispose()});for(const t of this.owned)t.dispose();this.particles.dispose(),this.group.removeFromParent()}}const $r=()=>new Promise(s=>requestAnimationFrame(()=>s()));class j0{constructor(){this.state="boot",this.audio=new kl,this.save=new E0,this.cam=new N0,this.sim=null,this.view=null,this.info=de[0],this.acc=0,this.last=0,this.time=0,this.inp=Nc(),this.prev={x:0,y:0,z:0},this.focus=new P,this.progress=0,this.endT=0,this.loadToken=0,this.statsFlushed=!1,this.frames=0}async boot(){const t=document.getElementById("game");this.save.load(),this.input=new Gl(t),this.ui=new U0({play:n=>this.startLevel(n),continueGame:()=>this.startLevel(this.save.data.last),newGame:()=>this.startLevel(de[0].id),resume:()=>this.resume(),restart:()=>this.startLevel(this.info.id),quit:()=>this.toMenu(),pause:()=>this.pause(),next:()=>{const n=de.indexOf(this.info);this.startLevel(de[Math.min(de.length-1,n+1)].id)},settingsChanged:()=>this.applySettings(),resetProgress:()=>{this.save.reset()},sound:n=>{this.audio.unlock(),this.audio.sfx(n)}},this.save,this.input),this.ui.loading(.05,"Starting the engine…");try{this.renderer=new S0(t)}catch(n){throw this.ui.fatal("This device or browser could not start 3D graphics (WebGL). Try updating your browser, enabling hardware acceleration, or using another device."),n}this.renderer.onContextChange=n=>{n?(this.pause(),this.ui.toast("Graphics were interrupted — restoring…")):this.ui.toast("Graphics restored")},this.applySettings();for(let n=0;n<Xr.length;n++)Ha(Xr[n]),this.ui.loading(.1+.5*(n+1)/Xr.length,"Painting the world…"),await $r();this.input.onDevice=()=>this.refreshTouch();const e=()=>this.audio.unlock();window.addEventListener("pointerdown",e),window.addEventListener("keydown",e),window.addEventListener("touchend",e),document.addEventListener("visibilitychange",()=>{document.hidden?(this.pause(),this.audio.suspend(!0)):this.audio.suspend(!1)}),window.addEventListener("blur",()=>this.pause()),window.addEventListener("resize",()=>this.view?.particles.setScale(window.innerHeight)),this.ui.loading(.7,"Building the meadow…"),await this.buildLevel(this.save.data.last,.7,1),this.state="menu",this.audio.music("menu"),this.ui.show("menu"),this.last=performance.now(),requestAnimationFrame(n=>this.loop(n))}applySettings(){const t=this.save.data.settings;this.audio.setVolumes(t.music,t.sfx),this.input.sensitivity=t.sensitivity,this.input.invertX=t.invertX,(this.renderer&&this.renderer.setting!==t.quality||this.frames===0)&&this.renderer?.setQuality(t.quality),this.refreshTouch()}refreshTouch(){const t=this.save.data.settings.touch,e=(t==="on"||t==="auto"&&this.input.device==="touch")&&this.state==="playing";this.ui?.touch(e)}async buildLevel(t,e=0,n=1){const i=de.find(o=>o.id===t)||de[0],r=await Yl(i.id);this.ui.loading(e+(n-e)*.4),await $r(),this.flushStats(),this.view?.dispose(),this.sim=new D0(r),this.info=i,this.renderer.setTheme(r.theme,r.killY+5),this.view=new $0(this.sim,this.renderer),this.renderer.scene.add(this.view.group);const a=r.spawn;this.cam.snap(a.x,a.y,a.z,a.yaw),this.prev={x:a.x,y:a.y,z:a.z},this.progress=0,this.acc=0,this.statsFlushed=!1,this.bindSim(this.sim),this.renderer.gl.compile(this.renderer.scene,this.renderer.camera),this.ui.loading(n),await $r()}async startLevel(t){const e=de.findIndex(r=>r.id===t);if(e<0||!this.save.isUnlocked(e))return;const n=++this.loadToken;this.state="loading",this.ui.show(null),this.ui.hud(!1),this.refreshTouch(),await this.ui.fade(!0);try{await this.buildLevel(t)}catch(r){console.error(r),this.ui.fade(!1),this.ui.toast("Could not load that level. Check your connection and try again."),this.state="menu",this.ui.show("menu");return}if(n!==this.loadToken)return;const i=this.sim.data;this.save.data.last=t,this.save.persist(),this.audio.music(i.theme),this.audio.duck(!1),this.input.clearPressed(),this.ui.hud(!0),this.ui.boss(null),this.ui.banner(`World ${i.world} · ${Gc[i.world-1]}`,i.name,i.subtitle,i.hint),this.state="playing",this.refreshTouch(),this.ui.fade(!1)}async toMenu(){this.flushStats(),this.state="menu",this.ui.hud(!1),this.refreshTouch(),this.audio.music("menu"),this.audio.duck(!1),this.ui.show("menu")}pause(){this.state==="playing"&&(this.state="paused",this.audio.duck(!0),this.input.releaseAll(),this.refreshTouch(),document.getElementById("pauseLevel").textContent=`${this.info.id} · ${this.info.name}`,this.ui.show("pause"))}resume(){this.state==="paused"&&(this.state="playing",this.audio.duck(!1),this.input.clearPressed(),this.ui.show(null),this.refreshTouch(),this.last=performance.now())}flushStats(){const t=this.sim;if(!t||this.statsFlushed||this.state==="boot"||this.state==="menu")return;this.statsFlushed=!0;const e=this.save.data.stats;e.embers+=t.embers,e.kills+=t.kills,e.deaths+=t.deaths,e.playtime+=t.time,this.save.persist();for(const n of Pc(this.save,null))this.achievementToast(n.name)}achievementToast(t){this.ui.toast(`🏆 Achievement: <b>${t}</b>`),this.audio.sfx("achieve")}bindSim(t){const e=t.ev,n=this.audio,i=(r,a)=>e.on(r,()=>n.sfx(a));e.on("jump",(r,a,o,c)=>n.sfx(c===2?"jump2":"jump")),e.on("step",(r,a,o,c)=>n.sfx(c==="ice"?"stepIce":t.data.theme==="foundry"||c==="conveyor"?"stepMetal":"step"));for(const[r,a]of[["land","land"],["grab","land"],["climb","jump"],["whip","whip"],["dash","dash"],["slamStart","slamStart"],["slamLand","slam"],["playerHurt","hurt"],["playerDied","die"],["shieldBreak","shieldBreak"],["crystalBreak","crystal"],["stomp","stomp"],["enemyDie","enemyDie"],["enemyHit","enemyHit"],["clang","clang"],["enemyAlert","alert"],["enemyShoot","shoot"],["enemyCharge","charge"],["enemyBonk","bonk"],["bouncePad","bounce"],["crumbleStart","crumble"],["fell","fell"],["respawn","respawn"],["bossSlam","bossSlam"],["bossTired","bossTired"],["bossTeleport","bossTele"],["bossPhase","bossRoar"],["rainHit","rain"],["deflect","deflect"],["bossDying","bossDown"]])i(r,a);e.on("crusherHit",(r,a,o)=>{const c=t.player.body;Math.hypot(c.x-r,c.z-o)<16&&n.sfx("crusher",.7)}),e.on("pickup",r=>{const a=r.spec.type;n.sfx(a==="ember"?"ember":a==="relic"?"relic":a==="heart"?"heart":"power"),a==="relic"&&this.ui.toast(`Relic found <b>${t.relics.filter(Boolean).length}/${t.relics.length}</b>`),a==="power"&&this.ui.toast(r.spec.power==="shield"?"<b>Shield</b> — blocks one hit":r.spec.power==="magnet"?"<b>Magnet</b> — embers fly to you":"<b>Swift</b> — run faster")}),e.on("checkpoint",()=>{n.sfx("checkpoint"),this.ui.toast("Checkpoint lit")}),e.on("bossStart",r=>{n.music("boss"),n.sfx("bossRoar"),this.ui.boss(r,1)}),e.on("bossHit",(r,a,o,c)=>{n.sfx("bossHit"),this.ui.boss(t.boss.spec.name,c)}),e.on("bossDefeated",()=>{n.music(t.data.theme),this.ui.boss(null),this.ui.toast("The beacon is free — <b>light it!</b>")}),e.on("goal",()=>{n.sfx("win"),n.music(""),this.state="ending",this.endT=2.6,this.refreshTouch()}),e.on("gameOver",()=>{n.sfx("lose"),n.music(""),this.flushStats(),this.state="gameover",this.refreshTouch(),this.ui.show("gameover")})}finish(){const t=this.sim,e=t.data,n=Bt.score,i=Math.max(0,Math.round((e.par*1.6-t.time)*12)),r=t.deaths===0?n.noDeath:0,a=t.score+i+r,o=t.relics.length>0&&t.relics.every(Boolean),c=1+((e.boss?t.deaths===0:o)?1:0)+(t.time<=e.par?1:0),h=this.save.complete(e.id,a,t.time,t.relics,c);this.flushStats();for(const l of Pc(this.save,{id:e.id,boss:!!e.boss,hits:t.hits,deaths:t.deaths,time:t.time,par:e.par,relicsAll:o}))this.achievementToast(l.name);const d=de.indexOf(this.info)===de.length-1,u=[["Embers",`${t.embers} / ${t.totalEmbers}`],["Enemies defeated",String(t.kills)],...e.boss?[]:[["Relics",`${t.relics.filter(Boolean).length} / ${t.relics.length}`]],["Time (target "+ls(e.par)+")",ls(t.time)],["Level score",t.score.toLocaleString()],["Time bonus","+"+i.toLocaleString()],["No lives lost","+"+r.toLocaleString()]];this.ui.hud(!1),this.ui.results({title:d?"The Last Beacon Burns!":e.boss?`${e.boss.name} Defeated!`:"Beacon Relit!",rows:u,total:a,stars:c,newBest:h,hasNext:!d,note:d?"You have relit every beacon. Thank you for playing Embertail!":`Stars: finish · ${e.boss?"lose no lives":"find all 3 relics"} · beat ${ls(e.par)}`}),this.state="complete"}loop(t){requestAnimationFrame(o=>this.loop(o));const e=Math.min(.1,(t-this.last)/1e3);this.last=t,this.frames++,this.input.poll(e),this.input.consume("pause")&&(this.state==="playing"?this.pause():this.state==="paused"&&this.ui.screen==="pause"&&this.resume());const n=this.sim,i=this.view;if(!n||!i)return;const r=n.player.body;let a=1;if(this.state==="playing"||this.state==="ending"){const[o,c]=this.input.move(),[h,d,u,l]=this.cam.basis(),f=this.inp;f.mx=u*o+h*c,f.mz=l*o+d*c,f.jumpHeld=this.input.held("jump"),f.sprint=this.input.held("sprint"),f.jump=this.input.consume("jump"),f.whip=this.input.consume("whip"),f.dash=this.input.consume("dash"),f.slam=this.input.consume("slam"),this.acc+=e;let g=0;for(;this.acc>=Bt.step&&g<5;)this.prev.x=r.x,this.prev.y=r.y,this.prev.z=r.z,n.step(Bt.step,f),f.jump=f.whip=f.dash=f.slam=!1,this.acc-=Bt.step,g++;g===5&&(this.acc=0),a=this.acc/Bt.step;const[v,m]=this.input.look(e),p=Math.hypot(r.x-this.prev.x,r.y-this.prev.y,r.z-this.prev.z)>3,M=p?r.x:this.prev.x+(r.x-this.prev.x)*a,E=p?r.y:this.prev.y+(r.y-this.prev.y)*a,_=p?r.z:this.prev.z+(r.z-this.prev.z)*a;p&&this.cam.snap(r.x,r.y,r.z,n.respawnAt.yaw);const L=this.save.data.settings.shake?i.shake:0,w=!!n.boss&&n.boss.state!=="sleep"&&!n.boss.defeated;this.cam.update(this.renderer.camera,e,M,E,_,r.onGround,this.state==="playing"?o:0,v,m,w,L),i.update(e,M,E,_),this.focus.set(M,E,_),r.ground&&(this.progress=Math.max(this.progress,r.ground.id/n.data.solids.length)),n.finished&&(this.progress=1),this.ui.updateHud(n,e,this.progress),this.state==="ending"&&(this.endT-=e)<=0&&this.finish()}else this.state==="menu"&&(this.cam.update(this.renderer.camera,e,r.x,r.y,r.z,!0,0,e*.12,0,!1,0),i.update(e,r.x,r.y,r.z),this.focus.set(r.x,r.y,r.z));this.time+=e,this.renderer.update(e,this.time,this.focus),this.renderer.render()}debugStep(t,e={}){const n={...Nc(),...e};for(let i=0;i<t&&this.sim;i++)this.sim.step(Bt.step,n),n.jump=n.whip=n.dash=n.slam=!1}}const Il=new j0;new URLSearchParams(location.search).has("debug")&&(window.__game=Il);Il.boot().catch(s=>{console.error(s);const t=document.getElementById("fatal");t.classList.contains("hidden")&&(document.getElementById("fatalText").textContent="Something went wrong while starting the game. Please reload the page.",t.classList.remove("hidden"),document.getElementById("loading").classList.add("hidden"))});

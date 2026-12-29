(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const z=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760,2093],ce=[523.25,0,659.25,783.99,659.25,0,523.25,0,392,0,493.88,587.33,659.25,0,587.33,0,440,0,523.25,659.25,783.99,0,659.25,0,349.23,0,440,523.25,587.33,0,523.25,0],he=[130.81,98,110,87.31];class Fe{ctx=null;muted=!1;bgmEnabled=!0;bgmTimer=null;bgmStep=0;bgmPausedByHidden=!1;lastHitMs=0;lastBreakMs=0;noiseBuffer=null;setMuted(e){this.muted=e,e?this.stopBgmLoop():this.bgmEnabled&&this.ctx&&!this.bgmPausedByHidden&&this.startBgmLoop()}setBgmEnabled(e){this.bgmEnabled=e,e?!this.muted&&this.ctx&&!this.bgmPausedByHidden&&this.startBgmLoop():this.stopBgmLoop()}setHidden(e){this.bgmPausedByHidden=e,e?this.stopBgmLoop():this.bgmEnabled&&!this.muted&&this.ctx&&this.startBgmLoop()}unlock(){try{if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildNoiseBuffer()}this.ctx.state==="suspended"&&this.ctx.resume(),this.bgmEnabled&&!this.muted&&!this.bgmPausedByHidden&&this.startBgmLoop()}catch{}}startBgmLoop(){this.bgmTimer===null&&(this.bgmTimer=window.setInterval(()=>{this.muted||!this.bgmEnabled||this.bgmPausedByHidden||!this.ctx||this.ctx.state!=="running"||this.playBgmTick()},265))}stopBgmLoop(){this.bgmTimer!==null&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}playMarimbaTone(e,t,s,i){if(!this.ctx)return;const a=this.ctx.createOscillator(),o=this.ctx.createOscillator(),l=this.ctx.createGain(),r=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,i),o.type="sine",o.frequency.setValueAtTime(e*4,i),l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(t,i+.006),l.gain.exponentialRampToValueAtTime(8e-4,i+s),r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(t*.22,i+.003),r.gain.exponentialRampToValueAtTime(5e-4,i+.045),a.connect(l),l.connect(this.ctx.destination),o.connect(r),r.connect(this.ctx.destination),a.start(i),a.stop(i+s+.01),o.start(i),o.stop(i+.055)}playBgmTick(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.bgmStep%ce.length;this.bgmStep+=1;const s=ce[t];if(s>0&&this.playMarimbaTone(s,.024,.22,e),t%8===0||t%8===4){const i=he[Math.floor(t/8)%he.length],a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(i,e),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(t%8===0?.032:.02,e+.015),o.gain.exponentialRampToValueAtTime(8e-4,e+.42),a.connect(o),o.connect(this.ctx.destination),a.start(e),a.stop(e+.44)}if(this.noiseBuffer&&t%2===1){const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(5200,e);const o=this.ctx.createGain();o.gain.setValueAtTime(.008,e),o.gain.exponentialRampToValueAtTime(5e-4,e+.04),i.connect(a),a.connect(o),o.connect(this.ctx.destination),i.start(e),i.stop(e+.045)}}buildNoiseBuffer(){if(!this.ctx)return;const e=Math.floor(this.ctx.sampleRate*.3),t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=t.getChannelData(0);for(let i=0;i<e;i++)s[i]=Math.random()*2-1;this.noiseBuffer=t}playHit(e,t=!1){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const s=performance.now();if(s-this.lastHitMs<24)return;this.lastHitMs=s;const i=this.ctx.currentTime,a=Math.min(z.length-1,Math.max(0,e%z.length)),o=z[a]*(t?1.25:1);if(this.playMarimbaTone(o,t?.14:.095,t?.14:.09,i),this.noiseBuffer){const l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(t?3200:2100,i),r.Q.value=2.4;const c=this.ctx.createGain();c.gain.setValueAtTime(t?.07:.035,i),c.gain.exponentialRampToValueAtTime(8e-4,i+.024),l.connect(r),r.connect(c),c.connect(this.ctx.destination),l.start(i),l.stop(i+.028)}}playCoinTick(e=0){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const t=this.ctx.currentTime,s=1318.5*Math.pow(1.06,e%8);[s,s*2.42].forEach((i,a)=>{if(!this.ctx)return;const o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(i,t),l.gain.setValueAtTime(a===0?.085:.04,t),l.gain.exponentialRampToValueAtTime(8e-4,t+(a===0?.11:.07)),o.connect(l),l.connect(this.ctx.destination),o.start(t),o.stop(t+.12)})}playBreak(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=performance.now();if(e-this.lastBreakMs<35)return;this.lastBreakMs=e;const t=this.ctx.currentTime,s=this.ctx.createOscillator(),i=this.ctx.createGain();if(s.type="sine",s.frequency.setValueAtTime(240,t),s.frequency.exponentialRampToValueAtTime(68,t+.1),i.gain.setValueAtTime(.2,t),i.gain.exponentialRampToValueAtTime(.001,t+.11),s.connect(i),i.connect(this.ctx.destination),s.start(t),s.stop(t+.12),this.noiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2600,t),o.Q.value=1.4;const l=this.ctx.createGain();l.gain.setValueAtTime(.11,t),l.gain.exponentialRampToValueAtTime(.001,t+.075),a.connect(o),o.connect(l),l.connect(this.ctx.destination),a.start(t),a.stop(t+.085)}}playBomb(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),s=this.ctx.createGain();if(t.type="sine",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(34,e+.28),s.gain.setValueAtTime(.28,e),s.gain.exponentialRampToValueAtTime(.001,e+.3),t.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.31),this.noiseBuffer){const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1100,e),a.frequency.exponentialRampToValueAtTime(180,e+.24);const o=this.ctx.createGain();o.gain.setValueAtTime(.22,e),o.gain.exponentialRampToValueAtTime(.001,e+.25),i.connect(a),a.connect(o),o.connect(this.ctx.destination),i.start(e),i.stop(e+.26)}}playBumper(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;this.playMarimbaTone(1046.5,.13,.16,e),this.playMarimbaTone(1567.98,.07,.14,e+.015)}playLaser(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(1500,e),t.frequency.exponentialRampToValueAtTime(380,e+.12),s.type="bandpass",s.frequency.setValueAtTime(1200,e),i.gain.setValueAtTime(.12,e),i.gain.exponentialRampToValueAtTime(.001,e+.13),t.connect(s),s.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.14)}playOrb(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;this.playMarimbaTone(783.99,.11,.12,e),this.playMarimbaTone(1174.66,.12,.16,e+.05)}playOverdrive(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((t,s)=>{this.playMarimbaTone(t,.13,.24,e+s*.045)})}playUiClick(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;this.playMarimbaTone(680,.075,.055,e)}playUpgrade(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;[523.25,659.25,1046.5].forEach((t,s)=>{this.playMarimbaTone(t,.13,.2,e+s*.055)})}playVictory(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.51].forEach((t,s)=>{this.playMarimbaTone(t,.14,.34,e+s*.08)})}playDefeat(){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;[440,392,329.63].forEach((t,s)=>{this.playMarimbaTone(t,.11,.28,e+s*.13)})}}const v={DESIGN_W:720,DESIGN_H:1280,COLS:7,ROWS:10,PADDING_X:38,TOP_Y:162,CELL_W:92,CELL_H:76,DANGER_ROW:8,FAIL_ROW:9,LAUNCH_Y:1020,FLOOR_Y:1054,BALL_RADIUS:11,BALL_SPEED:1060,FIRE_INTERVAL:.068,MAX_ACTIVE_BALLS:80},$=v.PADDING_X,D=v.PADDING_X+v.COLS*v.CELL_W,T=v.TOP_Y,O=v.FLOOR_Y;function K(n){const e=Math.max(1,Math.floor(n));return 10+Math.floor((e-1)*(e+4)/2)}function J(n){const e=Math.max(1,Math.floor(n));return Math.min(15,4+e)}function ue(n){const e=Math.max(1,Math.floor(n));return Math.min(.45,.05+.02*(e-1))}function fe(n){return 1+.08*(Math.max(1,Math.floor(n))-1)}function ve(n){return .1*(Math.max(1,Math.floor(n))-1)}function Q(n){return 30+25*(Math.max(1,Math.floor(n))-1)}function U(n,e){const t=Math.max(1,Math.floor(e));return n==="balls"?Math.round(80*Math.pow(1.38,t-1)/10)*10:Math.round(50*Math.pow(1.32,t-1)/10)*10}function V(n){return n==="balls"?11:15}function Me(n){return n>=3?.82:n>=2?.9:1}function ye(n){return n>=3?3:n===2?2:n===1?1:0}const Se=6,Ce=3,xe=10,E=[{id:"brass",name:"Brass Orb",unlockText:"Starter",unlockLevel:0,coreColor:"#FFE099",glowColor:"#FF9F1C",trailColor:"rgba(255, 178, 71, 0.55)",perkText:"Classic Forge"},{id:"plasma",name:"Plasma",unlockText:"Clear Lv.3",unlockLevel:3,coreColor:"#D6FBFF",glowColor:"#38E8FF",trailColor:"rgba(56, 232, 255, 0.6)",perkText:"+6% Charge"},{id:"frost",name:"Cryo Core",unlockText:"Clear Lv.6",unlockLevel:6,coreColor:"#E5FFF9",glowColor:"#72EFDD",trailColor:"rgba(114, 239, 221, 0.6)",perkText:"+3% Crit"},{id:"void",name:"Star Forge",unlockText:"Clear Lv.10",unlockLevel:10,coreColor:"#FFF0B8",glowColor:"#B565FF",trailColor:"rgba(181, 101, 255, 0.65)",perkText:"+8% DMG"},{id:"solar",name:"Solar Flare",unlockText:"30 Crystals",unlockLevel:-1,crystalPrice:30,coreColor:"#FFF6CC",glowColor:"#FF5E3A",trailColor:"rgba(255, 94, 58, 0.65)",perkText:"+5% Crit"},{id:"nova",name:"Hyper Nova",unlockText:"50 Crystals",unlockLevel:-1,crystalPrice:50,coreColor:"#FFFFFF",glowColor:"#52E588",trailColor:"rgba(82, 229, 136, 0.68)",perkText:"+1 Ball"}],de=[{day:1,label:"80 Gears",icon:"gear",coins:80},{day:2,label:"15 Gems",icon:"crystal",crystals:15},{day:3,label:"150 Gears",icon:"gear",coins:150},{day:4,label:"25 Gems",icon:"crystal",crystals:25},{day:5,label:"250 Gears",icon:"gear",coins:250},{day:6,label:"35 Gems",icon:"crystal",crystals:35},{day:7,label:"Solar + 50 Gems",icon:"crown",crystals:50,skinId:"solar"}],ee=[{id:"overclocked",name:"Overclocked",badge:"+40% CHARGE",desc:"Faster Overdrive, +20% brick HP",hpMult:1.2,chargeMult:1.4,critBonus:0,bombChanceBonus:.05,extraBumpers:!1},{id:"bomb_fiesta",name:"Powder Rush",badge:"2× BOMBS",desc:"Double Bombs every wave",hpMult:1.15,chargeMult:1,critBonus:0,bombChanceBonus:.25,extraBumpers:!1},{id:"glass_cannon",name:"Crit Frenzy",badge:"+25% CRIT",desc:"+25% Crit Rate, +30% brick HP",hpMult:1.3,chargeMult:1,critBonus:.25,bombChanceBonus:0,extraBumpers:!1},{id:"pinball_chaos",name:"Pinball Mania",badge:"4× BUMPERS",desc:"Extra Brass Bumpers in arena",hpMult:1.22,chargeMult:1.15,critBonus:.05,bombChanceBonus:.08,extraBumpers:!0}];function R(n=new Date){const e=n.getUTCFullYear(),t=String(n.getUTCMonth()+1).padStart(2,"0"),s=String(n.getUTCDate()).padStart(2,"0");return`${e}-${t}-${s}`}function ie(n){let e=0;for(let s=0;s<n.length;s++)e=e*31+n.charCodeAt(s)|0;const t=Math.abs(e)%ee.length;return ee[t]}function Y(){return{version:2,coins:0,crystals:0,highestClearedLevel:0,selectedLevel:1,winStreak:0,failStreakByLevel:{},workshop:{attack:1,balls:1,precision:1,furnace:1},selectedSkin:"brass",unlockedSkins:["brass"],lastFurnaceClaimAt:Date.now(),tutorialDone:!1,muted:!1,bgmEnabled:!0,aimMode:"slingshot",totalRuns:0,bestEndlessWave:0,checkinDay:0,lastCheckinDate:"",dailyCompletedDate:"",dailyBestWave:0,pendingStartDraft:!1,privacyConsentAccepted:!0}}const me="combo_pinball_forge_save_v1",ae="combo_pinball_forge_run_v1";function Be(){try{const n=localStorage.getItem(me);if(!n)return Y();const e=JSON.parse(n),t=Y(),s={...t,...e,version:2,workshop:{...t.workshop,...e.workshop??{}},failStreakByLevel:e.failStreakByLevel??{},unlockedSkins:Array.isArray(e.unlockedSkins)?e.unlockedSkins:["brass"]};return be(s),s}catch{return Y()}}function B(n){try{be(n),localStorage.setItem(me,JSON.stringify(n))}catch{}}function be(n){for(const e of E)e.unlockLevel>=0&&n.highestClearedLevel>=e.unlockLevel&&!n.unlockedSkins.includes(e.id)&&n.unlockedSkins.push(e.id)}function $e(n){try{localStorage.setItem(ae,JSON.stringify(n))}catch{}}function te(){try{const n=localStorage.getItem(ae);if(!n)return null;const e=JSON.parse(n);return!e||e.version!==1||!Array.isArray(e.bricks)?null:e}catch{return null}}function q(){try{localStorage.removeItem(ae)}catch{}}function j(n,e=Date.now()){const t=Se*3600,s=Math.max(0,Math.min(t,Math.floor((e-n.lastFurnaceClaimAt)/1e3))),i=Q(n.workshop.furnace);return{coins:Math.floor(s/3600*i),elapsedSeconds:s,maxSeconds:t}}const ge=[{levelId:1,chapter:1,name:"First Spark",subtitle:"Aim through the gaps for rapid bounces",tag:"tutorial",totalWaves:4,baseHp:25,waveHpStep:.08,rewardCoins:40,firstClearBonusCoins:40,unlockMilestoneText:"Unlocks your first Forge upgrade!",fixedPins:[],waves:[{wave:1,entries:[{col:1,type:"square",hpMult:.8},{col:2,type:"orb_plus_ball"},{col:3,type:"square",hpMult:.8},{col:4,type:"orb_plus_ball"},{col:5,type:"square",hpMult:.8}]},{wave:2,entries:[{col:0,type:"tri_br",hpMult:.85},{col:2,type:"square",hpMult:.9},{col:4,type:"square",hpMult:.9},{col:6,type:"tri_bl",hpMult:.85}]},{wave:3,entries:[{col:1,type:"square",hpMult:.95},{col:3,type:"orb_plus_ball"},{col:5,type:"square",hpMult:.95}]},{wave:4,entries:[{col:1,type:"square",hpMult:1},{col:2,type:"square",hpMult:1},{col:4,type:"square",hpMult:1},{col:5,type:"square",hpMult:1}]}],proceduralFallback:{minBricksPerWave:3,maxBricksPerWave:4,orbPerWave:1,bombChance:0,triangleChance:.2,seed:1001}},{levelId:2,chapter:1,name:"Powder Mill",subtitle:"Detonate Bomb crates for 3×3 chain blasts",tag:"mechanic_intro",totalWaves:5,baseHp:31,waveHpStep:.08,rewardCoins:58,firstClearBonusCoins:40,unlockMilestoneText:"Blueprint 2/3 · Auto Furnace Active",fixedPins:[],waves:[{wave:1,entries:[{col:2,type:"square",hpMult:.9},{col:3,type:"bomb",hpFixed:1},{col:4,type:"square",hpMult:.9},{col:5,type:"orb_plus_ball"}]},{wave:2,entries:[{col:1,type:"square",hpMult:.95},{col:2,type:"square",hpMult:.95},{col:4,type:"square",hpMult:.95},{col:5,type:"square",hpMult:.95}]},{wave:3,entries:[{col:1,type:"bomb",hpFixed:2},{col:2,type:"square",hpMult:1},{col:3,type:"orb_plus_ball"},{col:4,type:"square",hpMult:1},{col:5,type:"bomb",hpFixed:2}]},{wave:4,entries:[{col:0,type:"tri_br",hpMult:.95},{col:2,type:"square",hpMult:1},{col:3,type:"bomb",hpFixed:2},{col:4,type:"square",hpMult:1},{col:6,type:"tri_bl",hpMult:.95}]},{wave:5,entries:[{col:1,type:"square",hpMult:1.05},{col:2,type:"bomb",hpFixed:2},{col:3,type:"square",hpMult:1.1},{col:4,type:"bomb",hpFixed:2},{col:5,type:"square",hpMult:1.05}]}],proceduralFallback:{minBricksPerWave:3,maxBricksPerWave:5,orbPerWave:1,bombChance:.25,triangleChance:.2,seed:1002}},{levelId:3,chapter:1,name:"Brass Bumpers",subtitle:"Hit bumpers to boost speed & Overdrive",tag:"mechanic_intro",totalWaves:6,baseHp:38,waveHpStep:.08,rewardCoins:76,firstClearBonusCoins:50,unlockMilestoneText:"Unlocks Plasma Skin & Win Streak",fixedPins:[{type:"bumper_brass",col:2,row:4,ttlWaves:6},{type:"bumper_brass",col:4,row:4,ttlWaves:6}],waves:[{wave:1,entries:[{col:1,type:"square",hpMult:.85},{col:2,type:"orb_plus_ball"},{col:3,type:"square",hpMult:.85},{col:4,type:"orb_plus_ball"},{col:5,type:"square",hpMult:.85}]},{wave:2,entries:[{col:0,type:"tri_br",hpMult:.9},{col:2,type:"square",hpMult:.95},{col:3,type:"bomb",hpFixed:2},{col:4,type:"square",hpMult:.95},{col:6,type:"tri_bl",hpMult:.9}]},{wave:3,entries:[{col:0,type:"square",hpMult:.95},{col:1,type:"square",hpMult:.95},{col:3,type:"orb_plus_ball"},{col:5,type:"square",hpMult:.95},{col:6,type:"square",hpMult:.95}]},{wave:4,entries:[{col:1,type:"tri_tr",hpMult:.9},{col:2,type:"square",hpMult:1},{col:3,type:"square",hpMult:1.05},{col:4,type:"square",hpMult:1},{col:5,type:"tri_tl",hpMult:.9}]},{wave:5,entries:[{col:0,type:"square",hpMult:1},{col:2,type:"bomb",hpFixed:2},{col:3,type:"orb_plus_ball"},{col:4,type:"bomb",hpFixed:2},{col:6,type:"square",hpMult:1}]},{wave:6,entries:[{col:1,type:"square",hpMult:1.1},{col:2,type:"square",hpMult:1.05},{col:3,type:"square",hpMult:1.15},{col:4,type:"square",hpMult:1.05},{col:5,type:"square",hpMult:1.1}]}],proceduralFallback:{minBricksPerWave:3,maxBricksPerWave:5,orbPerWave:1,bombChance:.2,triangleChance:.25,seed:1003}},{levelId:4,chapter:1,name:"Prism Array",subtitle:"Strike laser prisms to sweep entire rows",tag:"practice",totalWaves:6,baseHp:48,waveHpStep:.08,rewardCoins:94,firstClearBonusCoins:50,fixedPins:[{type:"laser_h",col:3,row:3,ttlWaves:6},{type:"bumper_brass",col:1,row:5,ttlWaves:6},{type:"bumper_brass",col:5,row:5,ttlWaves:6}],waves:[{wave:1,entries:[{col:0,type:"square",hpMult:.9},{col:1,type:"square",hpMult:.9},{col:3,type:"orb_plus_ball"},{col:5,type:"square",hpMult:.9},{col:6,type:"square",hpMult:.9}]},{wave:2,entries:[{col:0,type:"square",hpMult:.95},{col:2,type:"tri_br",hpMult:.9},{col:4,type:"tri_bl",hpMult:.9},{col:6,type:"square",hpMult:.95}]},{wave:3,entries:[{col:1,type:"square",hpMult:1},{col:2,type:"bomb",hpFixed:2},{col:3,type:"orb_plus_ball"},{col:4,type:"square",hpMult:1},{col:5,type:"square",hpMult:1}]},{wave:4,entries:[{col:0,type:"square",hpMult:1.05},{col:1,type:"square",hpMult:1.05},{col:2,type:"square",hpMult:1},{col:4,type:"square",hpMult:1},{col:5,type:"square",hpMult:1.05},{col:6,type:"square",hpMult:1.05}]},{wave:5,entries:[{col:0,type:"tri_tr",hpMult:.95},{col:1,type:"bomb",hpFixed:2},{col:3,type:"orb_plus_ball"},{col:5,type:"bomb",hpFixed:2},{col:6,type:"tri_tl",hpMult:.95}]},{wave:6,entries:[{col:1,type:"square",hpMult:1.1},{col:2,type:"square",hpMult:1.1},{col:3,type:"square",hpMult:1.15},{col:4,type:"square",hpMult:1.1},{col:5,type:"square",hpMult:1.1}]}],proceduralFallback:{minBricksPerWave:4,maxBricksPerWave:5,orbPerWave:1,bombChance:.18,triangleChance:.28,seed:1004}},{levelId:5,chapter:1,name:"Iron Sentinel",subtitle:"Mini-Boss · Bank off side bumpers for burst",tag:"mini_boss",totalWaves:7,baseHp:59,waveHpStep:.08,rewardCoins:112,firstClearBonusCoins:80,starCrystals:20,unlockMilestoneText:"Mini-Boss Crystal Chest (+20 Gems)",fixedPins:[{type:"bumper_brass",col:1,row:4,ttlWaves:7},{type:"bumper_brass",col:5,row:4,ttlWaves:7},{type:"laser_v",col:3,row:5,ttlWaves:7}],waves:[{wave:1,entries:[{col:1,type:"square",hpMult:.9},{col:2,type:"orb_plus_ball"},{col:3,type:"bomb",hpFixed:2},{col:4,type:"orb_plus_ball"},{col:5,type:"square",hpMult:.9}]},{wave:2,entries:[{col:0,type:"square",hpMult:.95},{col:2,type:"square",hpMult:1},{col:4,type:"square",hpMult:1},{col:6,type:"square",hpMult:.95}]},{wave:3,entries:[{col:0,type:"tri_br",hpMult:.95},{col:1,type:"square",hpMult:1},{col:3,type:"orb_plus_ball"},{col:5,type:"square",hpMult:1},{col:6,type:"tri_bl",hpMult:.95}]},{wave:4,entries:[{col:1,type:"square",hpMult:1},{col:2,type:"bomb",hpFixed:2},{col:4,type:"bomb",hpFixed:2},{col:5,type:"square",hpMult:1}]},{wave:5,entries:[{col:2,type:"boss_mini",hpFixed:470},{col:0,type:"bomb",hpFixed:2},{col:6,type:"bomb",hpFixed:2}]},{wave:6,entries:[{col:0,type:"square",hpMult:.85},{col:1,type:"orb_plus_ball"},{col:5,type:"orb_plus_ball"},{col:6,type:"square",hpMult:.85}]},{wave:7,entries:[{col:0,type:"bomb",hpFixed:2},{col:1,type:"square",hpMult:.95},{col:5,type:"square",hpMult:.95},{col:6,type:"bomb",hpFixed:2}]}],proceduralFallback:{minBricksPerWave:3,maxBricksPerWave:5,orbPerWave:1,bombChance:.22,triangleChance:.25,seed:1005}},{levelId:6,chapter:1,name:"Plated Line",subtitle:"Crack heavy armor shells with Pierce or Blast",tag:"mechanic_intro",totalWaves:7,baseHp:73,waveHpStep:.08,rewardCoins:130,firstClearBonusCoins:60,unlockMilestoneText:"Unlocks Cryo Core Skin",fixedPins:[{type:"laser_h",col:3,row:4,ttlWaves:7}],waves:[{wave:1,entries:[{col:1,type:"armor",hpMult:.9},{col:2,type:"orb_plus_ball"},{col:3,type:"armor",hpMult:.9},{col:4,type:"orb_plus_ball"},{col:5,type:"armor",hpMult:.9}]},{wave:2,entries:[{col:0,type:"square",hpMult:.95},{col:2,type:"bomb",hpFixed:2},{col:4,type:"bomb",hpFixed:2},{col:6,type:"square",hpMult:.95}]},{wave:3,entries:[{col:0,type:"armor",hpMult:1},{col:1,type:"square",hpMult:.95},{col:3,type:"orb_plus_ball"},{col:5,type:"square",hpMult:.95},{col:6,type:"armor",hpMult:1}]},{wave:4,entries:[{col:1,type:"tri_br",hpMult:.95},{col:2,type:"armor",hpMult:1},{col:3,type:"bomb",hpFixed:2},{col:4,type:"armor",hpMult:1},{col:5,type:"tri_bl",hpMult:.95}]},{wave:5,entries:[{col:0,type:"square",hpMult:1.05},{col:2,type:"square",hpMult:1.05},{col:3,type:"orb_plus_ball"},{col:4,type:"square",hpMult:1.05},{col:6,type:"square",hpMult:1.05}]},{wave:6,entries:[{col:1,type:"armor",hpMult:1.05},{col:2,type:"bomb",hpFixed:2},{col:3,type:"armor",hpMult:1.1},{col:4,type:"bomb",hpFixed:2},{col:5,type:"armor",hpMult:1.05}]},{wave:7,entries:[{col:0,type:"armor",hpMult:1.1},{col:1,type:"square",hpMult:1.1},{col:3,type:"armor",hpMult:1.15},{col:5,type:"square",hpMult:1.1},{col:6,type:"armor",hpMult:1.1}]}],proceduralFallback:{minBricksPerWave:4,maxBricksPerWave:5,orbPerWave:1,bombChance:.18,triangleChance:.22,armorChance:.35,seed:1006}},{levelId:7,chapter:1,name:"Resonance Lab",subtitle:"Chain bumpers and dual laser prisms",tag:"practice",totalWaves:8,baseHp:91,waveHpStep:.08,rewardCoins:148,firstClearBonusCoins:60,fixedPins:[{type:"bumper_brass",col:2,row:3,ttlWaves:8},{type:"bumper_brass",col:4,row:3,ttlWaves:8},{type:"laser_h",col:1,row:5,ttlWaves:8},{type:"laser_h",col:5,row:5,ttlWaves:8}],waves:[{wave:1,entries:[{col:0,type:"tri_br",hpMult:.9},{col:1,type:"square",hpMult:.9},{col:3,type:"orb_plus_ball"},{col:5,type:"square",hpMult:.9},{col:6,type:"tri_bl",hpMult:.9}]},{wave:2,entries:[{col:1,type:"armor",hpMult:.95},{col:2,type:"square",hpMult:.95},{col:3,type:"bomb",hpFixed:2},{col:4,type:"square",hpMult:.95},{col:5,type:"armor",hpMult:.95}]},{wave:3,entries:[{col:0,type:"square",hpMult:1},{col:2,type:"orb_plus_ball"},{col:3,type:"square",hpMult:1.05},{col:4,type:"orb_plus_ball"},{col:6,type:"square",hpMult:1}]},{wave:4,entries:[{col:0,type:"armor",hpMult:1},{col:1,type:"bomb",hpFixed:2},{col:3,type:"armor",hpMult:1.05},{col:5,type:"bomb",hpFixed:2},{col:6,type:"armor",hpMult:1}]},{wave:5,entries:[{col:0,type:"tri_tr",hpMult:1},{col:1,type:"square",hpMult:1.05},{col:2,type:"square",hpMult:1.05},{col:4,type:"square",hpMult:1.05},{col:5,type:"square",hpMult:1.05},{col:6,type:"tri_tl",hpMult:1}]},{wave:6,entries:[{col:1,type:"armor",hpMult:1.05},{col:2,type:"bomb",hpFixed:2},{col:3,type:"orb_plus_ball"},{col:4,type:"bomb",hpFixed:2},{col:5,type:"armor",hpMult:1.05}]}],proceduralFallback:{minBricksPerWave:4,maxBricksPerWave:5,orbPerWave:1,bombChance:.22,triangleChance:.26,armorChance:.28,seed:1007}},{levelId:8,chapter:1,name:"Fission Kiln",subtitle:"Checkpoint · Watch out for Splitter cores",tag:"checkpoint",totalWaves:8,baseHp:112,waveHpStep:.09,rewardCoins:166,firstClearBonusCoins:80,fixedPins:[{type:"laser_v",col:2,row:4,ttlWaves:8},{type:"laser_v",col:4,row:4,ttlWaves:8}],waves:[{wave:1,entries:[{col:1,type:"armor",hpMult:.9},{col:3,type:"splitter",hpMult:1},{col:4,type:"orb_plus_ball"},{col:5,type:"armor",hpMult:.9}]},{wave:2,entries:[{col:0,type:"square",hpMult:.95},{col:2,type:"splitter",hpMult:1},{col:3,type:"bomb",hpFixed:2},{col:4,type:"splitter",hpMult:1},{col:6,type:"square",hpMult:.95}]},{wave:3,entries:[{col:1,type:"armor",hpMult:1},{col:2,type:"orb_plus_ball"},{col:3,type:"armor",hpMult:1.05},{col:4,type:"orb_plus_ball"},{col:5,type:"armor",hpMult:1}]},{wave:4,entries:[{col:0,type:"tri_br",hpMult:1},{col:1,type:"splitter",hpMult:1.05},{col:3,type:"bomb",hpFixed:2},{col:5,type:"splitter",hpMult:1.05},{col:6,type:"tri_bl",hpMult:1}]},{wave:5,entries:[{col:0,type:"armor",hpMult:1.05},{col:2,type:"square",hpMult:1.1},{col:3,type:"splitter",hpMult:1.1},{col:4,type:"square",hpMult:1.1},{col:6,type:"armor",hpMult:1.05}]}],proceduralFallback:{minBricksPerWave:4,maxBricksPerWave:6,orbPerWave:1,bombChance:.18,triangleChance:.2,armorChance:.3,splitterChance:.22,seed:1008}},{levelId:9,chapter:1,name:"Blast Fever",subtitle:"Bonus Stage · Explosive chains & extra orbs!",tag:"relief",totalWaves:7,baseHp:118,waveHpStep:.06,rewardCoins:184,firstClearBonusCoins:60,fixedPins:[{type:"bumper_brass",col:3,row:3,ttlWaves:7},{type:"bumper_brass",col:1,row:5,ttlWaves:7},{type:"bumper_brass",col:5,row:5,ttlWaves:7}],waves:[{wave:1,entries:[{col:0,type:"square",hpMult:.8},{col:1,type:"bomb",hpFixed:1},{col:2,type:"orb_plus_ball"},{col:3,type:"bomb",hpFixed:1},{col:4,type:"orb_plus_ball"},{col:5,type:"bomb",hpFixed:1},{col:6,type:"square",hpMult:.8}]},{wave:2,entries:[{col:0,type:"bomb",hpFixed:1},{col:1,type:"square",hpMult:.85},{col:2,type:"bomb",hpFixed:1},{col:3,type:"square",hpMult:.85},{col:4,type:"bomb",hpFixed:1},{col:5,type:"square",hpMult:.85},{col:6,type:"bomb",hpFixed:1}]},{wave:3,entries:[{col:1,type:"orb_plus_ball"},{col:2,type:"square",hpMult:.9},{col:3,type:"bomb",hpFixed:1},{col:4,type:"square",hpMult:.9},{col:5,type:"orb_plus_ball"}]},{wave:4,entries:[{col:0,type:"square",hpMult:.9},{col:1,type:"bomb",hpFixed:1},{col:2,type:"bomb",hpFixed:1},{col:4,type:"bomb",hpFixed:1},{col:5,type:"bomb",hpFixed:1},{col:6,type:"square",hpMult:.9}]}],proceduralFallback:{minBricksPerWave:4,maxBricksPerWave:6,orbPerWave:2,bombChance:.4,triangleChance:.15,seed:1009}},{levelId:10,chapter:1,name:"Forge Colossus",subtitle:"Chapter 1 Boss · Unlock Endless Abyss",tag:"chapter_boss",totalWaves:9,baseHp:173,waveHpStep:.08,rewardCoins:202,firstClearBonusCoins:150,starCrystals:50,unlockMilestoneText:"Unlocks Star Forge & Endless (+50 Gems)",fixedPins:[{type:"bumper_brass",col:1,row:4,ttlWaves:9},{type:"bumper_brass",col:5,row:4,ttlWaves:9},{type:"laser_h",col:3,row:5,ttlWaves:9}],waves:[{wave:1,entries:[{col:1,type:"armor",hpMult:.85},{col:2,type:"orb_plus_ball"},{col:3,type:"bomb",hpFixed:2},{col:4,type:"orb_plus_ball"},{col:5,type:"armor",hpMult:.85}]},{wave:2,entries:[{col:0,type:"tri_br",hpMult:.9},{col:2,type:"splitter",hpMult:.95},{col:4,type:"splitter",hpMult:.95},{col:6,type:"tri_bl",hpMult:.9}]},{wave:3,entries:[{col:0,type:"armor",hpMult:.95},{col:1,type:"bomb",hpFixed:2},{col:3,type:"orb_plus_ball"},{col:5,type:"bomb",hpFixed:2},{col:6,type:"armor",hpMult:.95}]},{wave:4,entries:[{col:1,type:"square",hpMult:1},{col:2,type:"armor",hpMult:1},{col:3,type:"bomb",hpFixed:2},{col:4,type:"armor",hpMult:1},{col:5,type:"square",hpMult:1}]},{wave:5,entries:[{col:0,type:"orb_plus_ball"},{col:2,type:"bomb",hpFixed:2},{col:4,type:"bomb",hpFixed:2},{col:6,type:"orb_plus_ball"}]},{wave:6,entries:[{col:2,type:"boss_core",hpFixed:2080},{col:0,type:"bomb",hpFixed:2},{col:6,type:"bomb",hpFixed:2}]},{wave:7,entries:[{col:0,type:"square",hpMult:.8},{col:1,type:"orb_plus_ball"},{col:5,type:"orb_plus_ball"},{col:6,type:"square",hpMult:.8}]},{wave:8,entries:[{col:0,type:"bomb",hpFixed:2},{col:1,type:"armor",hpMult:.85},{col:5,type:"armor",hpMult:.85},{col:6,type:"bomb",hpFixed:2}]},{wave:9,entries:[{col:0,type:"bomb",hpFixed:1},{col:6,type:"bomb",hpFixed:1}]}],proceduralFallback:{minBricksPerWave:4,maxBricksPerWave:5,orbPerWave:1,bombChance:.22,triangleChance:.22,armorChance:.25,splitterChance:.14,seed:1010}}];function Te(n=R()){const e=ie(n),t=Number(n.replace(/-/g,""))||20261229,s=e.extraBumpers?[{type:"bumper_brass",col:1,row:3,ttlWaves:8},{type:"bumper_brass",col:5,row:3,ttlWaves:8},{type:"bumper_brass",col:2,row:5,ttlWaves:8},{type:"bumper_brass",col:4,row:5,ttlWaves:8}]:[{type:"bumper_brass",col:2,row:4,ttlWaves:8},{type:"bumper_brass",col:4,row:4,ttlWaves:8},{type:"laser_h",col:3,row:5,ttlWaves:8}];return{levelId:100,chapter:1,name:e.name,subtitle:`${e.badge} · ${e.desc}`,tag:"daily",totalWaves:7,baseHp:Math.round(52*e.hpMult),waveHpStep:.1,rewardCoins:120,firstClearBonusCoins:60,starCrystals:15,fixedPins:s,waves:[{wave:5,entries:[{col:2,type:"boss_mini",hpFixed:Math.round(520*e.hpMult)},{col:0,type:"bomb",hpFixed:2},{col:6,type:"bomb",hpFixed:2}]}],proceduralFallback:{minBricksPerWave:4,maxBricksPerWave:5,orbPerWave:1,bombChance:.2+e.bombChanceBonus,triangleChance:.22,armorChance:.22,splitterChance:.12,seed:t}}}function N(n){if(n===100)return Te();const e=ge.find(t=>t.levelId===n);return e||{levelId:99,chapter:2,name:"Endless Abyss",subtitle:"Infinite waves · Push your ultimate build",tag:"chapter_boss",totalWaves:999,baseHp:180,waveHpStep:.14,rewardCoins:240,firstClearBonusCoins:0,fixedPins:[{type:"bumper_brass",col:2,row:4,ttlWaves:999},{type:"bumper_brass",col:4,row:4,ttlWaves:999},{type:"laser_h",col:3,row:5,ttlWaves:999}],waves:[],proceduralFallback:{minBricksPerWave:4,maxBricksPerWave:6,orbPerWave:1,bombChance:.22,triangleChance:.22,armorChance:.28,splitterChance:.18,seed:9999}}}class Ae{events=[];trackEvent(e,t){this.events.push({name:e,params:t,timestamp:Date.now()}),this.events.length>200&&this.events.shift()}getRecentEvents(){return this.events}async showRewardedAd(e){return this.trackEvent("ad_watched",{placement:e,mode:"standalone_web"}),!0}}const P=new Ae,W={swarm:{name:"Swarm",color:"#34D36E",iconName:"swarm",synergyTitle:"Swarm Resonance",synergyDesc:"Split orbs 80% DMG + effects"},blast:{name:"Blast",color:"#FF5367",iconName:"bomb",synergyTitle:"Blast Resonance",synergyDesc:"Arcs detonate bombs & prisms"},pierce:{name:"Pierce",color:"#FFA81E",iconName:"pierce",synergyTitle:"Pierce Resonance",synergyDesc:"Crits +4% Charge & +25% Boss"},frost:{name:"Frost",color:"#2CD4DC",iconName:"frost",synergyTitle:"Cryo Resonance",synergyDesc:"Frozen shatters drop 2× XP"}},Le={blue:68,purple:24,gold:8},De={blue:"Common",purple:"Rare",gold:"Legend"},Ee=1.35,oe=[{id:"S01",name:"Twin Split",icon:"swarm",iconName:"swarm",archetype:"swarm",rarity:"blue",maxStack:3,statBadge:n=>`${[30,55,80][n-1]}% SPLIT`,desc:n=>`First hit spawns mini-ball (${[30,55,80][n-1]}%)`},{id:"S02",name:"Wall Surge",icon:"lightning",iconName:"lightning",archetype:"swarm",rarity:"blue",maxStack:3,statBadge:n=>`+${[15,25,35][n-1]}% / WALL`,desc:n=>`Wall bounce adds +${[15,25,35][n-1]}% DMG`},{id:"S03",name:"Ammo Magnet",icon:"magnet",iconName:"magnet",archetype:"swarm",rarity:"blue",maxStack:2,statBadge:n=>`+${n} BALL`,desc:n=>`+${n} bonus ball & wider pickup`},{id:"S04",name:"Floor Echo",icon:"echo",iconName:"echo",archetype:"swarm",rarity:"purple",maxStack:2,statBadge:n=>`${[25,45][n-1]}% BOUNCE`,desc:n=>`${[25,45][n-1]}% bounce back off floor`},{id:"S05",name:"Swarm King",icon:"crown",iconName:"crown",archetype:"swarm",rarity:"gold",maxStack:1,statBadge:()=>"+6% DMG / 5 BALLS",desc:()=>"More active balls boost Crit & DMG"},{id:"S06",name:"Chain Arc",icon:"lightning",iconName:"lightning",archetype:"blast",rarity:"blue",maxStack:3,statBadge:n=>`3× ZAP / ${[5,4,3][n-1]} HITS`,desc:n=>`Zap 3 bricks every ${[5,4,3][n-1]} hits`},{id:"S07",name:"Shatter Boom",icon:"bomb",iconName:"bomb",archetype:"blast",rarity:"blue",maxStack:3,statBadge:n=>`${[60,90,120][n-1]}% AOE`,desc:n=>`Broken bricks explode (${[60,90,120][n-1]}%)`},{id:"S08",name:"Forge Sparks",icon:"spark",iconName:"spark",archetype:"blast",rarity:"purple",maxStack:2,statBadge:n=>`${[4,8][n-1]}× SPARKS`,desc:n=>`Bombs & bumpers fire ${[4,8][n-1]} sparks`},{id:"S09",name:"Storm Surge",icon:"flame",iconName:"flame",archetype:"blast",rarity:"gold",maxStack:1,statBadge:()=>"200% SMITE",desc:()=>"+50% charge · Overdrive smites all"},{id:"S10",name:"Armor Break",icon:"sword",iconName:"sword",archetype:"pierce",rarity:"blue",maxStack:3,statBadge:n=>`+${[40,70,100][n-1]}% FIRST`,desc:n=>`Ignore armor · +${[40,70,100][n-1]}% full-HP`},{id:"S11",name:"Pinpoint Crit",icon:"target",iconName:"target",archetype:"pierce",rarity:"blue",maxStack:3,statBadge:n=>`+${[12,22,32][n-1]}% CRIT`,desc:n=>`+${[12,22,32][n-1]}% Crit & +${[30,55,80][n-1]}% DMG`},{id:"S12",name:"Titan Lead",icon:"meteor",iconName:"meteor",archetype:"pierce",rarity:"purple",maxStack:2,statBadge:n=>`${[2,4][n-1]}× GIANT`,desc:n=>`First ${[2,4][n-1]} balls deal 2.2× & pierce`},{id:"S13",name:"Execute Sight",icon:"skull",iconName:"skull",archetype:"pierce",rarity:"purple",maxStack:2,statBadge:n=>`${[1.8,2.5][n-1]}× EXEC`,desc:n=>`${[1.8,2.5][n-1]}× DMG below 30% HP`},{id:"S14",name:"Laser Optics",icon:"laser",iconName:"laser",archetype:"pierce",rarity:"gold",maxStack:1,statBadge:()=>"CRIT BEAM",desc:()=>"2-bounce aim · Crits fire column beam"},{id:"S15",name:"Cryo Shot",icon:"frost",iconName:"frost",archetype:"frost",rarity:"blue",maxStack:3,statBadge:n=>`FREEZE / ${[4,3,2][n-1]}`,desc:n=>`${[4,3,2][n-1]} hits freeze brick 1 turn`},{id:"S16",name:"Brittle Ice",icon:"crystal",iconName:"crystal",archetype:"frost",rarity:"blue",maxStack:3,statBadge:n=>`+${[35,55,75][n-1]}% VS ICE`,desc:n=>`Frozen take +${[35,55,75][n-1]}% & spread`},{id:"S17",name:"Aegis Wall",icon:"shield",iconName:"shield",archetype:"frost",rarity:"purple",maxStack:1,statBadge:()=>"1× SAVE",desc:()=>"Block 1 breach & freeze bottom rows"},{id:"S18",name:"Absolute Zero",icon:"frost",iconName:"frost",archetype:"frost",rarity:"gold",maxStack:1,statBadge:()=>"150% CHILL",desc:()=>"Every 3 turns freeze 3 & deal 150%"}],I=Object.fromEntries(oe.map(n=>[n.id,n]));function X(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function le(n,e,t=1,s=1){return{x:$+n*v.CELL_W+4,y:T+e*v.CELL_H+4,w:t*v.CELL_W-8,h:s*v.CELL_H-8}}function x(n,e,t=1,s=1){return{x:$+(n+t/2)*v.CELL_W,y:T+(e+s/2)*v.CELL_H}}function ke(n,e){const{x:t,y:s,w:i,h:a}=e;switch(n){case"tri_bl":return[{x:t,y:s},{x:t,y:s+a},{x:t+i,y:s+a}];case"tri_br":return[{x:t+i,y:s},{x:t,y:s+a},{x:t+i,y:s+a}];case"tri_tl":return[{x:t,y:s},{x:t+i,y:s},{x:t,y:s+a}];case"tri_tr":return[{x:t,y:s},{x:t+i,y:s},{x:t+i,y:s+a}];default:return null}}function _e(n,e,t,s){const i=Math.max(s.x,Math.min(n,s.x+s.w)),a=Math.max(s.y,Math.min(e,s.y+s.h)),o=n-i,l=e-a,r=o*o+l*l;if(r>t*t)return{hit:!1,nx:0,ny:0,penetration:0};const c=Math.sqrt(r);if(c>1e-4)return{hit:!0,nx:o/c,ny:l/c,penetration:t-c};const f=n-s.x,p=s.x+s.w-n,u=e-s.y,b=s.y+s.h-e,m=Math.min(f,p,u,b);return m===f?{hit:!0,nx:-1,ny:0,penetration:t+f}:m===p?{hit:!0,nx:1,ny:0,penetration:t+p}:m===u?{hit:!0,nx:0,ny:-1,penetration:t+u}:{hit:!0,nx:0,ny:1,penetration:t+b}}function Z(n,e,t,s,i,a){const o=i-t,l=a-s,r=o*o+l*l;if(r<1e-8)return{x:t,y:s};const c=Math.max(0,Math.min(1,((n-t)*o+(e-s)*l)/r));return{x:t+c*o,y:s+c*l}}function Re(n,e,t,s,i){const a=(u,b,m)=>(u.x-m.x)*(b.y-m.y)-(b.x-m.x)*(u.y-m.y),o={x:n,y:e},l=a(o,t,s),r=a(o,s,i),c=a(o,i,t),f=l<0||r<0||c<0,p=l>0||r>0||c>0;return!(f&&p)}function Pe(n,e,t,s,i,a){const o=Z(n,e,s.x,s.y,i.x,i.y),l=Z(n,e,i.x,i.y,a.x,a.y),r=Z(n,e,a.x,a.y,s.x,s.y),c=[o,l,r];let f=o,p=1/0;for(const m of c){const C=n-m.x,g=e-m.y,k=C*C+g*g;k<p&&(p=k,f=m)}const u=Re(n,e,s,i,a);if(!u&&p>t*t)return{hit:!1,nx:0,ny:0,penetration:0};const b=Math.sqrt(p);if(b>1e-4){const m=u?-1:1;return{hit:!0,nx:(n-f.x)/b*m,ny:(e-f.y)/b*m,penetration:u?t+b:t-b}}return{hit:!0,nx:0,ny:-1,penetration:t}}function we(n,e,t,s){const i=le(s.col,s.row,s.widthCols,s.heightRows),a=ke(s.kind,i);return a?Pe(n,e,t,a[0],a[1],a[2]):_e(n,e,t,i)}function se(n,e,t,s,i,a){const o=n-s,l=e-i,r=t+a,c=o*o+l*l;if(c>r*r)return{hit:!1,nx:0,ny:0,penetration:0};const f=Math.sqrt(c);return f>1e-4?{hit:!0,nx:o/f,ny:l/f,penetration:r-f}:{hit:!0,nx:0,ny:-1,penetration:r}}function We(n,e,t,s,i,a,o){const l=[{x:n,y:e}];let r=n,c=e,f=t,p=s;const u=v.BALL_RADIUS,b=6;let m=0;const C=220;for(let g=0;g<C;g++){r+=f*b,c+=p*b;let k=null;if(r-u<=$)r=$+u,k={nx:1,ny:0};else if(r+u>=D)r=D-u,k={nx:-1,ny:0};else if(c-u<=T)c=T+u,k={nx:0,ny:1};else if(c>=v.FLOOR_Y){l.push({x:r,y:c});break}if(!k)for(const M of o){if(!M.alive)continue;const w=se(r,c,u,M.x,M.y,M.radius);if(w.hit){r+=w.nx*w.penetration,c+=w.ny*w.penetration,k={nx:w.nx,ny:w.ny};break}}if(!k)for(const M of a){if(!M.alive)continue;const w=we(r,c,u,M);if(w.hit){r+=w.nx*w.penetration,c+=w.ny*w.penetration,k={nx:w.nx,ny:w.ny};break}}if(k){if(l.push({x:r,y:c}),m>=i)break;const M=f*k.nx+p*k.ny;f-=2*M*k.nx,p-=2*M*k.ny;const w=Math.hypot(f,p)||1;f/=w,p/=w,m++}}return l.length===1?l.push({x:r,y:c}):l.length<=i+1&&l.push({x:r,y:c}),l}class Ie{save;audio;level;dailyModifier=null;phase="aiming";currentWave=0;totalTurns=0;launchX=v.DESIGN_W/2;nextLaunchX=null;totalBalls=5;pendingBallsToFire=0;firedCountThisTurn=0;fireCooldown=0;fireDirX=0;fireDirY=-1;balls=[];bricks=[];orbs=[];pins=[];particles=[];floatingTexts=[];beams=[];shockwaves=[];skills={};xp=0;xpToNext=55;draftLevel=1;draftChoices=[];draftRerollUsed=!1;nonHighRarityStreak=0;pendingDrafts=0;overdriveCharge=0;overdriveArmed=!1;turnElapsed=0;speedMultiplier=1;fastForwardAvailable=!1;comboCount=0;maxCombo=0;hitCounterForChain=0;totalDamageDealt=0;hitstopTimer=0;trauma=0;launcherRecoil=0;dangerPulse=0;time=0;reviveUsed=!1;shieldUsed=!1;isAiming=!1;isAimCancelZone=!1;touchAnchor=null;touchCurrent=null;aimDirX=0;aimDirY=-1;aimTrajectory=[];hasShotOnce=!1;runSummary=null;preDefeatWinStreak=0;preDefeatConsolation=0;nextId=1;rng=X(1001);onStateChange;onToast;constructor(e,t,s,i){this.save=e,this.audio=t,this.onStateChange=s,this.onToast=i,this.level=N(e.selectedLevel);for(let a=0;a<260;a++)this.particles.push({active:!1,x:0,y:0,vx:0,vy:0,size:4,color:"#fff",alpha:1,life:0,maxLife:.4,gravity:300});for(let a=0;a<40;a++)this.floatingTexts.push({active:!1,x:0,y:0,vy:-80,text:"",color:"#fff",scale:1,life:0,maxLife:.65})}getActiveSkin(){return E.find(e=>e.id===this.save.selectedSkin)??E[0]}getSkillLevel(e){return this.skills[e]??0}getArchetypeCount(e){let t=0;for(const[s,i]of Object.entries(this.skills))i>0&&I[s]?.archetype===e&&(t+=1);return t}hasSynergy(e){return this.getArchetypeCount(e)>=3}getBaseAttack(){const e=K(this.save.workshop.attack),t=this.save.selectedSkin==="void"?1.08:1;return Math.round(e*t)}getCritRate(){const e=ue(this.save.workshop.precision),t=this.save.selectedSkin==="frost"?.03:this.save.selectedSkin==="solar"?.05:0,s=this.dailyModifier?.critBonus??0,i=[0,.12,.22,.32][this.getSkillLevel("S11")]??0,a=this.getSkillLevel("S05")>0?Math.floor(this.balls.length/5)*.04:0;return Math.min(.85,e+t+s+i+a)}getCritMultiplier(){return 1.8+([0,.3,.55,.8][this.getSkillLevel("S11")]??0)}startLevel(e){q(),this.level=N(e),this.dailyModifier=e===100?ie(R()):null,this.rng=X(this.level.proceduralFallback.seed+(e===100?0:this.save.totalRuns*17)),this.phase="aiming",this.currentWave=0,this.totalTurns=0,this.launchX=v.DESIGN_W/2,this.nextLaunchX=null;const t=J(this.save.workshop.balls),s=this.save.selectedSkin==="nova"?1:0,i=e<=10&&this.save.highestClearedLevel>=3?ye(this.save.winStreak):0;this.totalBalls=t+s+i,this.balls=[],this.bricks=[],this.orbs=[],this.pins=[],this.beams=[],this.shockwaves=[];for(const a of this.particles)a.active=!1;for(const a of this.floatingTexts)a.active=!1;this.skills={},this.xp=0,this.xpToNext=50,this.draftLevel=1,this.draftChoices=[],this.draftRerollUsed=!1,this.nonHighRarityStreak=0,this.pendingDrafts=0,this.overdriveCharge=e===1?35:0,this.overdriveArmed=!1,this.turnElapsed=0,this.speedMultiplier=1,this.fastForwardAvailable=!1,this.comboCount=0,this.maxCombo=0,this.hitCounterForChain=0,this.totalDamageDealt=0,this.hitstopTimer=0,this.trauma=0,this.launcherRecoil=0,this.reviveUsed=!1,this.shieldUsed=!1,this.isAiming=!1,this.aimTrajectory=[],this.hasShotOnce=!1,this.runSummary=null;for(const a of this.level.fixedPins)this.spawnPin(a.type,a.col,a.row,a.ttlWaves);this.spawnNextWave(!1);for(const a of this.bricks)a.row+=1;for(const a of this.orbs){a.row+=1;const o=x(a.col,a.row);a.x=o.x,a.y=o.y}if(i>0?this.onToast(`Win Streak Active: +${i} Bonus Balls!`):this.dailyModifier&&this.onToast(`Daily Mod: ${this.dailyModifier.name}`),P.trackEvent("level_start",{levelId:e}),this.save.pendingStartDraft){this.save.pendingStartDraft=!1,this.onToast("Lucky Charm Active: Bonus Skill!"),this.openDraft();return}this.persistRunSnapshot(),this.onStateChange()}exportSnapshot(){return{version:1,savedAt:Date.now(),levelId:this.level.levelId,dailyModifierId:this.dailyModifier?.id??null,currentWave:this.currentWave,totalTurns:this.totalTurns,launchX:this.launchX,totalBalls:this.totalBalls,bricks:this.bricks.filter(e=>e.alive),orbs:this.orbs.filter(e=>!e.collected),pins:this.pins.filter(e=>e.alive),skills:{...this.skills},xp:this.xp,xpToNext:this.xpToNext,draftLevel:this.draftLevel,nonHighRarityStreak:this.nonHighRarityStreak,pendingDrafts:this.pendingDrafts,overdriveCharge:this.overdriveCharge,overdriveArmed:this.overdriveArmed,reviveUsed:this.reviveUsed,shieldUsed:this.shieldUsed,maxCombo:this.maxCombo,totalDamageDealt:this.totalDamageDealt,hasShotOnce:this.hasShotOnce}}persistRunSnapshot(){(this.phase==="aiming"||this.phase==="drafting"||this.phase==="paused")&&$e(this.exportSnapshot())}restoreSnapshot(e){try{this.level=N(e.levelId),this.dailyModifier=e.dailyModifierId?ee.find(s=>s.id===e.dailyModifierId)??null:null,this.rng=X(this.level.proceduralFallback.seed+e.currentWave*97),this.currentWave=e.currentWave,this.totalTurns=e.totalTurns,this.launchX=e.launchX,this.nextLaunchX=null,this.totalBalls=e.totalBalls,this.balls=[],this.bricks=e.bricks.map(s=>({...s,hitFlash:0,squash:0})),this.orbs=e.orbs.map(s=>({...s})),this.pins=e.pins.map(s=>({...s,hitFlash:0,cooldown:0})),this.skills={...e.skills},this.xp=e.xp,this.xpToNext=e.xpToNext,this.draftLevel=e.draftLevel,this.nonHighRarityStreak=e.nonHighRarityStreak,this.pendingDrafts=e.pendingDrafts,this.overdriveCharge=e.overdriveCharge,this.overdriveArmed=e.overdriveArmed,this.reviveUsed=e.reviveUsed,this.shieldUsed=e.shieldUsed,this.maxCombo=e.maxCombo,this.totalDamageDealt=e.totalDamageDealt,this.hasShotOnce=e.hasShotOnce,this.runSummary=null,this.beams=[],this.shockwaves=[];for(const s of this.particles)s.active=!1;for(const s of this.floatingTexts)s.active=!1;this.nextId=Math.max(100,...this.bricks.map(s=>s.id),...this.orbs.map(s=>s.id),...this.pins.map(s=>s.id))+1,this.pendingDrafts>0?(this.pendingDrafts-=1,this.openDraft()):(this.phase="aiming",this.onStateChange());const t=e.levelId===99?"Endless":e.levelId===100?"Daily Trial":`Lv.${e.levelId}`;return this.onToast(`Resumed ${t} · Wave ${e.currentWave}`),!0}catch{return q(),!1}}spawnPin(e,t,s,i){const a=x(t,s);this.pins.push({id:this.nextId++,kind:e,col:t,row:s,x:a.x,y:a.y,radius:e==="bumper_brass"?24:21,ttlWaves:i,hitFlash:0,cooldown:0,alive:!0})}isCellOccupied(e,t){for(const s of this.bricks)if(s.alive&&e>=s.col&&e<s.col+s.widthCols&&t>=s.row&&t<s.row+s.heightRows)return!0;for(const s of this.pins)if(s.alive&&s.col===e&&s.row===t)return!0;return!1}spawnNextWave(e=!0){for(const t of this.bricks)if(t.alive){if(t.frozenTurns>0){t.frozenTurns-=1,t.frostStacks=0;continue}if(t.row+=1,t.kind==="boss_mini"||t.kind==="boss_core"){t.bossTurnCounter+=1;const s=x(t.col,t.row,t.widthCols,t.heightRows);if(t.kind==="boss_core"){const i=t.bossShieldActive;t.bossShieldActive=t.bossTurnCounter%3===0,!i&&t.bossShieldActive&&(this.shockwaves.push({x:s.x,y:s.y,radius:20,maxRadius:150,color:"#38E8FF",life:.36,maxLife:.36}),this.spawnFloatingText(s.x,s.y-36,"SHIELD UP!","#38E8FF",1.2))}if(t.bossTurnCounter%2===0&&t.row<v.DANGER_ROW-1){const i=[t.col-1,t.col+t.widthCols].filter(o=>o>=0&&o<v.COLS);let a=!1;for(const o of i)if(!this.isCellOccupied(o,t.row)){const l=Math.max(15,Math.round(this.level.baseHp*.6));this.bricks.push(this.createBrick("square",o,t.row,l));const r=x(o,t.row);this.beams.push({x1:s.x,y1:s.y,x2:r.x,y2:r.y,color:"#FFB703",width:4,life:.3,maxLife:.3}),this.spawnExplosionParticles(r.x,r.y,"#FFB703",8),a=!0}a&&(this.spawnFloatingText(s.x,s.y-30,"SUMMON!","#FFB703",1.15),this.addTrauma(.18))}}}for(const t of this.orbs){if(t.collected)continue;t.row+=1;const s=x(t.col,t.row);t.x=s.x,t.y=s.y,t.row>=v.FAIL_ROW&&(t.collected=!0)}for(const t of this.pins){if(!t.alive)continue;if(t.ttlWaves-=1,t.ttlWaves<=0){t.alive=!1;continue}if(this.bricks.some(i=>i.alive&&t.col>=i.col&&t.col<i.col+i.widthCols&&t.row>=i.row&&t.row<i.row+i.heightRows)){const a=[t.col-1,t.col+1,t.col-2,t.col+2,0,1,2,3,4,5,6].filter((o,l,r)=>o>=0&&o<v.COLS&&r.indexOf(o)===l).find(o=>!this.isCellOccupied(o,t.row));if(a!==void 0){t.col=a;const o=x(t.col,t.row);t.x=o.x,t.y=o.y}}}if(e&&this.bricks.some(s=>s.alive&&s.row+s.heightRows-1>=v.FAIL_ROW))if(this.getSkillLevel("S17")>0&&!this.shieldUsed)this.triggerDefenseShield();else return this.triggerDefeat(),!1;if(this.currentWave<this.level.totalWaves){this.currentWave+=1;const t=this.currentWave,s=this.save.failStreakByLevel[this.level.levelId]??0,i=Me(s),a=this.level.baseHp*(.85+this.level.waveHpStep*(t-1))*i,o=this.level.waves.find(r=>r.wave===t),l=o?o.entries:this.generateProceduralWave(t,s);for(const r of l){const c=1+(r.rowOffset??0);if(r.type==="orb_plus_ball"){if(!this.isCellOccupied(r.col,c)){const f=x(r.col,c);this.orbs.push({id:this.nextId++,col:r.col,row:c,x:f.x,y:f.y,radius:15,pulse:0,collected:!1})}}else if(r.type==="bumper_brass"||r.type==="laser_h"||r.type==="laser_v")this.isCellOccupied(r.col,c)||this.spawnPin(r.type,r.col,c,4);else{const f=r.type==="boss_mini"||r.type==="boss_core",p=r.hpFixed!==void 0?Math.max(1,Math.round(r.hpFixed*(r.type==="bomb"?1:i))):Math.max(10,Math.round(a*(r.hpMult??1)));if(f)for(const u of this.bricks)u.alive&&u.col>=r.col&&u.col<=r.col+1&&u.row>=c&&u.row<=c+1&&(u.alive=!1);(!this.isCellOccupied(r.col,c)||f)&&this.bricks.push(this.createBrick(r.type,r.col,c,p))}}}return!0}generateProceduralWave(e,t){const s=this.level.proceduralFallback,i=[0,1,2,3,4,5,6];for(let c=i.length-1;c>0;c--){const f=Math.floor(this.rng()*(c+1));[i[c],i[f]]=[i[f],i[c]]}const a=[],o=s.minBricksPerWave+Math.floor(this.rng()*(s.maxBricksPerWave-s.minBricksPerWave+1));let l=0;if(this.level.levelId===99&&e%6===0){const c=Math.round(this.level.baseHp*(1+e*.16)*8);return a.push({col:2,type:e%12===0?"boss_core":"boss_mini",hpFixed:c}),a.push({col:0,type:"bomb",hpFixed:2}),a.push({col:6,type:"bomb",hpFixed:2}),a}for(let c=0;c<s.orbPerWave&&l<i.length;c++)a.push({col:i[l++],type:"orb_plus_ball"});e===1&&t>=2&&l<i.length&&a.push({col:i[l++],type:"bomb",hpFixed:1});const r=["tri_bl","tri_br","tri_tl","tri_tr"];for(let c=0;c<o&&l<i.length;c++){const f=i[l++],p=this.rng();if(p<s.bombChance)a.push({col:f,type:"bomb",hpFixed:e>=5?2:1});else if(p<s.bombChance+(s.splitterChance??0))a.push({col:f,type:"splitter",hpMult:1.05});else if(p<s.bombChance+(s.splitterChance??0)+(s.armorChance??0))a.push({col:f,type:"armor",hpMult:.95});else if(p<s.bombChance+(s.splitterChance??0)+(s.armorChance??0)+s.triangleChance){const u=r[Math.floor(this.rng()*r.length)];a.push({col:f,type:u,hpMult:.9})}else a.push({col:f,type:"square",hpMult:.92+this.rng()*.2})}return a}createBrick(e,t,s,i){const a=e==="boss_mini"||e==="boss_core",o=e==="armor"?Math.max(15,Math.round(i*.45)):0;return{id:this.nextId++,kind:e,col:t,row:s,widthCols:a?2:1,heightRows:a?2:1,hp:i,maxHp:i,armorHp:o,maxArmorHp:o,frostStacks:0,frozenTurns:0,hitFlash:0,squash:0,bossTurnCounter:0,bossShieldActive:!1,alive:!0}}triggerDefenseShield(){this.shieldUsed=!0,this.audio.playOverdrive(),this.addTrauma(.5),this.onToast("Aegis Wall! Bottom rows frozen");const e=this.bricks.filter(t=>t.alive).sort((t,s)=>t.row-s.row);for(const t of e){if(t.row>=2){const s=Math.max(1,t.row-2);this.bricks.some(a=>a.alive&&a.id!==t.id&&a.col<t.col+t.widthCols&&a.col+a.widthCols>t.col&&a.row<s+t.heightRows&&a.row+a.heightRows>s)||(t.row=s)}t.row>=v.DANGER_ROW-3&&(t.frozenTurns=Math.max(t.frozenTurns,2))}this.shockwaves.push({x:v.DESIGN_W/2,y:v.FLOOR_Y-40,radius:20,maxRadius:340,color:"#72EFDD",life:.45,maxLife:.45})}reviveFromDefeat(){if(!(this.phase!=="defeat"||this.reviveUsed)){if(this.reviveUsed=!0,this.audio.playOverdrive(),this.save.coins=Math.max(0,this.save.coins-this.preDefeatConsolation),this.preDefeatConsolation=0,this.level.levelId<=10){this.save.winStreak=this.preDefeatWinStreak;const e=this.save.failStreakByLevel[this.level.levelId]??0;this.save.failStreakByLevel[this.level.levelId]=Math.max(0,e-1)}for(const e of this.bricks)if(e.alive&&e.row+e.heightRows-1>=v.DANGER_ROW-1)if(e.kind==="boss_mini"||e.kind==="boss_core"){e.row=Math.max(2,e.row-3);for(const t of this.bricks)t.alive&&t.id!==e.id&&t.col<e.col+e.widthCols&&t.col+t.widthCols>e.col&&t.row<e.row+e.heightRows&&t.row+t.heightRows>e.row&&(t.alive=!1)}else{const t=x(e.col,e.row,e.widthCols,e.heightRows);this.spawnExplosionParticles(t.x,t.y,"#FF9F1C",10),e.alive=!1}if(this.bricks=this.bricks.filter(e=>e.alive),this.overdriveCharge=100,this.overdriveArmed=!0,this.runSummary=null,this.addTrauma(.55),this.onToast("Blast Revive! Overdrive Full"),this.bricks.length===0){if(this.currentWave>=this.level.totalWaves){this.triggerVictory();return}this.spawnNextWave(!1)}this.phase="aiming",this.persistRunSnapshot(),this.onStateChange()}}updateAim(e,t){if(this.phase!=="aiming")return;let s=Math.atan2(t,e);const i=-Math.PI+.17,a=-.17;s>0?s=e>=0?a:i:s=Math.max(i,Math.min(a,s)),this.aimDirX=Math.cos(s),this.aimDirY=Math.sin(s),this.isAiming=!0;const o=this.getSkillLevel("S14")>0?2:1;this.aimTrajectory=We(this.launchX,v.LAUNCH_Y,this.aimDirX,this.aimDirY,o,this.bricks,this.pins)}cancelAim(){this.isAiming=!1,this.isAimCancelZone=!1,this.aimTrajectory=[]}clearTouchOverlay(){this.touchAnchor=null,this.touchCurrent=null,this.isAimCancelZone=!1}vibrate(e){if(!this.save.muted)try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}toggleOverdrive(){this.phase==="aiming"&&(this.overdriveCharge<100||(this.overdriveArmed=!this.overdriveArmed,this.overdriveArmed?(this.audio.playOverdrive(),this.vibrate(25),this.onToast("Overdrive Armed: Next volley surges!")):this.audio.playUiClick(),this.onStateChange()))}fireShot(){if(this.phase!=="aiming"||!this.isAiming)return;this.isAiming=!1,this.clearTouchOverlay(),this.aimTrajectory=[],this.hasShotOnce=!0,this.phase="shooting",this.totalTurns+=1,this.turnElapsed=0,this.speedMultiplier=1,this.fastForwardAvailable=!1,this.comboCount=0,this.nextLaunchX=null,this.fireDirX=this.aimDirX,this.fireDirY=this.aimDirY;const e=this.getSkillLevel("S03");this.pendingBallsToFire=this.totalBalls+e,this.firedCountThisTurn=0,this.fireCooldown=0;const t=this.overdriveArmed&&this.overdriveCharge>=100;if(t&&(this.overdriveCharge=0,this.overdriveArmed=!1,this.audio.playOverdrive(),this.addTrauma(.35),this.getSkillLevel("S09")>0)){const s=Math.round(this.getBaseAttack()*2);for(const i of this.bricks){if(!i.alive)continue;const a=x(i.col,i.row,i.widthCols,i.heightRows);this.beams.push({x1:a.x,y1:T,x2:a.x,y2:a.y,color:"#FFB703",width:5,life:.25,maxLife:.25}),this.damageBrick(i,s,!1,"blast",!0)}this.onToast("Storm Surge Unleashed!")}if(this.turnOverdriveActive=t,this.getSkillLevel("S18")>0&&this.totalTurns%3===1&&this.totalTurns>1){const s=this.bricks.filter(a=>a.alive&&a.kind!=="bomb").sort((a,o)=>a.hp-o.hp).slice(0,3);for(const a of s){a.frozenTurns=Math.max(a.frozenTurns,1);const o=x(a.col,a.row,a.widthCols,a.heightRows);this.spawnExplosionParticles(o.x,o.y,"#72EFDD",8)}const i=Math.round(this.getBaseAttack()*1.5);for(const a of this.bricks)a.alive&&a.frozenTurns>0&&this.damageBrick(a,i,!1,"frost",!1)}this.onStateChange()}turnOverdriveActive=!1;toggleFastForward(){this.phase==="shooting"&&(this.speedMultiplier=this.speedMultiplier>1?1:3,this.audio.playUiClick(),this.onStateChange())}recallAllBalls(){if(this.phase==="shooting"){this.pendingBallsToFire=0;for(const e of this.balls)e.active=!1;this.balls=[],this.audio.playUiClick(),this.finishTurn()}}update(e){if(this.time+=e,this.dangerPulse=(Math.sin(this.time*6)+1)*.5,this.trauma>0&&(this.trauma=Math.max(0,this.trauma-e*2.8)),this.launcherRecoil>0&&(this.launcherRecoil=Math.max(0,this.launcherRecoil-e*14)),this.updateEffects(e),this.hitstopTimer>0){this.hitstopTimer=Math.max(0,this.hitstopTimer-e);return}if(this.phase!=="shooting")return;this.turnElapsed+=e,!this.fastForwardAvailable&&this.turnElapsed>=Ce&&(this.fastForwardAvailable=!0,this.onStateChange()),this.turnElapsed>=xe&&this.speedMultiplier<2.5&&(this.speedMultiplier=2.5,this.onStateChange());const t=e*this.speedMultiplier;if(this.pendingBallsToFire>0)for(this.fireCooldown-=t;this.pendingBallsToFire>0&&this.fireCooldown<=0;)this.spawnLaunchedBall(),this.pendingBallsToFire-=1,this.firedCountThisTurn+=1,this.fireCooldown+=v.FIRE_INTERVAL;const s=Math.max(2,Math.min(6,Math.ceil(this.speedMultiplier*2))),i=t/s;for(let o=0;o<s;o++)this.stepPhysics(i);if(this.balls=this.balls.filter(o=>o.active),!this.bricks.some(o=>o.alive)&&this.currentWave>=this.level.totalWaves){this.pendingBallsToFire=0,this.balls=[],this.triggerVictory();return}this.pendingBallsToFire===0&&this.balls.length===0&&this.finishTurn()}spawnLaunchedBall(){const e=[0,2,4][this.getSkillLevel("S12")]??0,t=this.firedCountThisTurn<e,s=this.turnOverdriveActive,i=v.BALL_RADIUS*(t?1.38:1)*(s?1.25:1),a=v.BALL_SPEED*(s?1.12:1);this.launcherRecoil=1,this.balls.push({id:this.nextId++,x:this.launchX,y:v.LAUNCH_Y,vx:this.fireDirX*a,vy:this.fireDirY*a,radius:i,isSubBall:!1,isHeavy:t,isOverdrive:s,pierceLeft:(t?1:0)+(s?1:0),wallBonus:0,hasSplit:!1,hasEchoed:!1,flatWallHits:0,trail:[],active:!0})}stepPhysics(e){for(const s of this.pins)s.cooldown>0&&(s.cooldown=Math.max(0,s.cooldown-e));const t=this.getSkillLevel("S03")>0?12:0;for(let s=0;s<this.balls.length;s++){const i=this.balls[s];if(!i.active)continue;i.x+=i.vx*e,i.y+=i.vy*e,(i.trail.length===0||Math.hypot(i.x-i.trail[0].x,i.y-i.trail[0].y)>8)&&(i.trail.unshift({x:i.x,y:i.y}),i.trail.length>6&&i.trail.pop());let a=!1;if(i.x-i.radius<$?(i.x=$+i.radius,i.vx=Math.abs(i.vx),a=!0):i.x+i.radius>D&&(i.x=D-i.radius,i.vx=-Math.abs(i.vx),a=!0),i.y-i.radius<T&&(i.y=T+i.radius,i.vy=Math.abs(i.vy),a=!0),a){const o=this.getSkillLevel("S02");if(o>0){const r=[0,.15,.25,.35][o]??0;i.wallBonus=Math.min(1.5,i.wallBonus+r)}const l=Math.hypot(i.vx,i.vy)||v.BALL_SPEED;if(Math.abs(i.vy/l)<.09){if(i.flatWallHits+=1,i.flatWallHits>=4){const r=(Math.random()<.5?1:-1)*.16;i.vy=(i.vy>=0?1:-1)*Math.abs(r)*l;const c=Math.hypot(i.vx,i.vy)||1;i.vx=i.vx/c*l,i.vy=i.vy/c*l,i.flatWallHits=0}}else i.flatWallHits=0}if(i.y+i.radius>=v.FLOOR_Y){const o=this.getSkillLevel("S04"),l=[0,.25,.45][o]??0;if(o>0&&!i.hasEchoed&&!i.isSubBall&&Math.random()<l){i.hasEchoed=!0,i.y=v.FLOOR_Y-i.radius-1,i.vy=-Math.abs(i.vy),this.spawnExplosionParticles(i.x,v.FLOOR_Y,"#B565FF",6),this.audio.playBumper();continue}i.active=!1,!i.isSubBall&&this.nextLaunchX===null&&(this.nextLaunchX=Math.max($+28,Math.min(D-28,i.x)));continue}for(const o of this.orbs){if(o.collected)continue;se(i.x,i.y,i.radius+t,o.x,o.y,o.radius).hit&&(o.collected=!0,this.totalBalls+=1,this.audio.playOrb(),this.spawnExplosionParticles(o.x,o.y,"#52E588",10),this.spawnFloatingText(o.x,o.y-10,"+1 BALL","#52E588",1.05))}for(const o of this.pins){if(!o.alive)continue;const l=se(i.x,i.y,i.radius,o.x,o.y,o.radius);if(l.hit){i.x+=l.nx*(l.penetration+.5),i.y+=l.ny*(l.penetration+.5);const r=i.vx*l.nx+i.vy*l.ny;r<0&&(i.vx-=2*r*l.nx,i.vy-=2*r*l.ny),o.cooldown<=0&&(o.cooldown=.08,o.hitFlash=1,this.onHitPin(i,o))}}for(const o of this.bricks){if(!o.alive)continue;const l=we(i.x,i.y,i.radius,o);if(l.hit){this.onHitBrick(i,o,l.nx,l.ny,l.penetration);break}}}}onHitPin(e,t){if(this.comboCount+=1,this.maxCombo=Math.max(this.maxCombo,this.comboCount),this.addOverdriveCharge(5),t.kind==="bumper_brass"){this.audio.playBumper();const s=Math.min(v.BALL_SPEED*1.32,Math.hypot(e.vx,e.vy)*1.15),i=Math.hypot(e.vx,e.vy)||1;e.vx=e.vx/i*s,e.vy=e.vy/i*s,this.spawnExplosionParticles(t.x,t.y,"#FFB703",8),this.addTrauma(.12),this.triggerOverloadSparks(t.x,t.y)}else this.fireLaserPrism(t)}fireLaserPrism(e){this.audio.playLaser(),this.addTrauma(.14);const t=Math.round(this.getBaseAttack()*.85);if(e.kind==="laser_h"){this.beams.push({x1:$,y1:e.y,x2:D,y2:e.y,color:"#38E8FF",width:8,life:.22,maxLife:.22});for(const s of this.bricks)s.alive&&e.row>=s.row&&e.row<s.row+s.heightRows&&this.damageBrick(s,t,!1,"blast",!1)}else{this.beams.push({x1:e.x,y1:T,x2:e.x,y2:v.FLOOR_Y,color:"#38E8FF",width:8,life:.22,maxLife:.22});for(const s of this.bricks)s.alive&&e.col>=s.col&&e.col<s.col+s.widthCols&&this.damageBrick(s,t,!1,"blast",!1)}}onHitBrick(e,t,s,i,a){e.flatWallHits=0,this.comboCount+=1,this.maxCombo=Math.max(this.maxCombo,this.comboCount),this.addOverdriveCharge(1.1);const o=this.getBaseAttack();let l=e.wallBonus;this.getSkillLevel("S05")>0&&(l+=Math.floor(this.balls.length/5)*.06);const r=this.getSkillLevel("S10");r>0&&t.hp===t.maxHp&&(l+=[0,.4,.7,1][r]??0);const c=Math.random()<this.getCritRate(),f=c?this.getCritMultiplier():1;let p=1;if(e.isOverdrive&&(p*=1.5),e.isHeavy&&(p*=2.2),e.isSubBall&&(p*=this.hasSynergy("swarm")?.8:.5),t.frozenTurns>0){const A=this.getSkillLevel("S16");p*=1+([0,.35,.55,.75][A]??0)}const u=this.getSkillLevel("S13");u>0&&t.hp/t.maxHp<=.3&&(p*=[1,1.8,2.5][u]??1),(t.kind==="boss_mini"||t.kind==="boss_core")&&this.hasSynergy("pierce")&&(p*=1.25);const b=r>0,m=Math.max(1,Math.round(o*(1+l)*f*p)),C=this.damageBrick(t,m,c,"pierce",b);if(e.pierceLeft>0&&(C||e.isOverdrive))e.pierceLeft-=1;else{e.x+=s*(a+.5),e.y+=i*(a+.5);const A=e.vx*s+e.vy*i;A<0&&(e.vx-=2*A*s,e.vy-=2*A*i);const y=v.BALL_SPEED*(e.isOverdrive?1.12:1),S=Math.hypot(e.vx,e.vy)||1;e.vx=e.vx/S*y,e.vy=e.vy/S*y}if(this.audio.playHit(this.comboCount,c),this.addTrauma(c?.14:.06),c&&this.hasSynergy("pierce")&&this.addOverdriveCharge(4),c&&this.getSkillLevel("S14")>0&&(!e.isSubBall||this.hasSynergy("swarm"))){const A=x(t.col,t.row).x;this.beams.push({x1:A,y1:T,x2:A,y2:v.FLOOR_Y,color:"#FFB703",width:5,life:.18,maxLife:.18});const y=Math.round(o*.8);for(const S of this.bricks)S.alive&&S.id!==t.id&&S.col===t.col&&this.damageBrick(S,y,!1,"pierce",!0)}const k=this.getSkillLevel("S15");if(k>0&&t.alive&&t.kind!=="bomb"){const A=[99,4,3,2][k]??4;if(t.frostStacks+=1,t.frostStacks>=A){t.frostStacks=0,t.frozenTurns=Math.max(t.frozenTurns,1);const y=x(t.col,t.row,t.widthCols,t.heightRows);this.spawnExplosionParticles(y.x,y.y,"#72EFDD",6)}}const M=this.getSkillLevel("S01");if(M>0&&!e.hasSplit&&!e.isSubBall&&this.balls.length<v.MAX_ACTIVE_BALLS){const A=[0,.3,.55,.8][M]??0;if(Math.random()<A){e.hasSplit=!0;const y=Math.atan2(e.vy,e.vx),S=(Math.random()<.5?1:-1)*.35,L=Math.hypot(e.vx,e.vy);this.balls.push({id:this.nextId++,x:e.x,y:e.y,vx:Math.cos(y+S)*L,vy:Math.sin(y+S)*L,radius:v.BALL_RADIUS*.82,isSubBall:!0,isHeavy:!1,isOverdrive:e.isOverdrive&&this.hasSynergy("swarm"),pierceLeft:0,wallBonus:e.wallBonus,hasSplit:!0,hasEchoed:!0,flatWallHits:0,trail:[],active:!0})}}const w=this.getSkillLevel("S06");if(w>0&&(!e.isSubBall||this.hasSynergy("swarm"))){this.hitCounterForChain+=1;const A=[99,5,4,3][w]??5;this.hitCounterForChain>=A&&(this.hitCounterForChain=0,this.triggerChainLightning(t))}}triggerChainLightning(e){const t=this.bricks.filter(o=>o.alive&&o.id!==e.id);if(t.length===0)return;const s=t.sort(()=>Math.random()-.5).slice(0,3),i=Math.round(this.getBaseAttack()*.7);let a=x(e.col,e.row,e.widthCols,e.heightRows);for(const o of s){const l=x(o.col,o.row,o.widthCols,o.heightRows);this.beams.push({x1:a.x,y1:a.y,x2:l.x,y2:l.y,color:"#38E8FF",width:4,life:.2,maxLife:.2}),this.damageBrick(o,i,!1,"blast",!1),a=l}if(this.hasSynergy("blast")){for(const o of this.bricks)if(o.alive&&o.kind==="bomb"){const l=x(o.col,o.row);this.beams.push({x1:a.x,y1:a.y,x2:l.x,y2:l.y,color:"#FF4D6D",width:4,life:.2,maxLife:.2}),this.damageBrick(o,99,!1,"blast",!0);break}for(const o of this.pins)if(o.alive&&(o.kind==="laser_h"||o.kind==="laser_v")&&o.cooldown<=0){o.cooldown=.25,o.hitFlash=1,this.fireLaserPrism(o);break}}}triggerOverloadSparks(e,t){const s=this.getSkillLevel("S08");if(s<=0)return;const i=[0,4,8][s]??4,a=this.bricks.filter(l=>l.alive);if(a.length===0)return;const o=Math.round(this.getBaseAttack()*.5);for(let l=0;l<i;l++){const r=a[Math.floor(Math.random()*a.length)];if(!r||!r.alive)continue;const c=x(r.col,r.row,r.widthCols,r.heightRows);this.beams.push({x1:e,y1:t,x2:c.x,y2:c.y,color:"#FF9F1C",width:3,life:.16,maxLife:.16}),this.damageBrick(r,o,!1,"blast",!1)}}damageBrick(e,t,s,i,a){if(!e.alive)return!1;const o=x(e.col,e.row,e.widthCols,e.heightRows);let l=t;if(e.kind==="bomb")l=1;else if(e.bossShieldActive&&!a&&(l=Math.max(1,Math.round(l*.5))),e.armorHp>0&&!a){const r=Math.max(1,Math.round(l*.5));e.armorHp-=r,l=r,e.armorHp<=0&&(e.armorHp=0,this.spawnExplosionParticles(o.x,o.y,"#CBD5E1",12),this.spawnFloatingText(o.x,o.y-16,"CRACK!","#38E8FF",1.15),this.hitstopTimer=Math.max(this.hitstopTimer,.04))}return e.hp-=l,e.hitFlash=1,e.squash=1,this.totalDamageDealt+=l,e.kind!=="bomb"&&this.spawnFloatingText(o.x+(Math.random()-.5)*24,o.y-10,s?`${l}!`:`${l}`,s?"#FFB703":"#F3F5FC",s?1.3:.92),e.hp<=0?(e.alive=!1,this.onBrickDestroyed(e),!0):!1}onBrickDestroyed(e){const t=x(e.col,e.row,e.widthCols,e.heightRows),s=e.kind==="boss_mini"||e.kind==="boss_core";let i=s?80:e.kind==="splitter"?22:12;if(e.frozenTurns>0&&this.hasSynergy("frost")&&(i*=2),this.gainXp(i),e.kind==="bomb"){this.audio.playBomb(),this.vibrate([20,20,30]),this.hitstopTimer=Math.max(this.hitstopTimer,.055),this.addTrauma(.45),this.shockwaves.push({x:t.x,y:t.y,radius:16,maxRadius:155,color:"#FF4D6D",life:.34,maxLife:.34}),this.spawnExplosionParticles(t.x,t.y,"#FF4D6D",18),this.spawnExplosionParticles(t.x,t.y,"#FFB703",10),this.triggerOverloadSparks(t.x,t.y);const o=Math.round(this.getBaseAttack()*3);for(const l of this.bricks)!l.alive||l.id===e.id||Math.abs(l.col-e.col)<=1&&Math.abs(l.row-e.row)<=1&&this.damageBrick(l,o,!1,"blast",!0);return}if(this.audio.playBreak(),this.addTrauma(s?.72:.16),s?(this.vibrate([30,30,50]),this.hitstopTimer=Math.max(this.hitstopTimer,.085),this.shockwaves.push({x:t.x,y:t.y,radius:25,maxRadius:280,color:"#FFB703",life:.48,maxLife:.48}),this.spawnExplosionParticles(t.x,t.y,"#FFB703",30)):this.spawnExplosionParticles(t.x,t.y,this.getBrickColor(e),10),e.kind==="splitter"){const o=Math.max(10,Math.round(e.maxHp*.3));for(const l of[-1,1]){const r=e.col+l;r>=0&&r<v.COLS&&!this.isCellOccupied(r,e.row)&&this.bricks.push(this.createBrick("square",r,e.row,o))}}const a=this.getSkillLevel("S07");if(a>0){const o=[0,.6,.9,1.2][a]??.6,l=Math.round(this.getBaseAttack()*o);this.shockwaves.push({x:t.x,y:t.y,radius:10,maxRadius:112,color:"#FF7096",life:.22,maxLife:.22});for(const r of this.bricks)!r.alive||r.id===e.id||Math.abs(r.col-e.col)<=1&&Math.abs(r.row-e.row)<=1&&this.damageBrick(r,l,!1,"blast",!1)}if(this.getSkillLevel("S16")>0&&e.frozenTurns>0){const o=this.bricks.find(l=>l.alive&&l.id!==e.id&&l.frozenTurns===0&&Math.abs(l.col-e.col)<=1&&Math.abs(l.row-e.row)<=1);o&&(o.frozenTurns=1)}}gainXp(e){for(this.xp+=e;this.xp>=this.xpToNext;)this.xp-=this.xpToNext,this.draftLevel+=1,this.xpToNext=Math.round(this.xpToNext*1.42),this.pendingDrafts+=1}addOverdriveCharge(e){const t=fe(this.save.workshop.precision),s=this.getSkillLevel("S09")>0?1.5:1,i=this.save.selectedSkin==="plasma"?1.06:1,a=this.dailyModifier?.chargeMult??1,o=this.overdriveCharge;this.overdriveCharge=Math.min(100,this.overdriveCharge+e*t*s*i*a),o<100&&this.overdriveCharge>=100&&(this.vibrate(18),this.onToast("Overdrive Ready! Tap to unleash"))}finishTurn(){if(this.nextLaunchX!==null&&(this.launchX=this.nextLaunchX),this.speedMultiplier=1,this.fastForwardAvailable=!1,this.bricks=this.bricks.filter(t=>t.alive),this.orbs=this.orbs.filter(t=>!t.collected),this.pins=this.pins.filter(t=>t.alive),this.bricks.length===0&&this.currentWave>=this.level.totalWaves){this.triggerVictory();return}if(this.spawnNextWave(!0)){if(this.pendingDrafts>0){this.pendingDrafts-=1,this.openDraft(),this.persistRunSnapshot();return}this.phase="aiming",this.persistRunSnapshot(),this.onStateChange()}}openDraft(){this.phase="drafting",this.draftRerollUsed=!1,this.draftChoices=this.rollSkillDraft(),this.audio.playUpgrade(),this.onStateChange()}rerollDraft(){this.phase!=="drafting"||this.draftRerollUsed||(this.draftRerollUsed=!0,this.draftChoices=this.rollSkillDraft(),this.audio.playUiClick(),this.onStateChange())}rerollDraftWithCrystals(){this.phase!=="drafting"||this.save.crystals<5||(this.save.crystals-=5,this.draftChoices=this.rollSkillDraft(),this.audio.playUpgrade(),this.onToast("Crystal Reroll! (-5 Crystals)"),this.onStateChange())}rollSkillDraft(){const e=oe.filter(r=>this.getSkillLevel(r.id)<r.maxStack);if(e.length<=3)return e;const t=this.save.failStreakByLevel[this.level.levelId]??0,s=this.nonHighRarityStreak>=2||this.draftLevel===2&&t>=3,i=this.draftLevel>=4?2:1,a=[];this.level.levelId===1&&this.draftLevel===2&&this.getSkillLevel("S06")===0&&a.push(I.S06);let o=a.some(r=>r.rarity==="purple"||r.rarity==="gold");const l=new Set;for(const[r,c]of Object.entries(this.skills))c>0&&I[r]&&l.add(I[r].archetype);for(;a.length<3;){const r=e.filter(g=>!a.includes(g));if(r.length===0)break;const f=a.length===2&&s&&!o?r.filter(g=>g.rarity==="purple"||g.rarity==="gold"):r,p=f.length>0?f:r,u=p.map(g=>{let k=Le[g.rarity];return g.rarity==="gold"&&(k*=i),l.has(g.archetype)&&(k*=Ee),k}),b=u.reduce((g,k)=>g+k,0);let m=Math.random()*b,C=p[0];for(let g=0;g<p.length;g++)if(m-=u[g],m<=0){C=p[g];break}a.push(C),(C.rarity==="purple"||C.rarity==="gold")&&(o=!0)}return o?this.nonHighRarityStreak=0:this.nonHighRarityStreak+=1,a}chooseSkill(e){if(this.phase!=="drafting")return;const t=I[e];if(!t)return;const s=this.hasSynergy(t.archetype);if(this.skills[e]=(this.skills[e]??0)+1,this.audio.playUpgrade(),!s&&this.hasSynergy(t.archetype)){const i=W[t.archetype];this.onToast(`${i.synergyTitle}: ${i.synergyDesc}`)}if(this.pendingDrafts>0){this.pendingDrafts-=1,this.openDraft(),this.persistRunSnapshot();return}this.phase="aiming",this.persistRunSnapshot(),this.onStateChange()}triggerVictory(){q(),this.phase="victory",this.audio.playVictory(),this.save.totalRuns+=1;const e=R(),t=this.level.levelId===100,s=t&&this.save.dailyCompletedDate!==e,i=!t&&this.level.levelId<=10&&this.level.levelId>this.save.highestClearedLevel,a=[...this.save.unlockedSkins];t?(this.save.dailyBestWave=Math.max(this.save.dailyBestWave,this.currentWave),s&&(this.save.dailyCompletedDate=e)):this.level.levelId<=10&&(this.save.highestClearedLevel=Math.max(this.save.highestClearedLevel,this.level.levelId),this.save.selectedLevel=Math.min(10,this.level.levelId+1),this.save.failStreakByLevel[this.level.levelId]=0,this.save.winStreak+=1,this.level.levelId===1&&(this.save.tutorialDone=!0));const o=1+ve(this.save.workshop.furnace),l=Math.round(this.level.rewardCoins*o),r=i||s?this.level.firstClearBonusCoins:0,c=l+r,f=i||s?this.level.starCrystals??0:0;this.save.coins+=c,this.save.crystals+=f,P.trackEvent("level_complete",{levelId:this.level.levelId,totalCoins:c,crystalsEarned:f});let p;for(const u of E)u.unlockLevel>=0&&this.save.highestClearedLevel>=u.unlockLevel&&!a.includes(u.id)&&(this.save.unlockedSkins.push(u.id),p=u.name);this.runSummary={won:!0,levelId:this.level.levelId,wavesCleared:this.currentWave,totalWaves:this.level.totalWaves,baseCoins:l,firstClearBonus:r,totalCoins:c,crystalsEarned:f,maxCombo:this.maxCombo,totalDamage:this.totalDamageDealt,doubleClaimed:!1,unlockedSkinName:p},this.onStateChange()}triggerDefeat(){q(),this.phase="defeat",this.audio.playDefeat(),this.save.totalRuns+=1,this.preDefeatWinStreak=this.save.winStreak,this.level.levelId===99?this.save.bestEndlessWave=Math.max(this.save.bestEndlessWave,this.currentWave):this.level.levelId===100?this.save.dailyBestWave=Math.max(this.save.dailyBestWave,this.currentWave):(this.save.winStreak=0,this.save.failStreakByLevel[this.level.levelId]=(this.save.failStreakByLevel[this.level.levelId]??0)+1),P.trackEvent("level_fail",{levelId:this.level.levelId,wave:this.currentWave});const e=Math.min(1,this.currentWave/Math.max(1,this.level.totalWaves)),t=Math.max(15,Math.round(this.level.rewardCoins*.4*e));this.preDefeatConsolation=t,this.save.coins+=t,this.runSummary={won:!1,levelId:this.level.levelId,wavesCleared:Math.max(0,this.currentWave-1),totalWaves:this.level.totalWaves,baseCoins:t,firstClearBonus:0,totalCoins:t,crystalsEarned:0,maxCombo:this.maxCombo,totalDamage:this.totalDamageDealt,doubleClaimed:!1},this.onStateChange()}claimDoubleSummaryCoins(){if(!this.runSummary||this.runSummary.doubleClaimed)return;this.runSummary.doubleClaimed=!0;const e=this.runSummary.totalCoins;this.save.coins+=e,this.runSummary.totalCoins*=2,this.audio.playUpgrade(),this.onToast(`2× Reward Claimed! +${e} Gears`),this.onStateChange()}updateEffects(e){for(const t of this.bricks)t.hitFlash>0&&(t.hitFlash=Math.max(0,t.hitFlash-e*10)),t.squash>0&&(t.squash=Math.max(0,t.squash-e*11));for(const t of this.pins)t.hitFlash>0&&(t.hitFlash=Math.max(0,t.hitFlash-e*8));for(const t of this.orbs)t.pulse+=e*5;for(const t of this.particles)if(t.active){if(t.life-=e,t.life<=0){t.active=!1;continue}t.x+=t.vx*e,t.y+=t.vy*e,t.vy+=t.gravity*e,t.alpha=t.life/t.maxLife}for(const t of this.floatingTexts)if(t.active){if(t.life-=e,t.life<=0){t.active=!1;continue}t.y+=t.vy*e,t.vy*=.92}for(let t=this.beams.length-1;t>=0;t--)this.beams[t].life-=e,this.beams[t].life<=0&&this.beams.splice(t,1);for(let t=this.shockwaves.length-1;t>=0;t--){const s=this.shockwaves[t];if(s.life-=e,s.life<=0)this.shockwaves.splice(t,1);else{const i=1-s.life/s.maxLife;s.radius=s.maxRadius*(1-Math.pow(1-i,3))}}}addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}getBrickColor(e){if(e.kind==="bomb")return"#FF4D6D";if(e.kind==="armor")return"#64748B";if(e.kind==="splitter")return"#B565FF";if(e.kind==="boss_mini"||e.kind==="boss_core")return"#FF9F1C";const t=e.hp/Math.max(1,e.maxHp);return t>.66?"#3B82F6":t>.33?"#F59E0B":"#10B981"}spawnExplosionParticles(e,t,s,i){let a=0;for(const o of this.particles){if(o.active)continue;const l=Math.random()*Math.PI*2,r=90+Math.random()*260;if(o.active=!0,o.x=e,o.y=t,o.vx=Math.cos(l)*r,o.vy=Math.sin(l)*r-40,o.size=3+Math.random()*5,o.color=s,o.alpha=1,o.maxLife=.28+Math.random()*.24,o.life=o.maxLife,o.gravity=420,a++,a>=i)break}}spawnFloatingText(e,t,s,i,a){for(const o of this.floatingTexts)if(!o.active){o.active=!0,o.x=e,o.y=t,o.vy=-115,o.text=s,o.color=i,o.scale=a,o.maxLife=.62,o.life=o.maxLife;return}}getCellRect(e){return le(e.col,e.row,e.widthCols,e.heightRows)}}const _="'Lilita One', 'Fredoka', system-ui, sans-serif",H="'Fredoka', system-ui, sans-serif",F="#2A1A10";class Oe{canvas;ctx;dpr=1;viewScale=1;offsetX=0;offsetY=0;arenaImg;arenaLoaded=!1;sentinelImg;sentinelLoaded=!1;constructor(e){this.canvas=e;const t=e.getContext("2d");if(!t)throw new Error("Canvas 2D context unavailable");this.ctx=t,this.arenaImg=new Image,this.arenaImg.onload=()=>{this.arenaLoaded=!0},this.arenaImg.src="./assets/bg_arena.jpg",this.sentinelImg=new Image,this.sentinelImg.onload=()=>{this.sentinelLoaded=!0},this.sentinelImg.src="./assets/boss_sentinel.jpg",this.resize()}resize(){const e=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2);const t=Math.max(1,Math.round(e.width*this.dpr)),s=Math.max(1,Math.round(e.height*this.dpr));(this.canvas.width!==t||this.canvas.height!==s)&&(this.canvas.width=t,this.canvas.height=s),this.viewScale=Math.min(this.canvas.width/v.DESIGN_W,this.canvas.height/v.DESIGN_H),this.offsetX=(this.canvas.width-v.DESIGN_W*this.viewScale)*.5,this.offsetY=(this.canvas.height-v.DESIGN_H*this.viewScale)*.5}clientToDesign(e,t){const s=this.canvas.getBoundingClientRect(),i=(e-s.left)*this.dpr,a=(t-s.top)*this.dpr;return{x:(i-this.offsetX)/Math.max(1e-4,this.viewScale),y:(a-this.offsetY)/Math.max(1e-4,this.viewScale)}}render(e){this.resize();const t=this.ctx,s=t.createLinearGradient(0,0,0,this.canvas.height);if(s.addColorStop(0,"#5A3620"),s.addColorStop(.5,"#41281A"),s.addColorStop(1,"#2D1B11"),t.fillStyle=s,t.fillRect(0,0,this.canvas.width,this.canvas.height),this.arenaLoaded){const i=this.arenaImg.naturalWidth/Math.max(1,this.arenaImg.naturalHeight),a=this.canvas.width/Math.max(1,this.canvas.height);let o=this.canvas.width,l=this.canvas.height,r=0,c=0;a>i?(l=o/i,c=(this.canvas.height-l)*.5):(o=l*i,r=(this.canvas.width-o)*.5),t.drawImage(this.arenaImg,r,c,o,l)}if(t.save(),t.translate(this.offsetX,this.offsetY),t.scale(this.viewScale,this.viewScale),e.trauma>.005){const i=e.trauma*e.trauma,a=(Math.random()*2-1)*14*i,o=(Math.random()*2-1)*14*i;t.translate(a,o)}this.drawBoardFrame(t,e),this.drawDangerLine(t,e),this.drawPins(t,e),this.drawOrbs(t,e),this.drawBricks(t,e),this.drawAimGuide(t,e),this.drawLauncher(t,e),this.drawBalls(t,e),this.drawBeams(t,e),this.drawShockwaves(t,e),this.drawParticles(t,e),this.drawFloatingTexts(t,e),this.drawComboBadge(t,e),t.restore()}drawBoardFrame(e,t){e.save(),this.roundRect(e,$,T,D-$,O-T,14),e.fillStyle=this.arenaLoaded?"rgba(30, 42, 62, 0.34)":"rgba(38, 52, 76, 0.92)",e.fill(),e.strokeStyle="rgba(255, 245, 224, 0.065)",e.lineWidth=1.2;for(let s=1;s<v.COLS;s++){const i=$+s*v.CELL_W;e.beginPath(),e.moveTo(i,T+6),e.lineTo(i,O-6),e.stroke()}for(let s=1;s<v.ROWS;s++){const i=T+s*v.CELL_H;e.beginPath(),e.moveTo($+6,i),e.lineTo(D-6,i),e.stroke()}this.roundRect(e,$-3,T-3,D-$+6,O-T+6,16),e.lineWidth=5,e.strokeStyle=F,e.stroke(),e.lineWidth=2.5,e.strokeStyle="#F2B84B",e.stroke(),t.overdriveArmed&&(this.roundRect(e,$+2,T+2,D-$-4,O-T-4,12),e.strokeStyle=`rgba(255, 194, 51, ${.55+t.dangerPulse*.4})`,e.lineWidth=5,e.stroke()),e.restore()}drawDangerLine(e,t){const s=T+v.DANGER_ROW*v.CELL_H,i=t.bricks.some(a=>a.alive&&a.row+a.heightRows-1>=v.DANGER_ROW-1);e.save(),e.setLineDash([12,10]),e.lineWidth=i?3.5:2,e.strokeStyle=i?`rgba(255, 77, 109, ${.55+t.dangerPulse*.45})`:"rgba(255, 110, 130, 0.32)",e.beginPath(),e.moveTo($+8,s),e.lineTo(D-8,s),e.stroke(),e.setLineDash([]),i&&(e.fillStyle=`rgba(255, 68, 96, ${.1+t.dangerPulse*.1})`,e.fillRect($+2,s,D-$-4,O-s-2)),e.restore()}drawPins(e,t){for(const s of t.pins)s.alive&&this.drawSinglePin(e,s)}drawSinglePin(e,t){e.save();const s=1+t.hitFlash*.24;if(e.translate(t.x,t.y),e.scale(s,s),e.beginPath(),e.arc(0,4,t.radius,0,Math.PI*2),e.fillStyle="rgba(20, 12, 6, 0.35)",e.fill(),t.kind==="bumper_brass"){const i=e.createRadialGradient(-7,-7,3,0,0,t.radius);i.addColorStop(0,"#FFF7CC"),i.addColorStop(.55,"#F5A623"),i.addColorStop(1,"#A65D08"),e.beginPath(),e.arc(0,0,t.radius,0,Math.PI*2),e.fillStyle=i,e.fill(),e.lineWidth=3.5,e.strokeStyle=F,e.stroke(),e.beginPath(),e.arc(0,0,t.radius-7,0,Math.PI*2),e.fillStyle=t.hitFlash>.1?"#FFFFFF":"#FF5A5F",e.fill(),e.lineWidth=2.2,e.strokeStyle=F,e.stroke(),e.beginPath(),e.ellipse(-6,-8,6,3.2,-.5,0,Math.PI*2),e.fillStyle="rgba(255, 255, 255, 0.78)",e.fill()}else{e.beginPath();const i=6;for(let o=0;o<i;o++){const l=Math.PI/3*o-Math.PI/6,r=Math.cos(l)*t.radius,c=Math.sin(l)*t.radius;o===0?e.moveTo(r,c):e.lineTo(r,c)}e.closePath();const a=e.createLinearGradient(-t.radius,-t.radius,t.radius,t.radius);a.addColorStop(0,t.hitFlash>.1?"#FFFFFF":"#8BF2FF"),a.addColorStop(1,"#0F9FD4"),e.fillStyle=a,e.fill(),e.lineWidth=3.2,e.strokeStyle=F,e.stroke(),e.strokeStyle="#FFFFFF",e.lineWidth=4.5,e.lineCap="round",e.beginPath(),t.kind==="laser_h"?(e.moveTo(-10,0),e.lineTo(10,0)):(e.moveTo(0,-10),e.lineTo(0,10)),e.stroke()}e.restore()}drawOrbs(e,t){for(const s of t.orbs){if(s.collected)continue;const i=Math.sin(s.pulse)*2.5;e.save(),e.translate(s.x,s.y),e.beginPath(),e.arc(0,0,s.radius+6+i,0,Math.PI*2),e.strokeStyle="rgba(98, 245, 148, 0.55)",e.lineWidth=3,e.stroke();const a=e.createRadialGradient(-5,-5,2,0,0,s.radius);a.addColorStop(0,"#E2FFE8"),a.addColorStop(.55,"#3AD975"),a.addColorStop(1,"#128540"),e.beginPath(),e.arc(0,0,s.radius,0,Math.PI*2),e.fillStyle=a,e.fill(),e.lineWidth=3,e.strokeStyle=F,e.stroke(),e.fillStyle="#FFFFFF",e.font=`900 14px ${_}`,e.textAlign="center",e.textBaseline="middle",e.lineWidth=3.5,e.strokeStyle=F,e.strokeText("+1",0,1),e.fillText("+1",0,1),e.restore()}}drawBricks(e,t){for(const s of t.bricks)s.alive&&this.drawSingleBrick(e,t,s)}getToyPalette(e){if(e.kind==="bomb")return{top:"#FF7080",mid:"#E82E4A",edge:"#8C1125"};if(e.kind==="armor")return{top:"#C7D3E3",mid:"#7E8FA8",edge:"#465369"};if(e.kind==="splitter")return{top:"#D68CFF",mid:"#9B42E8",edge:"#581994"};if(e.kind==="boss_mini")return{top:"#8DA4C4",mid:"#3D506E",edge:"#222F42"};if(e.kind==="boss_core")return{top:"#FFD159",mid:"#E36B1B",edge:"#7A2708"};const t=e.hp/Math.max(1,e.maxHp);return t>.66?{top:"#5CC3FF",mid:"#2684F0",edge:"#114A96"}:t>.33?{top:"#FFD452",mid:"#F59316",edge:"#9E5306"}:{top:"#69EB8F",mid:"#23BA5C",edge:"#0E7033"}}drawSingleBrick(e,t,s){const i=le(s.col,s.row,s.widthCols,s.heightRows),a=i.x+i.w/2,o=i.y+i.h/2,l=this.getToyPalette(s);if(e.save(),e.translate(a,o),s.squash>.01){const u=1+s.squash*.13,b=1-s.squash*.11;e.scale(u,b)}e.translate(-a,-o);const r=ke(s.kind,i);if(r){if(e.beginPath(),e.moveTo(r[0].x,r[0].y+4),e.lineTo(r[1].x,r[1].y+4),e.lineTo(r[2].x,r[2].y+4),e.closePath(),e.fillStyle="rgba(20, 12, 6, 0.35)",e.fill(),e.beginPath(),e.moveTo(r[0].x,r[0].y),e.lineTo(r[1].x,r[1].y),e.lineTo(r[2].x,r[2].y),e.closePath(),s.hitFlash>.15)e.fillStyle="#FFFFFF";else{const m=e.createLinearGradient(i.x,i.y,i.x,i.y+i.h);m.addColorStop(0,l.top),m.addColorStop(1,l.mid),e.fillStyle=m}e.fill(),e.lineWidth=3.2,e.lineJoin="round",e.strokeStyle=F,e.stroke();const u=(r[0].x+r[1].x+r[2].x)/3,b=(r[0].y+r[1].y+r[2].y)/3;e.font=`900 19px ${_}`,e.textAlign="center",e.textBaseline="middle",e.lineWidth=4,e.strokeStyle=F,e.strokeText(String(s.hp),u,b+1),e.fillStyle="#FFFDF7",e.fillText(String(s.hp),u,b+1),e.restore();return}const c=s.widthCols>1?18:13;if(this.roundRect(e,i.x,i.y+5,i.w,i.h,c),e.fillStyle="rgba(20, 12, 6, 0.35)",e.fill(),this.roundRect(e,i.x,i.y+3,i.w,i.h-1,c),e.fillStyle=l.edge,e.fill(),e.lineWidth=3.4,e.strokeStyle=F,e.stroke(),this.roundRect(e,i.x+1.5,i.y+1,i.w-3,i.h-7,c-2),s.hitFlash>.15)e.fillStyle="#FFFFFF";else{const u=e.createLinearGradient(i.x,i.y,i.x,i.y+i.h);u.addColorStop(0,l.top),u.addColorStop(1,l.mid),e.fillStyle=u}if(e.fill(),s.hitFlash<=.15&&(this.roundRect(e,i.x+7,i.y+4,i.w-14,9,4.5),e.fillStyle="rgba(255, 255, 255, 0.38)",e.fill()),s.kind==="boss_mini"||s.kind==="boss_core"){if(this.sentinelLoaded&&s.hitFlash<=.15){e.save(),this.roundRect(e,i.x+5,i.y+5,i.w-10,i.h-14,14),e.clip(),e.drawImage(this.sentinelImg,i.x+5,i.y+4,i.w-10,i.h-12),s.kind==="boss_core"&&(e.fillStyle="rgba(255, 130, 20, 0.24)",e.fillRect(i.x,i.y,i.w,i.h),e.beginPath(),e.moveTo(a-26,i.y+28),e.lineTo(a-20,i.y+10),e.lineTo(a-8,i.y+20),e.lineTo(a,i.y+7),e.lineTo(a+8,i.y+20),e.lineTo(a+20,i.y+10),e.lineTo(a+26,i.y+28),e.closePath(),e.fillStyle="#FFD13B",e.fill(),e.lineWidth=2.5,e.strokeStyle=F,e.stroke());const M=e.createLinearGradient(0,i.y+i.h*.48,0,i.y+i.h);M.addColorStop(0,"rgba(20, 12, 8, 0)"),M.addColorStop(1,"rgba(20, 12, 8, 0.85)"),e.fillStyle=M,e.fillRect(i.x,i.y,i.w,i.h),e.restore()}this.roundRect(e,i.x+3,i.y+3,i.w-6,i.h-10,14),e.lineWidth=s.bossShieldActive?5:3.5,e.strokeStyle=s.bossShieldActive?"#38E8FF":"#FFD147",e.stroke();const u=i.w-28,b=i.x+14,m=i.y+i.h-24;this.roundRect(e,b,m,u,10,5),e.fillStyle="#2A1A10",e.fill(),this.roundRect(e,b+1.5,m+1.5,Math.max(6,(u-3)*(s.hp/Math.max(1,s.maxHp))),7,3.5),e.fillStyle="#FF4D6D",e.fill(),e.textAlign="center",e.textBaseline="middle",e.font=`900 28px ${_}`,e.lineWidth=5,e.strokeStyle=F,e.strokeText(String(s.hp),a,i.y+i.h-42),e.fillStyle="#FFFDF7",e.fillText(String(s.hp),a,i.y+i.h-42);const C=s.bossTurnCounter+1,g=s.kind==="boss_core"&&C%3===0,k=C%2===0&&s.row<v.DANGER_ROW-1;if(g||k||s.bossShieldActive){const M=i.y-12,w=s.bossShieldActive?"SHIELD ACTIVE":g?"NEXT: SHIELD":"NEXT: SUMMON";e.save(),e.globalAlpha=.8+t.dangerPulse*.2,this.roundRect(e,a-64,M-12,128,24,12),e.fillStyle=g||s.bossShieldActive?"#0C7FB8":"#C9303E",e.fill(),e.lineWidth=2.6,e.strokeStyle=F,e.stroke(),e.fillStyle="#FFFDF7",e.font=`800 11px ${H}`,e.fillText(w,a,M+1),e.restore()}e.restore();return}if(s.kind==="armor"&&s.armorHp>0){this.roundRect(e,i.x+4,i.y+4,i.w-8,i.h-12,9),e.lineWidth=3,e.strokeStyle="#EEF5FF",e.stroke(),e.fillStyle="#EEF5FF";const u=[[i.x+11,i.y+11],[i.x+i.w-11,i.y+11],[i.x+11,i.y+i.h-15],[i.x+i.w-11,i.y+i.h-15]];for(const[b,m]of u)e.beginPath(),e.arc(b,m,2.3,0,Math.PI*2),e.fill()}if(s.frozenTurns>0&&(this.roundRect(e,i.x+1,i.y+1,i.w-2,i.h-6,c-1),e.fillStyle="rgba(130, 245, 255, 0.36)",e.fill(),e.lineWidth=3,e.strokeStyle="#A8FFFF",e.stroke()),s.kind==="bomb"){e.save(),e.translate(a,o+1),e.beginPath(),e.arc(0,3,17,0,Math.PI*2),e.fillStyle="#2F364C",e.fill(),e.lineWidth=3,e.strokeStyle=F,e.stroke(),e.beginPath(),e.ellipse(-6,-3,4.5,2.8,-.5,0,Math.PI*2),e.fillStyle="#8C9AC0",e.fill(),e.fillStyle="#FFB830",e.fillRect(-5,-17,10,5),e.strokeRect(-5,-17,10,5);const u=4.5+Math.sin(t.time*18)*1.8;e.beginPath(),e.arc(10,-17,u,0,Math.PI*2),e.fillStyle="#FFE45E",e.fill(),s.hp>1&&(e.font=`900 14px ${_}`,e.textAlign="center",e.textBaseline="middle",e.lineWidth=3.5,e.strokeStyle=F,e.strokeText(String(s.hp),0,4),e.fillStyle="#FFFDF7",e.fillText(String(s.hp),0,4)),e.restore(),e.restore();return}e.textAlign="center",e.textBaseline="middle",e.font=`900 24px ${_}`,e.lineWidth=4.5,e.strokeStyle=F;const p=o-(s.kind==="splitter"||s.kind==="armor"&&s.armorHp>0?5:2);e.strokeText(String(s.hp),a,p),e.fillStyle=s.hitFlash>.15?F:"#FFFDF7",e.fillText(String(s.hp),a,p),s.kind==="splitter"?(e.font=`800 10px ${H}`,e.fillStyle="#FCE6FF",e.fillText("SPLIT",a,i.y+i.h-15)):s.kind==="armor"&&s.armorHp>0&&(e.font=`800 10px ${H}`,e.fillStyle="#F0F6FF",e.fillText(`ARM ${s.armorHp}`,a,i.y+i.h-15)),e.restore()}drawAimGuide(e,t){if(t.phase==="aiming"&&!t.isAiming&&!t.hasShotOnce&&t.level.levelId===1){const a=x(2,2),o=(Math.sin(t.time*4.5)+1)*.5;e.save(),e.setLineDash([10,10]),e.lineWidth=4,e.strokeStyle=`rgba(255, 224, 110, ${.55+o*.4})`,e.beginPath(),e.moveTo(t.launchX,v.LAUNCH_Y),e.lineTo(a.x,a.y),e.stroke(),e.setLineDash([]),e.beginPath(),e.arc(a.x,a.y,18+o*8,0,Math.PI*2),e.strokeStyle=`rgba(98, 245, 148, ${.55+o*.45})`,e.lineWidth=4,e.stroke();const l=v.LAUNCH_Y+62+o*6;this.roundRect(e,v.DESIGN_W/2-148,l-18,296,36,18),e.fillStyle="rgba(42, 26, 16, 0.88)",e.fill(),e.lineWidth=2.5,e.strokeStyle="#FFD147",e.stroke(),e.fillStyle="#FFF5CC",e.font=`800 15px ${H}`,e.textAlign="center",e.textBaseline="middle",e.fillText("DRAG TO AIM · RELEASE TO FIRE",v.DESIGN_W/2,l+1),e.restore();return}if(t.touchAnchor&&t.touchCurrent){const a=t.touchAnchor,o=t.touchCurrent;e.save(),e.beginPath(),e.arc(a.x,a.y,26,0,Math.PI*2),e.strokeStyle=t.isAimCancelZone?"rgba(255, 77, 109, 0.85)":"rgba(255, 224, 110, 0.65)",e.lineWidth=3,e.stroke(),e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(o.x,o.y),e.strokeStyle=t.isAimCancelZone?"rgba(255, 77, 109, 0.7)":"rgba(255, 255, 255, 0.75)",e.lineWidth=3.5,e.lineCap="round",e.stroke(),e.beginPath(),e.arc(o.x,o.y,13,0,Math.PI*2),e.fillStyle=t.isAimCancelZone?"#FF4D6D":"#FFD147",e.fill(),e.lineWidth=2.5,e.strokeStyle=F,e.stroke(),t.isAimCancelZone&&(this.roundRect(e,a.x-66,a.y-52,132,24,12),e.fillStyle="rgba(180, 28, 52, 0.92)",e.fill(),e.fillStyle="#FFFDF7",e.font=`800 12px ${H}`,e.textAlign="center",e.textBaseline="middle",e.fillText("Release to Cancel",a.x,a.y-39)),e.restore()}if(!t.isAiming||t.aimTrajectory.length<2)return;const s=t.aimTrajectory,i=t.overdriveArmed;e.save(),e.strokeStyle=F,e.lineWidth=i?8:6.5,e.setLineDash([10,12]),e.lineDashOffset=-(t.time*95)%22,e.lineCap="round",e.beginPath(),e.moveTo(s[0].x,s[0].y);for(let a=1;a<s.length;a++)e.lineTo(s[a].x,s[a].y);e.stroke(),e.strokeStyle=i?"#FFAE2B":"#FFFDF7",e.lineWidth=i?4.5:3.5,e.beginPath(),e.moveTo(s[0].x,s[0].y);for(let a=1;a<s.length;a++)e.lineTo(s[a].x,s[a].y);e.stroke(),e.setLineDash([]);for(let a=1;a<s.length;a++)e.beginPath(),e.arc(s[a].x,s[a].y,a===1?10:6,0,Math.PI*2),e.fillStyle=i?"rgba(255, 174, 43, 0.35)":"rgba(255, 255, 255, 0.35)",e.fill(),e.strokeStyle=i?"#FFD147":"#FFFDF7",e.lineWidth=3,e.stroke();e.restore()}drawLauncher(e,t){const s=t.launchX,i=v.LAUNCH_Y,a=t.getActiveSkin();if(e.save(),e.translate(s,i),t.overdriveArmed||t.overdriveCharge>=100){const c=30+t.dangerPulse*8;e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fillStyle=t.overdriveArmed?"rgba(255, 80, 96, 0.45)":"rgba(255, 200, 55, 0.38)",e.fill()}const o=1-t.launcherRecoil*.16;e.scale(1/o,o),e.beginPath(),e.arc(0,4,22,0,Math.PI*2),e.fillStyle="rgba(20, 12, 6, 0.4)",e.fill();const l=e.createRadialGradient(-5,-5,3,0,0,22);l.addColorStop(0,"#FFF5C2"),l.addColorStop(.6,"#E89B2B"),l.addColorStop(1,"#7D480C"),e.beginPath(),e.arc(0,0,22,0,Math.PI*2),e.fillStyle=l,e.fill(),e.lineWidth=3.4,e.strokeStyle=F,e.stroke(),e.beginPath(),e.arc(0,0,11.5,0,Math.PI*2),e.fillStyle=t.overdriveArmed?"#FF4D6D":a.glowColor,e.fill(),e.lineWidth=2.4,e.strokeStyle=F,e.stroke(),e.beginPath(),e.arc(-3.5,-3.5,3.2,0,Math.PI*2),e.fillStyle="#FFFFFF",e.fill(),e.restore();const r=t.phase==="shooting"?t.pendingBallsToFire+t.balls.filter(c=>!c.isSubBall).length:t.totalBalls+t.getSkillLevel("S03");e.save(),e.font=`900 18px ${_}`,e.textAlign="center",e.lineWidth=4.5,e.strokeStyle=F,e.strokeText(`×${r}`,s,i+38),e.fillStyle="#FFE885",e.fillText(`×${r}`,s,i+38),e.restore()}drawBalls(e,t){const s=t.getActiveSkin();for(const i of t.balls){if(!i.active)continue;const a=i.isOverdrive?"#FF4D6D":i.isHeavy?"#FFB703":i.isSubBall?"#4AE38A":s.glowColor,o=i.isOverdrive?"#FFF1B8":i.isHeavy?"#FFF6D6":s.coreColor;if(i.trail.length>1){e.save();for(let r=0;r<i.trail.length;r++){const c=i.trail[r],f=1-r/i.trail.length;e.beginPath(),e.arc(c.x,c.y,i.radius*f*.78,0,Math.PI*2),e.fillStyle=a,e.globalAlpha=f*.38,e.fill()}e.restore()}e.save();const l=e.createRadialGradient(i.x-i.radius*.32,i.y-i.radius*.32,1,i.x,i.y,i.radius);l.addColorStop(0,o),l.addColorStop(.65,a),l.addColorStop(1,"#3B2314"),e.beginPath(),e.arc(i.x,i.y,i.radius,0,Math.PI*2),e.fillStyle=l,e.fill(),e.lineWidth=2.4,e.strokeStyle=F,e.stroke(),e.beginPath(),e.arc(i.x-i.radius*.3,i.y-i.radius*.3,i.radius*.28,0,Math.PI*2),e.fillStyle="#FFFFFF",e.fill(),e.restore()}}drawBeams(e,t){for(const s of t.beams){const i=Math.max(0,s.life/s.maxLife);e.save(),e.globalAlpha=i,e.strokeStyle=s.color,e.lineWidth=s.width*(.7+i*.7),e.lineCap="round",e.beginPath(),e.moveTo(s.x1,s.y1),e.lineTo(s.x2,s.y2),e.stroke(),e.strokeStyle="#FFFFFF",e.lineWidth=Math.max(2,s.width*.4),e.beginPath(),e.moveTo(s.x1,s.y1),e.lineTo(s.x2,s.y2),e.stroke(),e.restore()}}drawShockwaves(e,t){for(const s of t.shockwaves){const i=Math.max(0,s.life/s.maxLife);e.save(),e.globalAlpha=i*.9,e.beginPath(),e.arc(s.x,s.y,s.radius,0,Math.PI*2),e.strokeStyle=s.color,e.lineWidth=7*i+2,e.stroke(),e.restore()}}drawParticles(e,t){for(const s of t.particles)s.active&&(e.save(),e.globalAlpha=Math.max(0,s.alpha),e.fillStyle=s.color,e.strokeStyle=F,e.lineWidth=1.5,e.fillRect(s.x-s.size/2,s.y-s.size/2,s.size,s.size),e.strokeRect(s.x-s.size/2,s.y-s.size/2,s.size,s.size),e.restore())}drawFloatingTexts(e,t){e.save(),e.textAlign="center",e.textBaseline="middle";for(const s of t.floatingTexts){if(!s.active)continue;const i=Math.min(1,s.life/s.maxLife*1.4);e.globalAlpha=i;const a=Math.round(20*s.scale);e.font=`900 ${a}px ${_}`,e.lineWidth=4.5,e.strokeStyle=F,e.strokeText(s.text,s.x,s.y),e.fillStyle=s.color,e.fillText(s.text,s.x,s.y)}e.restore()}drawComboBadge(e,t){if(t.phase!=="shooting"||t.comboCount<6)return;e.save();const s=1+Math.min(.35,t.comboCount*.008);e.translate(v.DESIGN_W/2,T+30),e.scale(s,s),e.textAlign="center",e.textBaseline="middle",e.font=`900 28px ${_}`,e.lineWidth=6,e.strokeStyle=F;const i=`${t.comboCount} COMBO!`;e.strokeText(i,0,0),e.fillStyle=t.comboCount>=20?"#FFD13B":"#7BF2FF",e.fillText(i,0,0),e.restore()}roundRect(e,t,s,i,a,o){const l=Math.min(o,i/2,a/2);e.beginPath(),e.moveTo(t+l,s),e.arcTo(t+i,s,t+i,s+a,l),e.arcTo(t+i,s+a,t,s+a,l),e.arcTo(t,s+a,t,s,l),e.arcTo(t,s,t+i,s,l),e.closePath()}}const h="#2A1A10",pe={gear:`
    <path d="M16 4l2.2 2.6 3.3-.6.9 3.2 3.1 1.3-.8 3.2 1.8 2.8-2.3 2.4.2 3.3-3.2 1.1-1.4 3-3.3-.5L16 28l-2.5-2.2-3.3.5-1.4-3-3.2-1.1.2-3.3-2.3-2.4 1.8-2.8-.8-3.2 3.1-1.3.9-3.2 3.3.6z" fill="#FFB830" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="16" cy="16" r="5" fill="#FFE899" stroke="${h}" stroke-width="2"/>
    <circle cx="14.5" cy="14.5" r="1.6" fill="#FFFFFF" opacity="0.85"/>
  `,crystal:`
    <polygon points="16,3 26,12 21,28 11,28 6,12" fill="#29D8FF" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="16,3 21,12 16,28 11,12" fill="#8BF0FF" opacity="0.85"/>
    <polygon points="16,3 26,12 21,12" fill="#0CA8D6" opacity="0.55"/>
    <circle cx="13" cy="10" r="1.8" fill="#FFFFFF"/>
  `,flame:`
    <path d="M16.5 3C18.5 8 24 10.5 24 17.5A8 8 0 0 1 8 17.5C8 12.8 11 10 12.5 8c.3 2.5 1.8 3.4 2.5 3.4C14.8 8.3 15.2 5.3 16.5 3z" fill="#FF6B2B" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M16 12.5c1.5 2.5 4 4.2 4 7a4 4 0 0 1-8 0c0-2.5 2-4.2 4-7z" fill="#FFE066"/>
  `,sword:`
    <path d="M24 4l4 4-11 11-4-4z" fill="#E6F4FF" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M24 4l2 2-11 11-2-2z" fill="#FFFFFF" opacity="0.7"/>
    <path d="M10 14l8 8-2.5 2.5-8-8z" fill="#FFB830" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M9.5 19.5l3 3-4.5 4.5-3-3z" fill="#8C5327" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
  `,ball:`
    <circle cx="16" cy="16" r="11" fill="#FF9F1C" stroke="${h}" stroke-width="2.2"/>
    <circle cx="16" cy="16" r="8" fill="#FFD166"/>
    <ellipse cx="12.5" cy="11.5" rx="3.4" ry="2.1" transform="rotate(-30 12.5 11.5)" fill="#FFFFFF" opacity="0.9"/>
  `,target:`
    <circle cx="16" cy="16" r="11" fill="#FF4D6D" stroke="${h}" stroke-width="2"/>
    <circle cx="16" cy="16" r="7.2" fill="#FFF8EC" stroke="${h}" stroke-width="1.6"/>
    <circle cx="16" cy="16" r="3.4" fill="#FF4D6D" stroke="${h}" stroke-width="1.5"/>
  `,furnace:`
    <rect x="6" y="7" width="20" height="19" rx="5" fill="#7D5233" stroke="${h}" stroke-width="2"/>
    <path d="M10 26v-7a6 6 0 0 1 12 0v7z" fill="#FF6B2B" stroke="${h}" stroke-width="1.8"/>
    <path d="M13 26v-4a3 3 0 0 1 6 0v4z" fill="#FFE066"/>
    <rect x="9" y="4" width="14" height="4" rx="2" fill="#FFB830" stroke="${h}" stroke-width="1.8"/>
  `,shield:`
    <path d="M16 3l10 4v8c0 6.5-4.3 11.4-10 14C10.3 26.4 6 21.5 6 15V7z" fill="#38C6F4" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M16 6l7 2.8v6.2c0 4.6-2.9 8.2-7 10.2z" fill="#8BF0FF" opacity="0.55"/>
    <circle cx="16" cy="14" r="3" fill="#FFF8EC" stroke="${h}" stroke-width="1.5"/>
  `,bomb:`
    <circle cx="15" cy="18" r="9.5" fill="#383E56" stroke="${h}" stroke-width="2.2"/>
    <ellipse cx="12" cy="14.5" rx="2.6" ry="1.8" transform="rotate(-25 12 14.5)" fill="#8C97BD"/>
    <rect x="12.5" y="6.5" width="5" height="3.5" rx="1" fill="#FFB830" stroke="${h}" stroke-width="1.8"/>
    <path d="M17.5 7c2.5-2.2 5-1.5 6.5 1" fill="none" stroke="#FF6B2B" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="24.5" cy="8.5" r="2.6" fill="#FFE066" stroke="#FF4D6D" stroke-width="1.4"/>
  `,lightning:`
    <polygon points="18,3 7,17 15,17 13,29 25,14 17,14" fill="#FFE047" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="17.5,6 10.5,15.5 15.5,15.5" fill="#FFFFFF" opacity="0.6"/>
  `,frost:`
    <path d="M16 4v24M5.6 10l20.8 12M26.4 10L5.6 22" stroke="#2A1A10" stroke-width="5" stroke-linecap="round"/>
    <path d="M16 4v24M5.6 10l20.8 12M26.4 10L5.6 22" stroke="#7AF5E8" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="16" cy="16" r="4" fill="#E3FFFC" stroke="${h}" stroke-width="1.8"/>
  `,swarm:`
    <circle cx="11" cy="12" r="5.5" fill="#4AE38A" stroke="${h}" stroke-width="2"/>
    <circle cx="22" cy="13" r="5" fill="#7BF5AC" stroke="${h}" stroke-width="2"/>
    <circle cx="16" cy="22" r="5.5" fill="#2DC46D" stroke="${h}" stroke-width="2"/>
    <circle cx="9.5" cy="10.5" r="1.4" fill="#FFFFFF"/>
    <circle cx="20.5" cy="11.5" r="1.3" fill="#FFFFFF"/>
  `,pierce:`
    <polygon points="27,5 19,21 15,17 11,13" fill="#FFB830" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M5 27L16 16" stroke="${h}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M5 27L16 16" stroke="#FFF2C2" stroke-width="2.2" stroke-linecap="round"/>
  `,crown:`
    <path d="M4 23L6.5 10l5.5 5 4-7 4 7 5.5-5L28 23z" fill="#FFD13B" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="5" y="23" width="22" height="4" rx="1.8" fill="#FF9F1C" stroke="${h}" stroke-width="2"/>
    <circle cx="16" cy="18" r="2.2" fill="#38E8FF" stroke="${h}" stroke-width="1.3"/>
  `,magnet:`
    <path d="M8 7v9a8 8 0 0 0 16 0V7h-4.5v9a3.5 3.5 0 0 1-7 0V7z" fill="#FF4D6D" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="8" y="6" width="4.5" height="4.5" fill="#E6F4FF" stroke="${h}" stroke-width="1.8"/>
    <rect x="19.5" y="6" width="4.5" height="4.5" fill="#E6F4FF" stroke="${h}" stroke-width="1.8"/>
  `,echo:`
    <path d="M6 25h20" stroke="${h}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M8 10l8 12 8-12" fill="none" stroke="${h}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8 10l8 12 8-12" fill="none" stroke="#C57BFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <polygon points="24,6 27,13 20,11" fill="#C57BFF" stroke="${h}" stroke-width="1.6" stroke-linejoin="round"/>
  `,laser:`
    <polygon points="16,4 26,16 16,28 6,16" fill="#29D8FF" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <line x1="2" y1="16" x2="30" y2="16" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="16" cy="16" r="3.5" fill="#FFFFFF"/>
  `,spark:`
    <path d="M16 3l3 9.5L29 16l-10 3.5L16 29l-3-9.5L3 16l10-3.5z" fill="#FFD13B" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="16" cy="16" r="3" fill="#FFFFFF"/>
  `,meteor:`
    <path d="M25 6c-3 0-7 2-11 6l6 6c4-4 6-8 6-11z" fill="#FF6B2B" stroke="${h}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="12" cy="20" r="7" fill="#FFB830" stroke="${h}" stroke-width="2.2"/>
    <circle cx="10" cy="18" r="2.2" fill="#FFF4C2"/>
  `,skull:`
    <path d="M8 15a8 8 0 0 1 16 0c0 3.4-1.8 5.6-3.2 6.8V26h-9.6v-4.2C9.8 20.6 8 18.4 8 15z" fill="#FFF8EC" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="12.5" cy="15.5" r="2.2" fill="${h}"/>
    <circle cx="19.5" cy="15.5" r="2.2" fill="${h}"/>
    <path d="M14 26v-3M18 26v-3" stroke="${h}" stroke-width="1.8"/>
  `,clover:`
    <circle cx="12" cy="12" r="5" fill="#4AE38A" stroke="${h}" stroke-width="2"/>
    <circle cx="20" cy="12" r="5" fill="#4AE38A" stroke="${h}" stroke-width="2"/>
    <circle cx="12" cy="19.5" r="5" fill="#2DC46D" stroke="${h}" stroke-width="2"/>
    <circle cx="20" cy="19.5" r="5" fill="#2DC46D" stroke="${h}" stroke-width="2"/>
    <path d="M16 21v7" stroke="${h}" stroke-width="3" stroke-linecap="round"/>
  `,trophy:`
    <path d="M9 5h14v7a7 7 0 0 1-14 0z" fill="#FFD13B" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M9 7H5.5a3 3 0 0 0 3.5 5M23 7h3.5a3 3 0 0 1-3.5 5" fill="none" stroke="${h}" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="14" y="19" width="4" height="5" fill="#FF9F1C" stroke="${h}" stroke-width="1.8"/>
    <rect x="10" y="24" width="12" height="3.5" rx="1.5" fill="#8C5327" stroke="${h}" stroke-width="1.8"/>
  `,gift:`
    <rect x="6" y="12" width="20" height="15" rx="3" fill="#FF4D6D" stroke="${h}" stroke-width="2"/>
    <rect x="4.5" y="9" width="23" height="5" rx="2" fill="#FF708B" stroke="${h}" stroke-width="2"/>
    <rect x="14" y="9" width="4" height="18" fill="#FFD13B" stroke="${h}" stroke-width="1.6"/>
    <circle cx="12.5" cy="7" r="2.6" fill="#FFD13B" stroke="${h}" stroke-width="1.6"/>
    <circle cx="19.5" cy="7" r="2.6" fill="#FFD13B" stroke="${h}" stroke-width="1.6"/>
  `,calendar:`
    <rect x="5" y="7" width="22" height="20" rx="4" fill="#FFF8EC" stroke="${h}" stroke-width="2"/>
    <path d="M5 13h22V10a3 3 0 0 0-3-3H8a3 3 0 0 0-3 3z" fill="#FF5A5F" stroke="${h}" stroke-width="2"/>
    <rect x="9.5" y="4" width="3" height="5.5" rx="1.5" fill="#FFD13B" stroke="${h}" stroke-width="1.6"/>
    <rect x="19.5" y="4" width="3" height="5.5" rx="1.5" fill="#FFD13B" stroke="${h}" stroke-width="1.6"/>
    <text x="16" y="23.5" text-anchor="middle" font-size="10" font-weight="900" fill="#2A1A10" font-family="sans-serif">7</text>
  `,shop:`
    <path d="M6 12h20l-2 15H8z" fill="#FF9F1C" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M11 12V9a5 5 0 0 1 10 0v3" fill="none" stroke="${h}" stroke-width="2.4" stroke-linecap="round"/>
    <polygon points="16,15 19.5,19 16,23.5 12.5,19" fill="#29D8FF" stroke="${h}" stroke-width="1.5"/>
  `,codex:`
    <rect x="6" y="5" width="20" height="22" rx="3.5" fill="#7D5233" stroke="${h}" stroke-width="2"/>
    <rect x="10" y="5" width="16" height="22" rx="3" fill="#B57B48" stroke="${h}" stroke-width="2"/>
    <polygon points="18,10 19.5,13.5 23,14 20.5,16.5 21,20 18,18.2 15,20 15.5,16.5 13,14 16.5,13.5" fill="#FFD13B" stroke="${h}" stroke-width="1.4"/>
  `,stages:`
    <path d="M5 24l6-14 6 7 4-9 6 16z" fill="#4AE38A" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="21" cy="8" r="3" fill="#FFD13B" stroke="${h}" stroke-width="1.6"/>
  `,skins:`
    <circle cx="16" cy="16" r="10.5" fill="#B565FF" stroke="${h}" stroke-width="2.2"/>
    <circle cx="16" cy="16" r="6.5" fill="#29D8FF" stroke="${h}" stroke-width="1.6"/>
    <circle cx="13" cy="12" r="2.2" fill="#FFFFFF"/>
  `,upgrades:`
    <path d="M16 4l9 10h-5.5v13h-7V14H7z" fill="#4AE38A" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
  `,endless:`
    <path d="M10.5 11.5a4.5 4.5 0 1 0 0 9c3.5 0 7.5-9 11-9a4.5 4.5 0 1 1 0 9c-3.5 0-7.5-9-11-9z" fill="none" stroke="${h}" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M10.5 11.5a4.5 4.5 0 1 0 0 9c3.5 0 7.5-9 11-9a4.5 4.5 0 1 1 0 9c-3.5 0-7.5-9-11-9z" fill="none" stroke="#38E8FF" stroke-width="2.8" stroke-linecap="round"/>
  `,play:`
    <polygon points="9,5 27,16 9,27" fill="#FFFDF7" stroke="${h}" stroke-width="2.2" stroke-linejoin="round"/>
  `,pause:`
    <rect x="8" y="6" width="6" height="20" rx="2" fill="#FFF8EC" stroke="${h}" stroke-width="2"/>
    <rect x="18" y="6" width="6" height="20" rx="2" fill="#FFF8EC" stroke="${h}" stroke-width="2"/>
  `,soundOn:`
    <polygon points="5,12 11,12 18,6 18,26 11,20 5,20" fill="#FFF8EC" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M22 11.5a6.5 6.5 0 0 1 0 9M25.5 8.5a10.5 10.5 0 0 1 0 15" fill="none" stroke="#FFD13B" stroke-width="2.4" stroke-linecap="round"/>
  `,soundOff:`
    <polygon points="5,12 11,12 18,6 18,26 11,20 5,20" fill="#A69F98" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M21 12l7 8M28 12l-7 8" stroke="#FF4D6D" stroke-width="2.6" stroke-linecap="round"/>
  `,musicOn:`
    <path d="M13 22V8l12-2.5V19" fill="none" stroke="${h}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M13 22V8l12-2.5V19" fill="none" stroke="#FFD13B" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="10" cy="23" r="4" fill="#FFD13B" stroke="${h}" stroke-width="2"/>
    <circle cx="22" cy="20" r="4" fill="#FFD13B" stroke="${h}" stroke-width="2"/>
  `,musicOff:`
    <path d="M13 22V8l12-2.5V19" fill="none" stroke="#A69F98" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="10" cy="23" r="3.8" fill="#A69F98" stroke="${h}" stroke-width="2"/>
    <path d="M6 6l20 20" stroke="#FF4D6D" stroke-width="2.8" stroke-linecap="round"/>
  `,fastForward:`
    <polygon points="5,7 16,16 5,25" fill="#FFFDF7" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="16,7 27,16 16,25" fill="#FFFDF7" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
  `,recall:`
    <path d="M16 5v18M9 17l7 7 7-7" fill="none" stroke="${h}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M16 5v18M9 17l7 7 7-7" fill="none" stroke="#FFF8EC" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  `,reroll:`
    <rect x="6" y="6" width="20" height="20" rx="4.5" fill="#FFF8EC" stroke="${h}" stroke-width="2"/>
    <circle cx="11.5" cy="11.5" r="1.8" fill="${h}"/>
    <circle cx="20.5" cy="11.5" r="1.8" fill="${h}"/>
    <circle cx="16" cy="16" r="1.8" fill="#FF4D6D"/>
    <circle cx="11.5" cy="20.5" r="1.8" fill="${h}"/>
    <circle cx="20.5" cy="20.5" r="1.8" fill="${h}"/>
  `,retry:`
    <path d="M24 16a8 8 0 1 1-2.3-5.6" fill="none" stroke="${h}" stroke-width="5" stroke-linecap="round"/>
    <path d="M24 16a8 8 0 1 1-2.3-5.6" fill="none" stroke="#FFF8EC" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="24,6 25,13 18,11" fill="#FFF8EC" stroke="${h}" stroke-width="1.6" stroke-linejoin="round"/>
  `,home:`
    <path d="M5 15L16 5l11 10v12H19v-7h-6v7H5z" fill="#FFB830" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
  `,close:`
    <path d="M8 8l16 16M24 8L8 24" stroke="${h}" stroke-width="5" stroke-linecap="round"/>
    <path d="M8 8l16 16M24 8L8 24" stroke="#FFF8EC" stroke-width="2.6" stroke-linecap="round"/>
  `,info:`
    <circle cx="16" cy="16" r="11" fill="#38C6F4" stroke="${h}" stroke-width="2"/>
    <circle cx="16" cy="11" r="1.8" fill="#FFF8EC"/>
    <rect x="14.4" y="14.5" width="3.2" height="7.5" rx="1.6" fill="#FFF8EC"/>
  `,star:`
    <polygon points="16,3 20,11 29,12.3 22.5,18.5 24,27.5 16,23.2 8,27.5 9.5,18.5 3,12.3 12,11" fill="#FFD13B" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>
  `,check:`
    <path d="M7 16.5l6 6 12-13" fill="none" stroke="${h}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M7 16.5l6 6 12-13" fill="none" stroke="#4AE38A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  `,lock:`
    <path d="M11 14v-3a5 5 0 0 1 10 0v3" fill="none" stroke="${h}" stroke-width="3" stroke-linecap="round"/>
    <rect x="8" y="13" width="16" height="13" rx="3" fill="#B6ABA2" stroke="${h}" stroke-width="2"/>
    <circle cx="16" cy="19.5" r="2" fill="${h}"/>
  `};function d(n,e=20){const t=pe[n]??pe.star;return`<svg class="g-icon" width="${e}" height="${e}" viewBox="0 0 32 32" aria-hidden="true">${t}</svg>`}function He(){return`
    <svg class="game-logo-svg" viewBox="0 0 340 112" aria-label="Pinball Forge">
      <defs>
        <linearGradient id="logoGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF5B8"/>
          <stop offset="48%" stop-color="#FFC837"/>
          <stop offset="100%" stop-color="#E67E00"/>
        </linearGradient>
        <linearGradient id="logoBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C8F7FF"/>
          <stop offset="50%" stop-color="#38D6FF"/>
          <stop offset="100%" stop-color="#0E7DB8"/>
        </linearGradient>
        <linearGradient id="ribbonWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9A5B2F"/>
          <stop offset="100%" stop-color="#5B3116"/>
        </linearGradient>
        <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="135%">
          <feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#221107" flood-opacity="0.65"/>
        </filter>
      </defs>
      <g filter="url(#logoShadow)">
        <!-- Brass backing plate -->
        <path d="M36 62 L304 62 L292 98 Q170 108 48 98 Z" fill="url(#ribbonWood)" stroke="#2A160B" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M44 66 L296 66" stroke="#D99B52" stroke-width="2.5" opacity="0.6"/>
        <!-- Corner sparkles -->
        <polygon points="24,26 27,33 34,36 27,39 24,46 21,39 14,36 21,33" fill="#FFF4B0" stroke="#2A160B" stroke-width="1.8"/>
        <polygon points="316,22 318.5,28 324.5,30.5 318.5,33 316,39 313.5,33 307.5,30.5 313.5,28" fill="#7BF0FF" stroke="#2A160B" stroke-width="1.8"/>
        <!-- PINBALL top word -->
        <text x="170" y="56" text-anchor="middle" font-family="'Lilita One','Fredoka',system-ui,sans-serif" font-size="52" font-weight="900" letter-spacing="2" fill="url(#logoGold)" stroke="#2A160B" stroke-width="10" paint-order="stroke" stroke-linejoin="round">PINBALL</text>
        <!-- FORGE bottom word -->
        <text x="170" y="96" text-anchor="middle" font-family="'Lilita One','Fredoka',system-ui,sans-serif" font-size="36" font-weight="900" letter-spacing="5" fill="url(#logoBlue)" stroke="#2A160B" stroke-width="8" paint-order="stroke" stroke-linejoin="round">FORGE</text>
      </g>
    </svg>
  `}class qe{root;engine;screen="playing";activeModal=null;toastTimer=null;toastMsg="";prevPhaseBeforePause="aiming";constructor(e,t){this.root=e,this.engine=t}showToast(e){this.toastMsg=e,this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.renderToastOnly(),this.toastTimer=window.setTimeout(()=>{this.toastMsg="",this.renderToastOnly()},2400)}renderToastOnly(){const e=this.root.querySelector(".toast");if(e&&e.remove(),!this.toastMsg)return;const t=document.createElement("div");t.className="toast",t.textContent=this.toastMsg,this.root.appendChild(t)}spawnFlyingCoins(e=8){const t=this.root.parentElement;if(!t)return;const s=t.getBoundingClientRect(),i=s.width*.5,a=s.height*.52,o=64,l=26;for(let r=0;r<e;r++){const c=document.createElement("div");c.className="fly-coin",c.innerHTML=d("gear",24);const f=(Math.random()-.5)*90,p=(Math.random()-.5)*60;c.style.left=`${i+f}px`,c.style.top=`${a+p}px`,c.style.opacity="1",t.appendChild(c);const u=r*45,b=520+Math.random()*140;window.setTimeout(()=>{this.engine.audio.playCoinTick(r),c.animate([{transform:"translate(0, 0) scale(1.1)",opacity:1},{transform:`translate(${(o-(i+f))*.45}px, ${(l-(a+p))*.2-36}px) scale(1.25)`,opacity:1,offset:.45},{transform:`translate(${o-(i+f)}px, ${l-(a+p)}px) scale(0.55)`,opacity:.1}],{duration:b,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)",fill:"forwards"}),window.setTimeout(()=>c.remove(),b+30)},u)}}setScreen(e){this.screen=e,this.activeModal=null,this.render()}updateLiveHud(){if(this.screen!=="playing")return;const e=this.engine,t=this.root.querySelector('[data-live="xp-fill"]');t&&(t.style.width=`${Math.min(100,e.xp/Math.max(1,e.xpToNext)*100)}%`);const s=this.root.querySelector('[data-live="overdrive-btn"]');if(s){const i=Math.floor(e.overdriveCharge),a=i>=100;s.disabled=!a||e.phase!=="aiming",s.className=`btn overdrive-btn${e.overdriveArmed?" armed":a?" ready":""}`,s.innerHTML=`${d("flame",18)}<span>${e.overdriveArmed?"ARMED!":a?"OVERDRIVE!":`${i}%`}</span>`}}render(){this.screen==="workshop"?this.renderLobby():this.renderPlayingHud(),this.renderToastOnly()}renderPlayingHud(){const e=this.engine,t=Math.min(100,e.currentWave/Math.max(1,e.level.totalWaves)*100),s=Math.min(100,e.xp/Math.max(1,e.xpToNext)*100),i=Math.floor(e.overdriveCharge),a=i>=100,l=["swarm","blast","pierce","frost"].map(u=>{const b=e.getArchetypeCount(u);if(b<=0)return"";const m=W[u],C=b>=3;return`<span class="synergy-chip ${C?"active":""}" style="${C?`background:${m.color};`:`border-color:${m.color};`}">${d(m.iconName,14)}<span>${m.name} ${b}/3</span></span>`}).join(""),r=e.level.levelId===99?"ENDLESS":e.level.levelId===100?"DAILY":`LV.${e.level.levelId}`,c=e.level.levelId===99?`Wave ${e.currentWave}`:`Wave ${e.currentWave}/${e.level.totalWaves}`,f=e.phase==="shooting"&&e.fastForwardAvailable?`
          <button class="btn btn-cyan btn-sm" data-action="fast-forward">
            ${d("fastForward",16)}<span>${e.speedMultiplier>1?`×${e.speedMultiplier}`:"×3"}</span>
          </button>
          <button class="btn btn-sm" data-action="recall">
            ${d("recall",16)}<span>RECALL</span>
          </button>
        `:e.phase==="aiming"?`<span class="hud-pill">${d("sword",16)}<span class="accent">${e.getBaseAttack()}</span></span>`:"";let p="";e.phase==="drafting"?p=this.buildDraftModalHtml():e.phase==="victory"?p=this.buildVictoryModalHtml():e.phase==="defeat"?p=this.buildDefeatModalHtml():e.phase==="paused"&&(p=this.buildPauseModalHtml()),this.root.innerHTML=`
      <div class="hud-top">
        <div class="hud-row">
          <div class="hud-pill">
            <span>${r}</span>
            <span class="accent">${e.level.name}</span>
          </div>
          <div class="hud-wave-wrap">
            <div class="hud-wave-label">
              <span>${c}</span>
              <span>LV.${e.draftLevel}</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill wave" style="width:${t}%"></div>
            </div>
            <div class="bar-track xp-track">
              <div class="bar-fill xp" data-live="xp-fill" style="width:${s}%"></div>
            </div>
          </div>
          <button class="btn btn-icon" data-action="pause" aria-label="Pause">${d("pause",18)}</button>
        </div>
        <div class="hud-synergy-strip">${l}</div>
      </div>

      <div class="hud-bottom">
        <button
          class="btn overdrive-btn ${e.overdriveArmed?"armed":a?"ready":""}"
          data-live="overdrive-btn"
          data-action="overdrive"
          ${!a||e.phase!=="aiming"?"disabled":""}
        >
          ${d("flame",18)}<span>${e.overdriveArmed?"ARMED!":a?"OVERDRIVE!":`${i}%`}</span>
        </button>

        <div class="bottom-right-actions">
          ${f}
        </div>
      </div>

      ${p}
    `,this.bindHandlers()}buildDraftModalHtml(){const e=this.engine,t=e.draftChoices.map(s=>{const i=I[s.id],a=e.getSkillLevel(s.id),o=a+1,l=W[s.archetype],r=e.getArchetypeCount(s.archetype),c=a===0&&r===2;return`
          <button class="skill-card rarity-${s.rarity}" data-action="pick-skill" data-skill="${s.id}">
            <div class="skill-icon-box">${d(i?.iconName??"star",30)}</div>
            <div class="skill-body">
              <div class="skill-top-line">
                <span class="skill-name">${s.name}</span>
                <span class="stat-pill">${i?i.statBadge(o):""}</span>
              </div>
              <div class="skill-tags">
                <span class="tag tag-${s.archetype}">${l.name}</span>
                <span class="tag" style="background:#efe2c8;color:#5b351b;">${De[s.rarity]} · Lv.${o}</span>
              </div>
              <div class="skill-desc">${s.desc(o)}</div>
              ${c?`<div style="margin-top:3px;font-size:11px;font-weight:800;color:#b85800;">UNLOCKS ${l.synergyTitle.toUpperCase()}!</div>`:""}
            </div>
          </button>
        `}).join("");return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("spark",20)}<span>PICK A POWER</span></div>
          <p class="modal-sub">Collect 3 of one type for Resonance</p>
          <div class="draft-list">${t}</div>
          <div class="modal-actions">
            ${e.draftRerollUsed?`<button class="btn btn-sm btn-cyan" data-action="crystal-reroll" ${e.save.crystals<5?"disabled":""}>${d("crystal",16)}<span>REROLL (5)</span></button>`:`<button class="btn btn-sm" data-action="reroll-draft">${d("reroll",18)}<span>REROLL</span></button>`}
          </div>
        </div>
      </div>
    `}buildVictoryModalHtml(){const e=this.engine,t=e.runSummary;if(!t)return"";const s=E.find(l=>l.unlockLevel>0&&!e.save.unlockedSkins.includes(l.id)),i=t.unlockedSkinName?`Unlocked New Skin: ${t.unlockedSkinName}!`:t.levelId===100?"Daily Trial Cleared! New modifier tomorrow":s?`Next Unlock: Clear Lv.${s.unlockLevel} for ${s.name}`:"Chapter 1 Complete! Endless Abyss Unlocked!",a=e.save.coins>=U("attack",e.save.workshop.attack),o=t.levelId===1&&e.save.workshop.attack===1;return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("trophy",22)}<span>VICTORY!</span></div>
          <p class="modal-sub">${t.levelId===100?"Daily Trial":`Stage ${t.levelId}`} · ${e.level.name}</p>

          <div class="reward-grid">
            <div class="reward-box">
              ${d("gear",22)}
              <div class="reward-val">+${t.totalCoins}</div>
              <div class="reward-lbl">Gears</div>
            </div>
            <div class="reward-box">
              ${d("lightning",22)}
              <div class="reward-val">${t.maxCombo}</div>
              <div class="reward-lbl">Max Combo</div>
            </div>
            <div class="reward-box">
              ${d(t.crystalsEarned>0?"crystal":"sword",22)}
              <div class="reward-val">${t.crystalsEarned>0?`+${t.crystalsEarned}`:t.totalDamage}</div>
              <div class="reward-lbl">${t.crystalsEarned>0?"Crystals":"Damage"}</div>
            </div>
          </div>

          <div class="parchment-panel" style="font-size:12.5px;font-weight:700;text-align:center;color:#7a4510;">
            ${i}
          </div>

          <div class="modal-actions">
            ${t.doubleClaimed?"":`<button class="btn btn-cyan" data-action="double-reward">${d("gear",18)}<span>2× CLAIM (+${t.totalCoins})</span></button>`}
            ${o?`<button class="btn btn-play pulse-cta" style="min-height:50px;font-size:18px;" data-action="goto-workshop-upgrade">${d("upgrades",20)}<span>UPGRADE FORGE</span></button>`:t.levelId===100?`<button class="btn btn-play pulse-cta" style="min-height:50px;font-size:18px;" data-action="goto-workshop">${d("home",20)}<span>LOBBY</span></button>`:`
                    <div class="modal-actions-row">
                      <button class="btn ${a?"btn-cta":""}" data-action="goto-workshop">
                        ${d("home",18)}<span>LOBBY</span>
                      </button>
                      <button class="btn btn-play pulse-cta" style="min-height:48px;font-size:17px;" data-action="next-level">
                        ${d("play",18)}<span>${t.levelId<10?`STAGE ${t.levelId+1}`:"ENDLESS"}</span>
                      </button>
                    </div>
                  `}
          </div>
        </div>
      </div>
    `}buildDefeatModalHtml(){const e=this.engine,t=e.runSummary;return t?`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon" style="background:linear-gradient(180deg,#d9364f,#8c1428);">${d("shield",20)}<span>DEFEATED</span></div>
          <p class="modal-sub">Wave ${t.wavesCleared}/${t.totalWaves} · Salvage Collected</p>

          <div class="reward-grid">
            <div class="reward-box">
              ${d("gear",22)}
              <div class="reward-val">+${t.totalCoins}</div>
              <div class="reward-lbl">Salvage</div>
            </div>
            <div class="reward-box">
              ${d("lightning",22)}
              <div class="reward-val">${t.maxCombo}</div>
              <div class="reward-lbl">Max Combo</div>
            </div>
            <div class="reward-box">
              ${d("sword",22)}
              <div class="reward-val">${t.totalDamage}</div>
              <div class="reward-lbl">Damage</div>
            </div>
          </div>

          <div class="modal-actions">
            ${e.reviveUsed?"":`<button class="btn btn-coral pulse-cta" data-action="revive">${d("flame",18)}<span>REVIVE + BLAST</span></button>`}
            <div class="modal-actions-row">
              <button class="btn" data-action="goto-workshop">${d("home",18)}<span>LOBBY</span></button>
              <button class="btn btn-cta" data-action="retry-level">${d("retry",18)}<span>RETRY</span></button>
            </div>
          </div>
        </div>
      </div>
    `:""}buildPauseModalHtml(){const e=this.engine,t=e.save;return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("pause",18)}<span>PAUSED</span></div>
          <p class="modal-sub">${e.level.levelId===99?"Endless Abyss":e.level.levelId===100?"Daily Trial":`Stage ${e.level.levelId}`} · ${e.level.name}</p>
          <div class="modal-actions">
            <button class="btn btn-play" style="min-height:48px;font-size:18px;" data-action="resume">${d("play",18)}<span>RESUME</span></button>
            <div class="modal-actions-row">
              <button class="btn" data-action="toggle-mute">${d(t.muted?"soundOff":"soundOn",18)}<span>${t.muted?"SFX OFF":"SFX ON"}</span></button>
              <button class="btn" data-action="toggle-bgm">${d(t.bgmEnabled?"musicOn":"musicOff",18)}<span>${t.bgmEnabled?"BGM ON":"BGM OFF"}</span></button>
            </div>
            <button class="btn" data-action="toggle-aim">${d("target",18)}<span>${t.aimMode==="slingshot"?"PULL AIM":"DIRECT AIM"}</span></button>
            <div class="modal-actions-row">
              <button class="btn" data-action="retry-level">${d("retry",18)}<span>RESTART</span></button>
              <button class="btn btn-cta" data-action="save-and-hub">${d("home",18)}<span>SAVE & LOBBY</span></button>
            </div>
          </div>
        </div>
      </div>
    `}renderLobby(){const e=this.engine.save,t=R(),s=e.lastCheckinDate!==t&&e.checkinDay<7,i=e.dailyCompletedDate===t,a=te(),o=j(e),l=N(e.selectedLevel),r=["attack","balls","precision","furnace"].some(u=>e.workshop[u]<V(u)&&e.coins>=U(u,e.workshop[u])),c=e.highestClearedLevel>=3?ye(e.winStreak):0,f=a?`
        <div class="resume-banner">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            ${d("play",18)}
            <div>
              <div style="font-family:var(--font-display);font-size:14px;color:#fffdf7;">
                RESUME ${a.levelId===99?"ENDLESS":a.levelId===100?"DAILY":`STAGE ${a.levelId}`}
              </div>
              <div style="font-size:11px;font-weight:700;color:#d6f0ff;">
                Wave ${a.currentWave} · ${a.totalBalls} Balls
              </div>
            </div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-cta" data-action="resume-saved-run">RESUME</button>
            <button class="btn btn-icon" data-action="discard-saved-run" aria-label="Discard">${d("close",16)}</button>
          </div>
        </div>
      `:"";let p="";this.activeModal==="upgrades"?p=this.buildUpgradesModalHtml():this.activeModal==="stages"?p=this.buildStagesModalHtml():this.activeModal==="skins"?p=this.buildSkinsModalHtml():this.activeModal==="furnace"?p=this.buildFurnaceModalHtml():this.activeModal==="checkin"?p=this.buildCheckinModalHtml():this.activeModal==="shop"?p=this.buildShopModalHtml():this.activeModal==="daily"?p=this.buildDailyModalHtml():this.activeModal==="codex"?p=this.buildCodexModalHtml():this.activeModal==="rates"&&(p=this.buildRatesModalHtml()),this.root.innerHTML=`
      <div class="lobby-screen" style="background-image:url('./assets/bg_lobby.jpg');">
        <div class="lobby-topbar">
          <div class="currency-bar">
            <span class="hud-pill">${d("gear",18)}<span class="accent">${e.coins}</span></span>
            <span class="hud-pill">${d("crystal",18)}<span style="color:#8bf0ff;">${e.crystals}</span></span>
          </div>
          <div class="lobby-audio-bar">
            <button class="btn btn-icon" data-action="toggle-bgm" aria-label="Toggle Music">${d(e.bgmEnabled?"musicOn":"musicOff",20)}</button>
            <button class="btn btn-icon" data-action="toggle-mute" aria-label="Toggle Sound">${d(e.muted?"soundOff":"soundOn",20)}</button>
          </div>
        </div>

        <div class="lobby-hero">
          ${He()}

          <div class="lobby-rails">
            <div class="lobby-rail">
              <button class="float-badge" data-action="open-modal" data-modal="checkin">
                ${s?'<span class="notify-dot"></span>':""}
                ${d("calendar",28)}
                <span>7-DAY</span>
              </button>
              <button class="float-badge" data-action="open-modal" data-modal="daily">
                ${i?"":'<span class="notify-dot"></span>'}
                ${d("lightning",28)}
                <span>DAILY</span>
              </button>
              <button class="float-badge ${o.coins>0?"furnace-ready":""}" data-action="open-modal" data-modal="furnace">
                ${o.coins>0?'<span class="notify-dot"></span>':""}
                ${d("furnace",28)}
                <span>${o.coins>0?`+${o.coins}`:"LOOT"}</span>
              </button>
            </div>

            <div class="lobby-rail">
              <button class="float-badge" data-action="open-modal" data-modal="shop">
                ${e.crystals>=10?'<span class="notify-dot"></span>':""}
                ${d("shop",28)}
                <span>SHOP</span>
              </button>
              <button class="float-badge" data-action="open-modal" data-modal="codex">
                ${d("codex",28)}
                <span>CODEX</span>
              </button>
            </div>
          </div>
        </div>

        <div class="lobby-bottom">
          ${f}

          <div class="stage-ribbon">
            ${c>0?`${d("flame",16)}<strong>STREAK ×${e.winStreak}</strong><span>·</span>`:""}
            <strong>STAGE ${l.levelId}</strong>
            <span>${l.name}</span>
          </div>

          <button class="btn btn-play pulse-cta" style="width:100%;" data-action="start-selected">
            ${d("play",26)}<span>PLAY</span>
          </button>

          <div class="lobby-dock">
            <button class="btn dock-btn" data-action="open-modal" data-modal="upgrades">
              ${r?'<span class="notify-dot"></span>':""}
              ${d("upgrades",24)}
              <span>FORGE</span>
            </button>
            <button class="btn dock-btn" data-action="open-modal" data-modal="stages">
              ${d("stages",24)}
              <span>STAGES (${e.highestClearedLevel}/10)</span>
            </button>
            <button class="btn dock-btn" data-action="open-modal" data-modal="skins">
              ${d("skins",24)}
              <span>SKINS (${e.unlockedSkins.length}/${E.length})</span>
            </button>
          </div>
        </div>
      </div>

      ${p}
    `,this.bindHandlers()}buildUpgradesModalHtml(){const e=this.engine.save,t=Q(e.workshop.furnace),i=[{key:"attack",name:"Power",icon:"sword",stat:`ATK ${K(e.workshop.attack)} → ${K(e.workshop.attack+1)}`},{key:"balls",name:"Balls",icon:"ball",stat:`${J(e.workshop.balls)} → ${J(e.workshop.balls+1)} Balls`},{key:"precision",name:"Crit",icon:"target",stat:`${Math.round(ue(e.workshop.precision)*100)}% · ${Math.round(fe(e.workshop.precision)*100)}% Chg`},{key:"furnace",name:"Furnace",icon:"furnace",stat:`+${Math.round(ve(e.workshop.furnace)*100)}% · ${t}/h`}].map(a=>{const o=e.workshop[a.key],l=V(a.key),r=o>=l,c=U(a.key,o),f=!r&&e.coins>=c;return`
          <div class="upgrade-item ${f?"highlight":""}">
            <div>
              <div class="upgrade-name">
                <span style="display:inline-flex;align-items:center;gap:5px;">${d(a.icon,18)}${a.name}</span>
                <span style="color:#b85800;font-size:12px;">Lv.${o}</span>
              </div>
              <div class="upgrade-stat">${r?"MAX":a.stat}</div>
            </div>
            <button
              class="btn btn-sm ${f?"btn-cta":""}"
              data-action="buy-upgrade"
              data-upgrade="${a.key}"
              ${f?"":"disabled"}
            >
              ${r?"MAX":`${d("gear",16)}<span>${c}</span>`}
            </button>
          </div>
        `}).join("");return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("upgrades",20)}<span>FORGE UPGRADES</span></div>
          <p class="modal-sub">Gears: <strong>${e.coins}</strong> ${e.pendingStartDraft?"· Lucky Charm Active!":""}</p>
          <div class="upgrade-grid">${i}</div>
          <div class="modal-actions">
            <div class="modal-actions-row">
              <button class="btn btn-sm" data-action="toggle-aim">${d("target",16)}<span>${e.aimMode==="slingshot"?"PULL AIM":"DIRECT AIM"}</span></button>
              <button class="btn btn-cta" data-action="close-modal">DONE</button>
            </div>
          </div>
        </div>
      </div>
    `}buildStagesModalHtml(){const e=this.engine.save,t=N(e.selectedLevel),s=e.highestClearedLevel>=10,i=ge.map(a=>{const o=a.levelId<=e.highestClearedLevel+1,l=a.levelId<=e.highestClearedLevel,r=a.levelId===e.selectedLevel,c=a.tag==="mini_boss"||a.tag==="chapter_boss";return`
        <button
          class="level-node ${l?"cleared":""} ${r?"current":""} ${c?"boss":""}"
          data-action="select-level"
          data-level="${a.levelId}"
          ${o?"":"disabled"}
        >
          <span>${a.levelId}</span>
        </button>
      `}).join("");return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("stages",20)}<span>CHAPTER 1 MAP</span></div>
          <p class="modal-sub">Stage ${t.levelId} · ${t.name}</p>
          <div class="level-grid">${i}</div>
          <div class="parchment-panel" style="text-align:center;font-size:12px;font-weight:700;color:var(--text-muted);">
            ${t.subtitle}
          </div>
          <div class="modal-actions">
            ${s?`<button class="btn btn-cyan" data-action="start-endless">${d("endless",20)}<span>ENDLESS (BEST W.${e.bestEndlessWave})</span></button>`:""}
            <div class="modal-actions-row">
              <button class="btn" data-action="close-modal">CLOSE</button>
              <button class="btn btn-play" style="min-height:46px;font-size:17px;" data-action="start-selected">${d("play",18)}<span>PLAY LV.${t.levelId}</span></button>
            </div>
          </div>
        </div>
      </div>
    `}buildSkinsModalHtml(){const e=this.engine.save,t=E.map(s=>{const i=e.unlockedSkins.includes(s.id);return`
        <button
          class="skin-card ${e.selectedSkin===s.id?"selected":""} ${i?"":"locked"}"
          data-action="${i?"select-skin":"open-modal"}"
          data-skin="${s.id}"
          data-modal="shop"
          ${i||s.crystalPrice?"":"disabled"}
        >
          <span class="skin-orb" style="background:${s.glowColor};"></span>
          <span style="font-family:var(--font-display);font-size:12.5px;">${s.name}</span>
          <span style="font-size:10px;color:${i?"#0e6bb3":"#7a583f"};">
            ${i?s.perkText:s.unlockText}
          </span>
        </button>
      `}).join("");return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("skins",20)}<span>BALL SKINS</span></div>
          <p class="modal-sub">Unlocked ${e.unlockedSkins.length}/${E.length} · Equip for passive perks</p>
          <div class="skin-grid">${t}</div>
          <div class="modal-actions">
            <button class="btn btn-cta" data-action="close-modal">DONE</button>
          </div>
        </div>
      </div>
    `}buildFurnaceModalHtml(){const e=this.engine.save,t=j(e),s=Q(e.workshop.furnace);return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("furnace",20)}<span>AUTO FURNACE</span></div>
          <p class="modal-sub">Earns ${s} Gears/hour while away (6h max)</p>
          <div class="parchment-panel" style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px;">
            ${d("gear",44)}
            <div style="font-family:var(--font-display);font-size:28px;color:#d96b00;">+${t.coins} GEARS</div>
          </div>
          <div class="modal-actions">
            <div class="modal-actions-row">
              <button class="btn btn-cta" data-action="claim-furnace" ${t.coins<=0?"disabled":""}>CLAIM</button>
              <button class="btn btn-cyan" data-action="claim-furnace-2x" ${t.coins<=0?"disabled":""}>2× CLAIM</button>
            </div>
            <button class="btn" data-action="close-modal">CLOSE</button>
          </div>
        </div>
      </div>
    `}buildCheckinModalHtml(){const e=this.engine.save,t=R(),s=e.lastCheckinDate!==t&&e.checkinDay<7,i=e.checkinDay+1,a=de.map(o=>{const l=o.day<=e.checkinDay,r=s&&o.day===i;return`
        <div class="checkin-cell ${o.day===7?"day7":""} ${l?"claimed":""} ${r?"today":""}">
          <span style="font-family:var(--font-display);color:#8a5128;">DAY ${o.day}</span>
          ${d(l?"check":o.icon,24)}
          <span>${o.label}</span>
        </div>
      `}).join("");return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("calendar",20)}<span>7-DAY BONUS</span></div>
          <p class="modal-sub">Daily login gifts · Day 7 Solar Flare Skin</p>
          <div class="checkin-grid">${a}</div>
          <div class="modal-actions">
            <button class="btn btn-play ${s?"pulse-cta":""}" style="min-height:48px;font-size:17px;" data-action="claim-checkin" ${s?"":"disabled"}>
              ${d("gift",18)}<span>${e.checkinDay>=7?"ALL CLAIMED":s?`CLAIM DAY ${i}`:"CLAIMED TODAY"}</span>
            </button>
            <button class="btn" data-action="close-modal">CLOSE</button>
          </div>
        </div>
      </div>
    `}buildShopModalHtml(){const e=this.engine.save,t=e.unlockedSkins.includes("solar"),s=e.unlockedSkins.includes("nova");return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("shop",20)}<span>CRYSTAL SHOP</span></div>
          <p class="modal-sub">Balance: <strong>${e.crystals} Crystals</strong></p>

          <div class="shop-list">
            <div class="shop-row">
              <div class="shop-row-left">
                ${d("gear",28)}
                <div>
                  <div style="font-family:var(--font-display);font-size:14px;">+250 Gears Crate</div>
                  <div style="font-size:11px;font-weight:600;color:var(--text-muted);">Instant Forge supply</div>
                </div>
              </div>
              <button class="btn btn-sm btn-cyan" data-action="shop-buy-gears" ${e.crystals<10?"disabled":""}>
                ${d("crystal",16)}<span>10</span>
              </button>
            </div>

            <div class="shop-row">
              <div class="shop-row-left">
                ${d("clover",28)}
                <div>
                  <div style="font-family:var(--font-display);font-size:14px;">Lucky Charm</div>
                  <div style="font-size:11px;font-weight:600;color:var(--text-muted);">Bonus Wave-1 Skill Draft</div>
                </div>
              </div>
              <button class="btn btn-sm btn-cyan" data-action="shop-buy-charm" ${e.crystals<15||e.pendingStartDraft?"disabled":""}>
                ${e.pendingStartDraft?"ACTIVE":`${d("crystal",16)}<span>15</span>`}
              </button>
            </div>

            <div class="shop-row">
              <div class="shop-row-left">
                ${d("flame",28)}
                <div>
                  <div style="font-family:var(--font-display);font-size:14px;">Solar Flare</div>
                  <div style="font-size:11px;font-weight:600;color:var(--text-muted);">Skin · +5% Crit Rate</div>
                </div>
              </div>
              <button class="btn btn-sm btn-cta" data-action="shop-buy-skin" data-skin="solar" ${t||e.crystals<30?"disabled":""}>
                ${t?"OWNED":`${d("crystal",16)}<span>30</span>`}
              </button>
            </div>

            <div class="shop-row">
              <div class="shop-row-left">
                ${d("crown",28)}
                <div>
                  <div style="font-family:var(--font-display);font-size:14px;">Hyper Nova</div>
                  <div style="font-size:11px;font-weight:600;color:var(--text-muted);">Skin · +1 Starting Ball</div>
                </div>
              </div>
              <button class="btn btn-sm btn-cta" data-action="shop-buy-skin" data-skin="nova" ${s||e.crystals<50?"disabled":""}>
                ${s?"OWNED":`${d("crystal",16)}<span>50</span>`}
              </button>
            </div>
          </div>

          <div class="modal-actions">
            <button class="btn" data-action="close-modal">CLOSE</button>
          </div>
        </div>
      </div>
    `}buildDailyModalHtml(){const e=this.engine.save,t=R(),s=ie(t),i=e.dailyCompletedDate===t;return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("lightning",20)}<span>DAILY TRIAL</span></div>
          <p class="modal-sub">Seed ${t} · 7 Waves + Boss</p>

          <div class="parchment-panel" style="text-align:center;">
            <div style="font-family:var(--font-display);font-size:17px;color:#b85800;">
              ${s.name} · ${s.badge}
            </div>
            <div style="font-size:12px;font-weight:600;color:var(--text-muted);">${s.desc}</div>
          </div>

          <div class="reward-grid">
            <div class="reward-box">
              ${d("gear",20)}
              <div class="reward-val">+180</div>
              <div class="reward-lbl">Gears</div>
            </div>
            <div class="reward-box">
              ${d("crystal",20)}
              <div class="reward-val">+15</div>
              <div class="reward-lbl">Crystals</div>
            </div>
            <div class="reward-box">
              ${d("trophy",20)}
              <div class="reward-val">W.${e.dailyBestWave}</div>
              <div class="reward-lbl">Best</div>
            </div>
          </div>

          <div class="modal-actions">
            <button class="btn btn-play pulse-cta" style="min-height:48px;font-size:17px;" data-action="start-daily">
              ${d("play",18)}<span>${i?"REPLAY":"START TRIAL"}</span>
            </button>
            <button class="btn" data-action="close-modal">CLOSE</button>
          </div>
        </div>
      </div>
    `}buildCodexModalHtml(){const e=Object.keys(W).map(s=>{const i=W[s];return`
          <div class="codex-item" style="border-color:${i.color};">
            ${d(i.iconName,24)}
            <div>
              <div style="font-family:var(--font-display);font-size:13.5px;">${i.synergyTitle} (${i.name} ×3)</div>
              <div style="font-size:11px;font-weight:600;color:var(--text-muted);">${i.synergyDesc}</div>
            </div>
          </div>
        `}).join(""),t=oe.map(s=>{const i=W[s.archetype];return`
        <div class="codex-item">
          ${d(s.iconName,24)}
          <div style="flex:1;min-width:0;">
            <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">
              <strong style="font-family:var(--font-display);font-size:13px;">${s.name}</strong>
              <span class="tag tag-${s.archetype}">${i.name}</span>
              <span class="stat-pill">${s.statBadge(1)}</span>
            </div>
            <div style="font-size:11px;font-weight:600;color:var(--text-muted);">${s.desc(1)}</div>
          </div>
        </div>
      `}).join("");return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("codex",20)}<span>FORGE CODEX</span></div>
          <p class="modal-sub">4 Resonances & 18 Blueprint Skills</p>
          <div class="codex-list">
            ${e}
            ${t}
          </div>
          <div class="modal-actions">
            <div class="modal-actions-row">
              <button class="btn btn-sm" data-action="open-modal" data-modal="rates">${d("info",16)}<span>RATES</span></button>
              <button class="btn btn-cta" data-action="close-modal">CLOSE</button>
            </div>
          </div>
        </div>
      </div>
    `}buildRatesModalHtml(){return`
      <div class="overlay">
        <div class="modal-card">
          <div class="modal-ribbon">${d("info",20)}<span>ODDS & FAIRNESS</span></div>
          <p class="modal-sub">Transparent Draft Odds & Privacy</p>

          <div class="parchment-panel" style="font-size:12px;font-weight:600;line-height:1.55;color:var(--text-dark);">
            <div><strong>Common:</strong> 68% base weight</div>
            <div><strong>Rare:</strong> 24% base weight</div>
            <div><strong>Legend:</strong> 8% base weight (2× from Build Lv.4+)</div>
            <div style="margin-top:6px;"><strong>PRD Pity:</strong> Every 3rd draft guarantees at least 1 Rare or Legend card.</div>
            <div style="margin-top:6px;"><strong>Smart Affinity:</strong> Owned archetypes get 1.35× weight.</div>
            <div style="margin-top:6px;"><strong>Privacy:</strong> Progress is stored locally on device. Zero personal data collected.</div>
          </div>

          <div class="modal-actions">
            <button class="btn btn-cta" data-action="close-modal">GOT IT</button>
          </div>
        </div>
      </div>
    `}bindHandlers(){this.root.querySelectorAll("[data-action]").forEach(t=>{t.addEventListener("click",s=>{s.stopPropagation(),this.engine.audio.unlock();const i=t.dataset.action;this.handleAction(i??"",t)})})}async handleAction(e,t){const s=this.engine,i=s.save;switch(e){case"overdrive":s.toggleOverdrive();break;case"fast-forward":s.toggleFastForward();break;case"recall":s.recallAllBalls();break;case"pause":(s.phase==="aiming"||s.phase==="shooting")&&(this.prevPhaseBeforePause=s.phase,s.phase="paused",s.audio.playUiClick(),this.render());break;case"resume":s.phase=this.prevPhaseBeforePause??"aiming",s.audio.playUiClick(),this.render();break;case"pick-skill":{const a=t.dataset.skill;a&&s.chooseSkill(a);break}case"reroll-draft":await P.showRewardedAd("draft_reroll")&&s.rerollDraft();break;case"crystal-reroll":s.rerollDraftWithCrystals(),B(i);break;case"double-reward":await P.showRewardedAd("victory_2x")&&(s.claimDoubleSummaryCoins(),B(i),this.spawnFlyingCoins(10));break;case"revive":await P.showRewardedAd("defeat_revive")&&s.reviveFromDefeat();break;case"retry-level":s.audio.playUiClick(),s.startLevel(s.level.levelId),this.setScreen("playing");break;case"next-level":{s.audio.playUiClick();const a=s.level.levelId<10?s.level.levelId+1:99;a<=10&&(i.selectedLevel=a),B(i),s.startLevel(a),this.setScreen("playing");break}case"save-and-hub":s.persistRunSnapshot(),s.audio.playUiClick(),B(i),this.setScreen("workshop");break;case"goto-workshop":s.audio.playUiClick(),B(i),this.setScreen("workshop");break;case"goto-workshop-upgrade":s.audio.playUiClick(),B(i),this.screen="workshop",this.activeModal="upgrades",this.render();break;case"resume-saved-run":{const a=te();a&&s.restoreSnapshot(a)&&(s.audio.playUiClick(),this.setScreen("playing"));break}case"discard-saved-run":q(),s.audio.playUiClick(),this.showToast("Saved run cleared"),this.render();break;case"select-level":{const a=Number(t.dataset.level);!Number.isNaN(a)&&a<=i.highestClearedLevel+1&&(i.selectedLevel=a,B(i),s.audio.playUiClick(),this.render());break}case"start-selected":s.audio.playUiClick(),s.startLevel(i.selectedLevel),this.setScreen("playing");break;case"start-endless":s.audio.playUiClick(),s.startLevel(99),this.setScreen("playing");break;case"start-daily":s.audio.playUiClick(),s.startLevel(100),this.setScreen("playing");break;case"open-modal":{const a=t.dataset.modal??null;this.activeModal=a,s.audio.playUiClick(),this.render();break}case"close-modal":this.activeModal=null,s.audio.playUiClick(),this.render();break;case"claim-checkin":{const a=R();if(i.lastCheckinDate===a||i.checkinDay>=7)break;const o=de[i.checkinDay];if(!o)break;i.checkinDay+=1,i.lastCheckinDate=a,o.coins&&(i.coins+=o.coins),o.crystals&&(i.crystals+=o.crystals),o.skinId&&(i.unlockedSkins.includes(o.skinId)?i.coins+=500:i.unlockedSkins.push(o.skinId)),B(i),s.audio.playVictory(),this.spawnFlyingCoins(9),this.showToast(`Day ${o.day} Claimed: ${o.label}!`),this.render();break}case"shop-buy-gears":i.crystals>=10&&(i.crystals-=10,i.coins+=250,B(i),s.audio.playUpgrade(),this.spawnFlyingCoins(9),this.showToast("+250 Gears Added!"),this.render());break;case"shop-buy-charm":i.crystals>=15&&!i.pendingStartDraft&&(i.crystals-=15,i.pendingStartDraft=!0,B(i),s.audio.playUpgrade(),this.showToast("Lucky Charm Active for Next Run!"),this.render());break;case"shop-buy-skin":{const a=t.dataset.skin,o=E.find(l=>l.id===a);o&&o.crystalPrice&&i.crystals>=o.crystalPrice&&!i.unlockedSkins.includes(o.id)&&(i.crystals-=o.crystalPrice,i.unlockedSkins.push(o.id),i.selectedSkin=o.id,B(i),s.audio.playVictory(),this.showToast(`Unlocked ${o.name}!`),this.render());break}case"buy-upgrade":{const a=t.dataset.upgrade;if(!a)break;const o=i.workshop[a],l=V(a),r=U(a,o);o<l&&i.coins>=r&&(i.coins-=r,i.workshop[a]=o+1,B(i),s.audio.playUpgrade(),s.vibrate(18),this.showToast(`Upgraded to Lv.${o+1}!`),this.render());break}case"select-skin":{const a=t.dataset.skin;a&&i.unlockedSkins.includes(a)&&(i.selectedSkin=a,B(i),s.audio.playUiClick(),this.render());break}case"claim-furnace":case"claim-furnace-2x":{const a=j(i);if(a.coins<=0||e==="claim-furnace-2x"&&!await P.showRewardedAd("furnace_2x"))break;const o=e==="claim-furnace-2x"?2:1,l=a.coins*o;i.coins+=l,i.lastFurnaceClaimAt=Date.now(),B(i),s.audio.playUpgrade(),this.spawnFlyingCoins(8),this.showToast(`Claimed +${l} Gears!`),this.render();break}case"toggle-mute":i.muted=!i.muted,s.audio.setMuted(i.muted),B(i),this.render();break;case"toggle-bgm":i.bgmEnabled=!i.bgmEnabled,s.audio.setBgmEnabled(i.bgmEnabled),B(i),s.audio.playUiClick(),this.showToast(i.bgmEnabled?"Music On":"Music Off"),this.render();break;case"toggle-aim":i.aimMode=i.aimMode==="slingshot"?"direct":"slingshot",B(i),s.audio.playUiClick(),this.showToast(i.aimMode==="slingshot"?"Pull Aim Mode":"Direct Aim Mode"),this.render();break}}}function Ne(){const n=document.getElementById("game-canvas"),e=document.getElementById("ui-root");if(!n||!e)return;const t=Be(),s=new Fe;s.setMuted(t.muted),s.setBgmEnabled(t.bgmEnabled);let i,a="";const o=new Ie(t,s,()=>{B(t),i&&(i.render(),o.phase==="victory"&&a!=="victory"&&i.spawnFlyingCoins(9)),a=o.phase},y=>{i&&i.showToast(y)}),l=new Oe(n);i=new qe(e,o);const r=te();r&&o.restoreSnapshot(r)?i.setScreen("playing"):!t.tutorialDone&&t.highestClearedLevel===0?(o.startLevel(1),i.setScreen("playing")):(o.startLevel(t.selectedLevel),i.setScreen("workshop"));const c=()=>s.unlock();document.addEventListener("touchstart",c,{passive:!0}),document.addEventListener("pointerdown",c,{passive:!0}),n.addEventListener("contextmenu",y=>y.preventDefault());let f=null,p={x:0,y:0};const u=y=>{if(t.aimMode==="direct"){const re=y.x-o.launchX,ne=y.y-v.LAUNCH_Y;return{dx:re,dy:ne,dist:Math.hypot(re,ne)}}const S=p.x-y.x,L=p.y-y.y,G=Math.hypot(S,L);return L>18?y.y<v.LAUNCH_Y-24?{dx:y.x-o.launchX,dy:y.y-v.LAUNCH_Y,dist:G}:{dx:y.x-p.x,dy:y.y-p.y,dist:G}:{dx:S,dy:L,dist:G}};n.addEventListener("pointerdown",y=>{if(!(i.screen!=="playing"||o.phase!=="aiming")&&f===null){s.unlock(),f=y.pointerId;try{n.setPointerCapture(y.pointerId)}catch{}if(p=l.clientToDesign(y.clientX,y.clientY),o.touchAnchor={...p},o.touchCurrent={...p},o.isAimCancelZone=!0,t.aimMode==="direct"){const S=p.x-o.launchX,L=p.y-v.LAUNCH_Y;L<-24&&(o.isAimCancelZone=!1,o.updateAim(S,L))}}}),n.addEventListener("pointermove",y=>{if(f!==y.pointerId||i.screen!=="playing"||o.phase!=="aiming")return;const S=l.clientToDesign(y.clientX,y.clientY);o.touchCurrent=S;const L=u(S);if(L.dist<22){o.cancelAim(),o.isAimCancelZone=!0;return}L.dy<-6?(o.isAimCancelZone=!1,o.updateAim(L.dx,L.dy)):(o.cancelAim(),o.isAimCancelZone=!0)});const b=y=>{if(f!==y.pointerId)return;f=null;try{n.hasPointerCapture(y.pointerId)&&n.releasePointerCapture(y.pointerId)}catch{}const S=i.screen==="playing"&&o.phase==="aiming"&&o.isAiming&&!o.isAimCancelZone;o.clearTouchOverlay(),S?o.fireShot():o.cancelAim()};n.addEventListener("pointerup",b),n.addEventListener("pointercancel",b);const m=()=>l.resize();window.addEventListener("resize",m),window.addEventListener("orientationchange",()=>{window.setTimeout(m,120)}),window.visualViewport?.addEventListener("resize",m);const C=()=>{B(t),i.screen==="playing"&&o.persistRunSnapshot(),s.setHidden(!0),f=null,o.clearTouchOverlay(),o.cancelAim()};document.addEventListener("visibilitychange",()=>{document.hidden?C():s.setHidden(!1)}),window.addEventListener("pagehide",C),window.addEventListener("keydown",y=>{i.screen==="playing"&&(y.code==="Space"&&o.phase==="aiming"?(y.preventDefault(),s.unlock(),o.toggleOverdrive()):y.key.toLowerCase()==="f"&&o.phase==="shooting"?o.toggleFastForward():y.key.toLowerCase()==="r"&&o.phase==="shooting"&&o.fastForwardAvailable&&o.recallAllBalls())});const g=1/60;let k=0,M=performance.now(),w=0;function A(y){const S=Math.min((y-M)/1e3,.08);for(M=y,k+=S;k>=g;)i.screen==="playing"&&o.update(g),k-=g;i.screen==="playing"&&(l.render(o),w+=S,w>=.08&&(w=0,i.updateLiveHud())),requestAnimationFrame(A)}requestAnimationFrame(A)}Ne();

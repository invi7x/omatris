/* Gentle original ambient arrangement with occasional traditional Korobeiniki motif. */
const RetroMusic=(()=>{
const hz=n=>{if(n==='R')return 0;let m=n.match(/^([A-G]#?)(\d)$/),i=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'].indexOf(m[1]);return 440*2**(((+m[2]+1)*12+i-69)/12)};
const chords=[['A2','E3','A3','C4','E4'],['F2','C3','A3','C4','E4'],['C3','G3','B3','C4','E4'],['G2','D3','G3','B3','D4'],['D3','A3','F4','A4','C5'],['E2','B2','G#3','B3','E4']];
const progressions=[[0,1,2,3,0,4,1,5],[0,2,4,1,0,3,4,5],[1,2,0,3,4,1,0,5],[0,4,2,3,1,4,0,5]];
let ctx,gain,timer=null,next=0,bar=0,nodes=new Set(),volume=.35;
function note(n,t,d,amp,type='sine'){if(!n||n==='R')return;let o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=hz(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+Math.min(.11,d*.2));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(gain);nodes.add(o);o.onended=()=>{nodes.delete(o);o.disconnect();g.disconnect()};o.start(t);o.stop(t+d+.02)}
function schedule(){if(!ctx||ctx.state!=='running')return;if(next<ctx.currentTime)next=ctx.currentTime+.04;while(next<ctx.currentTime+.2){let section=Math.floor(bar/8)%4,step=bar%8,ch=chords[progressions[section][step]],beat=.64,t=next;note(ch[0],t,2.4,.065);note(ch[2],t,2.4,.024);note(ch[3],t+.05,2.3,.018);note(ch[4],t+.1,2.2,.018);if(section!==3){let pattern=[[1,3,2,4],[2,4,3,1],[1,2,4,3]][(step+section)%3];pattern.forEach((v,i)=>{if((bar+i)%7!==0)note(ch[v],t+i*beat,1.05,.034,'triangle')})}else if(step<4){let motif=[['E5','B4','C5'],['D5','C5','B4'],['A4','C5','E5'],['D5','C5','B4']][step];motif.forEach((n,i)=>note(n,t+[0,1.28,1.92][i],i===0?1.3:.72,.035,'sine'))}else{note(ch[4],t+.64,1.4,.032,'triangle')}next+=beat*4;bar++;if(bar%32===0)next+=8}}
function setVolume(v){volume=Math.max(0,Math.min(1,Number(v)||0));if(gain)gain.gain.setTargetAtTime(volume,ctx.currentTime,.025)}
function start(v){setVolume(v);try{if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.gain.value=volume;gain.connect(ctx.destination)}ctx.resume().catch(()=>{});if(timer===null){next=ctx.currentTime+.04;timer=setInterval(schedule,35);schedule()}}catch{stop()}}
function stop(){if(timer!==null){clearInterval(timer);timer=null}for(let o of nodes){try{o.stop()}catch{}}nodes.clear()}
return {start,stop,setVolume};})();

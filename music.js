/* Independent chiptune arrangement of the traditional public-domain folk melody Korobeiniki. */
const RetroMusic=(()=>{
const tune='E5:2 B4:1 C5:1 D5:2 C5:1 B4:1 A4:2 A4:1 C5:1 E5:2 D5:1 C5:1 B4:3 C5:1 D5:2 E5:2 C5:2 A4:2 A4:2 R:2 D5:2 F5:1 A5:2 G5:1 F5:1 E5:3 C5:1 E5:2 D5:1 C5:1 B4:2 B4:1 C5:1 D5:2 E5:2 C5:2 A4:2 A4:2 R:1 E5:4 C5:4 D5:4 B4:4 C5:4 A4:4 G#4:4 B4:4 E5:4 C5:4 D5:4 B4:4 C5:2 E5:2 A5:4 G#5:4 R:4'.split(' ').map(s=>{let [n,d]=s.split(':');return [n,+d]});
const hz=n=>{if(n==='R')return 0;let m=n.match(/^([A-G]#?)(\d)$/),i=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'].indexOf(m[1]);return 440*2**(((+m[2]+1)*12+i-69)/12)};
let ctx,gain,timer=null,next=0,pos=0,beat=0,nodes=new Set(),volume=.35;
function note(f,t,d,amp,type){if(!f)return;let o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.008);g.gain.setValueAtTime(amp,t+Math.max(.009,d-.035));g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(gain);nodes.add(o);o.onended=()=>{nodes.delete(o);o.disconnect();g.disconnect()};o.start(t);o.stop(t+d+.005)}
function schedule(){if(!ctx||ctx.state!=='running')return;if(next<ctx.currentTime)next=ctx.currentTime+.03;while(next<ctx.currentTime+.16){let [n,d]=tune[pos],unit=.175;note(hz(n),next,d*unit*.94,.11,'square');let root=['A3','E3','A3','E3','D3','A3','E3','E3'][Math.floor(beat/8)%8];for(let j=0;j<d;j++)if((beat+j)%2===0)note(hz(root),next+j*unit,unit*1.35,.075,'triangle');next+=d*unit;beat+=d;pos=(pos+1)%tune.length;if(!pos)beat=0}}
function setVolume(v){volume=Math.max(0,Math.min(1,Number(v)||0));if(gain)gain.gain.setTargetAtTime(volume,ctx.currentTime,.025)}
function start(v){setVolume(v);try{if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.gain.value=volume;gain.connect(ctx.destination)}ctx.resume().catch(()=>{});if(timer===null){next=ctx.currentTime+.04;timer=setInterval(schedule,35);schedule()}}catch{stop()}}
function stop(){if(timer!==null){clearInterval(timer);timer=null}for(let o of nodes){try{o.stop()}catch{}}nodes.clear()}
return {start,stop,setVolume};})();

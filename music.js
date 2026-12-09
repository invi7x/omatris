/* Gentle original ambient arrangement with occasional traditional Korobeiniki motif. */
const RetroMusic=(()=>{
const hz=n=>{if(n==='R')return 0;let m=n.match(/^([A-G]#?)(\d)$/),i=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'].indexOf(m[1]);return 440*2**(((+m[2]+1)*12+i-69)/12)};
const chords=[['A2','E3','A3','C4','E4'],['F2','C3','A3','C4','E4'],['C3','G3','B3','C4','E4'],['G2','D3','G3','B3','D4'],['D3','A3','F4','A4','C5'],['E2','B2','G#3','B3','E4']];
const progressions=[[0,1,2,3,0,4,1,5],[0,2,4,1,0,3,4,5],[1,2,0,3,4,1,0,5],[0,4,2,3,1,4,0,5]];
// Four original arrangements; 48 bars each, with a short breathing space.
const tracks=[
 {name:'Retro Memories',order:[0,1,2,3,0,4,1,5],patterns:[[1,3,2,4],[2,4,3,1],[1,2,4,3]],beat:.64,type:'triangle'},
 {name:'Quiet Blocks',order:[2,3,0,1,2,4,1,3],patterns:[[4,2,3],[3,1,4],[2,4,1]],beat:.77,type:'sine'},
 {name:'Pixel Journey',order:[1,3,2,0,4,3,1,5],patterns:[[2,1,4,2],[4,3,2,1],[1,4,2,3]],beat:.69,type:'triangle'},
 {name:'Retro Flow',order:[4,0,1,2,3,0,4,5],patterns:[[1,2,3,4],[4,2,1,3],[2,3,4,2]],beat:.60,type:'sine'}];
// Original seasonal arrangements. Quiet consonant arpeggios, distinct rhythms.
const seasonalTracks={christmas:{name:'Winterlichter',order:[2,1,0,3,2,4,1,3],patterns:[[4,3,2],[2,4,3],[3,2,4]],beat:.86,type:'sine'},birthday:{name:'Geburtstagsfreude',order:[2,3,1,2,0,1,3,2],patterns:[[2,3,4,3],[4,2,3],[2,4,2,3]],beat:.65,type:'triangle'},newyear:{name:'Neues Jahr',order:[1,2,3,0,1,4,3,2],patterns:[[2,4,3,4],[3,2,4],[4,3,2,3]],beat:.62,type:'triangle'},easter:{name:'Frühlingsmorgen',order:[2,1,4,3,2,0,1,3],patterns:[[3,4,2],[2,3,4],[4,2,3]],beat:.73,type:'sine'}};
let season='',seasonBar=0;
function setSeason(kind){kind=Object.hasOwn(seasonalTracks,kind)?kind:'';if(kind!==season){season=kind;seasonBar=0}}
let ctx,gain,timer=null,next=0,bar=0,nodes=new Set(),volume=.35,style='soft',level=1;
function note(n,t,d,amp,type='sine'){if(!n||n==='R')return;let o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=hz(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+Math.min(.11,d*.2));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(gain);nodes.add(o);o.onended=()=>{nodes.delete(o);o.disconnect();g.disconnect()};o.start(t);o.stop(t+d+.02)}
function schedule(){if(!ctx||ctx.state!=='running')return;if(next<ctx.currentTime)next=ctx.currentTime+.04;while(next<ctx.currentTime+.2){let track=seasonalTracks[season]||tracks[Math.floor(bar/48)%tracks.length],local=(season?seasonBar:bar)%48,section=Math.floor(local/8),step=local%8,ch=chords[track.order[(step+(section%3===2?2:0))%8]],energy=style==='dynamic'&&level>=6?Math.min(1,.5+(level-6)*.075):0,beat=track.beat-energy*.10,t=next;note(ch[0],t,beat*3.7,.065);note(ch[2],t,beat*3.6,.024);note(ch[3],t+.05,beat*3.4,.018);note(ch[4],t+.1,beat*3.2,.018);if(track===tracks[0]&&section===3&&step<4){let motif=[['E5','B4','C5'],['D5','C5','B4'],['A4','C5','E5'],['D5','C5','B4']][step];motif.forEach((n,i)=>note(n,t+[0,beat*2,beat*3][i],i===0?beat*2:beat,.035,'sine'))}else{let pattern=track.patterns[(step+section)%3];pattern.forEach((v,i)=>{if((local+i)%7!==0)note(ch[v],t+i*beat,beat*1.5,.034,track.type)})}if(energy){note(ch[1],t+beat*1.5,beat*.68,.022*energy,'triangle');note(ch[2],t+beat*2.5,beat*.65,.024*energy,'sine');if(step%2===0)note(ch[0],t+beat*2,beat*.9,.035*energy,'sine')}next+=beat*4;let position=season?++seasonBar:++bar;if(position%48===0)next+=5;else if(position%16===0)next+=2}}
function setVolume(v){volume=Math.max(0,Math.min(1,Number(v)||0));if(gain)gain.gain.setTargetAtTime(volume,ctx.currentTime,.025)}
function setLevel(l){level=Number(l)||1}function start(v,m='soft',l=1,kind=season){setSeason(kind);style=m==='dynamic'?m:'soft';setLevel(l);setVolume(v);try{if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.gain.value=volume;gain.connect(ctx.destination)}ctx.resume().catch(()=>{});if(timer===null){next=ctx.currentTime+.04;timer=setInterval(schedule,35);schedule()}}catch{stop()}}
function stop(){if(timer!==null){clearInterval(timer);timer=null}for(let o of nodes){try{o.stop()}catch{}}nodes.clear()}
let previewState=null;
function preview(v,kind){endPreview();stop();previewState={season,seasonBar,bar,volume,style,level};bar=0;seasonBar=0;start(v,'soft',1,kind)}
function endPreview(){if(!previewState)return;stop();({season,seasonBar,bar,volume,style,level}=previewState);previewState=null;setVolume(volume)}
return {start,stop,preview,endPreview,setVolume,setLevel,setSeason,trackName:()=> (seasonalTracks[season]||tracks[Math.floor(bar/48)%tracks.length]).name};})();

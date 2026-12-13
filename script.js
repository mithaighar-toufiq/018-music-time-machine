'use strict';
var ERAS=[
{from:1950,to:1959,name:'1950s — Rock & Roll Beginnings',tempo:150,wave:'triangle',scale:[0,4,7,9,12,16,19],root:57,
 tags:['Electric guitar rises','Vinyl singles','Jukeboxes'],
 fact:'Rock and roll fused rhythm & blues with country, and the 45rpm single put short, loud songs in teenagers’ hands for the first time.',
 sound:'Generated style here: fast major-scale bounce at about 150 BPM.',
 tracks:['Jukebox Heart','Saturday Sock Hop','Chrome & Tailfins','Milkshake Boogie']},
{from:1960,to:1969,name:'1960s — Beat Groups & Soul',tempo:128,wave:'triangle',scale:[0,2,4,7,9,12,14,16],root:59,
 tags:['Beat groups','Motown soul','Stereo spreads'],
 fact:'Guitar bands and soul labels dominated the charts, while studio experimentation turned the album into an art form by the decade’s end.',
 sound:'Generated style here: bright major melody with a steady beat-group pulse.',
 tracks:['Mersey Morning','Soul Train Ticket','Paperback Summer','Velvet Microphone']},
{from:1970,to:1979,name:'1970s — Disco, Funk & Arena Rock',tempo:116,wave:'sawtooth',scale:[0,3,5,7,10,12,15],root:53,
 tags:['Disco','Funk basslines','Arena rock'],
 fact:'Disco and funk built songs around rhythm sections, while rock bands filled stadiums and punk reacted against both at the decade’s end.',
 sound:'Generated style here: minor-pentatonic groove with a sawtooth edge.',
 tracks:['Mirrorball Avenue','Platform Shoes','Midnight Funk Line','Stadium Lights']},
{from:1980,to:1989,name:'1980s — Synths & Drum Machines',tempo:122,wave:'square',scale:[0,2,3,7,9,12,14],root:57,
 tags:['Synthesizers','Drum machines','Music videos'],
 fact:'Affordable synthesizers and drum machines reshaped pop production, and music television made the visual side of a song as important as the audio.',
 sound:'Generated style here: square-wave synth line, the classic early-digital sound.',
 tracks:['Neon Arcade','Video Static','Chrome Cassette','Laser Rain']},
{from:1990,to:1999,name:'1990s — Grunge, Hip-Hop & Rave',tempo:104,wave:'sawtooth',scale:[0,3,5,6,10,12,15],root:50,
 tags:['Hip-hop goes mainstream','Grunge','CD era'],
 fact:'Hip-hop, grunge, and electronic dance music all broke into the mainstream while the CD became the dominant format.',
 sound:'Generated style here: darker minor riff at a head-nod tempo.',
 tracks:['Basement Tapes','Flannel Weather','Warehouse Lights','Boombox Summer']},
{from:2000,to:2009,name:'2000s — Downloads & Indie',tempo:112,wave:'triangle',scale:[0,2,4,5,9,12,14],root:60,
 tags:['MP3 downloads','Indie rock','Auto-tune era begins'],
 fact:'Downloads unbundled the album into single tracks, and bedroom production tools let independent artists reach global audiences.',
 sound:'Generated style here: clean indie-pop major melody.',
 tracks:['Dial-Up Heart','Garage Band Practice','Playlist Number One','City Bike Ride']},
{from:2010,to:2019,name:'2010s — Streaming & EDM Pop',tempo:126,wave:'square',scale:[0,2,4,7,11,12,16],root:62,
 tags:['Streaming','EDM drops','Viral hits'],
 fact:'Streaming replaced ownership for most listeners, and dance-music production techniques — builds and drops — moved into mainstream pop.',
 sound:'Generated style here: bright, fast synth-pop pattern.',
 tracks:['Festival Sunrise','Hashtag Summer','Neon Skyline','Drop The Beat']},
{from:2020,to:2029,name:'2020s — Short-Form & Bedroom Pop',tempo:98,wave:'sine',scale:[0,2,3,7,9,12,14],root:59,
 tags:['Short-form video','Bedroom production','Genre blending'],
 fact:'Short-form video clips can make a 15-second hook famous overnight, and home-recorded, genre-blending pop is now chart-normal.',
 sound:'Generated style here: soft sine-wave bedroom-pop loop.',
 tracks:['Loop In My Room','Fifteen Second Fame','Lo-Fi Window','Algorithm Blues']}];
var ctx=null,master=null,sources=[],playingTrack=null,endTimer=null,currentYear=1975;
function $(id){return document.getElementById(id)}
function eraFor(year){return ERAS.find(function(e){return year>=e.from&&year<=e.to})}
// Deterministic melody per era+track so the same track always sounds the same.
function melody(era,trackIndex){
 var seed=era.from*10+trackIndex,s=seed,notes=[];
 for(var i=0;i<16;i++){s=(s*1103515245+12345)%2147483648;var r=s/2147483648;
  notes.push(r<0.12?0:era.root+era.scale[Math.floor(r*era.scale.length)]+(i%8===7?-12:0));}
 return notes;
}
function ensureCtx(){
 if(ctx)return true;
 var AC=window.AudioContext||window.webkitAudioContext;
 if(!AC){$('msg').textContent='Error: WebAudio is not supported in this browser, so generated era tones cannot play.';return false}
 ctx=new AC();master=ctx.createGain();master.gain.value=0.7;master.connect(ctx.destination);return true;
}
function stopPlayback(){
 sources.forEach(function(s){try{s.stop()}catch(e){}});sources=[];
 clearTimeout(endTimer);playingTrack=null;$('nowPlaying').textContent='';
 document.querySelectorAll('.track').forEach(function(el){el.classList.remove('playing')});
}
function playTrack(era,trackIndex,title){
 if(!ensureCtx())return;
 if(ctx.resume)ctx.resume();
 stopPlayback();
 var notes=melody(era,trackIndex),beat=60/era.tempo;
 notes.forEach(function(midi,i){
  if(!midi)return;
  var osc=ctx.createOscillator(),g=ctx.createGain(),t0=ctx.currentTime+i*beat*0.5;
  osc.type=era.wave;osc.frequency.value=440*Math.pow(2,(midi-69)/12);
  g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(0.3,t0+0.03);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+beat*0.48);
  osc.connect(g);g.connect(master);osc.start(t0);osc.stop(t0+beat*0.5);sources.push(osc);
 });
 playingTrack=title;
 $('nowPlaying').textContent='Now playing (generated): “'+title+'” — '+era.name.split('—')[0].trim()+' style, '+era.tempo+' BPM';
 var row=document.querySelector('[data-track="'+trackIndex+'"]');if(row)row.classList.add('playing');
 endTimer=setTimeout(stopPlayback,notes.length*beat*500+300);
}
function render(year){
 currentYear=year;var era=eraFor(year);
 $('yearBig').textContent=year;$('yearRange').value=year;$('yearInput').value=year;
 $('eraTitle').textContent=era.name+'  ·  '+year;
 $('eraTags').innerHTML=era.tags.map(function(t){return '<span class="tag">'+t+'</span>'}).join('');
 $('eraFact').textContent=era.fact;$('eraSound').textContent=era.sound;
 $('tracks').innerHTML=era.tracks.map(function(title,i){
  return '<div class="track" data-track="'+i+'"><div><strong>'+title+'</strong><div class="meta">Sample catalogue · generated '+era.wave+' melody · '+era.tempo+' BPM</div></div>'+
  '<button class="small" data-play="'+i+'"><svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-2px"><path d="M6 4l14 8-14 8z" fill="currentColor"/></svg> Play</button></div>'}).join('');
 $('timeline').innerHTML=ERAS.map(function(e){
  return '<button data-decade="'+e.from+'" class="'+(e===era?'active':'')+'">'+e.from+'s</button>'}).join('');
}
function travel(year){
 if(!Number.isInteger(year)||year<1950||year>2029){
  $('msg').textContent='Error: enter a whole year from 1950 to 2029.';return;
 }
 $('msg').textContent='';stopPlayback();render(year);
}
$('yearRange').addEventListener('input',function(){travel(Number(this.value))});
$('goBtn').addEventListener('click',function(){travel(Number($('yearInput').value))});
$('yearInput').addEventListener('keydown',function(e){if(e.key==='Enter')travel(Number(this.value))});
$('timeline').addEventListener('click',function(e){
 var b=e.target.closest('button[data-decade]');if(b)travel(Number(b.dataset.decade)+5);
});
$('tracks').addEventListener('click',function(e){
 var b=e.target.closest('button[data-play]');if(!b)return;
 var era=eraFor(currentYear),i=Number(b.dataset.play);
 playTrack(era,i,era.tracks[i]);
});
$('stopBtn').addEventListener('click',stopPlayback);
render(1975);

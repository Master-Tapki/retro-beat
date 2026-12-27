const JAMENDO_CLIENT_ID='56d30c95';
const API_URL='https://api.jamendo.com/v3.0/tracks/';
const AUDIUS_API='https://api.audius.co/v1';
const AUDIUS_APP='RetroBeat';
const IA_API='https://archive.org';
const DEFAULT_RADIO=[
{name:'Radio Paradise Main',desc:'Eclectic',url:'https://stream.radioparadise.com/mp3-192',icon:'🏝️'},
{name:'Radio Paradise Mellow',desc:'Chill',url:'https://stream.radioparadise.com/mellow-192',icon:'🌅'},
{name:'Radio Paradise Rock',desc:'Rock',url:'https://stream.radioparadise.com/rock-192',icon:'🎸'},
{name:'Radio Paradise World',desc:'World',url:'https://stream.radioparadise.com/world-etc-192',icon:'🌍'},
{name:'Radio Paradise Global',desc:'Global',url:'https://stream.radioparadise.com/global-192',icon:'🌐'}
];
const GALLERY_URL='https://gist.githubusercontent.com/winamp-gallery/raw/skins.json';
const FALLBACK_GALLERY=[
{id:'gallery-neon',name:'NEON NIGHTS',author:'community',vars:{'--bg-main':'#0a0a1a','--bg-app':'#12122a','--bg-panel':'linear-gradient(180deg,#1a1a3a 0%,#0f0f20 100%)','--bg-display':'#000','--bg-titlebar':'linear-gradient(180deg,#4a1a6a 0%,#2a0a4a 100%)','--accent':'#ff00ff','--accent-hover':'#ff44ff','--lcd-color':'#00ffff','--lcd-dim':'#006688','--border':'#330044','--text':'#ffaaff','--text-dim':'#8844aa','--text-light':'#fff','--logo-color':'#ff00ff','--logo-glow':'#ff00ff'},preview:{bg:'#12122a',titleBar:'#4a1a6a',lcd:'#00ffff',accent:'#ff00ff',body:'#1a1a3a'}},
{id:'gallery-sunset',name:'SUNSET',author:'community',vars:{'--bg-main':'#2a1a2a','--bg-app':'#1a0f1a','--bg-panel':'linear-gradient(180deg,#3a1a2a 0%,#2a0f1a 100%)','--bg-display':'#0a0510','--bg-titlebar':'linear-gradient(180deg,#6a2a4a 0%,#4a1a3a 100%)','--accent':'#ff5577','--accent-hover':'#ff7799','--lcd-color':'#ffaa88','--lcd-dim':'#884444','--border':'#220010','--text':'#ffddaa','--text-dim':'#aa7744','--text-light':'#fff','--logo-color':'#ff5577','--logo-glow':'#ff5577'},preview:{bg:'#1a0f1a',titleBar:'#6a2a4a',lcd:'#ffaa88',accent:'#ff5577',body:'#3a1a2a'}},
{id:'gallery-ocean',name:'DEEP OCEAN',author:'community',vars:{'--bg-main':'#0a2a3a','--bg-app':'#051a2a','--bg-panel':'linear-gradient(180deg,#0a2a4a 0%,#051520 100%)','--bg-display':'#000510','--bg-titlebar':'linear-gradient(180deg,#1a4a6a 0%,#0a2a4a 100%)','--accent':'#00aaff','--accent-hover':'#44ccff','--lcd-color':'#00ffcc','--lcd-dim':'#008877','--border':'#001a2a','--text':'#aaddff','--text-dim':'#5588aa','--text-light':'#fff','--logo-color':'#00aaff','--logo-glow':'#00aaff'},preview:{bg:'#051a2a',titleBar:'#1a4a6a',lcd:'#00ffcc',accent:'#00aaff',body:'#0a2a4a'}},
{id:'gallery-fire',name:'FIRE',author:'community',vars:{'--bg-main':'#3a1a0a','--bg-app':'#2a0f05','--bg-panel':'linear-gradient(180deg,#4a2010 0%,#2a1005 100%)','--bg-display':'#100500','--bg-titlebar':'linear-gradient(180deg,#6a2a0a 0%,#4a1a05 100%)','--accent':'#ff6600','--accent-hover':'#ff8800','--lcd-color':'#ffcc00','--lcd-dim':'#885500','--border':'#2a0800','--text':'#ffcc88','--text-dim':'#aa6633','--text-light':'#fff','--logo-color':'#ff6600','--logo-glow':'#ff6600'},preview:{bg:'#2a0f05',titleBar:'#6a2a0a',lcd:'#ffcc00',accent:'#ff6600',body:'#4a2010'}}
];
const $=id=>document.getElementById(id);
const audio=$('audio'),playBtn=$('playBtn'),prevBtn=$('prevBtn'),nextBtn=$('nextBtn');
const shuffleBtn=$('shuffleBtn'),repeatBtn=$('repeatBtn'),visModeBtn=$('visModeBtn');
const likeBtn=$('likeBtn'),addToPlaylistBtn=$('addToPlaylistBtn');
const progressBar=$('progressBar'),volumeBar=$('volumeBar');
const crossfadeBar=$('crossfadeBar'),crossfadeVal=$('crossfadeVal');
const currentTimeEl=$('currentTime'),durationEl=$('duration');
const trackTitleEl=$('trackTitle'),trackArtistEl=$('trackArtist');
const coverEl=$('cover'),npTitleEl=$('npTitle'),npArtistEl=$('npArtist');
const tracksList=$('tracksList'),favoritesList=$('favoritesList');
const searchInput=$('searchInput'),searchBtn=$('searchBtn');
const playlistsList=$('playlistsList'),playlistDetail=$('playlistDetail');
const newPlaylistName=$('newPlaylistName'),createPlaylistBtn=$('createPlaylistBtn');
const eqPanel=$('eqPanel'),eqToggleBtn=$('eqToggleBtn'),eqCloseBtn=$('eqCloseBtn');
const eqPresets=$('eqPresets'),eqBands=$('eqBands');
const eqPowerBtn=$('eqPowerBtn'),eqPowerLabel=$('eqPowerLabel');
const preampSlider=$('preampSlider'),preampVal=$('preampVal');
const balanceSlider=$('balanceSlider'),balanceVal=$('balanceVal');
const eqFFT=$('eqFFT'),eqFFTCtx=eqFFT.getContext('2d');
const fxPanel=$('fxPanel'),fxBtn=$('fxBtn'),fxCloseBtn=$('fxCloseBtn');
const reverbToggle=$('reverbToggle'),reverbMix=$('reverbMix'),reverbSize=$('reverbSize'),reverbVal=$('reverbVal');
const delayToggle=$('delayToggle'),delayTime=$('delayTime'),delayFeedback=$('delayFeedback'),delayMix=$('delayMix'),delayVal=$('delayVal');
const distortionToggle=$('distortionToggle'),distortionAmount=$('distortionAmount'),distortionVal=$('distortionVal');
const compThreshold=$('compThreshold'),compRatio=$('compRatio'),compAttack=$('compAttack'),compRelease=$('compRelease'),compMakeup=$('compMakeup');
const compressorToggle=$('compressorToggle'),compressorVal=$('compressorVal');
const playlistModal=$('playlistModal'),modalPlaylists=$('modalPlaylists'),modalCloseBtn=$('modalCloseBtn');
const toastEl=$('toast'),installBtn=$('installBtn');
const visualizer=$('visualizer'),visCtx=visualizer.getContext('2d');
const milkdrop=$('milkdrop');
const visModeIndicator=$('visModeIndicator');
const peakL=$('peakL'),peakR=$('peakR');
const skinBtn=$('skinBtn'),skinModal=$('skinModal'),skinModalCloseBtn=$('skinModalCloseBtn');
const skinGrid=$('skinGrid'),importSkinBtn=$('importSkinBtn'),exportSkinBtn=$('exportSkinBtn');
const skinFileInput=$('skinFileInput'),galleryBtn=$('galleryBtn');
const galleryModal=$('galleryModal'),galleryModalCloseBtn=$('galleryModalCloseBtn'),galleryGrid=$('galleryGrid');
const radioBtn=$('radioBtn'),radioModal=$('radioModal'),radioModalCloseBtn=$('radioModalCloseBtn');
const radioList=$('radioList'),newRadioName=$('newRadioName'),newRadioUrl=$('newRadioUrl'),addRadioBtn=$('addRadioBtn');
const syncBtn=$('syncBtn'),syncModal=$('syncModal'),syncModalCloseBtn=$('syncModalCloseBtn');
const firebaseConfigInput=$('firebaseConfigInput'),syncConnectBtn=$('syncConnectBtn');
const syncDisconnectBtn=$('syncDisconnectBtn'),syncConnectedSection=$('syncConnectedSection');
const syncUserId=$('syncUserId'),syncPushBtn=$('syncPushBtn'),syncPullBtn=$('syncPullBtn');
const syncStatus=$('syncStatus'),syncInfo=$('syncInfo');
const backupBtn=$('backupBtn'),backupModal=$('backupModal'),backupModalCloseBtn=$('backupModalCloseBtn');
const backupExportBtn=$('backupExportBtn'),backupImportBtn=$('backupImportBtn');
const backupFileInput=$('backupFileInput'),backupResetBtn=$('backupResetBtn');
const loadMilkBtn=$('loadMilkBtn');

let tracks=[],currentIndex=-1,isPlaying=false,shuffleMode=false,repeatMode='off';
let playQueue=[],currentPlaylistContext=null,isRadio=false,currentRadioIndex=-1;
let favorites=JSON.parse(localStorage.getItem('favorites')||'[]');
let playlists=JSON.parse(localStorage.getItem('playlists')||'[]');
let currentPlaylistId=null;
let savedEq=JSON.parse(localStorage.getItem('eq')||'null');
let savedVolume=localStorage.getItem('volume')||70;
let savedSkin=localStorage.getItem('skin')||'classic';
let savedEqEnabled=localStorage.getItem('eqEnabled')!=='false';
let savedPreamp=parseInt(localStorage.getItem('preamp')||'0');
let savedBalance=parseInt(localStorage.getItem('balance')||'0');
let savedCrossfade=parseInt(localStorage.getItem('crossfade')||'0');
let savedVisMode=localStorage.getItem('visMode')||'bars';
let customSkins=JSON.parse(localStorage.getItem('customSkins')||'[]');
let customRadio=JSON.parse(localStorage.getItem('customRadio')||'[]');

const defaultFx={compressorOn:false,compThreshold:-24,compRatio:4,compAttack:10,compRelease:250,compMakeup:0,reverbOn:false,reverbMix:30,reverbSize:5,delayOn:false,delayTime:300,delayFeedback:40,delayMix:30,distortionOn:false,distortionAmount:20};
let fxState={...defaultFx,...JSON.parse(localStorage.getItem('fxState')||'null')};

let audioCtx=null,sourceNode=null,eqFilters=[],preampGain=null,pannerNode=null;
let analyser=null,analyserL=null,analyserR=null,splitter=null;
let eqConnected=false,animationId=null,eqEnabled=savedEqEnabled;
let reverbNode=null,delayNode=null,distortionNode=null,compressorNode=null,compressorGain=null;
let wetGainReverb=null,wetGainDelay=null;
let milkdropGL=null,visLastTime=0;
let fftBars=new Float32Array(64);
let peakHoldL=0,peakHoldR=0,peakHoldTimeL=0,peakHoldTimeR=0;
let isCrossfading=false;
let firebaseConfig=JSON.parse(localStorage.getItem('firebaseConfig')||'null');
let firebaseDb=null,firebaseUserId=localStorage.getItem('firebaseUserId')||'default-user';
if(firebaseConfig&&firebaseConfig.databaseURL)firebaseDb=firebaseConfig.databaseURL.replace(/\/$/,'');

const EQ_FREQ=[60,150,400,1000,2400,15000];
const EQ_LABELS=['60','150','400','1K','2.4K','15K'];
const EQ_PRESETS={'Flat':[0,0,0,0,0,0],'Bass':[8,6,3,0,0,0],'Rock':[5,3,-1,-2,3,5],'Pop':[-1,2,5,4,1,-1],'Jazz':[4,2,-1,2,5,4],'Vocal':[-2,-1,3,5,4,2],'Techno':[6,4,1,0,4,6]};
const SKINS=[
{id:'classic',name:'CLASSIC',preview:{bg:'#232323',titleBar:'#3a3a4a',lcd:'#001a00',accent:'#ff8800',body:'#2a2a2a'}},
{id:'bento',name:'BENTO',preview:{bg:'#b8c0d0',titleBar:'#4a6a90',lcd:'#0a1a2a',accent:'#2a5a9a',body:'#d0d8e2'}},
{id:'bento-dark',name:'BENTO DARK',preview:{bg:'#1a2030',titleBar:'#2a3a5a',lcd:'#0a1020',accent:'#4a8aff',body:'#252c3c'}},
{id:'aqua',name:'AQUA',preview:{bg:'#a8c0d0',titleBar:'#80a8c8',lcd:'#0a2a3a',accent:'#ff6600',body:'#d8e8f4'}},
{id:'terminal',name:'TERMINAL',preview:{bg:'#000000',titleBar:'#0a2a0a',lcd:'#001a00',accent:'#00ff00',body:'#0a1a0a'}}
];

function formatTime(s){if(!s||isNaN(s))return'00:00';const m=Math.floor(s/60).toString().padStart(2,'0');const sec=Math.floor(s%60).toString().padStart(2,'0');return`${m}:${sec}`}
function escapeHtml(s){if(!s)return'';return s.replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
function showToast(msg){toastEl.textContent=msg;toastEl.classList.add('show');clearTimeout(showToast._t);showToast._t=setTimeout(()=>toastEl.classList.remove('show'),2500)}
function saveFavorites(){localStorage.setItem('favorites',JSON.stringify(favorites))}
function savePlaylists(){localStorage.setItem('playlists',JSON.stringify(playlists))}
function saveFxState(){localStorage.setItem('fxState',JSON.stringify(fxState))}
function saveCustomRadio(){localStorage.setItem('customRadio',JSON.stringify(customRadio))}
function getAccentColor(){return getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#ff8800'}
function applySkin(id){document.documentElement.setAttribute('data-skin',id);localStorage.setItem('skin',id);savedSkin=id;const s=[...SKINS,...customSkins].find(x=>x.id===id);if(s)showToast(`SKIN: ${s.name}`)}
function applyCustomSkin(sd){const sid='custom-skin-'+sd.id;let el=document.getElementById(sid);if(!el){el=document.createElement('style');el.id=sid;document.head.appendChild(el)}const vars=Object.entries(sd.vars).map(([k,v])=>`${k}: ${v};`).join('\n');el.textContent=`html[data-skin="${sd.id}"] { ${vars} }`}
function renderSkinGrid(){skinGrid.innerHTML='';const all=[...SKINS.map(s=>({...s,custom:false})),...customSkins.map(s=>({id:s.id,name:s.name,custom:true,preview:s.preview||{bg:'#232323',titleBar:'#3a3a4a',lcd:'#00ff00',accent:'#ff8800',body:'#2a2a2a'}}))];all.forEach(skin=>{const c=document.createElement('div');c.className='skin-card'+(skin.id===savedSkin?' active':'');const p=skin.preview;c.innerHTML=`<div class="skin-preview" style="background:${p.body}"><div style="display:flex;flex-direction:column;width:100%;"><div class="sp-title" style="background:${p.titleBar}"></div><div class="sp-body"><div class="sp-lcd" style="background:${p.lcd};box-shadow:inset 0 0 8px ${p.accent}55;"></div><div class="sp-btn" style="background:${p.accent}"></div></div></div></div><div class="skin-name">${escapeHtml(skin.name)}${skin.custom?' ★':''}</div>`;c.addEventListener('click',()=>{if(skin.custom)applyCustomSkin(customSkins.find(s=>s.id===skin.id));applySkin(skin.id);renderSkinGrid()});skinGrid.appendChild(c)})}
function exportCurrentSkin(){const cs=getComputedStyle(document.documentElement);const names=['--bg-main','--bg-app','--bg-panel','--bg-display','--bg-titlebar','--bg-input','--bg-card','--bg-card-hover','--bg-btn','--bg-btn-hover','--accent','--accent-hover','--lcd-color','--lcd-dim','--border','--text','--text-dim','--text-light','--logo-color','--peak-1','--peak-2','--peak-3','--peak-4','--peak-5'];const vars={};names.forEach(v=>{const val=cs.getPropertyValue(v).trim();if(val)vars[v]=val});const exp={id:'custom-'+Date.now(),name:'CUSTOM SKIN',vars,exportedAt:new Date().toISOString()};const blob=new Blob([JSON.stringify(exp,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`retrobeat-skin-${Date.now()}.json`;a.click();URL.revokeObjectURL(url);showToast('SKIN EXPORTED')}
importSkinBtn.addEventListener('click',()=>skinFileInput.click());
skinFileInput.addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=ev=>{try{const sd=JSON.parse(ev.target.result);if(!sd.vars||typeof sd.vars!=='object')throw new Error('Invalid format');const validVars={};Object.entries(sd.vars).forEach(([k,v])=>{if(k.startsWith('--'))validVars[k]=v});if(Object.keys(validVars).length===0)throw new Error('No CSS vars');const ns={id:sd.id||('custom-'+Date.now()),name:sd.name||'CUSTOM',vars:validVars,preview:sd.preview||{bg:validVars['--bg-app']||'#232323',titleBar:validVars['--bg-titlebar']||'#3a3a4a',lcd:validVars['--lcd-color']||'#00ff00',accent:validVars['--accent']||'#ff8800',body:validVars['--bg-panel']||'#2a2a2a'}};customSkins.push(ns);localStorage.setItem('customSkins',JSON.stringify(customSkins));applyCustomSkin(ns);applySkin(ns.id);renderSkinGrid();showToast(`SKIN LOADED: ${ns.name}`)}catch(err){showToast('ERROR: '+err.message)}};reader.readAsText(file);e.target.value=''});
exportSkinBtn.addEventListener('click',exportCurrentSkin);
customSkins.forEach(applyCustomSkin);
skinBtn.addEventListener('click',()=>{renderSkinGrid();skinModal.classList.remove('hidden')});
skinModalCloseBtn.addEventListener('click',()=>skinModal.classList.add('hidden'));
skinModal.addEventListener('click',e=>{if(e.target===skinModal)skinModal.classList.add('hidden')});

async function loadGallery(){galleryGrid.innerHTML='<div class="pl-loading">Loading...</div>';let skins=FALLBACK_GALLERY;try{const r=await fetch(GALLERY_URL,{cache:'no-store'});if(r.ok){const data=await r.json();if(Array.isArray(data)&&data.length>0)skins=data}}catch(e){}renderGallery(skins)}
function renderGallery(skins){galleryGrid.innerHTML='';skins.forEach(skin=>{const item=document.createElement('div');item.className='gallery-item';const p=skin.preview||{bg:skin.vars?.['--bg-app']||'#232323',titleBar:skin.vars?.['--bg-titlebar']||'#3a3a4a',lcd:skin.vars?.['--lcd-color']||'#00ff00',accent:skin.vars?.['--accent']||'#ff8800',body:skin.vars?.['--bg-panel']||'#2a2a2a'};item.innerHTML=`<div class="gallery-preview" style="background:linear-gradient(135deg,${p.body},${p.bg});position:relative"><div style="position:absolute;top:0;left:0;right:0;height:10px;background:${p.titleBar}"></div><div style="position:absolute;top:14px;left:8px;right:8px;height:12px;background:${p.lcd};box-shadow:0 0 8px ${p.accent}"></div><div style="position:absolute;bottom:8px;left:8px;width:20px;height:6px;background:${p.accent}"></div></div><div class="gallery-name">${escapeHtml(skin.name)}</div><div class="gallery-author">by ${escapeHtml(skin.author||'unknown')}</div>`;item.addEventListener('click',()=>{const ns={id:'gallery-'+skin.id,name:skin.name,vars:skin.vars,preview:skin.preview};const ex=customSkins.findIndex(s=>s.id===ns.id);if(ex>=0)customSkins[ex]=ns;else customSkins.push(ns);localStorage.setItem('customSkins',JSON.stringify(customSkins));applyCustomSkin(ns);applySkin(ns.id);galleryModal.classList.add('hidden');skinModal.classList.remove('hidden');renderSkinGrid();showToast(`GALLERY: ${skin.name}`)});galleryGrid.appendChild(item)})}
galleryBtn.addEventListener('click',()=>{galleryModal.classList.remove('hidden');loadGallery()});
galleryModalCloseBtn.addEventListener('click',()=>galleryModal.classList.add('hidden'));
galleryModal.addEventListener('click',e=>{if(e.target===galleryModal)galleryModal.classList.add('hidden')});

function getAllRadio(){return[...DEFAULT_RADIO,...customRadio.map((r,i)=>({...r,custom:true,customIndex:i}))]}
function renderRadioList(){radioList.innerHTML='';const all=getAllRadio();all.forEach((s,i)=>{const item=document.createElement('div');item.className='radio-item'+(i===currentRadioIndex&&isRadio?' playing':'');item.innerHTML=`<span class="radio-icon">${s.icon||'📻'}</span><div class="radio-info"><div class="radio-name">${escapeHtml(s.name)}</div><div class="radio-desc">${escapeHtml(s.desc||'custom')}</div></div><span class="radio-status">${i===currentRadioIndex&&isRadio?'▶ LIVE':'LIVE'}</span>${s.custom?'<button class="radio-delete">✕</button>':''}`;if(s.custom){item.querySelector('.radio-delete').addEventListener('click',e=>{e.stopPropagation();customRadio.splice(s.customIndex,1);saveCustomRadio();renderRadioList();showToast('STATION REMOVED')})}item.addEventListener('click',()=>playRadio(i));radioList.appendChild(item)})}
function playRadio(i){const s=getAllRadio()[i];if(!s)return;currentRadioIndex=i;isRadio=true;currentIndex=-1;tracks=[];audio.src=s.url;audio.volume=volumeBar.value/100;audio.play().then(()=>{isPlaying=true;playBtn.textContent='⏸';if(!eqConnected)initAudioContext();startVisualizer()}).catch(e=>{showToast('RADIO ERROR')});trackTitleEl.textContent=`📻 ${s.name}`;trackArtistEl.textContent=(s.desc||'LIVE')+' • LIVE';npTitleEl.textContent=s.name;npArtistEl.textContent=s.desc||'LIVE';coverEl.src='https://via.placeholder.com/100/000/00ff00?text='+encodeURIComponent(s.icon||'📻');progressBar.value=0;progressBar.disabled=true;currentTimeEl.textContent='LIVE';durationEl.textContent='∞';radioModal.classList.add('hidden');renderRadioList();showToast(`📻 ${s.name}`)}
addRadioBtn.addEventListener('click',()=>{const n=newRadioName.value.trim(),u=newRadioUrl.value.trim();if(!n||!u){showToast('FILL FIELDS');return}if(!/^https?:\/\//i.test(u)){showToast('URL must start with http(s)://');return}customRadio.push({name:n,url:u,desc:'custom',icon:'📻'});saveCustomRadio();newRadioName.value='';newRadioUrl.value='';renderRadioList();showToast('STATION ADDED')});
radioBtn.addEventListener('click',()=>{renderRadioList();radioModal.classList.remove('hidden')});
radioModalCloseBtn.addEventListener('click',()=>radioModal.classList.add('hidden'));
radioModal.addEventListener('click',e=>{if(e.target===radioModal)radioModal.classList.add('hidden')});

// ============ SEARCH: JAMENDO + AUDIUS + INTERNET ARCHIVE ============
async function loadTracks(q=''){
    try{
        const p=new URLSearchParams({client_id:JAMENDO_CLIENT_ID,format:'json',limit:20,include:'musicinfo',audioformat:'mp32',order:'popularity_total'});
        if(q)p.append('search',q);else p.append('tags','pop');
        const r=await fetch(`${API_URL}?${p}`);
        const d=await r.json();
        return (d.results||[]).map(t=>({...t,source:'jamendo'}));
    }catch(e){return[]}
}
async function searchAudius(q){
    if(!q||!q.trim())return[];
    try{
        const url=`${AUDIUS_API}/tracks/search?query=${encodeURIComponent(q)}&app_name=${AUDIUS_APP}&limit=15`;
        const r=await fetch(url);
        if(!r.ok)throw new Error('HTTP '+r.status);
        const d=await r.json();
        return (d.data||[]).map(t=>({
            id:'audius-'+t.id,
            name:t.title||'Unknown',
            artist_name:t.user?.name||t.user?.handle||'Audius',
            audio:`${AUDIUS_API}/tracks/${t.id}/stream?app_name=${AUDIUS_APP}`,
            image:t.artwork?.['150x150']||t.artwork?.['480x480']||'https://via.placeholder.com/200/232323/ff8800?text=🎵',
            source:'audius',
            duration:t.duration
        }));
    }catch(e){console.error('Audius:',e);return[]}
}
async function searchInternetArchive(q){
    if(!q||!q.trim())return[];
    try{
        const searchUrl=`${IA_API}/advancedsearch.php?q=${encodeURIComponent(q)}&fl[]=identifier&fl[]=title&fl[]=creator&rows=8&output=json&mediatype=audio`;
        const r=await fetch(searchUrl);
        if(!r.ok)throw new Error('HTTP '+r.status);
        const d=await r.json();
        const docs=d.response?.docs||[];
        const tracks=[];
        for(const doc of docs.slice(0,4)){
            try{
                const metaResp=await fetch(`${IA_API}/metadata/${doc.identifier}`);
                const meta=await metaResp.json();
                const files=(meta.files||[]).filter(f=>f.name&&(f.name.endsWith('.mp3')||f.format==='VBR MP3'));
                for(const file of files.slice(0,2)){
                    tracks.push({
                        id:'ia-'+doc.identifier+'-'+file.name,
                        name:(doc.title||file.name).replace(/\.mp3$/i,''),
                        artist_name:doc.creator||'Internet Archive',
                        audio:`${IA_API}/download/${doc.identifier}/${encodeURIComponent(file.name)}`,
                        image:'https://via.placeholder.com/200/232323/ff8800?text=📼',
                        source:'archive'
                    });
                }
            }catch(e){}
        }
        return tracks;
    }catch(e){console.error('IA:',e);return[]}
}
async function searchAllSources(q){
    showToast('🔍 Поиск...');
    const [jam,aud,ia]=await Promise.allSettled([
        loadTracks(q),
        searchAudius(q),
        searchInternetArchive(q)
    ]);
    const j=jam.status==='fulfilled'?jam.value:[];
    const a=aud.status==='fulfilled'?aud.value:[];
    const i=ia.status==='fulfilled'?ia.value:[];
    const all=[...j,...a,...i];
    if(all.length===0){showToast('❌ Ничего не найдено');return}
    tracks=all;
    currentPlaylistContext='search';
    renderTrackCards(tracksList,tracks,'search');
    showToast(`✅ J:${j.length} A:${a.length} IA:${i.length}`);
}

function renderTrackCards(container,list,context){container.innerHTML='';if(list.length===0){container.innerHTML='<div class="pl-loading">Empty</div>';return}list.forEach((t,i)=>{const c=document.createElement('div');c.className='track-card';const isF=favorites.some(f=>f.id===t.id);const num=String(i+1).padStart(2,'0');const srcBadge=t.source==='audius'?'🎧':t.source==='archive'?'📼':t.source==='jamendo'?'🎵':'';c.innerHTML=`<span class="track-index">${num}</span><img src="${t.image||'https://via.placeholder.com/100'}" onerror="this.src='https://via.placeholder.com/100'"><div class="track-info"><div class="title">${srcBadge} ${escapeHtml(t.name)}</div><div class="artist">${escapeHtml(t.artist_name)}</div></div><div class="card-actions"><button class="like-btn ${isF?'liked':''}">${isF?'❤️':'🤍'}</button><button class="add-btn">➕</button></div>`;c.querySelector('.like-btn').addEventListener('click',e=>{e.stopPropagation();toggleFavorite(t,c.querySelector('.like-btn'))});c.querySelector('.add-btn').addEventListener('click',e=>{e.stopPropagation();openAddToPlaylistModal(t)});c.addEventListener('click',()=>playFromContext(list,i,context));container.appendChild(c)});highlightCurrent()}
function highlightCurrent(){document.querySelectorAll('.track-card').forEach(c=>c.classList.remove('playing'));if(!isRadio&&currentIndex>=0&&tracks[currentIndex]){document.querySelectorAll('.track-card').forEach(c=>{const t=c.querySelector('.title')?.textContent;const a=c.querySelector('.artist')?.textContent;if(t&&t.includes(tracks[currentIndex].name)&&a===tracks[currentIndex].artist_name){c.classList.add('playing')}});const isF=favorites.some(f=>f.id===tracks[currentIndex].id);likeBtn.textContent=isF?'❤️':'🤍';likeBtn.classList.toggle('active',isF)}}
function playFromContext(list,i,ctx){if(isRadio){isRadio=false;progressBar.disabled=false;currentRadioIndex=-1}tracks=[...list];currentPlaylistContext=ctx;buildQueue();playTrack(i)}
function buildQueue(){playQueue=[...tracks.map((_,i)=>i)];if(shuffleMode){for(let i=playQueue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[playQueue[i],playQueue[j]]=[playQueue[j],playQueue[i]]}const ci=playQueue.indexOf(currentIndex);if(ci>0)[playQueue[0],playQueue[ci]]=[playQueue[ci],playQueue[0]]}}
function playTrack(i,cf=false){if(i<0||i>=tracks.length)return;currentIndex=i;const t=tracks[i];if(cf&&savedCrossfade>0){crossfadeToTrack(t);return}audio.src=t.audio;audio.volume=volumeBar.value/100;audio.play().then(()=>{isPlaying=true;playBtn.textContent='⏸';if(!eqConnected)initAudioContext();startVisualizer()}).catch(e=>{showToast('❌ Ошибка воспроизведения');console.error(e)});trackTitleEl.textContent=t.name;trackArtistEl.textContent=t.artist_name;npTitleEl.textContent=t.name;npArtistEl.textContent=t.artist_name;coverEl.src=t.image||'https://via.placeholder.com/100';highlightCurrent();updateMediaSession(t);if(window.NativeBridge&&window.NativeBridge.isNative)window.NativeBridge.updateMetadata(t)}
function crossfadeToTrack(nt){if(isCrossfading)return;isCrossfading=true;const dur=savedCrossfade*1000,steps=30,st=dur/steps,sv=audio.volume;let s=0;const fo=setInterval(()=>{s++;audio.volume=Math.max(0,sv*(1-s/steps));if(s>=steps){clearInterval(fo);audio.src=nt.audio;audio.volume=0;audio.play().then(()=>{let is2=0;const tv=volumeBar.value/100;const fi=setInterval(()=>{is2++;audio.volume=Math.min(tv,tv*(is2/steps));if(is2>=steps){clearInterval(fi);audio.volume=tv;isCrossfading=false}},st)});trackTitleEl.textContent=nt.name;trackArtistEl.textContent=nt.artist_name;npTitleEl.textContent=nt.name;npArtistEl.textContent=nt.artist_name;coverEl.src=nt.image||'https://via.placeholder.com/100';highlightCurrent();updateMediaSession(nt)}},st);showToast(`CROSSFADE ${savedCrossfade}s`)}
function checkCrossfade(){if(!audio.duration||isRadio||savedCrossfade===0||isCrossfading)return;const r=audio.duration-audio.currentTime;if(r<=savedCrossfade&&r>0.1){const ni=getNextIndex();if(ni>=0){currentIndex=ni;crossfadeToTrack(tracks[ni])}}}
crossfadeBar.addEventListener('input',()=>{savedCrossfade=parseInt(crossfadeBar.value);crossfadeVal.textContent=savedCrossfade+'s';localStorage.setItem('crossfade',savedCrossfade)});

function getNextIndex(){if(tracks.length===0)return-1;if(shuffleMode){const p=playQueue.indexOf(currentIndex);if(p<playQueue.length-1)return playQueue[p+1];return repeatMode==='all'?playQueue[0]:-1}if(currentIndex<tracks.length-1)return currentIndex+1;if(repeatMode==='all')return 0;return-1}
function getPrevIndex(){if(tracks.length===0)return-1;if(audio.currentTime>3){audio.currentTime=0;return currentIndex}if(shuffleMode){const p=playQueue.indexOf(currentIndex);if(p>0)return playQueue[p-1];return repeatMode==='all'?playQueue[playQueue.length-1]:-1}if(currentIndex>0)return currentIndex-1;if(repeatMode==='all')return tracks.length-1;return-1}
playBtn.addEventListener('click',()=>{if(isRadio){if(isPlaying){audio.pause();isPlaying=false;playBtn.textContent='▶'}else{audio.play();isPlaying=true;playBtn.textContent='⏸'}updateNativePlayback();return}if(currentIndex===-1&&tracks.length>0){buildQueue();playTrack(0);return}if(isPlaying){audio.pause();isPlaying=false;playBtn.textContent='▶'}else{audio.play();isPlaying=true;playBtn.textContent='⏸'}updateNativePlayback()});
function updateNativePlayback(){if(window.NativeBridge&&window.NativeBridge.isNative)window.NativeBridge.updatePlaybackState(isPlaying)}
prevBtn.addEventListener('click',()=>{if(!isRadio){const i=getPrevIndex();if(i>=0)playTrack(i)}});
nextBtn.addEventListener('click',()=>{if(!isRadio){const i=getNextIndex();if(i>=0)playTrack(i)}});
shuffleBtn.addEventListener('click',()=>{shuffleMode=!shuffleMode;shuffleBtn.classList.toggle('active',shuffleMode);buildQueue();showToast(shuffleMode?'🔀 SHUFFLE ON':'SHUFFLE OFF')});
repeatBtn.addEventListener('click',()=>{const m=['off','all','one'];repeatMode=m[(m.indexOf(repeatMode)+1)%m.length];repeatBtn.classList.toggle('active',repeatMode!=='off');repeatBtn.textContent=repeatMode==='one'?'🔂':'🔁';showToast(`REPEAT: ${repeatMode.toUpperCase()}`)});
audio.addEventListener('timeupdate',()=>{if(isRadio)return;if(audio.duration){progressBar.value=(audio.currentTime/audio.duration)*100;currentTimeEl.textContent=formatTime(audio.currentTime);durationEl.textContent=formatTime(audio.duration);checkCrossfade();if(window.NativeBridge&&window.NativeBridge.isNative)window.NativeBridge.updatePosition(audio.currentTime,audio.duration)}});
progressBar.addEventListener('input',()=>{if(isRadio)return;if(audio.duration)audio.currentTime=(progressBar.value/100)*audio.duration});
volumeBar.addEventListener('input',()=>{if(!isCrossfading)audio.volume=volumeBar.value/100;localStorage.setItem('volume',volumeBar.value)});
audio.addEventListener('ended',()=>{if(isRadio){audio.play();return}if(repeatMode==='one'){audio.currentTime=0;audio.play();return}if(isCrossfading)return;const i=getNextIndex();if(i>=0)playTrack(i);else{isPlaying=false;playBtn.textContent='▶'}});
function toggleFavorite(t,btn){const i=favorites.findIndex(f=>f.id===t.id);if(i>=0){favorites.splice(i,1);if(btn){btn.textContent='🤍';btn.classList.remove('liked')}showToast('♥ REMOVED')}else{favorites.push(t);if(btn){btn.textContent='❤️';btn.classList.add('liked')}showToast('♥ ADDED')}saveFavorites();renderFavorites();if(currentIndex>=0&&tracks[currentIndex]&&tracks[currentIndex].id===t.id)highlightCurrent()}
likeBtn.addEventListener('click',()=>{if(isRadio){showToast('NOT AVAILABLE FOR RADIO');return}if(currentIndex===-1||!tracks[currentIndex])return;toggleFavorite(tracks[currentIndex],null);renderTrackCards(tracksList,tracks,currentPlaylistContext);renderFavorites()});
function renderFavorites(){if(favorites.length===0){favoritesList.innerHTML='<div class="pl-loading">No favorites</div>';return}renderTrackCards(favoritesList,favorites,'favorites')}
function createPlaylist(n){if(!n.trim())return;const p={id:Date.now().toString(),name:n.trim(),tracks:[],createdAt:Date.now()};playlists.push(p);savePlaylists();renderPlaylists();showToast('PLAYLIST CREATED')}
createPlaylistBtn.addEventListener('click',()=>{createPlaylist(newPlaylistName.value);newPlaylistName.value=''});
newPlaylistName.addEventListener('keypress',e=>{if(e.key==='Enter'){createPlaylist(newPlaylistName.value);newPlaylistName.value=''}});
function renderPlaylists(){playlistsList.innerHTML='';if(playlists.length===0){playlistsList.innerHTML='<div class="pl-loading">No playlists</div>';return}playlists.forEach(p=>{const item=document.createElement('div');item.className='playlist-item'+(p.id===currentPlaylistId?' active':'');item.innerHTML=`<span class="name">📚 ${escapeHtml(p.name)}</span><span class="count">${String(p.tracks.length).padStart(2,'0')}</span><button class="delete-btn">✕</button>`;item.querySelector('.delete-btn').addEventListener('click',e=>{e.stopPropagation();if(confirm(`Delete "${p.name}"?`)){playlists=playlists.filter(pl=>pl.id!==p.id);savePlaylists();if(currentPlaylistId===p.id){currentPlaylistId=null;playlistDetail.innerHTML='<div class="pl-loading">Select playlist</div>'}renderPlaylists();showToast('PLAYLIST DELETED')}});item.addEventListener('click',()=>{currentPlaylistId=p.id;renderPlaylists();renderPlaylistDetail()});playlistsList.appendChild(item)})}
function renderPlaylistDetail(){const p=playlists.find(x=>x.id===currentPlaylistId);if(!p){playlistDetail.innerHTML='<div class="pl-loading">Select playlist</div>';return}playlistDetail.innerHTML=`<h2>▶ ${escapeHtml(p.name)}</h2><div class="pl-list" id="playlistTracks"></div>`;const c=document.getElementById('playlistTracks');if(p.tracks.length===0){c.innerHTML='<div class="pl-loading">Empty</div>';return}renderTrackCards(c,p.tracks,p.id)}
let pendingTrack=null;
function openAddToPlaylistModal(t){pendingTrack=t;modalPlaylists.innerHTML='';if(playlists.length===0){modalPlaylists.innerHTML='<div class="pl-loading">Create playlist first</div>'}else{playlists.forEach(p=>{const b=document.createElement('button');b.textContent=`📚 ${p.name} (${p.tracks.length})`;b.addEventListener('click',()=>{addToPlaylist(p.id,pendingTrack);playlistModal.classList.add('hidden')});modalPlaylists.appendChild(b)})}playlistModal.classList.remove('hidden')}
function addToPlaylist(pid,t){const p=playlists.find(x=>x.id===pid);if(!p)return;if(p.tracks.some(x=>x.id===t.id)){showToast('ALREADY IN PLAYLIST');return}p.tracks.push(t);savePlaylists();renderPlaylists();if(currentPlaylistId===pid)renderPlaylistDetail();showToast('+ ADDED')}
addToPlaylistBtn.addEventListener('click',()=>{if(isRadio){showToast('NOT AVAILABLE FOR RADIO');return}if(currentIndex===-1||!tracks[currentIndex]){showToast('SELECT TRACK');return}openAddToPlaylistModal(tracks[currentIndex])});
modalCloseBtn.addEventListener('click',()=>playlistModal.classList.add('hidden'));
playlistModal.addEventListener('click',e=>{if(e.target===playlistModal)playlistModal.classList.add('hidden')});
document.querySelectorAll('.pl-tab').forEach(tab=>{tab.addEventListener('click',()=>{document.querySelectorAll('.pl-tab').forEach(t=>t.classList.remove('active'));document.querySelectorAll('.pl-view').forEach(v=>v.classList.remove('active'));tab.classList.add('active');document.getElementById('tab-'+tab.dataset.tab).classList.add('active');if(tab.dataset.tab==='favorites')renderFavorites();if(tab.dataset.tab==='playlists'){renderPlaylists();if(currentPlaylistId)renderPlaylistDetail()}})});

function dbToGain(db){return Math.pow(10,db/20)}
function formatDb(db){return(db>0?'+':'')+db+'dB'}
function formatBalance(v){return v===0?'C':v<0?'L'+Math.abs(v):'R'+v}
function createReverbImpulse(size){const sr=audioCtx.sampleRate,len=sr*size,imp=audioCtx.createBuffer(2,len,sr);for(let c=0;c<2;c++){const d=imp.getChannelData(c);for(let i=0;i<len;i++){const t=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-t,2.5)}}return imp}
function createDistortionCurve(a){const n=44100,curve=new Float32Array(n),k=a*4;for(let i=0;i<n;i++){const x=(i*2)/n-1;curve[i]=((3+k)*x*20*(Math.PI/180))/(Math.PI+k*Math.abs(x))}return curve}
function initAudioContext(){if(audioCtx)return;try{audioCtx=new(window.AudioContext||window.webkitAudioContext)();sourceNode=audioCtx.createMediaElementSource(audio);preampGain=audioCtx.createGain();preampGain.gain.value=dbToGain(savedPreamp);pannerNode=audioCtx.createStereoPanner();pannerNode.pan.value=savedBalance/100;eqFilters=EQ_FREQ.map((f,i)=>{const b=audioCtx.createBiquadFilter();b.type=i===0?'lowshelf':i===EQ_FREQ.length-1?'highshelf':'peaking';b.frequency.value=f;b.Q.value=1;b.gain.value=0;return b});analyser=audioCtx.createAnalyser();analyser.fftSize=512;analyser.smoothingTimeConstant=0.75;splitter=audioCtx.createChannelSplitter(2);analyserL=audioCtx.createAnalyser();analyserR=audioCtx.createAnalyser();analyserL.fftSize=512;analyserR.fftSize=512;analyserL.smoothingTimeConstant=0.3;analyserR.smoothingTimeConstant=0.3;reverbNode=audioCtx.createConvolver();reverbNode.buffer=createReverbImpulse(fxState.reverbSize||5);wetGainReverb=audioCtx.createGain();wetGainReverb.gain.value=fxState.reverbOn?fxState.reverbMix/100:0;delayNode=audioCtx.createDelay(1.0);delayNode.delayTime.value=(fxState.delayTime||300)/1000;const dfb=audioCtx.createGain();dfb.gain.value=(fxState.delayFeedback||40)/100;wetGainDelay=audioCtx.createGain();wetGainDelay.gain.value=fxState.delayOn?fxState.delayMix/100:0;distortionNode=audioCtx.createWaveShaper();distortionNode.curve=createDistortionCurve(fxState.distortionOn?fxState.distortionAmount:0);distortionNode.oversample='2x';if(fxState.compressorOn){compressorNode=audioCtx.createDynamicsCompressor();compressorNode.threshold.value=fxState.compThreshold||-24;compressorNode.ratio.value=fxState.compRatio||4;compressorNode.attack.value=(fxState.compAttack||10)/1000;compressorNode.release.value=(fxState.compRelease||250)/1000;compressorGain=audioCtx.createGain();compressorGain.gain.value=dbToGain(fxState.compMakeup||0)}sourceNode.connect(preampGain);preampGain.connect(pannerNode);let cur=pannerNode;if(fxState.compressorOn&&compressorNode){cur.connect(compressorNode);compressorNode.connect(compressorGain);cur=compressorGain}cur.connect(distortionNode);cur=distortionNode;eqFilters.forEach(f=>{cur.connect(f);cur=f});const dryGain=audioCtx.createGain();dryGain.gain.value=1;cur.connect(dryGain);cur.connect(reverbNode);reverbNode.connect(wetGainReverb);wetGainReverb.connect(dryGain);cur.connect(delayNode);delayNode.connect(dfb);dfb.connect(delayNode);delayNode.connect(wetGainDelay);wetGainDelay.connect(dryGain);dryGain.connect(analyser);analyser.connect(audioCtx.destination);pannerNode.connect(splitter);splitter.connect(analyserL,0);splitter.connect(analyserR,1);eqConnected=true;if(savedEq&&Array.isArray(savedEq)){savedEq.forEach((v,i)=>{if(eqFilters[i])eqFilters[i].gain.value=eqEnabled?v:0})}preampSlider.value=savedPreamp;preampVal.textContent=formatDb(savedPreamp);balanceSlider.value=savedBalance;balanceVal.textContent=formatBalance(savedBalance);updateEqPower();updateFxUI()}catch(e){}}
function rebuildAudioChain(){if(!audioCtx)return;try{sourceNode.disconnect();preampGain.disconnect();pannerNode.disconnect();distortionNode.disconnect();if(compressorNode)compressorNode.disconnect();if(compressorGain)compressorGain.disconnect();eqFilters.forEach(f=>{try{f.disconnect()}catch(e){}})}catch(e){}sourceNode.connect(preampGain);preampGain.connect(pannerNode);let cur=pannerNode;if(fxState.compressorOn&&compressorNode){cur.connect(compressorNode);compressorNode.connect(compressorGain);cur=compressorGain}cur.connect(distortionNode);cur=distortionNode;eqFilters.forEach(f=>{cur.connect(f);cur=f});const dryGain=audioCtx.createGain();dryGain.gain.value=1;cur.connect(dryGain);cur.connect(reverbNode);reverbNode.connect(wetGainReverb);wetGainReverb.connect(dryGain);cur.connect(delayNode);delayNode.connect(wetGainDelay);wetGainDelay.connect(dryGain);dryGain.connect(analyser);pannerNode.connect(splitter)}
function updateEqPower(){if(eqEnabled){eqPowerBtn.classList.add('active');eqPowerLabel.textContent='ON';eqPowerLabel.classList.remove('off');eqBands.querySelectorAll('input').forEach((inp,i)=>{if(eqFilters[i])eqFilters[i].gain.value=parseInt(inp.value)})}else{eqPowerBtn.classList.remove('active');eqPowerLabel.textContent='OFF';eqPowerLabel.classList.add('off');eqFilters.forEach(f=>f.gain.value=0)}}
eqPowerBtn.addEventListener('click',()=>{eqEnabled=!eqEnabled;localStorage.setItem('eqEnabled',eqEnabled);updateEqPower();showToast(eqEnabled?'EQ ON':'EQ OFF')});
preampSlider.addEventListener('input',()=>{const db=parseInt(preampSlider.value);preampVal.textContent=formatDb(db);if(preampGain)preampGain.gain.value=dbToGain(db);localStorage.setItem('preamp',db);savedPreamp=db});
balanceSlider.addEventListener('input',()=>{const v=parseInt(balanceSlider.value);balanceVal.textContent=formatBalance(v);if(pannerNode)pannerNode.pan.value=v/100;localStorage.setItem('balance',v);savedBalance=v});
function updateFxUI(){reverbToggle.classList.toggle('active',fxState.reverbOn);reverbMix.value=fxState.reverbMix;reverbSize.value=fxState.reverbSize;reverbVal.textContent=fxState.reverbOn?fxState.reverbMix+'%':'OFF';delayToggle.classList.toggle('active',fxState.delayOn);delayTime.value=fxState.delayTime;delayFeedback.value=fxState.delayFeedback;delayMix.value=fxState.delayMix;delayVal.textContent=fxState.delayOn?fxState.delayMix+'%':'OFF';distortionToggle.classList.toggle('active',fxState.distortionOn);distortionAmount.value=fxState.distortionAmount;distortionVal.textContent=fxState.distortionOn?fxState.distortionAmount+'%':'OFF';compressorToggle.classList.toggle('active',fxState.compressorOn);compThreshold.value=fxState.compThreshold;compRatio.value=fxState.compRatio;compAttack.value=fxState.compAttack;compRelease.value=fxState.compRelease;compMakeup.value=fxState.compMakeup;compressorVal.textContent=fxState.compressorOn?`${Math.round(fxState.compThreshold)}dB/${fxState.compRatio}:1`:'OFF'}
reverbToggle.addEventListener('click',()=>{fxState.reverbOn=!fxState.reverbOn;if(wetGainReverb)wetGainReverb.gain.value=fxState.reverbOn?fxState.reverbMix/100:0;updateFxUI();saveFxState();showToast(fxState.reverbOn?'REVERB ON':'REVERB OFF')});
reverbMix.addEventListener('input',()=>{fxState.reverbMix=parseInt(reverbMix.value);if(wetGainReverb&&fxState.reverbOn)wetGainReverb.gain.value=fxState.reverbMix/100;reverbVal.textContent=fxState.reverbOn?fxState.reverbMix+'%':'OFF';saveFxState()});
reverbSize.addEventListener('input',()=>{fxState.reverbSize=parseFloat(reverbSize.value);if(reverbNode&&audioCtx)reverbNode.buffer=createReverbImpulse(fxState.reverbSize);saveFxState()});
delayToggle.addEventListener('click',()=>{fxState.delayOn=!fxState.delayOn;if(wetGainDelay)wetGainDelay.gain.value=fxState.delayOn?fxState.delayMix/100:0;updateFxUI();saveFxState();showToast(fxState.delayOn?'DELAY ON':'DELAY OFF')});
delayTime.addEventListener('input',()=>{fxState.delayTime=parseInt(delayTime.value);if(delayNode)delayNode.delayTime.value=fxState.delayTime/1000;saveFxState()});
delayFeedback.addEventListener('input',()=>{fxState.delayFeedback=parseInt(delayFeedback.value);saveFxState()});
delayMix.addEventListener('input',()=>{fxState.delayMix=parseInt(delayMix.value);if(wetGainDelay&&fxState.delayOn)wetGainDelay.gain.value=fxState.delayMix/100;delayVal.textContent=fxState.delayOn?fxState.delayMix+'%':'OFF';saveFxState()});
distortionToggle.addEventListener('click',()=>{fxState.distortionOn=!fxState.distortionOn;if(distortionNode)distortionNode.curve=createDistortionCurve(fxState.distortionOn?fxState.distortionAmount:0);updateFxUI();saveFxState();showToast(fxState.distortionOn?'DISTORTION ON':'DISTORTION OFF')});
distortionAmount.addEventListener('input',()=>{fxState.distortionAmount=parseInt(distortionAmount.value);if(distortionNode&&fxState.distortionOn)distortionNode.curve=createDistortionCurve(fxState.distortionAmount);distortionVal.textContent=fxState.distortionOn?fxState.distortionAmount+'%':'OFF';saveFxState()});
compressorToggle.addEventListener('click',()=>{fxState.compressorOn=!fxState.compressorOn;if(fxState.compressorOn&&!compressorNode&&audioCtx){compressorNode=audioCtx.createDynamicsCompressor();compressorGain=audioCtx.createGain()}rebuildAudioChain();updateFxUI();saveFxState();showToast(fxState.compressorOn?'COMPRESSOR ON':'COMPRESSOR OFF')});
[compThreshold,compRatio,compAttack,compRelease,compMakeup].forEach(s=>{s.addEventListener('input',()=>{fxState.compThreshold=parseInt(compThreshold.value);fxState.compRatio=parseFloat(compRatio.value);fxState.compAttack=parseInt(compAttack.value);fxState.compRelease=parseInt(compRelease.value);fxState.compMakeup=parseFloat(compMakeup.value);if(compressorNode){compressorNode.threshold.value=fxState.compThreshold;compressorNode.ratio.value=fxState.compRatio;compressorNode.attack.value=fxState.compAttack/1000;compressorNode.release.value=fxState.compRelease/1000;if(compressorGain)compressorGain.gain.value=dbToGain(fxState.compMakeup)}updateFxUI();saveFxState()})});
fxBtn.addEventListener('click',()=>{fxPanel.classList.toggle('hidden');if(!fxPanel.classList.contains('hidden')){initAudioContext();updateFxUI()}});
fxCloseBtn.addEventListener('click',()=>fxPanel.classList.add('hidden'));

const VIS_BARS=22;
function startVisualizer(){if(animationId)return;if(!analyser)initAudioContext();if(!analyser)return;const bl=analyser.frequencyBinCount,da=new Uint8Array(bl),tl=new Float32Array(analyserL.fftSize),tr=new Float32Array(analyserR.fftSize);function draw(now){animationId=requestAnimationFrame(draw);if(!isPlaying)return;analyserL.getFloatTimeDomainData(tl);analyserR.getFloatTimeDomainData(tr);let mL=0,mR=0;for(let i=0;i<tl.length;i++){const vl=Math.abs(tl[i]),vr=Math.abs(tr[i]);if(vl>mL)mL=vl;if(vr>mR)mR=vr}const vol=audio.volume,fL=Math.min(1,mL*vol),fR=Math.min(1,mR*vol);const nm=performance.now();if(fL>peakHoldL){peakHoldL=fL;peakHoldTimeL=nm}else if(nm-peakHoldTimeL>1000)peakHoldL=Math.max(0,peakHoldL-0.02);if(fR>peakHoldR){peakHoldR=fR;peakHoldTimeR=nm}else if(nm-peakHoldTimeR>1000)peakHoldR=Math.max(0,peakHoldR-0.02);peakL.style.clipPath=`inset(${(1-fL)*100}% 0 0 0)`;peakR.style.clipPath=`inset(${(1-fR)*100}% 0 0 0)`;analyser.getByteFrequencyData(da);if(savedVisMode==='bars')drawBars(da);else if(milkdropGL&&milkdropGL.supported){const dt=(now-visLastTime)/1000||0.016;visLastTime=now;milkdropGL.render(dt,da,getAccentColor())}else drawBars(da);if(!eqPanel.classList.contains('hidden'))drawFFT(da)}animationId=requestAnimationFrame(draw)}
function drawBars(da){const w=visualizer.width,h=visualizer.height;visCtx.fillStyle='#000';visCtx.fillRect(0,0,w,h);visCtx.fillStyle='rgba(0,80,0,0.25)';for(let y=0;y<h;y+=6)visCtx.fillRect(0,y,w,1);const bw=w/VIS_BARS,g=1,st=Math.floor(da.length/VIS_BARS);for(let i=0;i<VIS_BARS;i++){let s=0;for(let j=0;j<st;j++)s+=da[i*st+j];const avg=s/st,bh=(avg/255)*h;const gr=visCtx.createLinearGradient(0,h,0,0);gr.addColorStop(0,'#ff0000');gr.addColorStop(0.3,'#ff4400');gr.addColorStop(0.5,'#ffaa00');gr.addColorStop(0.75,'#ffff00');gr.addColorStop(1,'#00ff00');visCtx.fillStyle=gr;const sh=2,sg=1,segs=Math.floor(bh/(sh+sg));for(let x=0;x<segs;x++){const y=h-(x+1)*(sh+sg);visCtx.fillRect(i*bw+g,y,bw-g*2,sh)}}visCtx.globalAlpha=0.25;visCtx.scale(1,-1);visCtx.translate(0,-h);visCtx.drawImage(visualizer,0,0,w,h/3,0,0,w,h/3);visCtx.setTransform(1,0,0,1,0,0);visCtx.globalAlpha=1}
function drawFFT(da){const w=eqFFT.width,h=eqFFT.height;eqFFTCtx.fillStyle='#000';eqFFTCtx.fillRect(0,0,w,h);eqFFTCtx.strokeStyle='rgba(0,255,0,0.15)';eqFFTCtx.lineWidth=1;for(let x=0;x<w;x+=30){eqFFTCtx.beginPath();eqFFTCtx.moveTo(x,0);eqFFTCtx.lineTo(x,h);eqFFTCtx.stroke()}for(let y=0;y<h;y+=20){eqFFTCtx.beginPath();eqFFTCtx.moveTo(0,y);eqFFTCtx.lineTo(w,y);eqFFTCtx.stroke()}const FB=64,bw=w/FB,st=Math.floor(da.length/FB),ac=getAccentColor();for(let i=0;i<FB;i++){let s=0;for(let j=0;j<st;j++)s+=da[i*st+j];const avg=s/st/255;fftBars[i]=fftBars[i]*0.7+avg*0.3}for(let i=0;i<FB;i++){const v=fftBars[i],bh=v*h,x=i*bw;const gr=eqFFTCtx.createLinearGradient(0,h,0,h-bh);gr.addColorStop(0,'#00ff00');gr.addColorStop(0.5,'#ffff00');gr.addColorStop(0.8,'#ff8800');gr.addColorStop(1,ac);eqFFTCtx.fillStyle=gr;eqFFTCtx.fillRect(x+0.5,h-bh,bw-1,bh);eqFFTCtx.fillStyle='#fff';eqFFTCtx.fillRect(x+0.5,h-bh-2,bw-1,1)}}
function switchVisMode(){savedVisMode=savedVisMode==='bars'?'milkdrop':'bars';localStorage.setItem('visMode',savedVisMode);if(savedVisMode==='bars'){visualizer.classList.remove('hidden');milkdrop.classList.add('hidden');visModeIndicator.textContent='BARS'}else{visualizer.classList.add('hidden');milkdrop.classList.remove('hidden');visModeIndicator.textContent='MILKDROP GL';if(!milkdropGL)milkdropGL=new window.MilkDropGL(milkdrop);if(milkdropGL&&milkdropGL.supported)milkdropGL.resize();else{showToast('WEBGL NOT SUPPORTED');savedVisMode='bars';visualizer.classList.remove('hidden');milkdrop.classList.add('hidden');visModeIndicator.textContent='BARS'}}updateMilkButton();showToast(savedVisMode==='bars'?'📊 BARS':'🌌 MILKDROP GL')}
visModeBtn.addEventListener('click',switchVisMode);
loadMilkBtn.addEventListener('click',()=>{const inp=document.createElement('input');inp.type='file';inp.accept='.milk';inp.onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(!window.milkParser)window.milkParser=new window.MilkParser();await window.milkParser.loadFromFile(f);if(milkdropGL&&milkdropGL.supported){const src=window.milkParser.generateFragmentShader();if(milkdropGL.updateShader)milkdropGL.updateShader(src);showToast(`MILK: ${window.milkParser.name}`)}if(savedVisMode!=='milkdrop')switchVisMode()}catch(err){showToast('ERROR: '+err.message)}};inp.click()});
function updateMilkButton(){if(savedVisMode==='milkdrop')loadMilkBtn.classList.remove('hidden');else loadMilkBtn.classList.add('hidden')}
function renderEqUI(){eqPresets.innerHTML='';Object.keys(EQ_PRESETS).forEach(n=>{const b=document.createElement('button');b.className='preset-btn';b.textContent=n;b.addEventListener('click',()=>applyPreset(n));eqPresets.appendChild(b)});eqBands.innerHTML='';EQ_LABELS.forEach((l,i)=>{const b=document.createElement('div');b.className='eq-band';b.innerHTML=`<span class="val" id="eqVal${i}">0dB</span><input type="range" min="-12" max="12" value="0" step="1" data-index="${i}"><label>${l}</label>`;const s=b.querySelector('input');s.addEventListener('input',()=>{const v=parseInt(s.value);if(eqFilters[i]&&eqEnabled)eqFilters[i].gain.value=v;document.getElementById(`eqVal${i}`).textContent=formatDb(v);eqPresets.querySelectorAll('.preset-btn').forEach(x=>x.classList.remove('active'))});eqBands.appendChild(b)});if(savedEq&&Array.isArray(savedEq)){savedEq.forEach((v,i)=>{const s=eqBands.querySelector(`input[data-index="${i}"]`);if(s){s.value=v;document.getElementById(`eqVal${i}`).textContent=formatDb(v)}})}preampSlider.value=savedPreamp;preampVal.textContent=formatDb(savedPreamp);balanceSlider.value=savedBalance;balanceVal.textContent=formatBalance(savedBalance);updateEqPower()}
function applyPreset(n){const g=EQ_PRESETS[n];if(!g)return;initAudioContext();g.forEach((v,i)=>{if(eqFilters[i]&&eqEnabled)eqFilters[i].gain.value=v;const s=eqBands.querySelector(`input[data-index="${i}"]`);if(s)s.value=v;const el=document.getElementById(`eqVal${i}`);if(el)el.textContent=formatDb(v)});eqPresets.querySelectorAll('.preset-btn').forEach(b=>b.classList.toggle('active',b.textContent===n));localStorage.setItem('eq',JSON.stringify(g));savedEq=g;showToast(`EQ: ${n.toUpperCase()}`)}
eqToggleBtn.addEventListener('click',()=>{eqPanel.classList.toggle('hidden');if(!eqPanel.classList.contains('hidden')){initAudioContext();renderEqUI()}});
eqCloseBtn.addEventListener('click',()=>{eqPanel.classList.add('hidden');const v=[];eqBands.querySelectorAll('input').forEach(i=>v.push(parseInt(i.value)));if(v.length){localStorage.setItem('eq',JSON.stringify(v));savedEq=v}});
function updateMediaSession(t){if(!('mediaSession' in navigator))return;navigator.mediaSession.metadata=new MediaMetadata({title:t.name,artist:t.artist_name,album:t.album_name||'',artwork:[{src:t.image||'https://via.placeholder.com/300',sizes:'300x300',type:'image/jpeg'}]});navigator.mediaSession.setActionHandler('play',()=>{audio.play();isPlaying=true;playBtn.textContent='⏸'});navigator.mediaSession.setActionHandler('pause',()=>{audio.pause();isPlaying=false;playBtn.textContent='▶'});navigator.mediaSession.setActionHandler('previoustrack',()=>{if(!isRadio){const i=getPrevIndex();if(i>=0)playTrack(i)}});navigator.mediaSession.setActionHandler('nexttrack',()=>{if(!isRadio){const i=getNextIndex();if(i>=0)playTrack(i)}})}
searchBtn.addEventListener('click',()=>{const q=searchInput.value.trim();if(q)searchAllSources(q);else loadInitialTracks()});
searchInput.addEventListener('keypress',e=>{if(e.key==='Enter'){const q=searchInput.value.trim();if(q)searchAllSources(q);else loadInitialTracks()}});
async function loadInitialTracks(){tracksList.innerHTML='<div class="pl-loading">Loading...</div>';const t=await loadTracks('');if(t.length===0){tracksList.innerHTML='<div class="pl-loading">Nothing found</div>';return}tracks=t;currentPlaylistContext='discover';renderTrackCards(tracksList,tracks,'discover')}
if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(e=>{})})}
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;installBtn.classList.remove('hidden')});
installBtn.addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();const{outcome}=await deferredPrompt.userChoice;if(outcome==='accepted')installBtn.classList.add('hidden');deferredPrompt=null});
window.addEventListener('appinstalled',()=>installBtn.classList.add('hidden'));
syncBtn.addEventListener('click',()=>{syncModal.classList.remove('hidden');if(firebaseConfig)firebaseConfigInput.value=JSON.stringify(firebaseConfig,null,2);syncUserId.value=firebaseUserId;updateSyncUI()});
syncModalCloseBtn.addEventListener('click',()=>syncModal.classList.add('hidden'));
syncModal.addEventListener('click',e=>{if(e.target===syncModal)syncModal.classList.add('hidden')});
function updateSyncUI(){if(firebaseConfig&&firebaseDb){syncConnectedSection.style.display='block';syncStatus.textContent='✅ Connected: '+(firebaseConfig.projectId||'unknown');syncInfo.textContent=`Database: ${firebaseConfig.databaseURL}`}else syncConnectedSection.style.display='none'}
syncConnectBtn.addEventListener('click',()=>{try{const cfg=JSON.parse(firebaseConfigInput.value);if(!cfg.databaseURL)throw new Error('databaseURL required');firebaseConfig=cfg;firebaseDb=cfg.databaseURL.replace(/\/$/,'');localStorage.setItem('firebaseConfig',JSON.stringify(cfg));updateSyncUI();showToast('FIREBASE CONNECTED')}catch(err){showToast('ERROR: '+err.message)}});
syncDisconnectBtn.addEventListener('click',()=>{firebaseConfig=null;firebaseDb=null;localStorage.removeItem('firebaseConfig');updateSyncUI();showToast('DISCONNECTED')});
syncUserId.addEventListener('input',()=>{firebaseUserId=syncUserId.value.trim()||'default-user';localStorage.setItem('firebaseUserId',firebaseUserId)});
syncPushBtn.addEventListener('click',async()=>{if(!firebaseDb){showToast('NOT CONNECTED');return}if(!firebaseUserId){showToast('ENTER ID');return}const data={favorites,playlists,customSkins,customRadio,skin:savedSkin,volume:savedVolume,crossfade:savedCrossfade,visMode:savedVisMode,eq:savedEq,preamp:savedPreamp,balance:savedBalance,fxState,updatedAt:new Date().toISOString()};try{const r=await fetch(`${firebaseDb}/users/${encodeURIComponent(firebaseUserId)}.json`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw new Error('HTTP '+r.status);showToast('☁️ UPLOADED');syncInfo.textContent=`Last upload: ${new Date().toLocaleString()}`}catch(err){showToast('ERROR: '+err.message)}});
syncPullBtn.addEventListener('click',async()=>{if(!firebaseDb){showToast('NOT CONNECTED');return}if(!firebaseUserId){showToast('ENTER ID');return}try{const r=await fetch(`${firebaseDb}/users/${encodeURIComponent(firebaseUserId)}.json`);if(!r.ok)throw new Error('HTTP '+r.status);const data=await r.json();if(!data){showToast('NO DATA IN CLOUD');return}if(data.favorites)favorites=data.favorites;if(data.playlists)playlists=data.playlists;if(data.customSkins)customSkins=data.customSkins;if(data.customRadio)customRadio=data.customRadio;if(data.skin)savedSkin=data.skin;if(data.volume)savedVolume=data.volume;if(data.crossfade!==undefined)savedCrossfade=data.crossfade;if(data.visMode)savedVisMode=data.visMode;if(data.eq)savedEq=data.eq;if(data.preamp!==undefined)savedPreamp=data.preamp;if(data.balance!==undefined)savedBalance=data.balance;if(data.fxState)fxState=data.fxState;saveFavorites();savePlaylists();localStorage.setItem('customSkins',JSON.stringify(customSkins));saveCustomRadio();localStorage.setItem('skin',savedSkin);localStorage.setItem('volume',savedVolume);localStorage.setItem('crossfade',savedCrossfade);localStorage.setItem('visMode',savedVisMode);localStorage.setItem('eq',JSON.stringify(savedEq));localStorage.setItem('preamp',savedPreamp);localStorage.setItem('balance',savedBalance);saveFxState();showToast('📥 DOWNLOADED. RELOADING...');setTimeout(()=>location.reload(),1500)}catch(err){showToast('ERROR: '+err.message)}});
backupBtn.addEventListener('click',()=>backupModal.classList.remove('hidden'));
backupModalCloseBtn.addEventListener('click',()=>backupModal.classList.add('hidden'));
backupModal.addEventListener('click',e=>{if(e.target===backupModal)backupModal.classList.add('hidden')});
backupExportBtn.addEventListener('click',()=>{const backup={version:'omega-1.0',exportedAt:new Date().toISOString(),data:{favorites,playlists,customSkins,customRadio,skin:savedSkin,volume:savedVolume,crossfade:savedCrossfade,visMode:savedVisMode,eqEnabled:savedEqEnabled,eq:savedEq,preamp:savedPreamp,balance:savedBalance,fxState,firebaseUserId}};const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`retrobeat-backup-${Date.now()}.json`;a.click();URL.revokeObjectURL(url);showToast('BACKUP EXPORTED')});
backupImportBtn.addEventListener('click',()=>backupFileInput.click());
backupFileInput.addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{try{const b=JSON.parse(ev.target.result);if(!b.data)throw new Error('Invalid backup');const d=b.data;if(d.favorites)favorites=d.favorites;if(d.playlists)playlists=d.playlists;if(d.customSkins)customSkins=d.customSkins;if(d.customRadio)customRadio=d.customRadio;if(d.skin)savedSkin=d.skin;if(d.volume)savedVolume=d.volume;if(d.crossfade!==undefined)savedCrossfade=d.crossfade;if(d.visMode)savedVisMode=d.visMode;if(d.eqEnabled!==undefined){savedEqEnabled=d.eqEnabled;eqEnabled=d.eqEnabled}if(d.eq)savedEq=d.eq;if(d.preamp!==undefined)savedPreamp=d.preamp;if(d.balance!==undefined)savedBalance=d.balance;if(d.fxState)fxState=d.fxState;if(d.firebaseUserId)firebaseUserId=d.firebaseUserId;saveFavorites();savePlaylists();localStorage.setItem('customSkins',JSON.stringify(customSkins));saveCustomRadio();localStorage.setItem('skin',savedSkin);localStorage.setItem('volume',savedVolume);localStorage.setItem('crossfade',savedCrossfade);localStorage.setItem('visMode',savedVisMode);localStorage.setItem('eqEnabled',savedEqEnabled);localStorage.setItem('eq',JSON.stringify(savedEq));localStorage.setItem('preamp',savedPreamp);localStorage.setItem('balance',savedBalance);saveFxState();localStorage.setItem('firebaseUserId',firebaseUserId);showToast('BACKUP RESTORED! RELOADING...');setTimeout(()=>location.reload(),1500)}catch(err){showToast('ERROR: '+err.message)}};r.readAsText(f);e.target.value=''});
backupResetBtn.addEventListener('click',()=>{if(!confirm('Reset ALL data?'))return;if(!confirm('Are you sure?'))return;localStorage.clear();showToast('RESET. RELOADING...');setTimeout(()=>location.reload(),1000)});
volumeBar.value=savedVolume;
audio.volume=savedVolume/100;
crossfadeBar.value=savedCrossfade;
crossfadeVal.textContent=savedCrossfade+'s';
applySkin(savedSkin);
if(savedVisMode==='milkdrop'){visualizer.classList.add('hidden');milkdrop.classList.remove('hidden');visModeIndicator.textContent='MILKDROP GL'}
visCtx.fillStyle='#000';visCtx.fillRect(0,0,visualizer.width,visualizer.height);
visCtx.fillStyle='rgba(0,100,0,0.25)';for(let y=0;y<visualizer.height;y+=6)visCtx.fillRect(0,y,visualizer.width,1);
window.addEventListener('resize',()=>{if(milkdropGL&&milkdropGL.supported)milkdropGL.resize()});
loadInitialTracks();
renderFavorites();
renderPlaylists();
updateMilkButton();

const API="./data/warzone.json";const CREATORS="./data/creators.json";let feed={weapons:[]},creators=[],view="arsenal";const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl=u=>{try{const x=new URL(u,location.href);return ["https:","http:"].includes(x.protocol)?esc(x.href):"#"}catch{return "#"}};
const SLOT_PT={Optic:"Mira",Muzzle:"Bocal",Barrel:"Cano",Magazine:"Carregador",Stock:"Coronha",Ammunition:"Munição",Bolt:"Ferrolho",Underbarrel:"Acessório inferior","Rear Grip":"Empunhadura traseira",Laser:"Laser",Guard:"Guarda"};
const WORD_PT=[[/High Velocity/gi,"Alta Velocidade"],[/Round Drum Mag/gi,"Carregador de Tambor"],[/Round Mag/gi,"Carregador"],[/Drum Mag/gi,"Carregador de Tambor"],[/No Stock/gi,"Sem Coronha"],[/Stock/gi,"Coronha"],[/Barrel/gi,"Cano"],[/Grip/gi,"Empunhadura"],[/Underbarrel/gi,"Acessório Inferior"],[/Mono/gi,"Monolítico"],[/Comp/gi,"Compensador"],[/Choke/gi,"Choque"],[/Slug/gi,"Projétil Único"]];
const CLASS_PT={AR:"Fuzil de assalto",SMG:"Submetralhadora",SR:"Fuzil de precisão",LMG:"Metralhadora leve",MR:"Fuzil de atirador",BR:"Fuzil de batalha",SG:"Escopeta",Pistols:"Pistolas"};
const OPERATORS=[
 {name:"Price",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_price-5.webp"},
 {name:"Ghost",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_ghost-2.webp"},
 {name:"Soap",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_soap-3.webp"},
 {name:"Gaz",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_gaz-2.webp"},
 {name:"Chuy",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_chuy-2.webp"},
 {name:"Gromsko",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_gromsko-2.webp"},
 {name:"Gus",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_gus-2.webp"},
 {name:"Kleo",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_kleo-2.webp"},
 {name:"Luna",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_luna-2.webp"},
 {name:"Nova",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_nova-3.webp"},
 {name:"Reyes",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_reyes-2.webp"},
 {name:"Zimo",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_zimo-2.webp"},
 {name:"Aksel",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_aksel-2.webp"},
 {name:"Calisto",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_calisto-2.webp"},
 {name:"Conor",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_conor-2.webp"},
 {name:"Fender",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_fender-2.webp"},
 {name:"Horangi",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_horangi-2.webp"},
 {name:"Hutch",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_hutch-2.webp"},
 {name:"König",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_konig-2.webp"},
 {name:"Roze",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_roze-2.webp"},
 {name:"Stiletto",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_stiletto-2.webp"},
 {name:"Zero",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_zero-2.webp"},
 {name:"Oni",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_oni-2.webp"},
 {name:"Alejandro",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_Alejandro-Vargas-2.webp"},
 {name:"Valeria",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_Valeria.webp"},
 {name:"Zeus",faction:"KorTac",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_zeus.webp"},
 {name:"Ronin",faction:"SpecGru",image:"https://www.gamesatlas.com/images/jch-optimize/ng/images_cod-modern-warfare-2_operators_ronin.webp"}
];
const WEAPON_OPERATOR={
 "wz-55-striga":0,
 "kg-7-vulcan":1,
 "cronen-osprey":2,
 "iso-nightshade":3,
 "mosin-nagant":4,
 "vel-46":5,
 "m4":6,
 "han-86":7,
 "x-58-nyx":8,
 "cronen-squall":9,
 "csg-35":10,
 "ppsh-41":11,
 "astaroth-57":12,
 "kastov-762":13,
 "hyeon-burst":14,
 "finn-lmg":15,
 "50-gs":16,
 "rezi-12":17,
 "oden":18,
 "patriot-xmr":19,
 "krait-p68":20,
 "mar-9":21,
 "apoc-338":22,
 "warlord":23,
 "signal-50":24,
 "sang-9mm":25,
 "axion":26
};
// Operador por arma (determinístico pelo slug): a mesma arma mantém o mesmo
// personagem no Arsenal, no Modo Rush e nos Favoritos, mesmo ao buscar/filtrar.
// No Rush o slug ganha o sufixo --creator; o sufixo é ignorado aqui.
const operatorForWeapon=slug=>{const base=String(slug||"").split("--")[0];const i=WEAPON_OPERATOR[base];if(i!==undefined)return OPERATORS[i];let h=0;for(const c of base)h=(h*31+c.charCodeAt(0))>>>0;return OPERATORS[h%OPERATORS.length]};

const weaponUrl=w=>safeUrl(w.url||"https://metaradar.gg/"),imageUrl=w=>safeUrl(w.icons?.[0]||w.icons?.[1]||"");
const ptName=s=>WORD_PT.reduce((v,[re,pt])=>v.replace(re,pt),String(s||""));
const selectedBuild=(w,rush=false)=>rush&&w.rushBuild?w.rushBuild:w.build;
const attachments=(w,rush=false)=>(selectedBuild(w,rush)?.attachments||selectedBuild(w,rush)?.items||[]).map(x=>typeof x==="string"?{name:x}:x).filter(x=>x?.name);
const allWeapons=()=> (feed.weapons||[]).filter(w=>["S","A"].includes(w.tierLetter)).sort((a,b)=>(a.rank||999)-(b.rank||999));
const creatorKey=b=>String(b.creator||"criador").toLowerCase().replace(/[^a-z0-9]+/g,"")||"criador";
const creatorBuildData=b=>({label:b.label,attachments:b.attachments||[],shareCode:b.shareCode||null,sourceLabel:b.sourceLabel,sourceUrl:b.sourceUrl,updatedAt:b.updatedAt,creator:b.creator||null});
const creatorRushWeapons=()=>(creators||[]).filter(b=>b&&b.mode==="rush").map(b=>{const w=(feed.weapons||[]).find(x=>x.slug===b.slug);if(!w)return null;return {...w,slug:w.slug+"--"+creatorKey(b),rushBuild:creatorBuildData(b),rushScore:b.rushScore??null,rushReason:b.rushReason||null}}).filter(Boolean);
// Builds de criadores no Arsenal (mode "arsenal" em creators.json): a build do
// criador substitui a build do feed no card da arma (tier, rank, imagem e
// personagem do feed são mantidos). Se a arma não estiver no feed, ela entra
// como card próprio. Builds extras da mesma arma viram cards adicionais.
const creatorArsenalWeapons=()=>(creators||[]).filter(b=>b&&b.mode==="arsenal"&&b.slug).map(b=>{const data=creatorBuildData(b);const w=(feed.weapons||[]).find(x=>x.slug===b.slug);if(w)return {...w,slug:w.slug+"--"+creatorKey(b)+"-arsenal",build:data,creatorBuild:data};const name=b.name||String(b.slug).split("-").map(x=>x?x[0].toUpperCase()+x.slice(1):x).join(" ");return {slug:b.slug+"--"+creatorKey(b)+"-arsenal",name,class:b.class||"",tierLetter:b.tierLetter||"—",rank:b.rank??null,icons:b.icons||[],build:data,creatorBuild:data}});
const arsenalWeapons=()=>{const list=allWeapons();const extras=[];for(const cw of creatorArsenalWeapons()){const base=cw.slug.split("--")[0];const i=list.findIndex(w=>w.slug===base);if(i>=0&&!list[i].creatorBuild)list[i]=cw;else extras.push(cw)}return [...list,...extras].sort((a,b)=>(a.rank||999)-(b.rank||999))};
const rushWeapons=()=>[...allWeapons().filter(w=>w.rushBuild),...creatorRushWeapons()].sort((a,b)=>(b.rushScore||0)-(a.rushScore||0));
const findWeapon=slug=>arsenalWeapons().find(x=>x.slug===slug)||rushWeapons().find(x=>x.slug===slug);
const favorites=()=>{try{return JSON.parse(localStorage.getItem("javascod-favorites")||"[]")}catch{return []}};
function saveFavorites(a){localStorage.setItem("javascod-favorites",JSON.stringify(a));$("favCount").textContent=a.length}
function buildText(w,rush=false){return attachments(w,rush).map(x=>(SLOT_PT[x.slot]||x.slot||"Acessório")+": "+ptName(x.name)).join("\n")}
async function copyText(text,button){try{await navigator.clipboard.writeText(text);const old=button.textContent;button.textContent="Copiado ✓";setTimeout(()=>button.textContent=old,1800)}catch{button.textContent="Falha ao copiar"}}
function weaponCard(w,index=0,rush=false){const fav=favorites().includes(w.slug);const build=selectedBuild(w,rush);const items=attachments(w,rush);const operator=operatorForWeapon(w.slug);return '<article class="weapon-card"><div class="weapon-visual"><img class="operator-bg" src="'+safeUrl(operator.image)+'" alt="" aria-hidden="true" loading="lazy" onerror="this.remove()"><span class="operator-label">'+esc(operator.name)+' · '+esc(operator.faction)+'</span><span class="visual-label">'+(rush?'MODO RUSH / ':'ARSENAL / ')+esc(w.class||"WARZONE")+'</span><img class="weapon-art" src="'+imageUrl(w)+'" alt="Imagem da arma '+esc(w.name)+'" loading="lazy" onerror="this.onerror=null;this.src=this.dataset.fallback||this.src" data-fallback="'+safeUrl(w.icons?.[1]||"")+'"></div><div class="weapon-info"><div class="weapon-top"><h2 class="weapon-title">'+esc(w.name)+'</h2><button class="favorite-btn '+(fav?"is-favorite":"")+'" data-fav="'+esc(w.slug)+'" aria-label="Favoritar '+esc(w.name)+'">'+(fav?"★":"☆")+'</button></div><div class="weapon-tags"><span class="tier tier-'+esc(w.tierLetter.toLowerCase())+'">Tier '+esc(w.tierLetter)+'</span><span class="rank">#'+esc(w.rank??"—")+'</span><span class="weapon-class">'+esc(CLASS_PT[w.class]||w.class||"Outra")+'</span>'+(rush&&w.rushScore!=null?'<span class="rush-score">Índice Rush '+Number(w.rushScore||0).toFixed(1).replace(".",",")+'</span>':'')+'</div>'+(rush&&w.rushReason?'<p class="rush-reason">'+esc(w.rushReason)+'</p>':'')+'<p class="build-label">'+(rush?'<span class="rush-loadout-tag">⚡ Loadout Rush (Agressivo)</span><br>':'')+(build?.creator?'<span class="rush-loadout-tag">★ Build de '+esc(build.creator)+'</span><br>':'')+esc(build?.label==="Close range"?"Curta distância":build?.label==="Long range"?"Longa distância":build?.label==="Sniper"?"Precisão":String(build?.label||"Build recomendada").replace(/^Long range\b/,"Longa distância").replace(/^Close range\b/,"Curta distância"))+'</p><ul class="attachment-list">'+(items.length?items.map(x=>'<li><span>'+esc(SLOT_PT[x.slot]||x.slot||"Acessório")+'</span><b>'+esc(ptName(x.name))+'</b></li>').join(""):'<li>Build não informada pela fonte</li>')+'</ul>'+(build?.shareCode?'<p class="share-code">Código: '+esc(build.shareCode)+'</p>':'')+(build?.creator&&build?.sourceLabel?'<p class="source-note">'+esc(build.sourceLabel)+'</p>':'')+'<div class="card-actions"><button class="secondary-btn" data-copy-build="'+esc(w.slug)+'" data-build-mode="'+(rush?"rush":"arsenal")+'">Copiar acessórios</button><button class="detail-btn" data-details="'+esc(w.slug)+'" data-build-mode="'+(rush?"rush":"arsenal")+'">Ver ficha completa</button></div></div></article>'}
function bindCards(root){root.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{let a=favorites();a=a.includes(b.dataset.fav)?a.filter(x=>x!==b.dataset.fav):[...a,b.dataset.fav];saveFavorites(a);render()});root.querySelectorAll("[data-copy-build]").forEach(b=>b.onclick=()=>{const w=findWeapon(b.dataset.copyBuild);if(w)copyText(buildText(w,b.dataset.buildMode==="rush"),b)});root.querySelectorAll("[data-details]").forEach(b=>b.onclick=()=>showDetails(b.dataset.details,b.dataset.buildMode==="rush"))}
function showDetails(slug,rush=false){const w=findWeapon(slug);if(!w)return;const build=selectedBuild(w,rush);const items=attachments(w,rush);const sourceNote=(rush||build?.creator)&&build?.sourceLabel?'<p class="source-note">'+esc(build.sourceLabel)+'</p>':'';const sourceLink=build?.sourceUrl?'<a href="'+safeUrl(build.sourceUrl)+'" target="_blank" rel="noopener">Fonte da configuração ↗</a>':'';$("dialogContent").innerHTML='<div class="detail-hero"><img src="'+imageUrl(w)+'" alt="'+esc(w.name)+'"><div><p class="eyebrow">FICHA TÁTICA / WARZONE</p><h2>'+esc(w.name)+'</h2><span class="tier">Tier '+esc(w.tierLetter)+'</span><p>Posição no ranking: #'+esc(w.rank)+' · '+esc(CLASS_PT[w.class]||w.class||"")+'</p></div></div><h3>'+(rush?'⚡ Loadout Rush':build?.creator?'★ Build de '+esc(build.creator)+' — Arsenal':'Build Arsenal')+'</h3><ul class="attachment-list detail-list">'+items.map(x=>'<li><span>'+esc(SLOT_PT[x.slot]||x.slot||"Acessório")+'</span><b>'+esc(ptName(x.name))+'</b></li>').join("")+'</ul>'+(build?.shareCode?'<p class="share-code">Código: '+esc(build.shareCode)+'</p>':'')+'<div class="dialog-actions"><button class="secondary-btn" id="dialogCopy">Copiar acessórios</button>'+(build?.shareCode?'<button class="detail-btn" id="dialogCode">Copiar código</button>':'')+'</div>'+sourceNote+'<p class="source-note">Ranking técnico: MetaRadar. '+(rush?'A variante Rush é uma recomendação independente do JAVASCOD.':build?.creator?'Build do criador indicada acima, com fonte e data registradas; o ranking segue sendo do MetaRadar.':'Configuração original do arsenal.')+'</p>'+sourceLink;$("dialogCopy").onclick=()=>copyText(buildText(w,rush),$("dialogCopy"));if($("dialogCode"))$("dialogCode").onclick=()=>copyText(build.shareCode,$("dialogCode"));$("weaponDialog").showModal()}
function render(){const all=arsenalWeapons(),rush=rushWeapons(),q=$("search").value.trim().toLowerCase(),c=$("category").value;const list=(view==="rush"?rush:all).filter(w=>(w.name||"").toLowerCase().includes(q)&&(!c||w.class===c));$("rushBanner").hidden=view!=="rush";$("rushMethod").hidden=view!=="rush";$("weapons").innerHTML=list.length?list.map((w,i)=>weaponCard(w,i,view==="rush")).join(""):'<p class="muted">Nenhuma arma encontrada.</p>';bindCards($("weapons"));const rushSlugs=new Set(rush.map(w=>w.slug));const favPool=[...all,...rush.filter(w=>!all.some(x=>x.slug===w.slug))];const fav=favPool.filter(w=>favorites().includes(w.slug));$("favoritesList").innerHTML=fav.length?fav.map((w,i)=>weaponCard(w,i,rushSlugs.has(w.slug))).join(""):'<p class="muted">Você ainda não marcou armas favoritas. Toque na estrela de uma arma para salvá-la aqui.</p>';bindCards($("favoritesList"));$("favCount").textContent=favorites().length;renderHistory()}
function renderHistory(){const all=allWeapons();let old={};try{old=JSON.parse(localStorage.getItem("javascod-last-ranking")||"{}")}catch{}const changes=[];for(const w of all){if(old[w.slug]!==undefined&&old[w.slug]!==w.rank)changes.push({name:w.name,from:old[w.slug],to:w.rank,slug:w.slug})}const known=changes.map(x=>'<div class="history-row"><b>'+esc(x.name)+'</b><span>#'+x.from+' → #'+x.to+'</span></div>').join("");const patch=all.filter(w=>w.change).map(w=>'<div class="history-row"><b>'+esc(w.name)+'</b><span>'+esc(w.change)+'</span></div>').join("");$("historyList").innerHTML=(known||"")+(patch||"")||'<p class="muted">Este é o primeiro ranking salvo neste dispositivo. Quando o ranking mudar após uma atualização, as posições anteriores aparecerão aqui.</p>';localStorage.setItem("javascod-last-ranking",JSON.stringify(Object.fromEntries(all.map(w=>[w.slug,w.rank]))))}
function setView(next){view=next;for(const [id,section] of [["arsenal","rushView"],["rush","rushView"],["favorites","favoritesView"],["history","historyView"]])$(section).hidden=(id==="arsenal"||id==="rush")?!(view==="arsenal"||view==="rush"):id!==view;document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));render()}
async function load(){$("weapons").textContent=view==="rush"?"Atualizando Modo Rush…":"Atualizando arsenal…";try{const r=await fetch(API+"?v="+Date.now(),{cache:"no-store"});if(!r.ok)throw Error();feed=await r.json();try{const r2=await fetch(CREATORS+"?v="+Date.now(),{cache:"no-store"});if(r2.ok){const cj=await r2.json();creators=Array.isArray(cj.builds)?cj.builds:[]}}catch{creators=[]}const ws=allWeapons();$("count").textContent=ws.length+" armas no ranking";$("season").textContent=feed.season||"Temporada não informada";$("updated").textContent="Dados: "+(feed.updatedAt?new Date(feed.updatedAt).toLocaleString("pt-BR"):"data não informada");$("category").innerHTML='<option value="">Todas as categorias</option>'+[...new Set(ws.map(w=>w.class).filter(Boolean))].map(c=>'<option value="'+esc(c)+'">'+esc(CLASS_PT[c]||c)+'</option>').join("");render()}catch(e){$("weapons").textContent="Não foi possível carregar o ranking. Toque em Atualizar para tentar novamente."}}
["search","category"].forEach(id=>$(id).addEventListener("input",render));$("refresh").onclick=load;document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>setView(b.dataset.view));$("closeDialog").onclick=()=>$("weaponDialog").close();$("weaponDialog").addEventListener("click",e=>{if(e.target===$("weaponDialog"))$("weaponDialog").close()});load();if("serviceWorker"in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});
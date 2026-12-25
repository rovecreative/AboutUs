/* Rove Creative — perilaku bersama untuk semua halaman.
   Isi (nomor WhatsApp, video, paket, Academy, FAQ) diambil dari konten.js. */
{
const D={whatsapp:"6285111356135",whatsappTampil:"0851-1135-6135",pesanWhatsapp:"Halo Rove Creative! Saya mau diskusi proyek.",kota:"Jakarta"};
const R=Object.assign({},D,window.ROVE||{});
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const run=f=>{try{f()}catch(e){console.error("[Rove]",e)}};
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const txt=v=>String(v??"").trim();
const safe=u=>{u=txt(u);return /^(https?:\/\/|assets\/|\.\/)/i.test(u)?u:""};
const list=v=>Array.isArray(v)?v.filter(x=>x&&typeof x==="object"):[];
const ico=id=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const slug=v=>txt(v).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const WA=String(R.whatsapp||D.whatsapp).replace(/\D/g,"")||D.whatsapp;
const waUrl=m=>"https://wa.me/"+WA+"?text="+encodeURIComponent(txt(m)||txt(R.pesanWhatsapp)||D.pesanWhatsapp);
const bindWa=(root=document)=>$$("[data-wa]",root).forEach(a=>{a.href=waUrl(a.dataset.wa);a.target="_blank";a.rel="noopener"});
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* video links → in-page player */
function parseVideo(raw){
  const u=txt(raw);if(!u)return null;let m;
  if((m=u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i)))
    return {kind:"frame",src:"https://www.youtube-nocookie.com/embed/"+m[1]+"?autoplay=1&rel=0&playsinline=1",thumb:"https://i.ytimg.com/vi/"+m[1]+"/hqdefault.jpg",tall:/shorts\//i.test(u)};
  if((m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/i)))return {kind:"frame",src:"https://player.vimeo.com/video/"+m[1]+"?autoplay=1"};
  if((m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/i)))return {kind:"frame",src:"https://drive.google.com/file/d/"+m[1]+"/preview"};
  if((m=u.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reel|reels|tv)\/([\w-]+)/i)))return {kind:"frame",src:"https://www.instagram.com/p/"+m[1]+"/embed",tall:true};
  if((m=u.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/i)))return {kind:"frame",src:"https://www.tiktok.com/embed/v2/"+m[1],tall:true};
  const s=safe(u);if(!s)return null;
  if(/\.(mp4|webm|m4v|mov)(\?.*)?$/i.test(s))return {kind:"file",src:s};
  return {kind:"link",src:s};
}
const dlg=$("#player"),stage=$("#stage");
function openPlayer(p,v){
  if(!dlg||!stage){window.open(v.src,"_blank","noopener");return}
  stage.className="stage"+(v.tall?" tall":"");
  stage.innerHTML=v.kind==="file"
    ?`<video src="${esc(v.src)}" controls autoplay playsinline></video>`
    :`<iframe src="${esc(v.src)}" title="${esc(p.judul||"Video Rove Creative")}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  $("#pTitle").textContent=txt(p.judul)||"Video Rove Creative";
  $("#pCat").textContent=txt(p.kategori);
  $("#pDesc").textContent=txt(p.deskripsi);
  $("#pWa").href=waUrl(p.judul&&p.kategori!=="Showreel"?`Halo Rove Creative! Saya baru menonton “${txt(p.judul)}” di website dan ingin membuat video serupa.`:"");
  if(typeof dlg.showModal==="function")dlg.showModal();else dlg.setAttribute("open","");
}
run(()=>{
  if(!dlg)return;
  $("#pClose").addEventListener("click",()=>dlg.close());
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener("close",()=>{stage.innerHTML=""});
});

/* contact details */
run(()=>{
  $$("[data-phone]").forEach(e=>e.textContent=txt(R.whatsappTampil)||D.whatsappTampil);
  $$("[data-city]").forEach(e=>e.textContent=txt(R.kota)||D.kota);
  const note=txt(R.catatanTombol),n=$("#ctaNote");
  if(note&&n){n.textContent=note;n.hidden=false}
  const mail=txt(R.email),li=$("#fEmail");
  if(li&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){li.innerHTML=`<a href="mailto:${esc(mail)}">${esc(mail)}</a>`;li.hidden=false}
  const S=[["instagram","Instagram","ig"],["tiktok","TikTok","tt"],["youtube","YouTube","yt"]].filter(([k])=>safe(R[k]));
  $$("[data-soc]").forEach(box=>{
    box.innerHTML=S.map(([k,nm,i])=>box.dataset.soc==="pill"
      ?`<a class="btn btn-line" href="${esc(safe(R[k]))}" target="_blank" rel="noopener">${ico(i)}${nm}</a>`
      :`<a href="${esc(safe(R[k]))}" target="_blank" rel="noopener" aria-label="${nm} Rove Creative" title="${nm}">${ico(i)}</a>`).join("");
  });
  const more=$("#moreSoc");if(more&&S.length)more.hidden=false;
});

/* hero viewfinder timecode */
run(()=>{
  const tc=$("#tc");if(!tc||reduce)return;
  const t0=performance.now();let on=true;
  new IntersectionObserver(es=>{on=es[0].isIntersecting}).observe($("#screen"));
  const p2=x=>String(x).padStart(2,"0");
  const tick=()=>{if(on){const f=Math.floor((performance.now()-t0)*0.024),s=Math.floor(f/24);tc.textContent=`${p2(Math.floor(s/3600))}:${p2(Math.floor(s/60)%60)}:${p2(s%60)}:${p2(f%24)}`}requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
});

/* portfolio (home) */
run(()=>{
  const works=$("#works"),filters=$("#filters");if(!works||!filters)return;
  const P=list(R.portofolio).filter(p=>txt(p.judul));
  if(!P.length){$("#portofolio").hidden=true;$$('a[href$="#portofolio"]').forEach(a=>a.hidden=true);return}
  works.innerHTML=P.map((p,i)=>{
    const v=parseVideo(p.video),img=safe(p.gambar)||(v&&v.thumb)||"";
    const meta=[p.klien,p.tahun].map(txt).filter(Boolean).join(", ");
    const inner=`${img?`<img src="${esc(img)}" alt="" loading="lazy" decoding="async">`:""}${v?`<span class="play${v.kind==="link"?" go":""}" aria-hidden="true">${ico(v.kind==="link"?"go":"play")}</span>`:""}<span class="cap"><span class="cat">${esc(p.kategori)}</span><span class="ttl">${esc(p.judul)}</span>${meta?`<span class="meta">${esc(meta)}</span>`:""}</span>`;
    const el=!v?`<div class="work-in">${inner}</div>`
      :v.kind==="link"?`<a class="work-in" href="${esc(v.src)}" target="_blank" rel="noopener" aria-label="Buka video: ${esc(p.judul)}">${inner}</a>`
      :`<button class="work-in" type="button" data-i="${i}" aria-label="Putar video: ${esc(p.judul)}">${inner}</button>`;
    return `<article class="work${img?"":" noimg"}" data-cat="${esc(txt(p.kategori))}">${el}</article>`;
  }).join("");
  $$("img",works).forEach(im=>im.addEventListener("error",()=>{const w=im.closest(".work");im.remove();if(w)w.classList.add("noimg")},{once:true}));
  const cats=["Semua",...new Set(P.map(p=>txt(p.kategori)).filter(Boolean))];
  filters.innerHTML=cats.length>2?cats.map(c=>`<button class="chip" type="button" data-c="${esc(c)}" aria-pressed="false">${esc(c)}<span class="n">${c==="Semua"?P.length:P.filter(p=>txt(p.kategori)===c).length}</span></button>`).join(""):"";
  const apply=c=>{
    const cards=$$(".work",works),shown=cards.filter(w=>c==="Semua"||w.dataset.cat===c);
    cards.forEach(w=>{w.hidden=!shown.includes(w);w.classList.remove("feat")});
    if(shown.length===1||shown.length>=3)shown[0].classList.add("feat");
    $$(".chip",filters).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.c===c)));
  };
  filters.addEventListener("click",e=>{const b=e.target.closest(".chip");if(b)apply(b.dataset.c)});
  works.addEventListener("click",e=>{const b=e.target.closest("button.work-in");if(!b)return;const p=P[+b.dataset.i],v=parseVideo(p.video);if(v)openPlayer(p,v)});
  apply("Semua");
});

/* showreel */
run(()=>{
  const v=parseVideo(R.showreel);if(!v)return;
  const go=()=>{if(v.kind==="link")window.open(v.src,"_blank","noopener");else openPlayer({judul:"Showreel Rove Creative",kategori:"Showreel"},v)};
  ["#reelBtn","#reelBtn2"].forEach(s=>{const b=$(s);if(b){b.hidden=false;b.addEventListener("click",go)}});
});

/* clients, stats, testimonials (home) */
run(()=>{
  const K=list(R.klien).filter(k=>txt(k.nama)),kl=$("#clientList");
  if(kl&&K.length){kl.innerHTML=K.map(k=>{const l=safe(k.logo);return `<li>${l?`<img src="${esc(l)}" alt="${esc(k.nama)}" loading="lazy">`:`<span>${esc(k.nama)}</span>`}</li>`}).join("");$("#klien").hidden=false}
  const N=list(R.angka).filter(n=>txt(n.nilai)),st=$("#stats");
  if(st&&N.length){st.innerHTML=N.map(n=>`<div><b>${esc(n.nilai)}</b><span>${esc(n.label)}</span></div>`).join("");st.hidden=false}
  const T=list(R.testimoni).filter(t=>txt(t.kutipan)),q=$("#quotes");
  if(q&&T.length){q.innerHTML=T.map(t=>`<figure class="quote"><blockquote>“${esc(t.kutipan)}”</blockquote><figcaption><b>${esc(t.nama)}</b>${txt(t.peran)?`<span>${esc(t.peran)}</span>`:""}</figcaption></figure>`).join("");$("#testimoni").hidden=false}
});

/* inline videos (production / academy pages) */
run(()=>{
  const box=$("#vids");if(!box)return;
  const key=box.dataset.list,V=list(R[key]).map(x=>({x,v:parseVideo(x.video)})).filter(o=>o.v&&o.v.kind!=="link");
  if(!V.length)return;
  box.innerHTML=V.map(({x,v},i)=>{
    const poster=safe(x.gambar)||v.thumb||"";
    return `<figure class="vid${i===0?" feat":""}${v.tall?" tall":""}" data-i="${i}">
      <div class="vid-frame">${v.kind==="file"&&!poster
        ?`<video src="${esc(v.src)}#t=0.1" controls playsinline preload="metadata"></video>`
        :`<button class="vid-play" type="button" aria-label="Putar video ${esc(x.judul||"")}">${poster?`<img src="${esc(poster)}" alt="" loading="lazy">`:""}<span class="vid-btn">${ico("play")}</span></button>`}</div>
      ${txt(x.judul)||txt(x.deskripsi)?`<figcaption>${txt(x.judul)?`<b>${esc(x.judul)}</b>`:""}${txt(x.deskripsi)?`<span>${esc(x.deskripsi)}</span>`:""}</figcaption>`:""}
    </figure>`;
  }).join("");
  $$(".vid-play",box).forEach(b=>b.addEventListener("click",()=>{
    const fig=b.closest(".vid"),{x,v}=V[+fig.dataset.i];
    $$(".vid video",box).forEach(el=>el.pause());
    b.parentElement.innerHTML=v.kind==="file"
      ?`<video src="${esc(v.src)}" controls autoplay playsinline></video>`
      :`<iframe src="${esc(v.src)}" title="${esc(x.judul||"Video Rove Creative")}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  }));
  $$(".vid img",box).forEach(im=>im.addEventListener("error",()=>im.remove(),{once:true}));
  box.closest("section").hidden=false;
});

/* production packages */
run(()=>{
  const box=$("#pkgs");if(!box)return;
  const K=list(R.paket).filter(k=>txt(k.nama));if(!K.length)return;
  box.innerHTML=K.map(k=>{
    const pts=Array.isArray(k.poin)?k.poin.map(txt).filter(Boolean):[];
    const T=list(k.tarif).filter(t=>txt(t.jenis)&&txt(t.harga));
    const price=txt(k.harga)||T.map(t=>txt(t.jenis)+" "+txt(t.harga)).join(", ");
    const msg=`Halo Rove Creative! Saya tertarik dengan paket Production ${txt(k.nama)}${txt(k.ringkas)?` (${txt(k.ringkas).toLowerCase()})`:""}. Bisa info jadwal dan harganya?`;
    return `<article class="pkg${k.sorot?" hot":""}" id="paket-${esc(slug(k.nama))}">
      <p class="tier">Paket</p>
      <h3>${esc(k.nama)}</h3>
      ${txt(k.ringkas)?`<p class="sum">${esc(k.ringkas)}</p>`:""}
      ${txt(k.deskripsi)?`<p class="desc">${esc(k.deskripsi)}</p>`:""}
      ${pts.length?`<ul class="lens">${pts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
      ${T.length?`<dl class="tarif">${T.map(t=>`<div><dt>${esc(t.jenis)}</dt><dd>${esc(t.harga)}</dd></div>`).join("")}</dl>`:`<p class="cost">${price?`Mulai dari<b>${esc(price)}</b>`:"Harga menyesuaikan kebutuhan proyek"}</p>`}
      <a class="btn ${k.sorot?"btn-y":"btn-k"}" href="https://wa.me/${WA}" data-wa="${esc(msg)}" data-order="${esc("Paket "+txt(k.nama))}" data-harga="${esc(price)}" data-go="${esc(safe(k.bayar))}">${ico("wa")}${esc(txt(k.tombol)||"Pilih paket "+txt(k.nama))}</a>
    </article>`;
  }).join("");
});

/* Standard vs Premium table + reels editing packages (production page) */
run(()=>{
  const box=$("#cmp");if(!box)return;
  const B=list(R.bandingkan).filter(b=>txt(b.isi));if(!B.length)return;
  const cell=v=>v===true?'<span class="ck y"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.5L19 7.5"/></svg><span class="sr">Termasuk</span></span>':'<span class="ck n"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg><span class="sr">Tidak termasuk</span></span>';
  box.innerHTML=`<h3>Bandingkan Standard dan Premium</h3><table><thead><tr><th scope="col"><span class="sr">Isi paket</span></th><th scope="col">Standard</th><th scope="col">Premium</th></tr></thead><tbody>${B.map(b=>`<tr><th scope="row">${esc(b.isi)}${txt(b.ket)?`<small>${esc(b.ket)}</small>`:""}</th><td>${cell(b.standard)}</td><td>${cell(b.premium)}</td></tr>`).join("")}</tbody></table>${txt(R.catatanPaket)?`<p class="fine">${esc(R.catatanPaket)}</p>`:""}`;
  box.hidden=false;
});
run(()=>{
  const box=$("#reelsList");if(!box)return;
  const E=list(R.editingReels).filter(e=>txt(e.nama)&&txt(e.harga));if(!E.length)return;
  box.innerHTML=E.map(e=>`<article class="rl${e.sorot?" hot":""}"><h3>${esc(e.nama)}</h3><p class="rp">${esc(e.harga)}</p><p class="rd">${[txt(e.per),txt(e.hemat)].filter(Boolean).map(esc).join("<br>")||"Cocok untuk coba dulu"}</p><a class="btn btn-k" href="https://wa.me/${WA}" data-wa="${esc(`Halo Rove Creative! Saya mau pesan editing reels ${txt(e.nama)} (${txt(e.harga)}).`)}" data-order="${esc("Editing Reels "+txt(e.nama))}" data-harga="${esc(txt(e.harga))}" data-go="${esc(safe(e.bayar))}">${ico("wa")}Pesan ${esc(e.nama)}</a></article>`).join("");
  if(txt(R.catatanReels))$("#reelsNote").textContent=txt(R.catatanReels);
  $("#reels").hidden=false;
});

/* before/after editing compare (optional, production page) */
run(()=>{
  const g=$("#grade");if(!g)return;
  const b=safe(R.gradingSebelum),a=safe(R.gradingSesudah);if(!b||!a)return;
  $("#gBefore").src=b;$("#gAfter").src=a;g.hidden=false;
  const r=$("#gRange"),fig=$("#gFig");const set=()=>fig.style.setProperty("--p",r.value+"%");
  r.addEventListener("input",set);set();
});

/* academy page */
run(()=>{
  const box=$("#aca");if(!box)return;
  const A=list(R.academy).filter(a=>txt(a.judul));if(!A.length)return;
  box.innerHTML=A.map((a,i)=>{
    const img=safe(a.gambar),link=safe(a.link),label=esc(txt(a.tombol)||"Tanya lewat WhatsApp"),feat=i===0&&!img,cls=feat?"btn-k":"btn-y";
    const pts=Array.isArray(a.poin)?a.poin.map(txt).filter(Boolean):[];
    const price=txt(a.harga);
    const od=`data-order="${esc(txt(a.judul))}" data-harga="${esc(price)}" data-go="${esc(link)}"`;
    const btn=link?`<a class="btn ${cls}" href="${esc(link)}" target="_blank" rel="noopener"${a.langsung===true?"":" "+od}>${a.ikon==="komunitas"?ico("team"):""}${label}</a>`
      :`<a class="btn ${cls}" href="https://wa.me/${WA}" data-wa="${esc("Halo Rove Creative! Saya mau tanya soal "+txt(a.judul)+" di Rove Academy.")}" ${od}>${ico("wa")}${label}</a>`;
    return `<article class="aca-card${feat?" feat":""}" id="${esc(slug(a.judul))}">${img?`<img src="${esc(img)}" alt="" loading="lazy">`:""}<div class="aca-txt"><h3>${esc(a.judul)}</h3><p>${esc(a.deskripsi)}</p>${pts.length?`<ul class="lens">${pts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${price?`<p class="aca-price">Mulai dari <b>${esc(price)}</b></p>`:""}${btn}</div></article>`;
  }).join("");
  $$("#aca img").forEach(im=>im.addEventListener("error",()=>im.remove(),{once:true}));
});

/* order form → dapur (Google Sheets), then payment link or WhatsApp */
run(()=>{
  const api=txt(R.dapur),dlg=$("#order");
  if(!/^https:\/\/script\.google\.com\//.test(api)||!/(^|\.)rovecreative\.id$/.test(location.hostname)||!dlg||typeof dlg.showModal!=="function")return;
  const f=$("#oForm"),page=document.body.dataset.page||"";let cur=null;
  $$("[data-order]").forEach(b=>b.addEventListener("click",e=>{
    e.preventDefault();
    cur={produk:b.dataset.order,harga:b.dataset.harga||"",go:b.dataset.go||""};
    $("#oProd").textContent=cur.produk;
    $("#oGo").textContent=cur.go?"Lanjut ke pembayaran":"Lanjut ke WhatsApp";
    f.hidden=false;$("#oDone").hidden=true;$("#oErr").hidden=true;
    dlg.showModal();setTimeout(()=>$("#oNama").focus(),30);
  }));
  $("#oClose").addEventListener("click",()=>dlg.close());
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  f.addEventListener("submit",e=>{
    e.preventDefault();if(!cur)return;
    const nama=txt($("#oNama").value),wa=txt($("#oWa").value),email=txt($("#oEmail").value);
    if(!nama||wa.replace(/\D/g,"").length<9||!/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(email)){$("#oErr").hidden=false;return}
    const data={nama,wa,email,produk:cur.produk,harga:cur.harga,halaman:page,tujuan:cur.go?"Pembayaran":"WhatsApp",web:$("#oWeb").value};
    const body=JSON.stringify(data);
    try{if(!(navigator.sendBeacon&&navigator.sendBeacon(api,new Blob([body],{type:"text/plain"}))))throw 0}
    catch(_){fetch(api,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain"},body}).catch(()=>{})}
    const url=cur.go||waUrl(`Halo Rove Creative! Saya ${nama}, tertarik dengan ${cur.produk}. Bisa info jadwal dan harganya?`);
    window.open(url,"_blank","noopener");
    f.hidden=true;$("#oDone").hidden=false;f.reset();
  });
});

/* faq (home) */
run(()=>{
  const qa=$("#qa");if(!qa)return;
  const F=list(R.faq).filter(f=>txt(f.tanya));
  if(!F.length){$("#faq").hidden=true;$$('a[href$="#faq"]').forEach(a=>a.hidden=true);return}
  qa.innerHTML=F.map((f,i)=>`<details${i===0?" open":""}><summary>${esc(f.tanya)}<span class="pm" aria-hidden="true"></span></summary><p>${esc(f.jawab)}</p></details>`).join("");
});

/* brief → WhatsApp (home) */
run(()=>{
  const form=$("#brief");if(!form)return;
  const SV=["Production Standard","Production Premium","Academy"];
  $("#bSvc").innerHTML=SV.map((s,i)=>`<input type="checkbox" id="bs${i}" value="${esc(s)}"><label for="bs${i}">${esc(s)}</label>`).join("");
  const v=id=>txt($(id).value);
  const fmt=d=>{if(!d)return"";const x=new Date(d+"T00:00:00");return isNaN(x)?d:x.toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})};
  const brief=()=>{
    const sv=$$("#bSvc input:checked").map(i=>i.value);
    const L=["Halo Rove Creative! Saya mau diskusi proyek.","","*Nama:* "+(v("#bName")||"-")];
    if(v("#bBrand"))L.push("*Brand/usaha:* "+v("#bBrand"));
    L.push("*Layanan:* "+(sv.join(", ")||"-"));
    if(v("#bType"))L.push("*Jenis proyek:* "+v("#bType"));
    if(v("#bBudget"))L.push("*Perkiraan budget:* "+v("#bBudget"));
    if(v("#bDate"))L.push("*Target tanggal:* "+fmt(v("#bDate")));
    if(v("#bMsg"))L.push("","*Cerita proyek:*",v("#bMsg"));
    L.push("","(Dikirim dari website Rove Creative)");
    return L.join("\n");
  };
  const send=$("#bSend"),err=$("#bErr"),name=$("#bName");
  const refresh=()=>{send.href=waUrl(brief())};
  form.addEventListener("input",refresh);form.addEventListener("change",refresh);refresh();
  const check=()=>{
    if(!v("#bName")){err.textContent="Isi nama kamu dulu, ya.";name.setAttribute("aria-invalid","true");name.focus();return false}
    name.removeAttribute("aria-invalid");
    if(!$$("#bSvc input:checked").length){err.textContent="Pilih minimal satu layanan.";$("#bs0").focus();return false}
    err.textContent="";return true;
  };
  send.addEventListener("click",e=>{refresh();if(!check())e.preventDefault()});
  form.addEventListener("submit",e=>{e.preventDefault();if(check())send.click()});
  name.addEventListener("input",()=>{if(v("#bName"))name.removeAttribute("aria-invalid")});
});

/* nav menu + floating WhatsApp button */
run(()=>{
  const menu=$("#menu"),links=$("#links");
  if(menu&&links){
    menu.addEventListener("click",()=>{const o=links.classList.toggle("open");menu.setAttribute("aria-expanded",String(o));menu.setAttribute("aria-label",o?"Tutup menu":"Buka menu")});
    links.addEventListener("click",e=>{if(e.target.closest("a")){links.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Buka menu")}});
  }
  const fab=$("#fab");if(!fab)return;
  const seen=new Set();
  const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));fab.classList.toggle("away",seen.size>0)},{threshold:.15});
  $$("[data-hide-fab]").forEach(el=>io.observe(el));
});

/* structured data for search engines */
run(()=>{
  const S=["instagram","tiktok","youtube"].map(k=>safe(R[k])).filter(Boolean);
  const base="https://rovecreative.id/";
  const ld={"@context":"https://schema.org","@type":"ProfessionalService","name":"Rove Creative","description":"Production house dan studio kreatif di Jakarta: paket produksi video Standard dan Premium, serta Rove Academy (webinar, buku digital, dan komunitas).","url":base,"telephone":"+"+WA,"image":base+"assets/og.jpg","logo":base+"assets/logo.png","address":{"@type":"PostalAddress","addressLocality":txt(R.kota)||D.kota,"addressCountry":"ID"},"sameAs":S};
  const sc=document.createElement("script");sc.type="application/ld+json";sc.textContent=JSON.stringify(ld);document.head.appendChild(sc);
});

bindWa();
}

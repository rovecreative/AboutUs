/* Beranda versi uji coba: video, layanan, academy, dan harga diambil dari konten.js. */
(()=>{
const R=window.ROVE||{},$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const t=v=>String(v??"").trim(),esc=v=>t(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const L=v=>Array.isArray(v)?v.filter(x=>x&&typeof x==="object"):[];
const ico=i=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="#i-${i}"/></svg>`;
const cek='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.5L19 7.5"/></svg>';
const wa=m=>"https://wa.me/"+t(R.whatsapp).replace(/\D/g,"")+"?text="+encodeURIComponent(m);
const run=f=>{try{f()}catch(e){console.error("[Rove]",e)}};

/* video YouTube yang diputar di tempat */
const V=L(R.videoProduction).map(x=>{const m=t(x.video).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return m&&{id:m[1],judul:t(x.judul).replace(/\n/g," "),tall:/shorts\//.test(x.video),gambar:t(x.gambar)}}).filter(Boolean);
const btn=v=>`<button class="vb" type="button" data-v="${v.id}" aria-label="Putar video ${esc(v.judul)}"><img src="assets/beranda/${v.id}.webp" data-alt="${esc([v.gambar,`https://i.ytimg.com/vi/${v.id}/${v.tall?"oar2":"maxresdefault"}.jpg`,`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`].filter(Boolean).join("|"))}" alt="" loading="lazy"><i>${ico("play")}</i></button>`;
const main=V.find(v=>v.id==="vW5qn7Reoe8")||V.find(v=>!v.tall);
let last=null;
document.addEventListener("click",e=>{
  const b=e.target.closest(".vb");if(!b)return;
  const v=V.find(x=>x.id===b.dataset.v);last={box:b.parentElement,v};
  $$(".scr iframe,.rc iframe").forEach(f=>{const o=V.find(x=>x.id===f.dataset.v);if(o)f.outerHTML=btn(o)});
  b.outerHTML=`<iframe data-v="${v.id}" src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1" title="${esc(v.judul)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
});
/* halaman uji coba memblokir YouTube: beri tautan sebagai gantinya */
document.addEventListener("securitypolicyviolation",e=>{
  if(!/frame|child/.test(e.effectiveDirective)||!last)return;
  const {box,v}=last;last=null;
  box.innerHTML=`<div class="yt"><span>Video diputar langsung di website asli.</span><a class="btn btn-y" href="https://youtu.be/${v.id}" target="_blank" rel="noopener">Buka di YouTube</a></div>`;
});
document.addEventListener("error",e=>{const i=e.target,a=((i.dataset&&i.dataset.alt)||"").split("|").filter(Boolean);if(a.length){i.dataset.alt=a.slice(1).join("|");i.src=a[0]}},true);

run(()=>{$("#scr").innerHTML=btn(main)});
run(()=>{
  const r=$("#rail"),A=V.filter(v=>v!==main);if(!A.length){$("#karya").hidden=true;return}
  r.innerHTML=A.map(v=>`<div class="rc${v.tall?"":" w"}">${btn(v)}</div>`).join("");
  const a=$("#kiri"),b=$("#kanan"),go=d=>r.scrollBy({left:d*Math.max(300,r.clientWidth*.55),behavior:"smooth"});
  const set=()=>{a.disabled=r.scrollLeft<8;b.disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-8};
  a.onclick=()=>go(-1);b.onclick=()=>go(1);r.addEventListener("scroll",set,{passive:true});addEventListener("resize",set);set();
});

/* layanan */
run(()=>{
  const std=L((L(R.paket)[0]||{}).tarif),hrg=j=>t((std.find(x=>t(x.jenis).toLowerCase().startsWith(j))||{}).harga);
  const S=[
    {n:"Event",g:"assets/cine2.jpg",d:"Liputan acaramu selama satu hari, lalu kami edit jadi video yang siap dibagikan.",h:hrg("event"),l:"#harga"},
    {n:"Company Profile",g:"assets/edit.jpg",d:"Video untuk memperkenalkan usaha atau lembagamu ke calon klien.",h:hrg("company"),l:"#harga"},
    {n:"Documentary",g:"assets/beranda/vW5qn7Reoe8.webp",d:"Cerita nyata tentang orang, tempat, atau isu yang ingin kamu angkat.",h:hrg("documentary"),l:"#harga"},
    {n:"Editing Reels",g:"assets/beranda/reels.webp",d:"Kirim footage kamu, kami edit jadi video pendek lengkap dengan subtitle dan musik.",h:t((L(R.editingReels)[0]||{}).harga),l:"#harga"}
  ];
  const list=$("#exL"),view=$("#exV");
  const show=i=>{const s=S[i];
    view.innerHTML=`<img src="${s.g}" alt=""><div class="ex-t"><h3 class="an">${s.n}</h3><p>${s.d}</p><p class="fr">${s.h?`Mulai dari <b>${esc(s.h)}</b>`:""}</p><a class="btn btn-y" href="${s.l}">Lihat paketnya${ico("arrow")}</a></div>`;
    view.setAttribute("aria-labelledby","ex"+i);
    $$("button",list).forEach((b,k)=>{b.setAttribute("aria-selected",k===i);b.tabIndex=k===i?0:-1})};
  list.innerHTML=S.map((s,i)=>`<button type="button" role="tab" id="ex${i}" aria-controls="exV"><img src="${s.g}" alt="" loading="lazy"><span><span class="an">${s.n}</span>${s.h?`<small>Mulai ${esc(s.h)}</small>`:""}</span></button>`).join("");
  $$("button",list).forEach((b,i)=>{b.onclick=()=>show(i);b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const k=(i+d+S.length)%S.length;show(k);$("#ex"+k).focus()}});
  show(0);
});

/* academy */
run(()=>{
  $("#zig").innerHTML=L(R.academy).filter(a=>t(a.judul)).map(a=>{
    const k=t(a.link),m=`Halo Rove Creative! Saya mau tanya soal ${t(a.judul)} di Rove Academy.`;
    const od=a.langsung===true?"":` data-order="${esc(a.judul)}" data-harga="${esc(a.harga)}" data-go="${esc(k)}"`;
    return `<article class="zg"><img src="${esc(a.gambar)}" alt="" loading="lazy"><div><h3 class="an">${esc(a.judul)}</h3><p>${esc(a.deskripsi)}</p><a class="btn btn-y" href="${esc(k||wa(m))}" target="_blank" rel="noopener"${od}>${k?"":ico("wa")}${esc(a.tombol)}</a></div></article>`}).join("");
});

/* ucapan peserta webinar */
run(()=>{
  const A=(Array.isArray(R.testimoniWebinar)?R.testimoniWebinar:[]).map(t).filter(Boolean);if(!A.length)return;
  const box=$("#say2"),m=$("#mq"),n=Math.ceil(A.length/2);
  const li=(s,i)=>`<li class="${i%8===1?"y":i%8===5?"w":""}" style="--w:${Math.round(Math.min(560,Math.max(280,s.length*2.05+90)))}px">“${esc(s)}”</li>`;
  const row=(L,c)=>{const u=L.map(li).join("");return `<div class="mr ${c}"><ul>${u}</ul><ul aria-hidden="true">${u}</ul></div>`};
  m.innerHTML=row(A.slice(0,n),"a")+(A.length>3?row(A.slice(n),"b"):"");box.hidden=false;
  const set=()=>$$(".mr",m).forEach(r=>r.style.setProperty("--t",Math.round(r.scrollWidth/2/42)+"s"));set();addEventListener("resize",set);
  const b=$("#jeda");b.onclick=()=>{const d=m.classList.toggle("diam");b.setAttribute("aria-pressed",d);b.setAttribute("aria-label",d?"Jalankan lagi":"Hentikan gerakan")};
});

/* harga. Tombolnya membuka formulir pesanan (site.js) di rovecreative.id, atau WhatsApp. */
run(()=>{
  const B=L(R.bandingkan),li=x=>`<li>${cek}${esc(x)}</li>`;
  const isi=k=>B.filter(b=>b[k]===true||typeof b[k]==="string"&&t(b[k])).map(b=>b[k]===true?t(b.isi):t(b.isi)+" "+t(b[k]));
  const card=(n,h,mid,pts,b,hot)=>`<article class="pc${hot?" hot":""}"><h3 class="an">${esc(n)}</h3><p class="fr">Mulai dari <b>${esc(h)}</b></p>${mid}<ul class="ok">${pts.map(li).join("")}</ul>${b}</article>`;
  const P=L(R.paket).filter(p=>L(p.tarif).length),E=L(R.editingReels).filter(e=>t(e.nama)&&t(e.harga));
  const tbl=p=>`<dl>${p.tarif.map(x=>`<div><dt>${esc(x.jenis)}</dt><dd>${esc(x.harga)}</dd></div>`).join("")}</dl>`;
  const pes=p=>{const n=t(p.nama),hot=p.sorot===true;return `<a class="btn ${hot?"btn-k":"btn-y"}" href="${esc(wa(`Halo Rove Creative! Saya tertarik dengan paket Production ${n}. Bisa info jadwal dan harganya?`))}" target="_blank" rel="noopener" data-order="Paket ${esc(n)}" data-harga="${esc(p.harga)}" data-go="${esc(p.bayar)}">${ico("wa")}Pilih ${esc(n)}</a>`};
  const first=Math.max(0,E.findIndex(e=>e.sorot===true));
  $("#prc").innerHTML=P.map(p=>card(p.nama,p.tarif[0].harga,tbl(p),isi(t(p.nama).toLowerCase()),pes(p),p.sorot===true)).join("")
    +(E.length?card("Editing Reels",E[0].harga,`<fieldset class="pr" id="rls"><legend class="sr">Pilih jumlah video</legend>${E.map((e,i)=>`<label><input type="radio" name="reels" value="${i}"${i===first?" checked":""}><span>${esc(e.nama)}</span><b>${esc(e.harga)}</b></label>`).join("")}</fieldset>`,["Video sampai 60 detik","Subtitle dan musik","Revisi 1x per video"],`<a class="btn btn-y" id="rlsB" target="_blank" rel="noopener" data-order="Editing Reels">${ico("wa")}<span></span></a>`):"");
  if(E.length){const f=$("#rls"),b=$("#rlsB"),pick=()=>{const e=E[+$("input:checked",f).value],n=t(e.nama),h=t(e.harga);
    b.href=wa(`Halo Rove Creative! Saya mau pesan editing reels ${n} (${h}).`);Object.assign(b.dataset,{order:"Editing Reels "+n,harga:h,go:t(e.bayar)});$("span",b).textContent="Pesan "+n};f.addEventListener("change",pick);pick()}
  const c=$("#prcN");if(t(R.catatanPaket))c.textContent=t(R.catatanPaket);else c.hidden=true;
});
})();

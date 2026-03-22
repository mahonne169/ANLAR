// ANLAR Widget
// Parametre: sehir adi (ornek: dalaman)

const ABDUS = "https://prayertimes.api.abdus.dev/api/diyanet";
const APP = "https://hilarious-froyo-756b3d.netlify.app";

const IDS = {"istanbul":9541,"ankara":9902,"izmir":9560,"antalya":9556,"bursa":9335,"adana":9532,"konya":9664,"dalaman":9742,"mugla":9740,"trabzon":9785,"van":9930,"erzurum":9571,"kayseri":9623,"gaziantep":9590,"mersin":9689,"diyarbakir":9557,"samsun":9749,"malatya":9680};
const P = (args.widgetParameter||"istanbul").toLowerCase().trim();
const ID = IDS[P]||9541;
const SH = P.charAt(0).toUpperCase()+P.slice(1);

const C = {
  bg:new Color("#0a0a14"),
  ac:new Color("#c8a97e"),
  tx:new Color("#e8e0d5"),
  mu:new Color("#5a5a6a"),
  gn:new Color("#64dc82"),
  pu:new Color("#a080d0"),
  dm:new Color("#ffffff",0.06),
};

function hicri(d){
  const R=[{g:[2026,2,19],hy:1447,hm:9,hd:1},{g:[2026,3,20],hy:1447,hm:10,hd:1},{g:[2026,6,16],hy:1448,hm:1,hd:1}];
  const A=["Muharrem","Safer","Rebiulevvel","Rebiulahir","Cemaziyelevvel","Cemaziyelahir","Recep","Saban","Ramazan","Sevval","Zilkade","Zilhicce"];
  const G=[30,29,30,29,30,29,30,29,30,29,30,29];
  const ms=a=>new Date(a[0],a[1]-1,a[2]).getTime();
  const h=d.getTime();
  let r=R[0],rm=ms(R[0].g);
  for(const x of R){const m=ms(x.g);if(m<=h&&h-m<h-rm){r=x;rm=m;}}
  const f=Math.floor((h-rm)/86400000);
  let {hy,hm,hd}=r;
  for(let i=0;i<f;i++){hd++;if(hd>G[(hm-1)%12]){hd=1;hm++;}if(hm>12){hm=1;hy++;}}
  return {gun:hd,ay:hm,yil:hy,isim:A[hm-1]};
}

function evre(d){
  const t=(d.getTime()-new Date(2000,0,6).getTime())/86400000;
  const f=((t%29.53059)+29.53059)%29.53059;
  if(f<1.85)return "Yeni Ay";
  if(f<7.38)return "Buyuyen Hilal";
  if(f<9.22)return "Ilk Dordun";
  if(f<14.76)return "Dolunaya Yakin";
  if(f<16.61)return "Dolunay";
  if(f<22.15)return "Kuculen Ay";
  if(f<24)return "Son Dordun";
  return "Kuculen Hilal";
}

function donem(d){
  const ay=d.getMonth()+1,gun=d.getDate();
  if(ay===3&&gun>=9&&gun<=21)return "Mart Dokuzu";
  if(ay===3&&gun>=22)return "Kisin Vedasi";
  if((ay===5&&gun>=6)||(ay>5&&ay<11)||(ay===11&&gun<=7))return "Hizir Gunleri";
  return "Kasim Gunleri";
}

async function ezan(){
  try{
    const r=new Request(ABDUS+"/prayertimes?location_id="+ID);
    r.timeoutInterval=6;
    const d=await r.loadJSON();
    if(Array.isArray(d)&&d.length){
      const now=new Date();
      const k=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");
      const x=d.find(i=>i.date&&i.date.startsWith(k))||d[0];
      if(x)return [x.fajr,x.sun,x.dhuhr,x.asr,x.maghrib,x.isha];
    }
  }catch(e){}
  try{
    const r=new Request("https://api.aladhan.com/v1/timingsByCity?city=Istanbul&country=Turkey&method=13");
    r.timeoutInterval=6;
    const d=await r.loadJSON();
    const t=d&&d.data&&d.data.timings;
    if(t)return [t.Fajr,t.Sunrise,t.Dhuhr,t.Asr,t.Maghrib,t.Isha];
  }catch(e){}
  return null;
}

function sonraki(vs,now){
  const N=["Imsak","Gunes","Ogle","Ikindi","Aksam","Yatsi"];
  const s=now.getHours()*60+now.getMinutes();
  let en=null,ef=Infinity;
  vs.forEach((v,i)=>{if(!v)return;const p=v.split(":");const dk=parseInt(p[0])*60+parseInt(p[1]);let f=dk-s;if(f<0)f+=1440;if(f<ef){ef=f;en={n:N[i],v,f};}});
  return en;
}

const SOZLER=[
  ["Sabir, acinin panzehiridir.","Hz. Ali"],
  ["Her sey gecer; bu da gecer.","Hz. Suleyman"],
  ["Insanlari sevmek ibadettir.","Yunus Emre"],
  ["Bug?n iyi bir g?n yapmak senin elinde.","Marcus Aurelius"],
  ["Sukur, nimetin artmasina sebeptir.","Hz. Ali"],
  ["Kendini bil, huzuru bul.","Sokrates"],
  ["Az soyle, cok dusun.","Pythagoras"],
  ["Iyilik yap, denize at.","Turk Atas?z?"],
  ["Anin kiymetini bil.","Omar Hayyam"],
  ["Insan, dusundugu gibi olur.","Platon"],
  ["Her zorlukla birlikte bir kolaylik vardir.","Kuran, Insirah 5"],
  ["Allah, sabredenlerle beraberdir.","Bakara 2:153"],
  ["Tevekkul et, sonra adimini at.","Hz. Omer"],
  ["Gonlun zenginligi, en buyuk zenginliktir.","Hz. Muhammed"],
  ["Neyi seviyorsan onun gibi ol.","Mevlana"],
  ["Dusunceler evreni yonetir.","Platon"],
  ["Bilgelik, ne bilmedigini bilmektir.","Sokrates"],
  ["Dunya bir kopr?d?r; ?zerinde ev kurma.","Hz. Isa"],
  ["G?zel ahlak, ibadetin oz?d?r.","Hz. Muhammed"],
  ["Kalbini temiz tut; her sey oradan gelir.","Mevlana"],
];

function soz(d){return SOZLER[(d.getDate()+d.getMonth()*31)%SOZLER.length];}

function line(w){w.addSpacer(9);const l=w.addStack();l.backgroundColor=C.dm;l.size=new Size(0,1);w.addSpacer(9);}

async function run(){
  const now=new Date();
  const h=hicri(now);
  const ev=evre(now);
  const dn=donem(now);
  const sz=soz(now);
  const vs=await ezan();
  const sn=vs?sonraki(vs,now):null;

  const w=new ListWidget();
  w.backgroundColor=C.bg;
  w.setPadding(18,18,18,18);
  w.url=APP;

  // Baslik
  const r1=w.addStack();r1.layoutHorizontally();r1.centerAlignContent();
  const t1=r1.addText("ANLAR");t1.font=Font.boldSystemFont(11);t1.textColor=C.ac;
  r1.addSpacer();
  const t2=r1.addText(now.toLocaleDateString("tr-TR",{day:"numeric",month:"long"}));t2.font=Font.lightSystemFont(9);t2.textColor=C.mu;

  line(w);

  // Hicri
  const r2=w.addStack();r2.layoutHorizontally();r2.centerAlignContent();
  const t3=r2.addText("( ");t3.font=Font.lightSystemFont(16);t3.textColor=C.ac;
  const s2=r2.addStack();s2.layoutVertically();
  const t4=s2.addText(h.gun+" "+h.isim+" "+h.yil);t4.font=Font.boldSystemFont(15);t4.textColor=C.ac;
  const t5=s2.addText("Hicri Takvim");t5.font=Font.lightSystemFont(9);t5.textColor=C.mu;
  r2.addSpacer();
  const t6=r2.addText(ev);t6.font=Font.lightSystemFont(10);t6.textColor=C.mu;

  line(w);

  // Donem
  const t7=w.addText(dn);t7.font=Font.boldSystemFont(13);t7.textColor=C.pu;

  line(w);

  // Ezan
  if(sn){
    const r3=w.addStack();r3.layoutHorizontally();r3.centerAlignContent();
    const s3=r3.addStack();s3.layoutVertically();
    const t8=s3.addText(sn.n+"  "+sn.v);t8.font=Font.boldSystemFont(14);t8.textColor=C.tx;
    const t9=s3.addText(SH.toUpperCase());t9.font=Font.lightSystemFont(8);t9.textColor=C.mu;
    r3.addSpacer();
    const s4=r3.addStack();s4.layoutVertically();s4.centerAlignContent();
    const kh=Math.floor(sn.f/60),km=sn.f%60;
    const t10=s4.addText(kh>0?kh+"s "+km+"dk":km+" dk");t10.font=Font.boldSystemFont(13);t10.textColor=C.gn;
    const t11=s4.addText("kaldi");t11.font=Font.lightSystemFont(8);t11.textColor=C.mu;t11.centerAlignText();
  }

  line(w);

  // Soz
  const t12=w.addText("SOZ");t12.font=Font.lightSystemFont(8);t12.textColor=C.mu;
  w.addSpacer(6);
  const t13=w.addText(sz[0]);t13.font=Font.italicSystemFont(12);t13.textColor=C.tx;t13.lineLimit=3;
  w.addSpacer(5);
  const t14=w.addText("- "+sz[1]);t14.font=Font.lightSystemFont(9);t14.textColor=C.ac;
  w.addSpacer();

  return w;
}

const w=await run();
if(config.runsInWidget){Script.setWidget(w);}else{await w.presentLarge();}
Script.complete();

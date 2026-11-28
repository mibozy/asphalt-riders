/* =====================================================================
   ASPHALT RIDERS · Arayüz (app.js)
   Made By : İbrahim Boz
   ===================================================================== */
const AYLAR = ["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"];
const RENK = ["#ff7b80","#7fc8ff","#9ff0bd","#f2c46e","#d7a6ff","#ffb38a"];
const YETKI_ADLARI = { duyuru: "Duyuru, etkinlik ve anket", uye: "Üye başvurularını onaylama", sohbet: "Grubu açma/kapatma, susturma", aidat: "Aidat ödemesi işaretleme" };
const S = { user:null, durum:"yukleniyor", tab:"sohbet", loginMode:"giris", err:"", bilgi:"", members:[], duyurular:[], etkinlikler:[], anketler:[],
  aidat:{aktif:false,tutar:0,odemeler:{}}, chats:[], hikayeler:[], tepki:{}, chatOpen:null, draft:{}, secili:null, yanit:null,
  ekMenu:false, kayit:null, yeniSohbet:false, hv:null, yaziyor:{}, canliKonum:{}, mesgul:false, online:[], fotoUrl:{}, epostam:"",
  grupBilgi:false, hikayeMenu:false, fotoMenu:false, bahsHedef:null, oneri:[], gizli:new Set(), menu:null, duzenle:null,
  konumSec:null, sessiz:{}, sessizMenu:false, buyuk:null };
const EMOJI = [
  ["😀", "😀 😃 😄 😁 😆 😅 🤣 😂 🙂 🙃 🫠 😉 😊 😇 🥰 😍 🤩 😘 😗 ☺️ 😚 😙 🥲 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🫢 🫣 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 🫥 😏 😒 🙄 😬 🤥 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵 🤯 🤠 🥳 🥸 😎 🤓 🧐 😕 🫤 😟 🙁 ☹️ 😮 😯 😲 😳 🥺 🥹 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 👿 💀 ☠️ 💩 🤡 👹 👺 👻 👽 👾 🤖 😺 😸 😹 😻 😼 😽 🙀 😿 😾 🙈 🙉 🙊"],
  ["👋", "👋 🤚 🖐️ ✋ 🖖 🫱 🫲 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 🖕 👇 ☝️ 🫵 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 🫶 👐 🤲 🤝 🙏 ✍️ 💅 🤳 💪 🦾 🦵 🦶 👂 👃 🧠 🫀 👀 👁️ 👅 👄 🫦 👶 🧒 👦 👧 🧑 👱 👨 🧔 👩 🧓 👴 👵 🙍 🙎 🙅 🙆 💁 🙋 🧏 🙇 🤦 🤷 👮 🕵️ 💂 👷 🤴 👸 👳 🧕 🤵 👰 🤰 🎅 🤶 🦸 🦹 🧙 🧚 🧛 🧜 🧝 🧞 🧟 💆 💇 🚶 🧍 🧎 🏃 💃 🕺 👯 🧖 🧗 🏇 🏂 🏌️ 🏄 🚣 🏊 ⛹️ 🏋️ 🚴 🚵 🤸 🤼 🤽 🤾 🤹 🧘 👫 👬 👭 💏 💑 👪"],
  ["❤️", "❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 🩷 🩵 🩶 💔 ❤️‍🔥 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 💌 💋 💯 💢 💥 💫 💦 💨 🕳️ 💬 👁️‍🗨️ 🗨️ 🗯️ 💭 💤 🔥 ✨ ⭐ 🌟 ⚡ 🎉 🎊 ✅ ☑️ ✔️ ❌ ❎ ➕ ➖ ➗ ✖️ ♾️ ‼️ ⁉️ ❓ ❔ ❕ ❗ 〰️ ⚠️ 🚸 ⛔ 🚫 🔞 📵 🚭 ♻️ 🔰 🔱 ⚜️ 🆗 🆕 🆒 🆓 🆙 🔝 🔙 🔚 🔛 🔜 🔴 🟠 🟡 🟢 🔵 🟣 🟤 ⚫ ⚪ 🟥 🟧 🟨 🟩 🟦 🟪 🟫 ⬛ ⬜ 🔶 🔷 🔸 🔹 🔺 🔻 💠 🔘 🔲 🔳 ▶️ ⏸️ ⏹️ ⏺️ ⏭️ ⏮️ ⏩ ⏪ 🔀 🔁 🔂 ⬆️ ↗️ ➡️ ↘️ ⬇️ ↙️ ⬅️ ↖️ ↕️ ↔️ ↩️ ↪️ 🔃 🔄 🎵 🎶 ™️ ©️ ®️ #️⃣ *️⃣ 0️⃣ 1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟"],
  ["🏍️", "🏍️ 🛵 🛺 🚲 🛴 🛹 🚗 🚕 🚙 🏎️ 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🚌 🚎 🚏 🛣️ 🛤️ ⛽ 🛞 🚨 🚥 🚦 🛑 🚧 ⚓ 🛟 ⛵ 🚤 🛳️ ⛴️ 🚢 ✈️ 🛩️ 🛫 🛬 🪂 💺 🚁 🚟 🚠 🚡 🛰️ 🚀 🛸 🚂 🚆 🚇 🚊 🚉 🚝 🚄 🚅 🏁 🚩 🎌 🏴 🏳️ 🇹🇷 🗺️ 🧭 🏔️ ⛰️ 🌋 🗻 🏕️ 🏖️ 🏜️ 🏝️ 🏞️ 🏟️ 🏛️ 🏗️ 🏘️ 🏚️ 🏠 🏡 🏢 🏣 🏤 🏥 🏦 🏨 🏪 🏫 🏬 🏭 🏯 🏰 💒 🗼 🗽 ⛪ 🕌 🛕 🕍 ⛩️ 🕋 ⛲ ⛺ 🌁 🌃 🏙️ 🌄 🌅 🌆 🌇 🌉 🎠 🎡 🎢 💈 🎪 🌍 🌎 🌏 📍 📌"],
  ["🐶", "🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐻‍❄️ 🐨 🐯 🦁 🐮 🐷 🐽 🐸 🐵 🐔 🐧 🐦 🐤 🐣 🐥 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🪱 🐛 🦋 🐌 🐞 🐜 🪰 🪲 🪳 🦟 🦗 🕷️ 🕸️ 🦂 🐢 🐍 🦎 🦖 🦕 🐙 🦑 🦐 🦞 🦀 🐡 🐠 🐟 🐬 🐳 🐋 🦈 🐊 🐅 🐆 🦓 🦍 🦧 🐘 🦛 🦏 🐪 🐫 🦒 🦘 🦬 🐃 🐂 🐄 🐎 🐖 🐏 🐑 🦙 🐐 🦌 🐕 🐩 🦮 🐈 🐈‍⬛ 🪶 🐓 🦃 🦤 🦚 🦜 🦢 🦩 🕊️ 🐇 🦝 🦨 🦡 🦫 🦦 🦥 🐁 🐀 🐿️ 🦔 🐾 🐉 🐲 🌵 🎄 🌲 🌳 🌴 🪵 🌱 🌿 ☘️ 🍀 🎍 🪴 🎋 🍃 🍂 🍁 🍄 🐚 🪨 🌾 💐 🌷 🌹 🥀 🌺 🌸 🌼 🌻 🌞 🌝 🌛 🌜 🌚 🌕 🌖 🌗 🌘 🌑 🌒 🌓 🌔 🌙 🌎 🪐 💫 ⭐ 🌟 ✨ ⚡ ☄️ 💥 🔥 🌪️ 🌈 ☀️ 🌤️ ⛅ 🌥️ ☁️ 🌦️ 🌧️ ⛈️ 🌩️ 🌨️ ❄️ ☃️ ⛄ 🌬️ 💨 💧 💦 ☔ ☂️ 🌊 🌫️"],
  ["🍔", "🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🍆 🥑 🥦 🥬 🥒 🌶️ 🫑 🌽 🥕 🫒 🧄 🧅 🥔 🍠 🥐 🥯 🍞 🥖 🥨 🧀 🥚 🍳 🧈 🥞 🧇 🥓 🥩 🍗 🍖 🌭 🍔 🍟 🍕 🫓 🥪 🥙 🧆 🌮 🌯 🫔 🥗 🥘 🫕 🥫 🍝 🍜 🍲 🍛 🍣 🍱 🥟 🦪 🍤 🍙 🍚 🍘 🍥 🥠 🥮 🍢 🍡 🍧 🍨 🍦 🥧 🧁 🍰 🎂 🍮 🍭 🍬 🍫 🍿 🍩 🍪 🌰 🥜 🍯 🥛 🍼 🫖 ☕ 🍵 🧃 🥤 🧋 🍶 🍺 🍻 🥂 🍷 🥃 🍸 🍹 🧉 🍾 🧊 🥄 🍴 🍽️ 🥣 🥡 🥢 🧂"],
  ["⚽", "⚽ 🏀 🏈 ⚾ 🥎 🎾 🏐 🏉 🥏 🎱 🪀 🏓 🏸 🏒 🏑 🥍 🏏 🪃 🥅 ⛳ 🪁 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🛷 ⛸️ 🥌 🎿 ⛷️ 🏂 🪂 🏋️ 🤼 🤸 ⛹️ 🤺 🤾 🏌️ 🏇 🧘 🏄 🏊 🤽 🚣 🧗 🚵 🚴 🏆 🥇 🥈 🥉 🏅 🎖️ 🏵️ 🎗️ 🎫 🎟️ 🎪 🤹 🎭 🩰 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🪘 🎷 🎺 🪗 🎸 🪕 🎻 🎲 ♟️ 🎯 🎳 🎮 🎰 🧩 🎈 🎉 🎊 🎁 🎀 🪅 🪩 🎆 🎇 🧨 🎃 🎄 🎋 🎍 🎎 🎏 🎐 🎑 🧧"],
  ["💡", "⌚ 📱 📲 💻 ⌨️ 🖥️ 🖨️ 🖱️ 🖲️ 🕹️ 🗜️ 💽 💾 💿 📀 📼 📷 📸 📹 🎥 📽️ 🎞️ 📞 ☎️ 📟 📠 📺 📻 🎙️ 🎚️ 🎛️ 🧭 ⏱️ ⏲️ ⏰ 🕰️ ⌛ ⏳ 📡 🔋 🪫 🔌 💡 🔦 🕯️ 🧯 🛢️ 💸 💵 💴 💶 💷 🪙 💰 💳 💎 ⚖️ 🪜 🧰 🪛 🔧 🔨 ⚒️ 🛠️ ⛏️ 🪚 🔩 ⚙️ 🪤 🧱 ⛓️ 🧲 🔫 💣 🧨 🪓 🔪 🗡️ ⚔️ 🛡️ 🚬 ⚰️ 🪦 ⚱️ 🏺 🔮 📿 🧿 💈 ⚗️ 🔭 🔬 🕳️ 🩹 🩺 💊 💉 🩸 🧬 🦠 🧫 🧪 🌡️ 🧹 🪠 🧺 🧻 🚽 🚰 🚿 🛁 🧼 🪥 🪒 🧽 🪣 🧴 🛎️ 🔑 🗝️ 🚪 🪑 🛋️ 🛏️ 🧸 🪆 🖼️ 🪞 🪟 🛍️ 🛒 🎁 🎈 🎏 🎀 🪄 🪅 🎊 🎉 ✉️ 📩 📨 📧 💌 📥 📤 📦 🏷️ 📪 📫 📬 📭 📮 📯 📜 📃 📄 📑 🧾 📊 📈 📉 🗒️ 🗓️ 📆 📅 🗑️ 📇 🗃️ 🗳️ 🗄️ 📋 📁 📂 🗂️ 🗞️ 📰 📓 📔 📒 📕 📗 📘 📙 📚 📖 🔖 🧷 🔗 📎 🖇️ 📐 📏 🧮 📌 📍 ✂️ 🖊️ 🖋️ ✒️ 🖌️ 🖍️ 📝 ✏️ 🔍 🔎 🔏 🔐 🔒 🔓 🔔 🔕 📣 📢"]
].map(([k, l]) => [k, l.split(" ")]);
const KONUM_SURELER = { anlik: [[15,"15 dk"],[60,"1 saat"],[480,"8 saat"],[1440,"24 saat"],[0,"Süresiz"]], canli: [[15,"15 dk"],[60,"1 saat"],[480,"8 saat"]] };

const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ini = ad => String(ad||"?").split(" ").filter(Boolean).map(x => x[0]).slice(0,2).join("").toLocaleUpperCase("tr");
const trTarih = d => new Date(d + "T00:00").toLocaleDateString("tr-TR", { day:"numeric", month:"long", weekday:"long" });
const yonetici = () => S.user && (S.user.rol === "kurucu" || S.user.rol === "yardimci");
const yetki = y => S.user && (S.user.rol === "kurucu" || (S.user.rol === "yardimci" && !!(S.user.yetkiler || {})[y]));
const rolAd = { kurucu:"Kurucu", yardimci:"Yönetici", uye:"Üye" };
const now = () => Date.now();
const ms = t => new Date(t).getTime();
const saat = t => new Date(t).toLocaleTimeString("tr-TR", { hour:"2-digit", minute:"2-digit" });
const sure = s => Math.floor(s/60) + ":" + String(Math.floor(s%60)).padStart(2,"0");
const once = t => { const d = Math.floor((now()-ms(t))/6e4); return d<1 ? "şimdi" : d<60 ? d+" dk önce" : Math.floor(d/60)+" sa önce"; };
const bilinen = u => S.members.some(m => m.id === u);
const uye = id => S.members.find(m => m.id === id) || { ad:"Eski üye", id, username:"" };
const ayKey = (y, m) => y + "-" + String(m+1).padStart(2,"0");
const GRUP = AYAR.genelSohbet;

function toast(m) { const b = $("#toastBox"); b.innerHTML = `<div class="toast" role="status">${esc(m)}</div>`; clearTimeout(toast.t); toast.t = setTimeout(() => b.innerHTML = "", 2800); }
async function dene(f, basari) { try { await f(); if (basari) toast(basari); } catch (e) { toast("⚠️ " + (e.message || "Bir hata oldu")); console.error(e); } }

/* Profil fotoğrafı ya da baş harfler. online: yetkililere yeşil nokta */
function av(uid, sinif = "", halka = false) {
  const m = uye(uid), url = m.foto && S.fotoUrl[m.foto], nokta = yonetici() && S.online.includes(uid) ? `<i class="cevrim" aria-label="Çevrimiçi"></i>` : "";
  const ic = `<span class="av ${sinif}">${url ? `<img src="${url}" alt="">` : ini(m.ad)}${nokta}</span>`;
  if (!halka) return ic;
  const h = hikayeDurum(uid);
  return h ? `<span class="hkhalka ${h}" data-hk="${uid}" role="button" aria-label="${esc(m.ad)} hikayesi">${ic}</span>` : ic;
}
/* "yeni": görülmemiş hikaye var · "gorulmus": hepsi görülmüş · "": hikaye yok */
function hikayeDurum(uid) {
  const l = S.hikayeler.filter(h => h.uid === uid && now() - ms(h.ts) < 864e5); if (!l.length) return "";
  return uid !== S.user.id && l.some(h => !h.goren.includes(S.user.id)) ? "yeni" : uid === S.user.id ? "yeni" : "gorulmus";
}
const siraRol = { kurucu: 0, yardimci: 1, uye: 2 };
const uyeSirala = l => [...l].sort((a, b) => (siraRol[a.rol] - siraRol[b.rol]) || a.ad.localeCompare(b.ad, "tr"));

const IC = {
 sohbet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19l1.5-4A8 8 0 1 1 9 18.5z"/></svg>',
 duyuru:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/></svg>',
 etkinlik:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 uyeler:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 5.5 5"/></svg>',
 aidat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="6" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h4"/></svg>',
 profil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'
};

/* ======================= VERİ YÜKLEME ======================= */
async function yukleUyeler() {
  S.members = await API.profiller(); const ben = S.members.find(m => m.id === S.user.id); if (ben) S.user = ben;
  if (S.user.gizli && Canli) { S.sonBakis = undefined; bakisGuncelle(); }
  if (S.onlineHam) { const [l, bk] = S.onlineHam; S.online = l.filter(bilinen); S.bakis = Object.fromEntries(Object.entries(bk || {}).filter(([u]) => bilinen(u))); }
  const eksik = S.members.map(m => m.foto).filter(f => f && !S.fotoUrl[f]);
  if (eksik.length) try { Object.assign(S.fotoUrl, await API.fotoUrller(eksik)); } catch (_) {}
}
async function yukleDuyurular() { S.duyurular = await API.duyurular(); }
async function yukleEtkinlikler() { S.etkinlikler = (await API.etkinlikler()).map(e => ({ ...e, katilim: Object.fromEntries(e.katilim.map(k => [k.uid, k.durum])) })); }
async function yukleAnketler() { S.anketler = (await API.anketler()).map(a => ({ ...a, sec: a.secenekler.map((t, i) => ({ t, oy: a.oylar.filter(o => o.secenek === i).map(o => o.uid) })) })); }
async function yukleEpostalar() { if (S.user.rol !== "kurucu") return; S.epostalar = Object.fromEntries((await API.tumEpostalar()).map(x => [x.uid, x.eposta])); }
async function yukleAidat() { S.aidat = await API.aidat(); }
async function yukleHikayeler() {
  const eski = Object.fromEntries(S.hikayeler.map(h => [h.id, h.url]));
  S.hikayeler = (await API.hikayeler()).map(h => ({ id:h.id, uid:h.uid, yol:h.yol, ts:h.created_at, goren:h.hikaye_goren.map(g => g.uid), url: eski[h.id] }));
}
async function yukleTekGoren() { S.tekGoren = {}; (await API.tekGorenler()).forEach(t => (S.tekGoren[t.mesaj_id] ||= []).push(t.uid)); }
async function yukleTepkiler() { S.tepki = {}; (await API.tepkiler()).forEach(t => (S.tepki[t.mesaj_id] ||= {})[t.uid] = t.emoji); }
async function yukleSohbetler() {
  const eski = Object.fromEntries(S.chats.map(c => [c.id, c]));
  S.chats = (await API.sohbetler()).map(c => ({ id:c.id, tip:c.tip, ad:c.ad, aciklama:c.aciklama || "", kapali:!!c.kapali, uyeler:c.chat_uyeler.map(u => u.uid),
    okuma: Object.fromEntries(c.chat_uyeler.map(u => [u.uid, ms(u.son_okuma)])),
    temiz: ms(c.chat_uyeler.find(u => u.uid === S.user.id)?.temizlenme || 0) || 0, mesajlar: eski[c.id]?.mesajlar || [], tam: eski[c.id]?.tam || false, yuklendi: eski[c.id]?.yuklendi || false }));
}
async function yukleSonMesajlar() {
  const ham = sonHam || await API.sonMesajlar(); sonHam = null;
  for (const r of ham.reverse()) { const c = chatBul(r.chat_id); if (c && !c.mesajlar.some(m => m.id === r.id)) c.mesajlar.push(await mesajCoz(r)); }
  S.chats.forEach(c => c.mesajlar.sort((a, b) => a.id - b.id));
}
async function hepsiniYukle() {
  await Promise.allSettled([yukleUyeler(), yukleSonMesajlarHam(),API.sessizler().then(l => S.sessiz = Object.fromEntries(l.map(x => [x.chat_id, x.bitis ? ms(x.bitis) : Infinity]))),yukleDuyurular(), yukleEtkinlikler(), yukleAnketler(), yukleAidat(), yukleHikayeler(), yukleTepkiler(), yukleTekGoren(), yukleSohbetler(), API.epostam().then(e => S.epostam = e), API.gizlenenler().then(l => S.gizli = new Set(l)), yukleEpostalar()]).then(r => r.forEach(x => x.status === "rejected" && console.warn(x.reason)));
  await yukleSonMesajlar().catch(e => console.warn(e));
}
let sonHam = null;
async function yukleSonMesajlarHam() { sonHam = await API.sonMesajlar(); }

/* ======================= MESAJ ŞİFRELEME ======================= */
async function mesajCoz(r) {
  const sf = r.sifreli || {};
  const c = r.silindi ? null : sf.v === 0 ? { icerik: sf.d || {}, anahtar: null } : await (S.anahtarHazir || Promise.resolve()).then(() => Sifre.coz(sf, S.user.id)).catch(() => null);
  const m = { id:r.id, chat:r.chat_id, from:r.gonderen, ts:ms(r.created_at), reply:r.yanit, guncel:r.updated_at, bahs:r.bahsedilen || [],
    duzenlendi:!!r.duzenlendi, medyaSilindi:!!r.medya_silindi, silinme: r.silinme ? ms(r.silinme) : 0, herkes: !!r.herkes };
  if (r.silindi) return { ...m, silindi:true, bahs:[] };
  if (!c) return { ...m, okunamaz:true };
  Object.assign(m, c.icerik); m._anahtar = c.anahtar;
  if (m.medya && !m.tek && !m.medyaSilindi) medyaHazirla(m);
  return m;
}
const medyaCache = new Map();
async function medyaHazirla(m) {
  if (medyaCache.has(m.medya.yol)) { m.url = medyaCache.get(m.medya.yol); return; }
  try {
    const blob = await API.indir("medya", m.medya.yol);
    m.url = URL.createObjectURL(m.medya.acik ? new Blob([blob], { type: m.medya.tip }) : await Sifre.dosyaCoz(blob, m._anahtar, m.medya.iv, m.medya.tip));
    medyaCache.set(m.medya.yol, m.url); render();
  } catch (_) { m.medyaHata = true; render(); }
}
const paketle = icerik => ({ v: 0, d: icerik });   /* mesaj içeriği (şifresiz, sadece sohbet üyeleri okuyabilir) */

/* ======================= AYARLAR (cihazda hatırlanır) ======================= */
const AYAR_ANAHTAR = "ar-ayar";
function ayarOku() { try { return JSON.parse(localStorage.getItem(AYAR_ANAHTAR) || "{}"); } catch (_) { return {}; } }
function ayarYaz(k, v) { const a = ayarOku(); a[k] = v; try { localStorage.setItem(AYAR_ANAHTAR, JSON.stringify(a)); } catch (_) {} }
const TEMALAR = [["oto", "🌗", "Otomatik (telefona göre)"], ["acik", "☀️", "Açık tema"], ["koyu", "🌙", "Koyu tema"]];
function temaUygula() {
  const t = ayarOku().tema || "oto", h = document.documentElement;
  if (t === "oto") h.removeAttribute("data-tema"); else h.setAttribute("data-tema", t);
  const koyu = t === "koyu" || (t === "oto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", koyu ? "#0d0d0f" : "#f4f4f6");
}
const masaGenis = () => innerWidth >= 900;
const masaAktif = () => !!ayarOku().masaustu && masaGenis();
temaUygula();
S.tab = ["sohbet","duyuru","etkinlik","uyeler","aidat","profil"].includes(ayarOku().sekme) ? ayarOku().sekme : "sohbet";
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", temaUygula);
let sonGenis = masaGenis();
addEventListener("resize", () => { if (masaGenis() !== sonGenis) { sonGenis = masaGenis(); render(); } });
function ustDugmeler() {
  const t = ayarOku().tema || "oto", ti = TEMALAR.find(x => x[0] === t);
  return `<button class="icb ust" data-tema aria-label="Tema: ${ti[2]}" title="Tema: ${ti[2]}">${ti[1]}</button>${masaGenis()?`<button class="icb ust ${masaAktif()?"on":""}" data-masa aria-label="Masaüstü modu" title="Masaüstü modu">🖥️</button>`:""}`;
}
function asagiKaydir() { const el = masaAktif() && $(".masa-ana .msgs"); if (el) el.scrollTop = el.scrollHeight; else window.scrollTo(0, document.body.scrollHeight); }
const enAltta = () => { const el = masaAktif() && $(".masa-ana .msgs"); return el ? el.scrollTop + el.clientHeight >= el.scrollHeight - 120 : window.innerHeight + scrollY >= document.body.scrollHeight - 120; };

/* ======================= GÖRÜNÜM ======================= */
const odakGeri = id => { if (!id) return; const el = document.getElementById(id); if (!el || el.type === "file") return; el.focus({ preventScroll:true }); try { const n = el.value.length; el.setSelectionRange(n, n); } catch (_) {} };
function render() {
  sheetCiz(); bakisGuncelle();
  const a = $("#app"), act = document.activeElement && document.activeElement.id;
  if (S.durum === "yukleniyor") { a.innerHTML = `<div class="login wrap"><img class="logo" src="${LOGO}" alt="Asphalt Riders logosu"><div class="demo">Yükleniyor...</div></div>`; return; }
  if (S.durum === "giris") { a.innerHTML = loginView(); odakGeri(act); return; }
  if (S.durum === "yenisifre") { a.innerHTML = yeniSifreView(); odakGeri(act); return; }
  if (S.durum === "bekliyor") { a.innerHTML = bekleView(); return; }
  if (S.durum === "eposta") { a.innerHTML = `<div class="login wrap"><img class="logo" src="${LOGO}" alt="Asphalt Riders logosu"><h2 style="text-align:center">E-posta adresini ekle</h2>
   <div class="note">Devam etmek için e-posta adresin gerekli. Duyurular, etkinlikler ve şifre yenileme linki buraya gelir. Adresini sadece kurucu görebilir.</div>
   <form class="form" id="fEpostaZorunlu"><label>E-posta<input id="ez" name="email" type="email" autocomplete="email" autocapitalize="none" required></label>
   ${S.err?`<div class="err">${esc(S.err)}</div>`:""}<button class="btn pri">Kaydet ve devam et</button></form><button class="btn" id="cikis">Çıkış yap</button><div class="sign">Made By : İbrahim Boz</div></div>`; odakGeri(act); return; }
  if (S.durum === "hata") { a.innerHTML = `<div class="login wrap"><img class="logo" src="${LOGO}" alt="Asphalt Riders logosu"><div class="card"><b>Yüklenirken bir sorun oldu</b><div class="meta">${esc(S.err)}</div></div><button class="btn pri" data-yenile>Tekrar dene</button><button class="btn" id="cikis">Çıkış yap</button><div class="sign">Made By : İbrahim Boz</div></div>`; return; }
  if (masaAktif()) return masaRender(a, act);
  document.body.classList.remove("masa");
  if (S.uyeDetay && !S.chatOpen && S.tab === "uyeler") { a.innerHTML = uyeDetayView(); odakGeri(act); return; }
  if (S.chatOpen && S.grupBilgi) { a.innerHTML = grupBilgiView(); odakGeri(act); return; }
  if (S.chatOpen) { a.innerHTML = chatView(); odakGeri(act); if (S.scrollBottom) { S.scrollBottom = false; requestAnimationFrame(asagiKaydir); } return; }
  const okToplam = benimChatler().reduce((n, c) => n + okunmamis(c), 0), bekleyen = S.members.filter(m => !m.onay).length;
  a.innerHTML = `
  <header class="top wrap"><img src="${LOGO}" alt="Asphalt Riders logosu"><div class="brand">ASPHALT<br><span>RIDERS</span></div>
   <div class="who"><b>${esc(S.user.ad)}</b>${rolAd[S.user.rol]} · <span class="onl">🟢 ${S.online.length} çevrimiçi</span></div>${ustDugmeler()}</header>
  <main class="wrap">${({ sohbet:sohbetView, duyuru:duyuruView, etkinlik:etkinlikView, uyeler:uyelerView, aidat:aidatView, profil:profilView })[S.tab]()}
   <div class="sign">Made By : İbrahim Boz</div></main>
  <nav class="tabs" aria-label="Bölümler"><div class="in">
   ${sekmeler()}
  </div></nav>`;
  odakGeri(act);
}
function sekmeler() {
  const okToplam = benimChatler().reduce((n, c) => n + okunmamis(c), 0), bekleyen = S.members.filter(m => !m.onay).length;
  return [["sohbet","Sohbet"],["duyuru","Duyuru"],["etkinlik","Etkinlik"],["uyeler","Üyeler"],["aidat","Aidat"],["profil","Profil"]].map(([k, l]) =>
     `<button class="tab ${S.tab===k?"on":""}" data-tab="${k}" title="${l}">${IC[k]}<span>${l}</span>${k==="uyeler"&&yetki("uye")&&bekleyen?`<span class="badge">${bekleyen}</span>`:""}${k==="sohbet"&&okToplam?`<span class="badge">${okToplam}</span>`:""}</button>`).join("");
}
/* Masaüstü: WhatsApp Web gibi; solda menü + sohbet listesi, sağda açık sohbet veya seçili bölüm */
function masaRender(a, act) {
  document.body.classList.add("masa");
  const kay = {}; a.querySelectorAll("[data-kaydir]").forEach(el => kay[el.dataset.kaydir] = el.scrollTop);
  const icerik = { sohbet: null, duyuru: duyuruView, etkinlik: etkinlikView, uyeler: uyelerView, aidat: aidatView, profil: profilView };
  let sag;
  if (S.chatOpen) sag = S.grupBilgi ? grupBilgiView() : chatView();
  else if (S.tab === "uyeler" && S.uyeDetay) sag = uyeDetayView();
  else if (S.tab !== "sohbet") sag = `<main class="wrap masa-icerik" data-kaydir="ic-${S.tab}">${icerik[S.tab]()}<div class="sign">Made By : İbrahim Boz</div></main>`;
  else sag = `<div class="masa-bos"><img src="${LOGO}" alt=""><b>ASPHALT RIDERS</b><span>Soldan bir sohbet seç</span><small>Made By : İbrahim Boz</small></div>`;
  a.innerHTML = `<div class="masa-izgara">
   <nav class="masa-nav" aria-label="Bölümler"><img src="${LOGO}" alt="Asphalt Riders">${sekmeler()}<span class="grow"></span>${ustDugmeler()}</nav>
   <section class="masa-liste"><header class="top wrap"><div class="brand">ASPHALT<br><span>RIDERS</span></div>
     <div class="who"><b>${esc(S.user.ad)}</b>${rolAd[S.user.rol]} · <span class="onl">🟢 ${S.online.length}</span></div></header>
     <div class="wrap masa-liste-ic" data-kaydir="liste">${sohbetView()}</div></section>
   <section class="masa-ana">${sag}</section></div>`;
  a.querySelectorAll("[data-kaydir]").forEach(el => { if (kay[el.dataset.kaydir] != null) el.scrollTop = kay[el.dataset.kaydir]; });
  const msgs = a.querySelector(".masa-ana .msgs");
  if (msgs) { if (S.scrollBottom || kay.mesaj == null) { S.scrollBottom = false; msgs.scrollTop = msgs.scrollHeight; } }
  odakGeri(act);
}

function loginView() {
  const m = S.loginMode, hata = S.err ? `<div class="err">${esc(S.err)}</div>` : "", bilgi = S.bilgi ? `<div class="note">${esc(S.bilgi)}</div>` : "";
  let govde;
  if (m === "giris") govde = `<form class="form" id="fGiris">
     <label>Kullanıcı adı veya e-posta<input id="lu" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required></label>
     <label>Şifre<input id="lp" name="password" type="password" autocomplete="current-password" required></label>
     ${hata}${bilgi}<button class="btn pri" ${S.mesgul?"disabled":""}>${S.mesgul?"Giriş yapılıyor...":"Giriş yap"}</button></form>
     <button class="linkbtn" data-mode="unuttum">Şifremi unuttum</button>`;
  else if (m === "unuttum") govde = `<form class="form" id="fUnuttum">
     <div class="note">Kullanıcı adını veya kayıtlı e-postanı yaz. E-postana şifre yenileme linki gönderelim.</div>
     <label>Kullanıcı adı veya e-posta<input id="uk" name="username" autocomplete="username" autocapitalize="none" required></label>
     ${hata}${bilgi}<button class="btn pri" ${S.mesgul?"disabled":""}>${S.mesgul?"Gönderiliyor...":"Yenileme linki gönder"}</button></form>
     <button class="linkbtn" data-mode="giris">← Girişe dön</button>`;
  else govde = `<form class="form" id="fBasvuru">
     <label>Ad soyad<input id="bad" name="name" autocomplete="name" required></label>
     <label>E-posta<input id="be" name="email" type="email" autocapitalize="none" autocomplete="email" required></label>
     <label>Telefon<input id="bt" name="tel" type="tel" inputmode="tel" autocomplete="tel" required></label>
     <label>Motosiklet<input id="bm" autocomplete="off" placeholder="Örn. Yamaha MT-07" required></label>
     <label>Plaka<input id="bpl" autocomplete="off" placeholder="06 ABC 123" required></label>
     <label>Kullanıcı adı <small class="meta">(girişte bunu kullanacaksın)</small><input id="bu" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" pattern="[a-z0-9._]{3,20}" title="3-20 karakter: küçük harf, rakam, nokta, alt çizgi" required></label>
     <label>Şifre<input id="bp" name="new-password" type="password" minlength="6" autocomplete="new-password" required></label>
     ${hata}<button class="btn pri" ${S.mesgul?"disabled":""}>${S.mesgul?"Gönderiliyor...":"Başvuruyu gönder"}</button></form>
     <div class="demo">Başvurun yönetici onayından sonra aktif olur.</div>`;
  return `<div class="login wrap">
   <img class="logo" src="${LOGO}" alt="Asphalt Riders logosu">
   ${m !== "unuttum" ? `<div class="seg" role="tablist"><button class="${m==="giris"?"on":""}" data-mode="giris">Giriş yap</button><button class="${m==="basvuru"?"on":""}" data-mode="basvuru">Üyelik başvurusu</button></div>` : `<h2 style="text-align:center">Şifremi unuttum</h2>`}
   ${govde}<div class="sign">Made By : İbrahim Boz</div></div>`;
}
function yeniSifreView() {
  return `<div class="login wrap"><img class="logo" src="${LOGO}" alt="Asphalt Riders logosu"><h2 style="text-align:center">Yeni şifre belirle</h2>
   <form class="form" id="fYeniSifre"><label>Yeni şifre<input id="ns" type="password" minlength="6" autocomplete="new-password" required></label>
   <label>Yeni şifre (tekrar)<input id="ns2" type="password" minlength="6" autocomplete="new-password" required></label>
   ${S.err?`<div class="err">${esc(S.err)}</div>`:""}<button class="btn pri">Şifreyi kaydet</button></form><div class="sign">Made By : İbrahim Boz</div></div>`;
}
function bekleView() {
  return `<div class="login wrap"><img class="logo" src="${LOGO}" alt="Asphalt Riders logosu">
   <div class="card"><span class="chip warn" style="align-self:flex-start">Onay bekleniyor</span>
   <div>Merhaba <b>${esc(S.user.ad)}</b>, başvurun alındı. Bir yönetici onayladığında uygulama otomatik açılacak.</div></div>
   <button class="btn" data-yenile>Durumu kontrol et</button><button class="btn" id="cikis">Çıkış yap</button>
   <div class="sign">Made By : İbrahim Boz</div></div>`;
}

/* ---------- Duyurular ---------- */
function duyuruView() {
  const list = [...S.duyurular].sort((a, b) => (b.pin - a.pin) || ms(b.created_at) - ms(a.created_at));
  return `<h2>Duyurular</h2>
  ${yetki("duyuru")?`<form class="card form" id="fDuyuru"><b>Yeni duyuru</b>
    <input id="db" placeholder="Başlık" required><textarea id="dm" placeholder="Duyuru metni" required></textarea>
    <div class="row"><label class="row" style="flex-direction:row;gap:6px"><input type="checkbox" id="dp" style="width:auto"> Sabitle</label><span class="grow"></span><button class="btn pri sm">Yayınla + bildirim gönder</button></div>
    <div class="meta">Tüm üyelere telefon bildirimi ve e-posta gider.</div></form>`:""}
  ${list.length ? (yetki("duyuru")?`<div class="sub">Silmek için duyuruyu basılı tut.</div>`:"") : `<div class="note">Henüz duyuru yok.</div>`}
  ${list.map(d => `<article class="card ${d.pin?"pin":""}" ${yetki("duyuru")?`data-uzun="duyuru:${d.id}"`:""}>
    <div class="meta">${d.pin?'<span class="chip red">Sabit</span>':""}<span>${trTarih(d.created_at.slice(0,10))}</span><span>· ${esc(uye(d.yazan).ad)}</span></div>
    <div class="ttl">${esc(d.baslik)}</div><div style="white-space:pre-wrap">${esc(d.metin)}</div>
</article>`).join("")}`;
}

/* ---------- Etkinlikler + Anketler ---------- */
function etkinlikView() {
  const uid = S.user.id;
  return anketView() + `<h2>Etkinlikler</h2><div class="sub">Gelip gelmeyeceğini işaretle, kimlerin geldiğini gör.</div>
  ${yetki("duyuru")?`<form class="card form" id="fEtk"><b>Yeni etkinlik</b>
    <input id="eb" placeholder="Etkinlik adı" required>
    <div class="row"><input id="et" type="date" required style="flex:1 1 140px"><input id="es" type="time" value="10:00" required style="flex:1 1 100px"></div>
    <input id="ey" placeholder="Buluşma yeri" required><input id="er" placeholder="Rota (isteğe bağlı)"><input id="eh" type="url" placeholder="Harita linki (isteğe bağlı)">
    <div class="row"><span class="grow"></span><button class="btn pri sm">Oluştur + bildirim gönder</button></div></form>`:""}
  ${S.etkinlikler.length ? (yetki("duyuru")?`<div class="sub">Silmek için etkinliği basılı tut.</div>`:"") : `<div class="note">Yaklaşan etkinlik yok.</div>`}
  ${S.etkinlikler.map(e => {
    const gel = S.members.filter(m => e.katilim[m.id] === "evet"), ben = e.katilim[uid];
    return `<article class="card" ${yetki("duyuru")?`data-uzun="etkinlik:${e.id}"`:""}>
     <div class="meta"><span class="chip">${trTarih(e.tarih)}</span><span class="chip">${esc(e.saat)}</span></div>
     <div class="ttl">${esc(e.baslik)}</div>
     <div class="meta" style="font-size:13px;color:var(--fg)">📍 ${esc(e.yer)}${/^https?:\/\//.test(e.harita)?` · <a href="${esc(e.harita)}" target="_blank" rel="noopener" style="color:#ff7b80">Haritada aç</a>`:""}</div>
     ${e.rota?`<div class="meta">Rota: ${esc(e.rota)}</div>`:""}
     <div class="rsvp"><button class="btn sm ${ben==="evet"?"on-yes":""}" data-rsvp="${e.id}:evet">Geliyorum</button><button class="btn sm ${ben==="hayir"?"on-no":""}" data-rsvp="${e.id}:hayir">Gelmiyorum</button></div>
     <div class="meta"><b style="color:var(--fg)">${gel.length} kişi geliyor</b></div>
     <div class="avatars">${gel.map(m => av(m.id)).join("")}</div>
</article>`; }).join("")}`;
}
function anketView() {
  const me = S.user.id;
  return `<h2>Buluşma anketleri</h2><div class="sub">${yetki("duyuru")?"Açtığın anket tüm üyelere bildirim olarak gider.":"Anketleri yöneticiler açar, sen oyunu ver."}</div>
  ${yetki("duyuru")?`<form class="card form" id="fAnket"><b>Yeni anket</b>
    <input id="as" placeholder="Soru (örn. Pazar sürüşü nereye?)" required>
    <input id="ao0" placeholder="Seçenek 1" required><input id="ao1" placeholder="Seçenek 2" required>
    <input id="ao2" placeholder="Seçenek 3 (isteğe bağlı)"><input id="ao3" placeholder="Seçenek 4 (isteğe bağlı)">
    <div class="row"><label class="row" style="flex-direction:row;gap:6px"><input type="checkbox" id="ac" style="width:auto"> Birden fazla seçilebilir</label><span class="grow"></span>
    <select id="asr" style="width:auto" aria-label="Anket süresi"><option value="24">24 saat</option><option value="48">2 gün</option><option value="168">1 hafta</option></select></div>
    <div class="row"><span class="grow"></span><button class="btn pri sm">Anketi aç + bildirim gönder</button></div></form>`:""}
  ${S.anketler.length ? "" : `<div class="note">Açık anket yok.</div>`}
  ${S.anketler.map(a => { const kapali = now() > ms(a.bitis), kisi = new Set(a.sec.flatMap(s => s.oy)).size, kalan = Math.ceil((ms(a.bitis) - now()) / 36e5);
   return `<article class="card" ${yetki("duyuru")?`data-uzun="anket:${a.id}"`:""}><div class="meta"><span class="chip ${kapali?"":"red"}">${kapali?"Kapandı":"Anket"}</span><span>${a.coklu?"Birden fazla seçim":"Tek seçim"}</span>${kapali?"":`<span>· ${kalan>24?Math.ceil(kalan/24)+" gün kaldı":kalan+" saat kaldı"}</span>`}</div>
    <div class="ttl">${esc(a.soru)}</div>
    ${a.sec.map((s, i) => { const p = kisi ? Math.round(s.oy.length / kisi * 100) : 0, ben = s.oy.includes(me);
      return `<button class="poll-op ${ben?"mine":""}" data-oy="${a.id}:${i}" ${kapali?"disabled":""}><span class="fillb" style="width:${p}%"></span><span class="chk">${ben?"✓":""}</span><span>${esc(s.t)}</span><span class="cnt">${s.oy.length} · %${p}</span></button>
      ${s.oy.length?`<div class="avatars" style="padding-left:26px">${s.oy.map(x => av(x)).join("")}</div>`:""}`; }).join("")}
    <div class="meta">${kisi} kişi oy verdi · ${esc(uye(a.yazan).ad)}</div>
</article>`; }).join("")}`;
}

/* ---------- Üyeler ---------- */
function uyelerView() {
  const onayli = uyeSirala(S.members.filter(m => m.onay)), bek = S.members.filter(m => !m.onay), me = S.user.id;
  const onl = uyeSirala(S.members.filter(m => S.online.includes(m.id)));
  return `<div class="card"><div class="row"><span class="chip ok">🟢 ${S.online.length} çevrimiçi</span><span class="meta">${onayli.length} aktif üye</span></div>
    ${yonetici() && onl.length ? `<div class="onlist">${onl.map(m => `<span class="onkisi">${av(m.id)}<small>${esc(m.ad.split(" ")[0])}</small></span>`).join("")}</div>` : ""}</div>
  ${yetki("uye")&&bek.length?`<h2>Onay bekleyenler</h2>${bek.map(m => `<div class="card"><div class="mem">${av(m.id)}<div class="info"><div class="ttl">${esc(m.ad)}</div><div class="meta">@${esc(m.username)} · ${esc(m.motor)} · <span class="plate">${esc(m.plaka)}</span></div><div class="meta">${esc(m.tel)}</div></div></div>
    <div class="row"><button class="btn pri sm" data-onay="${m.id}">Onayla</button><button class="btn sm" data-red="${m.id}">Reddet</button></div></div>`).join("")}`:""}
  <h2>Üyeler <small class="say">${onayli.length}</small></h2>${yetki("sohbet")||S.user.rol==="kurucu"?`<div class="sub">Dokun: üye sayfası · Basılı tut: hızlı işlemler</div>`:""}
  <div class="ulist">${onayli.map(m => `<button class="urow" data-uye="${m.id}" ${uyeIslemler(m).length?`data-uzun="uye:${m.id}"`:""}>${av(m.id, "", true)}
    <span class="mid"><span class="nm">${esc(m.ad)}${m.id===me?" <small>(sen)</small>":""}</span><span class="pv">${esc(m.motor||"")}${m.plaka?` · <span class="plate">${esc(m.plaka)}</span>`:""}</span></span>
    <span class="etiket">${m.rol!=="uye"?`<span class="chip ${m.rol==="kurucu"?"red":""}">${rolAd[m.rol]}</span>`:""}${m.susturuldu?`<span class="chip warn">🔇</span>`:""}${m.gizli&&S.user.rol==="kurucu"?`<span class="chip">🙈</span>`:""}</span>
    <span class="ok">›</span></button>`).join("")}</div>`;
}
function uyeDetayView() {
  const m = uye(S.uyeDetay), me = S.user.id, y = m.yetkiler || {}, isl = m.id !== me ? uyeIslemler(m) : (S.user.rol === "kurucu" ? uyeIslemler(m) : []);
  const satir = (ik, et, de) => de ? `<div class="bilgi"><span>${ik}</span><div><small>${et}</small><b>${de}</b></div></div>` : "";
  return `<header class="chead wrap"><button class="icb" data-uyegeri aria-label="Geri">←</button><span class="grow"><b>Üye bilgisi</b></span></header>
  <main class="wrap" style="padding-block:16px 100px;display:flex;flex-direction:column;gap:14px" data-kaydir="uye">
   <div class="card uyekart">${av(m.id, "dev")}<div class="ttl" style="font-size:20px">${esc(m.ad)}</div>
    <div class="meta" style="justify-content:center">${rolAd[m.rol]} · @${esc(m.username)}${S.online.includes(m.id)?' · <span class="onl">🟢 çevrimiçi</span>':""}</div>
    <div class="row" style="justify-content:center">${m.susturuldu?`<span class="chip warn">🔇 Susturuldu</span>`:""}${m.gizli&&S.user.rol==="kurucu"?`<span class="chip">🙈 Listeden gizli</span>`:""}</div>
    ${m.id!==me&&(!S.user.gizli||m.rol==="kurucu")?`<button class="btn pri" data-dm="${m.id}">💬 Mesaj gönder</button>`:""}</div>
   <div class="card">${satir("🏍️", "Motosiklet", esc(m.motor||""))}${satir("🔢", "Plaka", m.plaka?`<span class="plate">${esc(m.plaka)}</span>`:"")}
    ${yonetici()?satir("📞", "Telefon", esc(m.tel||"")):""}${S.user.rol==="kurucu"?satir("✉️", "E-posta", S.epostalar?.[m.id]?esc(S.epostalar[m.id]):"<i>yok</i>"):""}</div>
   ${isl.length?`<div class="card"><b>Yönetim</b>${isl.join("")}
    ${S.user.rol==="kurucu"&&m.rol==="yardimci"&&S.yetkiAcik===m.id?`<div class="yetkiler">${Object.entries(YETKI_ADLARI).map(([k, l]) => `<button class="ytk ${y[k]?"on":""}" data-yetki="${m.id}:${k}" aria-pressed="${!!y[k]}">${y[k]?"✓":"✕"} ${l}</button>`).join("")}</div>`:""}</div>`:""}
  </main>`;
}
function uyeIslemler(m) {
  const y = m.yetkiler || {}, l = [];
  if (S.user.rol === "kurucu") l.push(`<button class="btn" data-adform="${m.id}">✏️ Adını değiştir</button>`);
  if (S.user.rol === "kurucu" && m.rol === "yardimci") l.push(`<button class="btn" data-yetkiac="${m.id}">⚙️ Yetkiler (${Object.values(y).filter(Boolean).length}/4)</button>`);
  if (S.user.rol === "kurucu" && m.rol !== "kurucu") l.push(`<button class="btn" data-rol="${m.id}">${m.rol === "yardimci" ? "⬇️ Yöneticilikten al" : "⭐ Yönetici yap"}</button>`);
  if (S.user.rol === "kurucu" && m.rol !== "kurucu") l.push(`<button class="btn" data-gizle="${m.id}">${m.gizli ? "👁️ Listede göster" : "🙈 Listeden gizle"}</button>`);
  if (yetki("sohbet") && m.rol !== "kurucu") l.push(`<button class="btn" data-sustur="${m.id}">${m.susturuldu ? "🔊 Susturmayı kaldır" : "🔇 Grupta sustur"}</button>`);
  return l;
}

/* ---------- Basılı tutunca açılan pencere ---------- */
function sheetCiz() {
  let box = $("#sheetBox"); if (!box) { box = document.createElement("div"); box.id = "sheetBox"; document.body.appendChild(box); }
  const sh = S.sheet; if (!sh || S.durum !== "hazir") { box.innerHTML = ""; return; }
  let baslik = "", ic = "";
  if (sh.tip === "chat") { const c = chatBul(sh.id); if (!c) { box.innerHTML = ""; return; } const ssz = sessizMi(c.id); baslik = chatAd(c);
    if (S.sohbetSil) ic = `<div class="meta">${S.sohbetSil==="sil"?"Tüm mesajlar senden silinir ve sohbet listeden kalkar. Karşı tarafta hiçbir şey değişmez.":"Tüm mesajlar senden silinir, sohbet listede kalır. Diğer üyelerde hiçbir şey değişmez."}</div>
      <button class="btn pri" data-sohbetsilonay>${S.sohbetSil==="sil"?"🗑️ Sohbeti sil":"🧹 Temizle"}</button><button class="btn" data-sohbetsil="">Vazgeç</button>`;
    else ic = `<div class="meta">${ssz?"🔕 Sessizde · "+(S.sessiz[c.id]===Infinity?"her zaman":"bitiş "+new Date(S.sessiz[c.id]).toLocaleString("tr-TR",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})):"Sessize alırsan bu sohbetten bildirim gelmez. Sadece senin telefonunu etkiler."}</div>
      ${ssz?`<button class="btn" data-sessiz="kaldir">🔔 Bildirimleri aç</button>`:""}
      ${[[480,"8 saat"],[10080,"1 hafta"],[0,"Her zaman"]].map(([dk, l]) => `<button class="btn" data-sessiz="${dk}">🔕 Sessize al · ${l}</button>`).join("")}
      <button class="btn" data-sohbetsil="temizle">🧹 Sohbeti temizle</button>${c.tip==="dm"?`<button class="btn" data-sohbetsil="sil">🗑️ Sohbeti sil</button>`:""}`;
  } else if (sh.tip === "uye") { const m = uye(sh.id); baslik = m.ad;
    ic = sh.adForm ? `<form class="form" id="fAd" data-uid="${m.id}"><label>Yeni ad soyad<input id="yad" value="${esc(m.ad)}" maxlength="40" required autocomplete="off"></label><button class="btn pri">Kaydet</button></form><button class="btn" data-sheetx>Vazgeç</button>` : uyeIslemler(m).join("");
  } else { const ad = { duyuru: "Duyuru", etkinlik: "Etkinlik", anket: "Anket" }[sh.tip], at = { duyuru: "delduyuru", etkinlik: "deletk", anket: "anketsil" }[sh.tip];
    baslik = ad; ic = sh.onay ? `<div class="meta">${ad} herkesten silinsin mi? Geri alınamaz.</div><button class="btn pri" data-${at}="${sh.id}">🗑️ Evet, sil</button><button class="btn" data-sheetx>Vazgeç</button>`
      : `<button class="btn" data-sheetsil>🗑️ ${{ duyuru: "Duyuruyu", etkinlik: "Etkinliği", anket: "Anketi" }[sh.tip]} sil</button>`; }
  box.innerHTML = `<div class="sheetbg" data-sheetx></div><div class="sheet wrap" role="dialog" aria-label="${esc(baslik)}"><div class="row"><b class="grow">${esc(baslik)}</b><button class="icb" data-sheetx aria-label="Kapat">✕</button></div>${ic}</div>`;
}

/* ---------- Aidat ---------- */
function aidatView() {
  const A = S.aidat, d = new Date(), aylar = [...Array(6)].map((_, i) => { const x = new Date(d.getFullYear(), d.getMonth() - 5 + i, 1); return { k: ayKey(x.getFullYear(), x.getMonth()), l: AYLAR[x.getMonth()] }; });
  const onayli = uyeSirala(S.members.filter(m => m.onay)), buAy = aylar[5].k;
  const kurucu = S.user.rol === "kurucu";
  const form = `<form class="card form" id="fAidat"><b>${A.aktif ? "Aidat bilgilerini düzenle" : "Aidatı başlat"}</b>
    <label>Aylık tutar (₺)<input id="at" type="number" min="1" value="${A.tutar || ""}" required></label>
    <label>Alıcı ad soyad<input id="aal" value="${esc(A.alici)}" placeholder="Örn. İbrahim Boz" required></label>
    <label>IBAN<input id="aib" value="${esc(A.iban)}" placeholder="TR00 0000 0000 0000 0000 0000 00" autocomplete="off" required></label>
    <label>Havale açıklaması<input id="aac" value="${esc(A.aciklama)}" placeholder="Örn. ASPHALT RIDERS aidat" required></label>
    <div class="row"><button class="btn pri sm">${A.aktif ? "Kaydet" : "Aidatı başlat"}</button>${A.aktif ? `<button type="button" class="btn sm" data-aidatform>Vazgeç</button>` : ""}</div></form>`;
  const kopya = (l, v) => `<div class="kopya"><div><small class="meta">${l}</small><b>${esc(v)}</b></div><button class="btn sm" data-kopyalametin="${esc(v)}">📋 Kopyala</button></div>`;
  const ben = AYLAR[d.getMonth()] + " " + d.getFullYear(), aciklama = (A.aciklama ? A.aciklama + " · " : "") + S.user.ad + " · " + ben;
  return `<h2>Aidat</h2>
  ${!A.aktif ? `<div class="card"><div class="row"><span class="chip warn">Şu an aidat toplanmıyor</span></div>
    <div class="note">Aidat sistemi hazır bekliyor.</div></div>${kurucu ? form : ""}`
  : `${kurucu && S.aidatForm ? form : ""}
  <div class="card"><div class="row"><span class="chip ok">Aktif</span><b>Aylık ${A.tutar} ₺</b><span class="grow"></span>${kurucu?`<button class="btn sm" data-aidatform>✏️ Düzenle</button><button class="btn sm" id="aidatDur">Durdur</button>`:""}</div>
    <div class="meta">Aidatı aşağıdaki hesaba havale/EFT ile gönder. Açıklamaya adını yazmayı unutma.</div>
    ${A.iban ? kopya("Alıcı", A.alici) + kopya("IBAN", A.iban) + kopya("Açıklama", aciklama) + kopya("Tutar", A.tutar + " ₺") : '<div class="note">Ödeme bilgileri henüz girilmedi.</div>'}</div>
  <div class="card">
    <b>${yonetici()?"Ödemeler":"Ödeme durumum"}</b>${yetki("aidat")?`<div class="meta">Ödeme yapanı işaretlemek için daireye dokun.</div>`:`<div class="meta">Ödemen yönetici tarafından onaylanınca yeşil olur.</div>`}
    <div class="scroll"><table><thead><tr><th>Üye</th>${aylar.map(a => `<th>${a.l}</th>`).join("")}</tr></thead><tbody>
    ${onayli.filter(m => yonetici() || m.id === S.user.id).map(m => `<tr><td>${esc(m.ad)}</td>${aylar.map(a => { const k = m.id + "|" + a.k, p = A.odemeler[k];
      return `<td>${yetki("aidat")?`<button class="dot ${p?"paid":""}" data-pay="${k}" aria-label="${esc(m.ad)} ${a.l} ${p?"ödendi":"ödenmedi"}"></button>`:`<span class="dot ${p?"paid":""}"></span>`}</td>`; }).join("")}</tr>`).join("")}
    </tbody></table></div>
    ${yonetici()?`<div class="meta">Bu ay toplanan: <b style="color:var(--fg)">${onayli.filter(m => A.odemeler[m.id + "|" + buAy]).length * A.tutar} ₺</b></div>`:""}</div>`}`;
}

/* ---------- Profil ---------- */
function profilView() {
  const m = S.user;
  return `<h2>Profilim</h2>
  <div class="card"><div class="mem">${av(m.id, "buyuk")}<div class="info"><div class="ttl">${esc(m.ad)}</div><div class="meta">${rolAd[m.rol]} · @${esc(m.username)}</div></div></div>
   <div class="row"><button class="btn sm" data-fotomenu>📷 ${m.foto?"Fotoğrafı değiştir":"Fotoğraf ekle"}</button>${m.foto?`<button class="btn sm" data-fotosil>Fotoğrafı sil</button>`:""}</div>
   ${S.fotoMenu?`<div class="ekm" style="grid-template-columns:repeat(2,1fr)"><button class="ekb" data-sec="profil:"><span>🖼️</span>Galeriden seç</button><button class="ekb" data-sec="profil:user"><span>🤳</span>Kamerayla çek</button></div>`:""}</div>
  <form class="card form" id="fProfil">
   <label>E-posta<input id="pe" type="email" autocapitalize="none" value="${esc(S.epostam)}" placeholder="ornek@gmail.com" required></label>
   ${S.epostam?"":`<div class="note">⚠️ E-posta ekle. Şifreni unutursan yenileme linki ve duyurular buraya gelir.</div>`}
   <label>Motosiklet<input id="pm" value="${esc(m.motor)}"></label>
   <label>Plaka<input id="ppl" value="${esc(m.plaka)}"></label>
   <label>Telefon<input id="pt" value="${esc(m.tel)}" inputmode="tel"></label>
   <button class="btn pri">Kaydet</button></form>
  <div class="card"><b>Bildirimler</b><div class="meta">${Bildirim.durumYazi()}</div>
   ${Bildirim.acik()?"":`<button class="btn sm pri" id="bildirimAc">🔔 Bildirimleri aç</button>`}</div>
  ${S.user.rol==="kurucu"?`<form class="card form" id="fToplu"><b>📧 Toplu e-posta</b><div class="meta">Tüm onaylı üyelerin e-posta adresine gider (günde en fazla 300 e-posta).</div>
   <input id="tk" placeholder="Konu" required><textarea id="tm" placeholder="Mesaj" required></textarea><button class="btn sm pri">Herkese gönder</button></form>`:""}
  <form class="card form" id="fSifre"><b>Şifre değiştir</b><input id="ys" type="password" minlength="6" autocomplete="new-password" placeholder="Yeni şifre (en az 6 karakter)" required><button class="btn sm">Şifreyi değiştir</button></form>
  <div class="card"><b>Uygulamayı telefona yükle</b><div class="meta">iPhone: Safari'de Paylaş → Ana Ekrana Ekle. Android: Chrome menüsü → Uygulamayı yükle.</div>
</div>
  <button class="btn" id="cikis">Çıkış yap</button>`;
}

/* ======================= SOHBET ======================= */
const chatBul = id => S.chats.find(c => c.id === id);
const chatAd = c => c.tip === "grup" ? (c.ad || "ASPHALT RIDERS") : uye(c.uyeler.find(x => x !== S.user.id) || S.user.id).ad;
const gorunur = c => c.mesajlar.filter(m => !S.gizli.has(m.id) && !(m.silinme && m.silinme < now()) && !(c.temiz && m.id > 0 && m.ts <= c.temiz));
const konumBitti = m => m.konum && m.konum.bitis && m.konum.bitis < now();
const okunmamis = c => gorunur(c).filter(m => m.from !== S.user.id && m.ts > (c.okuma[S.user.id] || 0)).length;
const banaBahs = m => m.from !== S.user.id && (m.herkes || (m.bahs || []).includes(S.user.id));
const bahsVar = c => c.mesajlar.some(m => m.ts > (c.okuma[S.user.id] || 0) && banaBahs(m));
const benimChatler = () => S.chats.filter(c => c.uyeler.includes(S.user.id));
const avHtml = (c, halka) => c.tip === "grup" ? `<span class="av"><img src="${LOGO}" alt=""></span>` : av(c.uyeler.find(x => x !== S.user.id) || S.user.id, "", halka);
const aktifHikayeler = () => S.hikayeler.filter(h => now() - ms(h.ts) < 864e5);
const msgBul = id => chatBul(S.chatOpen)?.mesajlar.find(m => m.id === id);
const yazabilir = c => c.tip === "dm" ? (!S.user.gizli || c.uyeler.some(u => uye(u).rol === "kurucu")) : yetki("sohbet") || (!c.kapali && !S.user.susturuldu && !S.user.gizli);

function metinHtml(t) {
  return esc(t).replace(/@([a-zA-Z0-9._]{3,20})/g, (h, u) => {
    if (u.toLowerCase() === "herkes") return `<span class="mention ben">@herkes</span>`;
    const m = S.members.find(x => x.username === u.toLowerCase());
    return m ? `<span class="mention ${m.id === S.user.id ? "ben" : ""}">@${esc(m.ad)}</span>` : h;
  });
}
function onizle(m, c) {
  const me = S.user.id, on = c ? (m.from === me ? "Sen: " : c.tip === "grup" ? uye(m.from).ad.split(" ")[0] + ": " : "") : "";
  if (m.silindi) return esc(on + "🚫 Bu mesaj silindi");
  if (m.okunamaz) return esc(on + "🔒 Eski şifreli mesaj");
  if (m.konum && konumBitti(m)) return esc(on + "📍 Konum süresi doldu");
  const t = (m.text || "").replace(/@([a-zA-Z0-9._]{3,20})/g, (h, u) => { const x = S.members.find(y => y.username === u.toLowerCase()); return x ? "@" + x.ad : h; });
  const ic = m.tur === "foto" ? (m.tek ? "① Tek seferlik fotoğraf" : "📷 Fotoğraf") : m.tur === "ses" ? "🎤 Sesli mesaj (" + sure(m.sn || 0) + ")" : m.konum ? (m.konum.dk ? "📍 Canlı konum" : "📍 Konum") : m.hikayeYaniti ? "↩ Hikayeye yanıt: " + t : t;
  return esc(on + (ic || ""));
}

function sohbetView() {
  const me = S.user.id, benim = aktifHikayeler().filter(h => h.uid === me), yeni = u => aktifHikayeler().some(h => h.uid === u && !h.goren.includes(me));
  const sonTs = c => gorunur(c).at(-1)?.ts || 0;
  const chats = benimChatler().filter(c => c.tip === "grup" || gorunur(c).length).sort((a, b) => ((b.tip === "grup") - (a.tip === "grup")) || sonTs(b) - sonTs(a));
  return `${!Bildirim.acik() ? `<div class="card bilcard"><b>🔔 Bildirimler kapalı</b><div class="meta">${Bildirim.iosEkleGerek() ? "iPhone'da bildirim almak için: Safari → Paylaş → <b>Ana Ekrana Ekle</b>, sonra uygulamayı ana ekrandan aç." : Bildirim.durumYazi()}</div>${Bildirim.iosEkleGerek() || !Bildirim.sorulmadi() ? "" : `<button class="btn sm pri" id="bildirimAc">Bildirimleri aç</button>`}</div>` : ""}
  <div class="stories">
    <div class="st">${benim.length?`<button class="ring new" data-hk="${me}" aria-label="Hikayeni gör">${av(me)}</button>`:`<button class="ring" data-hikayemenu aria-label="Hikaye ekle">${av(me)}</button>`}
      ${S.user.gizli?"":`<button class="plus" data-hikayemenu aria-label="Hikaye ekle">+</button>`}<small>Hikayen</small></div>
    ${hikayeSirasi().map(u => `<div class="st"><button class="ring ${yeni(u)?"new":"seen"}" data-hk="${u}" aria-label="${esc(uye(u).ad)} hikayesi">${av(u)}</button><small>${esc(uye(u).ad.split(" ")[0])}</small></div>`).join("")}
  </div>
  ${S.hikayeMenu?`<div class="card"><div class="row"><b class="grow">Hikaye paylaş · 24 saat görünür</b><button class="icb" data-hikayemenu aria-label="Kapat">✕</button></div>
   <div class="ekm" style="grid-template-columns:repeat(3,1fr)"><button class="ekb" data-sec="hikaye:"><span>🖼️</span>Galeri</button>
   <button class="ekb" data-sec="hikaye:user"><span>🤳</span>Ön kamera</button>
   <button class="ekb" data-sec="hikaye:environment"><span>📷</span>Arka kamera</button></div>
   <div class="meta">24 saat sonra fotoğraf sunucudan tamamen silinir.</div></div>`:""}
  <div class="row"><h2 class="grow">Sohbetler</h2>${`<button class="btn sm" data-yeni>${S.yeniSohbet?"Vazgeç":"+ Yeni sohbet"}</button>`}</div>
  ${S.yeniSohbet?`<div class="card"><b>Kiminle sohbet edeceksin?</b>${uyeSirala(S.members.filter(m => m.onay && m.id !== me && (!S.user.gizli || m.rol === "kurucu"))).map(m => `<button class="ci" data-dm="${m.id}">${av(m.id)}<span class="mid"><span class="nm">${esc(m.ad)}</span><span class="pv"><span>${esc(m.motor)}</span></span></span></button>`).join("")}</div>`:""}
  <div class="clist">${chats.map(c => { const son = gorunur(c).at(-1), n = okunmamis(c), yz = yaziyorKim(c);
    return `<button class="ci" data-chat="${c.id}" data-uzun="chat:${c.id}">${avHtml(c)}<span class="mid"><span class="nm">${c.tip==="grup"?"📌 ":""}${esc(chatAd(c))}${c.tip==="grup"&&c.kapali?" 🔒":""}${sessizMi(c.id)?" 🔕":""}<small>${son?saat(son.ts):""}</small></span>
    <span class="pv">${yz?`<span class="typing">yazıyor...</span>`:`<span>${son?onizle(son, c):"Henüz mesaj yok"}</span>`}${bahsVar(c)?`<span class="unr bahs">@</span>`:""}${n?`<span class="unr">${n}</span>`:""}</span></span></button>`; }).join("")}</div>
`;
}

function yaziyorKim(c) { const y = S.yaziyor[c.id]; return y && now() - y.t < 3500 && y.uid !== S.user.id ? y.uid : null; }
function tik(m, c) {
  if (m.bekliyor) return `<span class="tk" aria-label="Gönderiliyor">🕓</span>`;
  const dig = c.uyeler.filter(x => x !== S.user.id);
  if (dig.length && dig.every(x => (c.okuma[x] || 0) >= m.ts)) return `<span class="tk read" aria-label="Görüldü">✓✓</span>`;
  return `<span class="tk" aria-label="İletildi">✓✓</span>`;
}
function balon(m, c) {
  const me = S.user.id, mine = m.from === me, r = m.reply && c.mesajlar.find(x => x.id === m.reply), k = m.konum, tp = S.tepki[m.id] || {}, vals = Object.values(tp);
  let ic;
  if (m.silindi) ic = `<div class="mtx silindi">🚫 ${mine ? "Bu mesajı sildin" : "Bu mesaj silindi"}</div>`;
  else if (m.okunamaz) ic = `<div class="mtx" style="color:var(--muted)">🔒 Eski şifreli mesaj, bu cihazda açılamıyor.</div>`;
  else ic = `
   ${r?`<div class="quote"><b>${r.from===me?"Sen":esc(uye(r.from).ad)}</b>${onizle(r)}</div>`:""}
   ${m.hikayeYaniti?`<div class="quote"><b>Hikayeye yanıt</b></div>`:""}
   ${m.medyaSilindi&&!m.tek?`<div class="meta">${m.tur==="ses"?"🎤 Sesli mesaj":"📷 Fotoğraf"} · yer açmak için sunucudan silindi</div>`:""}
   ${m.tur==="foto"&&m.tek?tekBalon(m, mine, c):""}
   ${m.tur==="foto"&&!m.tek&&!m.medyaSilindi?(m.url?`<img class="mimg" src="${m.url}" alt="Fotoğraf" data-buyut="${m.id}">`:`<div class="meta">${m.medyaHata?"Fotoğraf açılamadı":"📷 Fotoğraf yükleniyor..."}</div>`):""}
   ${m.tur==="ses"&&!m.medyaSilindi?`<div class="voice"><button class="play" data-play="${m.id}" aria-label="Oynat" ${m.url?"":"disabled"}>▶</button><div class="wave"><i style="animation-duration:${m.sn||1}s"></i></div><span class="meta">${sure(m.sn||0)}</span></div>`:""}
   ${k?(konumBitti(m)?`<div class="loc"><div class="map">📍</div><div><b>${k.dk?"Canlı konum":"Konum"}</b><div class="meta">Süresi doldu, konum gizlendi</div></div></div>`
     :`<div class="loc"><div class="map ${k.dk?"live":""}">📍</div><div><b>${k.dk?"🔴 Canlı konum":"Konum"}</b>
     <div class="meta">${k.bitis?kalanYazi(k.bitis)+(k.dk?" · "+saat(m.guncel)+" güncellendi":""):"Süresiz"}</div>
     <a href="https://www.google.com/maps?q=${+k.lat},${+k.lng}" target="_blank" rel="noopener">Haritada aç</a>
     ${mine&&k.dk?` · <button class="btn sm" data-durdur="${m.id}">Durdur</button>`:""}</div></div>`):""}
   ${m.text?`<div class="mtx">${metinHtml(m.text)}</div>`:""}`;
  const bahsBen = banaBahs(m);
  return `<div class="mrow ${mine?"me":""}" id="m${m.id}"><div class="bub ${S.secili===m.id?"sel":""} ${bahsBen?"bahsben":""}" data-msg="${m.id}">
   ${c.tip==="grup"&&!mine?`<div class="snd" style="color:${RENK[Math.max(0, S.members.findIndex(x => x.id === m.from)) % RENK.length]}">${esc(uye(m.from).ad)}</div>`:""}
   ${ic}<div class="mt">${m.duzenlendi&&!m.silindi?"düzenlendi · ":""}${saat(m.ts)}${mine?tik(m, c):""}</div></div>
   ${vals.length?`<span class="react">${[...new Set(vals)].join("")}${vals.length>1?" "+vals.length:""}</span>`:""}</div>`;
}
function chatView() {
  const c = chatBul(S.chatOpen), me = S.user.id, dr = S.draft[c.id] || "", yz = yaziyorKim(c);
  const alt = yz ? `<small class="typing">${c.tip==="grup"?esc(uye(yz).ad.split(" ")[0])+" ":""}yazıyor...</small>` : `<small>${c.tip==="grup"?`<span id="grupDurum">${grupDurumYazi(c)}</span>`:"@"+esc(uye(c.uyeler.find(x => x !== me)).username||"")}</small>`;
  const y = S.yanit && msgBul(S.yanit);
  let alt2;
  if (!yazabilir(c)) alt2 = `${S.secili?eylemMenu(c):""}<div class="note" style="text-align:center">${c.tip==="dm"?"🙈 Özelden sadece kurucuyla yazışabilirsin.":c.kapali?"🔒 Grup şu an kapalı. Sadece yöneticiler mesaj gönderebilir.":S.user.gizli?"🙈 Gruba mesaj gönderemezsin. Mesajları okuyabilirsin.":"🔇 Grupta mesaj gönderme yetkin kapatıldı."}</div>`;
  else alt2 = `
   ${S.secili?eylemMenu(c):""}
   ${S.duzenle?`<div class="quote row" style="margin:0;flex-wrap:nowrap"><span class="grow" style="min-width:0"><b>✏️ Mesajı düzenliyorsun</b>${onizle(msgBul(S.duzenle)||{})}</span><button class="icb" data-duzenlex aria-label="Düzenlemeyi iptal et">✕</button></div>`:""}
   ${S.konumSec?konumSecView():""}
   ${S.onizleme&&(S.onizleme.chat||S.chatOpen)===S.chatOpen?`<div class="card eylem onizleme"><div class="row"><b class="grow">📷 Fotoğraf gönder</b><button class="icb" data-onizlemex aria-label="İptal">✕</button></div>
    <img src="${S.onizleme.url}" alt="Gönderilecek fotoğraf">
    <button class="tekbtn ${S.onizleme.tek?"on":""}" data-tekac aria-pressed="${S.onizleme.tek}"><span class="bir">1</span>${S.onizleme.tek?"Tek seferlik görüntüleme: AÇIK":"Tek seferlik görüntüleme: kapalı"}</button>
    <div class="meta">${S.onizleme.tek?"Her kişi fotoğrafı sadece bir kez açabilir. Herkes açınca (en geç 14 gün sonra) sunucudan silinir.":"Fotoğraf sohbette kalır."}</div>
    <button class="btn pri" data-onizlemegonder>Gönder ➤</button></div>`:""}
   ${y?`<div class="quote row" style="margin:0;flex-wrap:nowrap"><span class="grow" style="min-width:0"><b>${y.from===me?"Sen":esc(uye(y.from).ad)}</b>${onizle(y)}</span><button class="icb" data-yanitx aria-label="Yanıtı iptal et">✕</button></div>`:""}
   <div id="oneriler" class="oneriler"></div>
   ${S.ekMenu?`<div class="ekm"><button class="ekb" data-sec="sohbet:"><span>🖼️</span>Galeri</button><button class="ekb" data-sec="sohbet:environment"><span>📷</span>Kamera</button><button class="ekb" data-sec="sohbet:user"><span>🤳</span>Ön kamera</button><button class="ekb" data-konumsec="anlik"><span>📍</span>Konum</button><button class="ekb" data-konumsec="canli"><span>🔴</span>Canlı konum</button></div>`:""}
   ${S.kayit?`<div class="crow"><span class="rec">Kaydediliyor <span id="recT">${sure((now()-S.kayit.bas)/1000)}</span></span><button class="btn sm" data-recx>İptal</button><button class="send" data-recok aria-label="Sesli mesajı gönder">➤</button></div>`
   :`${S.emojiAcik?emojiPanel():""}<div class="crow"><button class="icb" data-ek aria-label="Ekle">${S.ekMenu?"✕":"+"}</button><button class="icb" data-emoji aria-label="Emoji">${S.emojiAcik?"⌨️":"😊"}</button><input id="msgIn" placeholder="Mesaj yaz · @ ile bahset" autocomplete="off" value="${esc(dr)}"><button class="send" data-send aria-label="Gönder" ${dr.trim()?"":"hidden"}>➤</button><button class="send" data-mic aria-label="Sesli mesaj kaydet" ${dr.trim()?"hidden":""}>🎤</button></div>`}`;
  const ssz = sessizMi(c.id);
  return `<header class="chead wrap"><button class="icb" data-back aria-label="Geri">←</button>${avHtml(c)}<span class="grow" ${c.tip==="grup"?'data-grupbilgi role="button" tabindex="0"':""} style="cursor:${c.tip==="grup"?"pointer":"default"}"><b>${esc(chatAd(c))}${ssz?" 🔕":""}</b>${alt}</span>
   <button class="icb" data-sessizmenu aria-label="Sohbet seçenekleri">⋮</button></header>
  ${S.sessizMenu?`<div class="wrap" style="padding-block:8px"><div class="card eylem">
   ${S.sohbetSil?`<b>${S.sohbetSil==="sil"?"🗑️ Sohbet silinsin mi?":"🧹 Sohbet temizlensin mi?"}</b><div class="meta">${S.sohbetSil==="sil"?"Tüm mesajlar senden silinir ve sohbet listeden kalkar. Karşı tarafta hiçbir şey değişmez. Yeni mesaj gelirse sohbet tekrar görünür.":"Tüm mesajlar senden silinir, sohbet listede kalır. Diğer üyelerde hiçbir şey değişmez."}</div>
    <div class="row"><button class="btn pri sm" data-sohbetsilonay>${S.sohbetSil==="sil"?"Sohbeti sil":"Temizle"}</button><button class="btn sm" data-sohbetsil="">Vazgeç</button></div></div></div>`:`
   <div class="row"><button class="btn sm" data-sohbetsil="temizle">🧹 Sohbeti temizle</button>${c.tip==="dm"?`<button class="btn sm" data-sohbetsil="sil">🗑️ Sohbeti sil</button>`:""}</div>
   <b>${ssz?"🔕 Bu sohbet sessizde":"Bu sohbeti sessize al"}</b><div class="meta">Sessizdeyken bu sohbetten <b>bildirim gelmez</b>. Senden bahsedilen ve @herkes mesajları yine gelir. Bu ayar sadece senin telefonunu etkiler.</div>
   ${ssz?`<div class="meta">${S.sessiz[c.id]===Infinity?"Süre: her zaman":"Bitiş: "+new Date(S.sessiz[c.id]).toLocaleString("tr-TR",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}</div>`:""}
   <div class="sureler">${[[480,"8 saat"],[10080,"1 hafta"],[0,"Her zaman"]].map(([dk, l]) => `<button class="ytk" data-sessiz="${dk}">🔕 ${l}</button>`).join("")}${ssz?`<button class="ytk on" data-sessiz="kaldir">🔔 Bildirimleri aç</button>`:""}</div></div></div>`}`:""}
  <main class="msgs wrap" data-kaydir="mesaj">
   ${c.tip==="grup"&&c.aciklama?`<div class="e2e" style="color:var(--fg);border-color:var(--line);background:var(--panel)">${esc(c.aciklama)}</div>`:""}
   ${!c.tam&&c.mesajlar.length>=20?`<button class="btn sm" style="align-self:center" data-eski>Önceki mesajları yükle</button>`:""}
   ${gorunur(c).map(m => balon(m, c)).join("")}</main>
  ${S.bahsHedef?`<button class="bahsgit" data-bahsgit aria-label="Senden bahsedilen mesaja git">@</button>`:""}
  <div class="composer"><div class="cin wrap">${alt2}</div></div>`;
}
const sessizMi = id => (S.sessiz[id] || 0) > now();
function kalanYazi(t) { const d = Math.ceil((t - now()) / 6e4); return d <= 0 ? "Süresi doldu" : d < 60 ? d + " dk sonra kaybolur" : Math.ceil(d / 60) + " saat sonra kaybolur"; }
function eylemMenu(c) {
  const m = msgBul(S.secili); if (!m) return "";
  const mine = m.from === S.user.id, silinebilir = !m.silindi && !m.bekliyor && (mine || (c.tip === "grup" && yetki("sohbet")));
  if (S.menu === "bilgi") {
    const dig = c.uyeler.filter(u => u !== m.from && bilinen(u)), gordu = uyeSirala(dig.filter(u => (c.okuma[u] || 0) >= m.ts).map(uye)), gormedi = uyeSirala(dig.filter(u => (c.okuma[u] || 0) < m.ts).map(uye));
    const satir = u => `<div class="mem" style="gap:8px">${av(u.id)}<span>${esc(u.ad)}</span></div>`;
    return `<div class="card eylem" style="max-height:45vh;overflow-y:auto"><div class="row"><b class="grow">ℹ️ Mesaj bilgisi</b><button class="icb" data-menuiptal aria-label="Kapat">✕</button></div>
     <div class="meta">Gönderen: ${esc(uye(m.from).ad)} · ${new Date(m.ts).toLocaleString("tr-TR",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}</div>
     <b style="color:var(--read)">✓✓ Gördü (${gordu.length})</b>${gordu.map(satir).join("") || '<div class="meta">Henüz kimse görmedi.</div>'}
     <b>✓ Henüz görmedi (${gormedi.length})</b>${gormedi.map(satir).join("") || '<div class="meta">Herkes gördü.</div>'}</div>`;
  }
  if (S.menu === "sil") return `<div class="card eylem"><b>Mesajı sil</b>
    ${silinebilir?`<button class="btn" data-herkestensil>🗑️ Herkesten sil</button>`:""}
    <button class="btn" data-bendensil>🙈 Benden sil</button><button class="btn sm" data-menuiptal>Vazgeç</button>
    ${silinebilir&&!mine?`<div class="meta">Yönetici olarak bu üyenin mesajını herkesten silebilirsin.</div>`:""}</div>`;
  if (m.silindi) return `<div class="emojis"><span class="grow"></span><button class="btn sm" data-bendensil>🙈 Benden sil</button></div>`;
  const duzenlenebilir = mine && !m.okunamaz && m.text && !m.tur && !m.konum;
  return `<div class="emojis">${["👍","❤️","😂","😮","🙏","🔥"].map(x => `<button data-react="${x}">${x}</button>`).join("")}</div>
   <div class="row"><button class="btn sm" data-reply>↩ Yanıtla</button><button class="btn sm" data-bilgi>ℹ️ Bilgi</button>${duzenlenebilir?`<button class="btn sm" data-duzenle>✏️ Düzenle</button>`:""}${m.text&&!m.okunamaz?`<button class="btn sm" data-kopyala>📋 Kopyala</button>`:""}${silinebilir?`<button class="btn sm" data-herkestensil>🗑️ Herkesten sil</button>`:""}<button class="btn sm" data-bendensil>🙈 Benden sil</button></div>`;
}
function emojiSon() { try { return JSON.parse(localStorage.getItem("ar-emoji-son") || "[]"); } catch (_) { return []; } }
function emojiPanel() {
  const son = emojiSon(), k = S.emojiKat ?? (son.length ? -1 : 0), liste = k === -1 ? son : EMOJI[k][1];
  return `<div class="emojipanel"><div class="emokat">${son.length?`<button class="${k===-1?"on":""}" data-emokat="-1" aria-label="Son kullanılanlar">🕘</button>`:""}${EMOJI.map(([ik], i) => `<button class="${k===i?"on":""}" data-emokat="${i}">${ik}</button>`).join("")}</div>
   <div class="emogrid">${liste.map(e => `<button data-emo="${e}">${e}</button>`).join("")}</div></div>`;
}
function tekBalon(m, mine, c) {
  const gor = S.tekGoren?.[m.id] || [];
  if (mine) { const dig = c.uyeler.filter(u => u !== m.from && bilinen(u)).length;
    return `<div class="tekfoto"><span class="bir">1</span><span><b>Tek seferlik fotoğraf</b><small>${c.tip==="grup"?gor.length+"/"+dig+" kişi açtı":gor.length?"Açıldı":"Henüz açılmadı"}</small></span></div>`; }
  if (gor.includes(S.user.id) || S.tekAcildi?.has(m.id)) return `<div class="tekfoto acildi"><span class="bir">1</span><span><b>Açıldı</b><small>Tek seferlik fotoğraf</small></span></div>`;
  return `<button class="tekfoto" data-tekgor="${m.id}"><span class="bir">1</span><span><b>Fotoğraf</b><small>Tek seferlik · açmak için dokun</small></span></button>`;
}
function tekGoster(url, m) {
  const box = document.createElement("div"); box.className = "tekview"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Tek seferlik fotoğraf");
  const iz = esc(S.user.ad + " · " + new Date().toLocaleString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }));
  box.innerHTML = `<div class="tekust"><span class="bir">1</span><span class="grow">${esc(uye(m.from).ad)} · tek seferlik</span><button class="icb" aria-label="Kapat">✕</button></div>
    <div class="tekimg" style="background-image:url('${url}')"></div><div class="filigran">${Array(12).fill(`<span>${iz}</span>`).join("")}</div>
    <div class="tekalt">Kapatınca bir daha açılamaz</div>`;
  const kapat = () => { box.remove(); URL.revokeObjectURL(url); document.removeEventListener("visibilitychange", gizle); window.removeEventListener("blur", kapat); render(); };
  const gizle = () => { if (document.visibilityState !== "visible") kapat(); };
  box.addEventListener("click", kapat); box.addEventListener("contextmenu", e => e.preventDefault());
  document.addEventListener("visibilitychange", gizle); window.addEventListener("blur", kapat);
  document.body.appendChild(box);
}
function konumSecView() {
  const k = S.konumSec, sureler = KONUM_SURELER[k.tur];
  return `<div class="card eylem"><div class="row"><b class="grow">${k.tur==="canli"?"🔴 Canlı konum paylaş":"📍 Konum paylaş"}</b><button class="icb" data-konumiptal aria-label="Kapat">✕</button></div>
   <div class="seg" style="grid-template-columns:1fr 1fr"><button class="${k.tur==="anlik"?"on":""}" data-konumsec="anlik">Anlık konum</button><button class="${k.tur==="canli"?"on":""}" data-konumsec="canli">Canlı konum</button></div>
   <div class="meta">${k.tur==="canli"?"Konumun bu süre boyunca uygulama açıkken güncellenir.":"Konum bu süre sonunda sohbetten ve sunucudan silinir."}</div>
   <div class="sureler">${sureler.map(([dk, l]) => `<button class="ytk ${k.sure===dk?"on":""}" data-konumsure="${dk}">${l}</button>`).join("")}</div>
   <button class="btn pri" data-konumgonder>Konumu gönder</button></div>`;
}
function grupBilgiView() {
  const c = chatBul(S.chatOpen), yt = yetki("sohbet");
  return `<header class="chead wrap"><button class="icb" data-grupbilgi aria-label="Geri">←</button><span class="grow"><b>Grup bilgisi</b></span></header>
  <main class="wrap" style="padding-block:16px 40px;display:flex;flex-direction:column;gap:14px">
   <div class="card" style="align-items:center;text-align:center"><img src="${LOGO}" alt="" style="width:110px"><div class="ttl" style="font-size:20px">${esc(chatAd(c))}</div>
    <div class="meta">${grupDurumYazi(c)}</div>
    ${yonetici()&&bakanlar(c).length?`<div class="meta" style="color:var(--fg)">👀 Şu an bakanlar: ${uyeSirala(bakanlar(c).map(uye)).map(u => esc(u.ad)).join(", ")}</div>`:""}
    <div class="meta">${c.kapali?'<span class="chip warn">🔒 Kapalı</span>':'<span class="chip ok">Açık</span>'}</div></div>
   ${yt?`<form class="card form" id="fGrup"><b>Grup açıklaması</b><textarea id="ga" maxlength="500" placeholder="Grup kuralları, açıklama...">${esc(c.aciklama)}</textarea><button class="btn sm pri">Açıklamayı kaydet</button></form>
    <div class="card"><b>Mesaj gönderme</b><div class="meta">${c.kapali?"Grup kapalı: sadece yöneticiler yazabiliyor.":"Grup açık: tüm üyeler yazabiliyor."}</div>
     <button class="btn ${c.kapali?"pri":""}" data-grupkapat>${c.kapali?"🔓 Grubu herkese aç":"🔒 Grubu kapat (sadece yöneticiler yazsın)"}</button>
     <div class="meta">Tek tek üye susturmak için Üyeler sekmesini kullan.</div></div>`
   :`<div class="card"><b>Açıklama</b><div style="white-space:pre-wrap">${c.aciklama?esc(c.aciklama):'<span class="meta">Açıklama yok.</span>'}</div></div>`}
   <div class="sign">Made By : İbrahim Boz</div></main>`;
}

async function openChat(id) {
  const c = chatBul(id), onceki = c.okuma[S.user.id] || 0;
  S.tab = "sohbet"; S.chatOpen = id; S.grupBilgi = false; S.yeniSohbet = false; S.secili = null; S.yanit = null; S.ekMenu = false; S.scrollBottom = true;
  const hedefBul = () => c.mesajlar.find(m => m.ts > onceki && banaBahs(m))?.id || null;
  S.bahsHedef = hedefBul();
  c.okuma[S.user.id] = now(); render();
  API.okundu(id).catch(() => {});
  if (!c.yuklendi) { c.yuklendi = true;
    const ham = await API.mesajlar(id); for (const r of ham) if (!c.mesajlar.some(m => m.id === r.id)) c.mesajlar.push(await mesajCoz(r));
    c.mesajlar.sort((a, b) => a.id - b.id); if (ham.length < 80) c.tam = true; S.bahsHedef = S.bahsHedef || hedefBul(); S.scrollBottom = true; render(); }
}
async function eskiYukle() {
  const c = chatBul(S.chatOpen), ilk = c.mesajlar.find(m => m.id > 0);
  const ham = await API.mesajlar(c.id, ilk?.id); if (ham.length < 80) c.tam = true;
  for (const r of ham) if (!c.mesajlar.some(m => m.id === r.id)) c.mesajlar.push(await mesajCoz(r));
  c.mesajlar.sort((a, b) => a.id - b.id); render();
}

/* @bahsetme önerileri */
function oneriGuncelle(input) {
  const kutu = $("#oneriler"); if (!kutu) return;
  const once = input.value.slice(0, input.selectionStart ?? input.value.length), m = once.match(/(?:^|\s)@([\p{L}0-9._]*)$/u);
  if (!m) { kutu.innerHTML = ""; return; }
  const q = m[1].toLocaleLowerCase("tr"), c = chatBul(S.chatOpen);
  S.oneri = uyeSirala(S.members.filter(u => u.onay && u.id !== S.user.id && c.uyeler.includes(u.id) &&
    (u.username.startsWith(q) || u.ad.toLocaleLowerCase("tr").split(" ").some(p => p.startsWith(q))))).slice(0, 6);
  const herkes = c.tip === "grup" && yonetici() && "herkes".startsWith(q) ? `<button class="oneri" data-oneri="herkes"><span class="av">📣</span><span><b>@herkes</b> <small>Gruptaki herkese bildirim gider</small></span></button>` : "";
  kutu.innerHTML = herkes + S.oneri.map(u => `<button class="oneri" data-oneri="${u.username}">${av(u.id)}<span><b>${esc(u.ad)}</b> <small>@${esc(u.username)}</small></span></button>`).join("");
}
function bahsedilenler(text, c) {
  const adlar = [...text.matchAll(/@([a-zA-Z0-9._]{3,20})/g)].map(x => x[1].toLowerCase());
  return S.members.filter(m => adlar.includes(m.username) && m.id !== S.user.id && c.uyeler.includes(m.id)).map(m => m.id);
}

/* Mesaj gönder: icerik = {text} | {tur:"foto"} | {tur:"ses",sn} | {konum} ; dosya = Blob */
let geciciId = -1;
async function gonderMsg(icerik, dosya, chatId = S.chatOpen) {
  const c = chatBul(chatId), yanit = S.yanit, bahs = icerik.text ? bahsedilenler(icerik.text, c) : [];
  const herkes = !!icerik.text && c.tip === "grup" && yonetici() && /(^|\s)@herkes(?![a-z0-9._])/i.test(icerik.text);
  const gecici = { id: geciciId--, chat: chatId, from: S.user.id, ts: now(), bekliyor: true, reply: yanit, bahs, herkes, ...icerik, guncel: new Date().toISOString() };
  if (dosya && !icerik.tek) gecici.url = URL.createObjectURL(dosya);
  c.mesajlar.push(gecici); S.yanit = null; S.secili = null; S.ekMenu = false; S.scrollBottom = true; render();
  try {
    const paketIcerik = { ...icerik }, anahtar = null;
    if (dosya) { const kova = icerik.tek ? "tek" : "medya", yol = await API.yukle(kova, Date.now() + "-" + Math.random().toString(36).slice(2), dosya);
      paketIcerik.medya = { yol, tip: dosya.type, acik: true, kova }; if (!icerik.tek) medyaCache.set(yol, gecici.url); }
    const paket = paketle(paketIcerik);
    const silinme = icerik.konum?.bitis ? new Date(icerik.konum.bitis).toISOString() : null;
    const r = await API.mesajGonder(chatId, paket, yanit, bahs, silinme, herkes);
    const zaten = c.mesajlar.find(m => m.id === r.id);
    Object.assign(gecici, { id: r.id, ts: ms(r.created_at), bekliyor: false, medya: paketIcerik.medya, _anahtar: anahtar });
    if (zaten && zaten !== gecici) c.mesajlar.splice(c.mesajlar.indexOf(zaten), 1);
    c.okuma[S.user.id] = now(); API.okundu(chatId).catch(() => {});
    if (icerik.konum?.dk) canliKonumBasla(gecici);
  } catch (e) { c.mesajlar.splice(c.mesajlar.indexOf(gecici), 1); toast("⚠️ Gönderilemedi: " + e.message); }
  render();
}

async function mesajDuzenle(id, text) {
  const c = chatBul(S.chatOpen), m = msgBul(id); S.duzenle = null;
  if (!m || text === m.text) return render();
  const eski = m.text; m.text = text; m.duzenlendi = true; render();
  try { await API.mesajDuzenle(id, paketle({ text, ...(m.hikayeYaniti ? { hikayeYaniti: true } : {}) })); toast("Mesaj düzenlendi"); }
  catch (e) { m.text = eski; render(); toast("⚠️ Düzenlenemedi: " + e.message); }
}

/* Canlı konum: uygulama açıkken her 30 sn güncellenir */
function canliKonumBasla(m) {
  const c = chatBul(m.chat);
  const t = setInterval(() => {
    if (m.konum.bitis <= now()) { clearInterval(t); delete S.canliKonum[m.id]; return render(); }
    konumAl(async (lat, lng) => {
      if (!S.canliKonum[m.id]) return;
      m.konum = { ...m.konum, lat, lng }; m.guncel = new Date().toISOString();
      const paket = paketle({ konum: m.konum });
      API.mesajGuncelle(m.id, paket).catch(() => {});
    });
  }, 30000);
  S.canliKonum[m.id] = t;
}
async function canliKonumDurdur(m) {
  clearInterval(S.canliKonum[m.id]); delete S.canliKonum[m.id];
  m.konum = { ...m.konum, bitis: now() };
  const paket = paketle({ konum: m.konum });
  await API.mesajGuncelle(m.id, paket); render();
}
function konumAl(cb, hata = () => {}) {
  if (!navigator.geolocation) return hata("Bu cihaz veya tarayıcı konum paylaşmayı desteklemiyor.");
  const ok = p => cb(p.coords.latitude, p.coords.longitude);
  const yaz = e => hata(e.code === 1 ? "Konum izni kapalı. Telefon ayarlarından tarayıcıya / bu siteye konum izni ver." :
    e.code === 3 ? "Konum zamanında alınamadı. Açık alana çıkıp tekrar dene." : "Konum alınamadı. Telefonun Konum (GPS) ayarı açık mı?");
  navigator.geolocation.getCurrentPosition(ok, e => {
    if (e.code === 1) return yaz(e);
    navigator.geolocation.getCurrentPosition(ok, yaz, { enableHighAccuracy: false, timeout: 20000, maximumAge: 600000 });
  }, { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 });
}

/* Sesli mesaj */
async function kayitBasla() {
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    // iPhone ve Android'in ikisinde de çalan format: önce mp4 (AAC), olmazsa webm
    const tip = ["audio/mp4", "audio/aac", "audio/webm;codecs=opus", "audio/webm"].find(t => window.MediaRecorder?.isTypeSupported?.(t));
    const r = tip ? new MediaRecorder(st, { mimeType: tip }) : new MediaRecorder(st), parca = [];
    r.ondataavailable = e => { if (e.data && e.data.size) parca.push(e.data); };   // S.kayit'e bağlı değil: son parça kaybolmaz
    S.kayit = { bas: now(), parca, rec: r, st }; r.start(500);
    S.ekMenu = false; render();
    S.kayitT = setInterval(() => { const el = $("#recT"); if (el && S.kayit) el.textContent = sure((now() - S.kayit.bas) / 1000); }, 500);
  } catch (_) { toast("Mikrofon izni verilmedi."); }
}
function kayitBitir(gonder) {
  const k = S.kayit; if (!k) return; clearInterval(S.kayitT); S.kayit = null; const sn = Math.max(1, Math.round((now() - k.bas) / 1000));
  k.rec.onstop = () => { k.st.getTracks().forEach(t => t.stop());
    const tip = (k.rec.mimeType || "audio/webm").split(";")[0], blob = new Blob(k.parca, { type: tip });
    if (!gonder) return render();
    if (!blob.size) { render(); return toast("⚠️ Ses kaydedilemedi, tekrar dene."); }
    gonderMsg({ tur: "ses", sn }, blob); };
  k.rec.stop();
}
function kucult(f, cb, max = 1280, kare = false, ayna = false) {
  const u = URL.createObjectURL(f), i = new Image();
  i.onload = () => {
    const c = document.createElement("canvas"), x = c.getContext("2d");
    const aynala = () => { if (ayna) { x.translate(c.width, 0); x.scale(-1, 1); } };
    if (kare) { const k = Math.min(i.width, i.height), boy = Math.min(max, k); c.width = c.height = boy; aynala(); x.drawImage(i, (i.width - k) / 2, (i.height - k) / 2, k, k, 0, 0, boy, boy); }
    else { const s = Math.min(1, max / Math.max(i.width, i.height)); c.width = Math.round(i.width * s); c.height = Math.round(i.height * s); aynala(); x.drawImage(i, 0, 0, c.width, c.height); }
    URL.revokeObjectURL(u); c.toBlob(b => cb(b), "image/jpeg", 0.82); };
  i.onerror = () => toast("Fotoğraf açılamadı"); i.src = u;
}

/* ======================= HİKAYELER ======================= */
function hikayeSirasi() { const me = S.user.id, ak = aktifHikayeler(), yeni = u => ak.some(h => h.uid === u && !h.goren.includes(me));
  return [...new Set(ak.filter(h => h.uid !== me).map(h => h.uid))].sort((a, b) => yeni(b) - yeni(a)); }
function hikayeAc(uid) { hikayeKisileri(); const me = S.user.id, l = aktifHikayeler().filter(h => h.uid === uid); if (!l.length) return;
  const i = uid === me ? 0 : l.findIndex(h => !h.goren.includes(me)); S.hv = { uid, i: i < 0 ? 0 : i }; hikayeGoster(); }
async function hikayeGoster() {
  clearTimeout(S.hvT); S.hvDur = false; const box = $("#storyBox"); if (!S.hv) { box.innerHTML = ""; return; }
  const me = S.user.id, l = aktifHikayeler().filter(h => h.uid === S.hv.uid), h = l[S.hv.i]; if (!h) return hikayeKapat();
  if (!h.goren.includes(me)) { h.goren.push(me); if (h.uid !== me) API.hikayeGordum(h.id); }
  S.hv.cur = h.id;
  const u = uye(h.uid), gor = h.goren.filter(x => x !== me);
  box.innerHTML = `<div class="sv" role="dialog" aria-label="Hikaye">
   <div class="bars">${l.map((x, j) => `<span><i class="${j<S.hv.i?"full":j===S.hv.i&&h.url?"run":""}"></i></span>`).join("")}</div>
   <div class="svh">${av(h.uid)}<b>${esc(h.uid===me?"Hikayen":u.ad)}</b><small>${once(h.ts)}</small><button class="x" data-svx aria-label="Kapat">✕</button></div>
   ${h.url?`<img src="${h.url}" alt="Hikaye fotoğrafı" draggable="false" oncontextmenu="return false">`:`<div style="flex:1;display:grid;place-items:center">Yükleniyor...</div>`}
   <div class="svf">${h.uid===me?`<span class="grow">👁 ${gor.length} görüntüleme${gor.length?": "+gor.map(x => esc(uye(x).ad.split(" ")[0])).join(", "):""}</span><button class="btn sm" data-svdel>Sil</button>`
   :`<form id="fSvy" class="row grow" style="flex-wrap:nowrap"><input id="svy" placeholder="${esc(u.ad.split(" ")[0])} kişisine yanıt gönder" autocomplete="off"><button class="send" aria-label="Gönder">➤</button></form>`}</div></div>`;
  if (!h.url) { try { h.url = URL.createObjectURL(await API.indir("hikaye", h.yol)); } catch (_) { return hikayeIleri(); } if (S.hv?.cur === h.id) hikayeGoster(); return; }
  S.hvBas = now(); S.hvKalan = 5000; S.hvT = setTimeout(hikayeIleri, 5000);
}
/* Görüntüleyici açıkken sıra sabit kalır (görülen hikaye sona kaymasın) */
const hikayeKisileri = () => S.hvSira || (S.hvSira = [...(aktifHikayeler().some(h => h.uid === S.user.id) ? [S.user.id] : []), ...hikayeSirasi()]);
function hikayeKisiGec(yon) {
  if (!S.hv) return; const l = hikayeKisileri(), i = l.indexOf(S.hv.uid) + yon;
  if (i < 0 || i >= l.length) return hikayeKapat();
  S.hv = { uid: l[i], i: 0 }; if (yon > 0) return hikayeAc(l[i]); hikayeGoster();
}
function hikayeDurdur() { if (!S.hv || S.hvDur) return; S.hvDur = true; clearTimeout(S.hvT); S.hvKalan = Math.max(300, S.hvKalan - (now() - S.hvBas)); const b = $(".bars i.run"); if (b) b.style.animationPlayState = "paused"; }
function hikayeDevam() { if (!S.hv || !S.hvDur) return; S.hvDur = false; S.hvBas = now(); const b = $(".bars i.run"); if (b) b.style.animationPlayState = "running"; S.hvT = setTimeout(hikayeIleri, S.hvKalan); }
/* Dokun: sağ = sonraki, sol = önceki · Sola/sağa kaydır: sonraki/önceki kişi · Aşağı kaydır: kapat · Basılı tut: durdur */
(() => {
  const kutu = document.getElementById("storyBox"); let bas = null;
  kutu.addEventListener("pointerdown", e => {
    if (!S.hv || e.target.closest(".svh,.svf")) return;
    bas = { x: e.clientX, y: e.clientY, t: now() }; hikayeDurdur();
  });
  kutu.addEventListener("pointerup", e => {
    if (!bas) return; const dx = e.clientX - bas.x, dy = e.clientY - bas.y, sure = now() - bas.t; bas = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) return hikayeKisiGec(dx < 0 ? 1 : -1);
    if (dy > 80 && Math.abs(dy) > Math.abs(dx)) return hikayeKapat();
    if (sure > 350) return hikayeDevam();
    S.hvDur = false; return e.clientX > window.innerWidth * 0.35 ? hikayeIleri() : hikayeGeri();
  });
  kutu.addEventListener("pointercancel", () => { bas = null; hikayeDevam(); });
})();
function hikayeIleri() { if (!S.hv) return; const l = aktifHikayeler().filter(h => h.uid === S.hv.uid);
  if (S.hv.i < l.length - 1) { S.hv.i++; return hikayeGoster(); }
  const sira = hikayeKisileri(), sonraki = sira[sira.indexOf(S.hv.uid) + 1]; sonraki !== undefined ? hikayeAc(sonraki) : hikayeKapat(); }
function hikayeGeri() { if (!S.hv) return; if (S.hv.i > 0) { S.hv.i--; return hikayeGoster(); } const l = hikayeKisileri(), i = l.indexOf(S.hv.uid); if (i > 0) { S.hv = { uid: l[i - 1], i: 0 }; return hikayeGoster(); } hikayeGoster(); }
function hikayeKapat() { clearTimeout(S.hvT); S.hvDur = false; S.hvSira = null; S.hv = null; $("#storyBox").innerHTML = ""; render(); }

/* ======================= FOTOĞRAF GÖRÜNTÜLEYİCİ (yakınlaştır, kaydır, indir) ======================= */
function fotoAc(url, ad) {
  const box = document.createElement("div"); box.className = "lb"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Fotoğraf");
  box.innerHTML = `<div class="lbust"><a class="btn sm" href="${url}" download="${esc(ad)}">⬇️ İndir</a><span class="grow"></span><button class="btn sm" data-lbz="-">−</button><button class="btn sm" data-lbz="+">+</button><button class="icb" data-lbkapat aria-label="Kapat">✕</button></div>
   <div class="lbalan"><img src="${url}" alt="Fotoğraf" draggable="false"></div><div class="lbalt meta">İki parmakla veya çift dokunarak yakınlaştır</div>`;
  document.body.appendChild(box); document.body.style.overflow = "hidden";
  const img = box.querySelector("img"), alan = box.querySelector(".lbalan"), p = new Map();
  let sc = 1, tx = 0, ty = 0, bas = null, sonDokunma = 0;
  const uygula = () => { sc = Math.min(6, Math.max(1, sc)); if (sc === 1) { tx = ty = 0; } img.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`; };
  const kapat = () => { box.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", tus); };
  const tus = e => { if (e.key === "Escape") kapat(); };
  document.addEventListener("keydown", tus);
  box.addEventListener("click", e => {
    if (e.target.closest("[data-lbkapat]") || e.target === alan) return kapat();
    const z = e.target.closest("[data-lbz]"); if (z) { sc *= z.dataset.lbz === "+" ? 1.5 : 1 / 1.5; uygula(); }
  });
  alan.addEventListener("wheel", e => { e.preventDefault(); sc *= e.deltaY < 0 ? 1.15 : 1 / 1.15; uygula(); }, { passive: false });
  alan.addEventListener("pointerdown", e => {
    p.set(e.pointerId, { x: e.clientX, y: e.clientY }); alan.setPointerCapture(e.pointerId);
    if (p.size === 1) { const t = Date.now(); if (t - sonDokunma < 300) { sc = sc > 1 ? 1 : 2.5; uygula(); } sonDokunma = t; }
    bas = { sc, tx, ty, nok: [...p.values()].map(v => ({ ...v })) };
  });
  alan.addEventListener("pointermove", e => {
    if (!p.has(e.pointerId)) return; p.set(e.pointerId, { x: e.clientX, y: e.clientY }); const n = [...p.values()];
    if (n.length >= 2 && bas.nok.length >= 2) { const m = (a, b) => Math.hypot(a.x - b.x, a.y - b.y); sc = bas.sc * m(n[0], n[1]) / m(bas.nok[0], bas.nok[1]); uygula(); }
    else if (n.length === 1 && sc > 1) { tx = bas.tx + n[0].x - bas.nok[0].x; ty = bas.ty + n[0].y - bas.nok[0].y; uygula(); }
  });
  const birak = e => { p.delete(e.pointerId); bas = { sc, tx, ty, nok: [...p.values()].map(v => ({ ...v })) }; };
  alan.addEventListener("pointerup", birak); alan.addEventListener("pointercancel", birak);
}

/* Basılı tut: mesaj seçme, sohbet / kart / üye seçenekleri */
(() => { let t = null, x0 = 0, y0 = 0, hedef = null;
  const calistir = el => { clearTimeout(t); t = null; S.uzunT = now(); S.uzunYut = true; if (navigator.vibrate) navigator.vibrate(30);
    if (el.dataset.msg) { const id = +el.dataset.msg; if (id < 0) return; S.menu = null; S.secili = id; return render(); }
    const [tip, id] = el.dataset.uzun.split(":"); S.sohbetSil = null; S.sheet = { tip, id: tip === "chat" || tip === "uye" ? id : +id }; render(); };
  document.addEventListener("pointerdown", e => { S.uzunYut = false; hedef = e.target.closest("[data-uzun],[data-msg]"); if (!hedef || e.target.closest("a,[data-play],[data-buyut],[data-durdur]")) return hedef = null;
    x0 = e.clientX; y0 = e.clientY; const el = hedef; clearTimeout(t); t = setTimeout(() => calistir(el), 500); });
  document.addEventListener("pointermove", e => { if (t && Math.hypot(e.clientX - x0, e.clientY - y0) > 10) { clearTimeout(t); t = null; } });
  ["pointerup", "pointercancel"].forEach(ev => document.addEventListener(ev, () => { clearTimeout(t); t = null; }));
  window.addEventListener("scroll", () => { clearTimeout(t); t = null; }, { passive: true });
  document.addEventListener("contextmenu", e => { const el = e.target.closest("[data-uzun],[data-msg]"); if (!el || e.target.closest("a")) return; e.preventDefault(); if (now() - (S.uzunT || 0) > 800) calistir(el); });
})();

/* ======================= OLAYLAR ======================= */
document.addEventListener("click", e => {
  if (e.target.closest("a")) return;
  if (e.target.matches("[data-buyut]")) { const m = msgBul(+e.target.dataset.buyut); if (m?.url) fotoAc(m.url, "asphalt-riders-" + m.id + ".jpg"); return; }
  if (S.uzunYut) { S.uzunYut = false; return; }
  const t = e.target.closest("button,[data-tab],[data-grupbilgi],[data-hk],[data-msg],[data-sheetx]"); if (!t) return; const d = t.dataset;
  if ("sheetx" in d) { S.sheet = null; S.sohbetSil = null; return render(); }
  if ("sheetsil" in d) { S.sheet.onay = true; return render(); }
  if (d.adform) { S.sheet = { tip: "uye", id: d.adform, adForm: true }; render(); return $("#yad")?.focus(); }
  if (t.closest("#sheetBox") && !t.closest("form") && !("sohbetsil" in d) && !("sohbetsilonay" in d) && !("sessiz" in d)) S.sheet = null;
  if (d.mode) { S.loginMode = d.mode; S.err = ""; S.bilgi = ""; return render(); }
  if ((S.durum === "bekliyor" || S.durum === "hata") && "yenile" in d) return baslat();
  if (t.id === "cikis") return dene(async () => { await Bildirim.cikis(); await API.cikis(); location.reload(); });
  if (S.durum !== "hazir") return;
  const me = S.user.id;
  if (d.tab) { if (masaAktif() && d.tab !== "sohbet") { S.chatOpen = null; S.grupBilgi = false; } S.tab = d.tab; S.uyeDetay = null; ayarYaz("sekme", d.tab); S.fotoMenu = false; S.hikayeMenu = false; render(); return window.scrollTo(0, 0); }
  if ("tema" in d) { const t = ayarOku().tema || "oto", i = TEMALAR.findIndex(x => x[0] === t), y = TEMALAR[(i + 1) % 3]; ayarYaz("tema", y[0]); temaUygula(); render(); return toast(y[1] + " " + y[2]); }
  if ("masa" in d) { const y = !ayarOku().masaustu; ayarYaz("masaustu", y); render(); return toast(y ? "🖥️ Masaüstü modu açık" : "📱 Telefon görünümü"); }
  if (d.rsvp) { const [id, v] = d.rsvp.split(":"), ev = S.etkinlikler.find(x => x.id == id), yeni = ev.katilim[me] === v ? null : v;
    ev.katilim[me] = yeni || undefined; render(); return dene(() => API.katil(+id, yeni)); }
  if (d.delduyuru) return dene(async () => { await API.duyuruSil(+d.delduyuru); await yukleDuyurular(); render(); }, "Duyuru silindi");
  if (d.deletk) return dene(async () => { await API.etkinlikSil(+d.deletk); await yukleEtkinlikler(); render(); }, "Etkinlik silindi");
  if (d.onay) return dene(async () => { await API.uyeOnayla(d.onay); await yukleUyeler(); await yukleSohbetler(); render(); }, "Üye onaylandı");
  if (d.red) return dene(async () => { await API.uyeReddet(d.red); await yukleUyeler(); render(); }, "Başvuru reddedildi");
  if (d.rol) { const m = uye(d.rol), yeni = m.rol === "yardimci" ? "uye" : "yardimci";
    return dene(async () => { await API.rolDegistir(m.id, yeni); await yukleUyeler(); render(); }, yeni === "yardimci" ? "Yönetici yapıldı (tüm yetkiler açık)" : "Yöneticilikten alındı"); }
  if (d.yetkiac) { S.uyeDetay = d.yetkiac; S.tab = "uyeler"; S.yetkiAcik = S.yetkiAcik === d.yetkiac ? null : d.yetkiac; return render(); }
  if (d.yetki) { const [uid, k] = d.yetki.split(":"), m = uye(uid), y = { ...(m.yetkiler || {}) }; y[k] = !y[k]; m.yetkiler = y; render();
    return dene(async () => { await API.yetkiAyarla(uid, y); await yukleUyeler(); render(); }); }
  if (d.uye) { S.uyeDetay = d.uye; S.yetkiAcik = null; render(); return window.scrollTo(0, 0); }
  if ("uyegeri" in d) { S.uyeDetay = null; S.yetkiAcik = null; return render(); }
  if (d.gizle) { const m = uye(d.gizle), yeni = !m.gizli;
    return dene(async () => { await API.gizle(m.id, yeni); await yukleUyeler(); render(); }, yeni ? "🙈 " + m.ad + " listeden gizlendi" : "👁️ " + m.ad + " listede görünüyor"); }
  if (d.sustur) { const m = uye(d.sustur), yeni = !m.susturuldu;
    return dene(async () => { await API.sustur(m.id, yeni); await yukleUyeler(); render(); }, yeni ? m.ad + " grupta susturuldu" : "Susturma kaldırıldı"); }
  if (d.pay) { const [uid, ay] = d.pay.split("|"), od = !S.aidat.odemeler[d.pay]; S.aidat.odemeler[d.pay] = od; render(); return dene(() => API.odemeDegistir(uid, ay, od)); }
  if (t.id === "aidatDur") return dene(async () => { await API.aidatAyar({ aktif: false }); await yukleAidat(); render(); }, "Aidat durduruldu");
  if ("aidatform" in d) { S.aidatForm = !S.aidatForm; return render(); }
  if (d.kopyalametin !== undefined) { const v = d.kopyalametin; return navigator.clipboard?.writeText(v).then(() => toast("📋 Kopyalandı"), () => toast("Kopyalanamadı: " + v)); }
  if (t.id === "bildirimAc") return Bildirim.ac();
  if ("fotomenu" in d) { S.fotoMenu = !S.fotoMenu; return render(); }
  if ("fotosil" in d) return dene(async () => { await API.fotoSil(S.user.foto); await yukleUyeler(); render(); }, "Profil fotoğrafı silindi");
  if ("hikayemenu" in d) { S.hikayeMenu = !S.hikayeMenu; return render(); }
  if ("grupbilgi" in d) { S.grupBilgi = !S.grupBilgi; S.scrollBottom = !S.grupBilgi; render(); return S.grupBilgi && window.scrollTo(0, 0); }
  if ("grupkapat" in d) { const c = chatBul(GRUP), yeni = !c.kapali;
    return dene(async () => { await API.grupAyarla(null, yeni); c.kapali = yeni; render(); }, yeni ? "Grup kapatıldı" : "Grup açıldı"); }
  if ("chat" in d) return openChat(d.chat);
  if ("back" in d) { S.emojiAcik = false; if (S.kayit) kayitBitir(false); S.sessizMenu = false; S.konumSec = null; S.duzenle = null; S.menu = null; S.chatOpen = null; S.grupBilgi = false; S.secili = null; S.yanit = null; S.ekMenu = false; S.bahsHedef = null; render(); return window.scrollTo(0, 0); }
  if ("dm" in d) return dene(async () => { const id = await API.dmAc(d.dm); if (!chatBul(id)) await yukleSohbetler(); openChat(id); });
  if ("yeni" in d) { S.yeniSohbet = !S.yeniSohbet; return render(); }
  if ("eski" in d) return dene(eskiYukle);
  if ("bahsgit" in d) { const el = document.getElementById("m" + S.bahsHedef); S.bahsHedef = null; t.remove();
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("parla"); setTimeout(() => el.classList.remove("parla"), 2200); } return; }
  if (d.oneri) { const inp = $("#msgIn"), pos = inp.selectionStart ?? inp.value.length, once = inp.value.slice(0, pos).replace(/@[\p{L}0-9._]*$/u, "@" + d.oneri + " ");
    inp.value = once + inp.value.slice(pos); S.draft[S.chatOpen] = inp.value; $("#oneriler").innerHTML = ""; inp.focus(); inp.setSelectionRange(once.length, once.length);
    $("[data-send]").hidden = false; $("[data-mic]").hidden = true; return; }
  if ("send" in d) { const v = (S.draft[S.chatOpen] || "").trim(); if (!v) return; S.draft[S.chatOpen] = "";
    if (S.duzenle) return mesajDuzenle(S.duzenle, v);
    return gonderMsg({ text: v }); }
  if ("mic" in d) return kayitBasla();
  if ("recx" in d) return kayitBitir(false);
  if ("recok" in d) return kayitBitir(true);
  if (d.tekgor) { const m = msgBul(+d.tekgor); if (!m || S.tekYukleniyor) return; S.tekYukleniyor = true; toast("Açılıyor...");
    return API.tekAc(m.id).then(async r => { const b = await (await fetch(r.url)).blob(); (S.tekAcildi ||= new Set()).add(m.id); (S.tekGoren[m.id] ||= []).push(S.user.id);
      tekGoster(URL.createObjectURL(b), m); }).catch(e => { (S.tekAcildi ||= new Set()).add(m.id); render(); toast("⚠️ " + e.message); }).finally(() => S.tekYukleniyor = false); }
  if (d.sec !== undefined) { const [amac, kamera] = d.sec.split(":"); return dosyaSec(amac, kamera); }
  if ("onizlemex" in d) { URL.revokeObjectURL(S.onizleme.url); S.onizleme = null; return render(); }
  if ("tekac" in d) { S.onizleme.tek = !S.onizleme.tek; return render(); }
  if ("onizlemegonder" in d) { const o = S.onizleme; S.onizleme = null; render(); URL.revokeObjectURL(o.url);
    return gonderMsg(o.tek ? { tur: "foto", tek: true } : { tur: "foto" }, o.blob, o.chat || S.chatOpen); }
  if ("ek" in d) { S.ekMenu = !S.ekMenu; S.emojiAcik = false; return render(); }
  if ("emoji" in d) { S.emojiAcik = !S.emojiAcik; S.ekMenu = false; render(); if (!S.emojiAcik) $("#msgIn")?.focus(); else { document.activeElement?.blur(); asagiKaydir(); } return; }
  if (d.emokat !== undefined) { S.emojiKat = +d.emokat; return render(); }
  if (d.emo) { const inp = $("#msgIn"); if (!inp) return; const p = inp.selectionStart ?? inp.value.length;
    inp.value = inp.value.slice(0, p) + d.emo + inp.value.slice(inp.selectionEnd ?? p); const y = p + d.emo.length; try { inp.setSelectionRange(y, y); } catch (_) {}
    S.draft[S.chatOpen] = inp.value; $("[data-send]").hidden = false; $("[data-mic]").hidden = true;
    try { localStorage.setItem("ar-emoji-son", JSON.stringify([d.emo, ...emojiSon().filter(x => x !== d.emo)].slice(0, 32))); } catch (_) {} return; }
  if (d.konumsec) { S.ekMenu = false; S.konumSec = { tur: d.konumsec, sure: d.konumsec === "canli" ? 15 : 60 }; return render(); }
  if (d.konumsure) { S.konumSec.sure = +d.konumsure; return render(); }
  if ("konumiptal" in d) { S.konumSec = null; return render(); }
  if ("konumgonder" in d) { const { tur, sure } = S.konumSec, chatId = S.chatOpen; S.konumSec = null; render(); toast("📍 Konum alınıyor...");
    return konumAl((lat, lng) => gonderMsg({ konum: { lat, lng, dk: tur === "canli" ? sure : 0, sure, bitis: sure ? now() + sure * 6e4 : 0 } }, null, chatId), m => toast("⚠️ " + m)); }
  if ("sessizmenu" in d) { S.sessizMenu = !S.sessizMenu; S.sohbetSil = null; return render(); }
  if ("sohbetsil" in d) { S.sohbetSil = d.sohbetsil || null; return render(); }
  if ("sohbetsilonay" in d) { const c = chatBul(S.sheet?.tip === "chat" ? S.sheet.id : S.chatOpen), sil = S.sohbetSil === "sil"; c.temiz = now(); S.sohbetSil = null; S.sessizMenu = false; S.sheet = null;
    if (sil && S.chatOpen === c.id) { S.chatOpen = null; S.tab = "sohbet"; } render();
    return dene(() => API.sohbetTemizle(c.id), sil ? "🗑️ Sohbet silindi" : "🧹 Sohbet temizlendi"); }
  if (d.sessiz) { const id = S.sheet?.tip === "chat" ? S.sheet.id : S.chatOpen, v = d.sessiz; S.sessizMenu = false; S.sheet = null;
    if (v === "kaldir") { delete S.sessiz[id]; render(); return dene(() => API.sessizAyarla(id, false), "🔔 Bu sohbetin bildirimleri açıldı"); }
    const dk = +v, bitis = dk ? new Date(now() + dk * 6e4).toISOString() : null; S.sessiz[id] = dk ? now() + dk * 6e4 : Infinity; render();
    return dene(() => API.sessizAyarla(id, bitis), "🔕 Sohbet sessize alındı, bildirim gelmeyecek"); }
  if ("bilgi" in d) { S.menu = "bilgi"; return render(); }
  if ("menusil" in d) { S.menu = "sil"; return render(); }
  if ("menuiptal" in d) { S.menu = null; S.secili = null; return render(); }
  if ("bendensil" in d) { const id = S.secili; S.gizli.add(id); S.secili = null; S.menu = null; render(); return dene(() => API.bendenSil(id), "Mesaj senden silindi"); }
  if ("herkestensil" in d) { const m = msgBul(S.secili); S.secili = null; S.menu = null;
    return dene(async () => { await API.herkestenSil(m.id); if (m.medya && m.from === me) API.dosyaSil(m.medya.kova || "medya", [m.medya.yol]).catch(() => {});
      clearInterval(S.canliKonum[m.id]); delete S.canliKonum[m.id]; Object.assign(m, { silindi: true, text: "", tur: null, konum: null, medya: null, url: null }); delete S.tepki[m.id]; render(); }, "Mesaj herkesten silindi"); }
  if ("duzenle" in d) { const m = msgBul(S.secili); S.duzenle = m.id; S.draft[S.chatOpen] = m.text; S.secili = null; render(); const i = $("#msgIn"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } return; }
  if ("duzenlex" in d) { S.duzenle = null; S.draft[S.chatOpen] = ""; return render(); }
  if ("kopyala" in d) { const m = msgBul(S.secili); S.secili = null; render();
    return navigator.clipboard?.writeText(m.text).then(() => toast("Kopyalandı"), () => toast("Kopyalanamadı")); }
  if ("react" in d) { const m = msgBul(S.secili), tp = S.tepki[m.id] ||= {}, yeni = tp[me] === d.react ? null : d.react;
    if (yeni) tp[me] = yeni; else delete tp[me]; S.secili = null; render(); return dene(() => API.tepki(m.id, m.chat, yeni)); }
  if ("reply" in d) { S.yanit = S.secili; S.secili = null; render(); return $("#msgIn") && $("#msgIn").focus(); }
  if ("yanitx" in d) { S.yanit = null; return render(); }
  if ("play" in d) { const m = msgBul(+d.play), w = t.parentElement.querySelector(".wave"); w.classList.remove("playing"); void w.offsetWidth; w.classList.add("playing");
    if (!m.url) return; const a = S.calan && S.calan.src === m.url ? S.calan : (S.calan && S.calan.pause(), S.calan = new Audio(m.url));
    if (!a.paused) { a.pause(); w.classList.remove("playing"); return; }
    a.currentTime = 0; a.play().catch(() => toast("⚠️ Bu ses dosyası açılamıyor (eski kayıt bozuk olabilir).")); return; }
  if ("durdur" in d) return dene(() => canliKonumDurdur(msgBul(+d.durdur)), "Canlı konum durduruldu");
  if ("msg" in d) { if (S.secili) { S.menu = null; S.secili = null; render(); } return; }
  if ("hk" in d) return hikayeAc(d.hk);
  if ("svx" in d) return hikayeKapat();
  if ("svp" in d) return hikayeGeri();
  if ("svn" in d) return hikayeIleri();
  if ("svdel" in d) { const h = S.hikayeler.find(x => x.id === S.hv.cur); return dene(async () => { await API.hikayeSil(h.id, h.yol); S.hikayeler = S.hikayeler.filter(x => x.id !== h.id); hikayeGoster(); }, "Hikaye silindi"); }
  if (d.oy) { const [aid, i] = d.oy.split(":"), a = S.anketler.find(x => x.id == aid), s = a.sec[i], vardi = s.oy.includes(me);
    if (!a.coklu) a.sec.forEach(x => x.oy = x.oy.filter(y => y !== me)); else s.oy = s.oy.filter(y => y !== me); if (!vardi) s.oy.push(me); render();
    return dene(() => API.oyVer(a.id, +i, a.coklu, vardi)); }
  if (d.anketsil) return dene(async () => { await API.anketSil(+d.anketsil); await yukleAnketler(); render(); }, "Anket silindi");
});
let sonYaziyor = 0;
document.addEventListener("input", e => {
  if (e.target.id === "bu") { const p = e.target.selectionStart, v = kadiDuzelt(e.target.value); if (v !== e.target.value) { e.target.value = v; try { e.target.setSelectionRange(p, p); } catch (_) {} } return; }
  if (e.target.id !== "msgIn") return; S.draft[S.chatOpen] = e.target.value; const bos = !e.target.value.trim();
  $("[data-send]").hidden = bos; $("[data-mic]").hidden = !bos; oneriGuncelle(e.target);
  if (!bos && now() - sonYaziyor > 2500) { sonYaziyor = now(); Canli?.yaziyor(S.chatOpen); }
});
document.addEventListener("keydown", e => {
  if (e.target.id === "msgIn" && e.key === "Enter") { e.preventDefault(); const ilk = $(".oneri"); if (ilk) return ilk.click(); $("[data-send]").click(); }
  if (e.key === "Enter" && e.target.matches("[data-grupbilgi]")) e.target.click();
});
document.addEventListener("focusin", e => { if (e.target.id === "svy") { clearTimeout(S.hvT); const b = $(".bars i.run"); if (b) b.style.animationPlayState = "paused"; } });
/* Tek, kalıcı dosya seçici: ekran yenilense de kaybolmaz (fotoğraf gönderme hatasının çözümü) */
const secici = Object.assign(document.createElement("input"), { type: "file", accept: "image/*", hidden: true });
document.body.appendChild(secici);
function dosyaSec(amac, kamera) {
  secici.value = ""; secici.dataset.amac = amac; secici.dataset.chat = S.chatOpen || "";
  if (kamera) secici.setAttribute("capture", kamera); else secici.removeAttribute("capture");
  secici.click();
}
secici.addEventListener("change", () => {
  const f = secici.files && secici.files[0]; if (!f) return;
  const ayna = secici.getAttribute("capture") === "user", amac = secici.dataset.amac, chat = secici.dataset.chat;   // ön kamera: ekranda görüldüğü gibi (ayna) gönder
  if (amac === "sohbet") { toast("📷 Fotoğraf hazırlanıyor..."); kucult(f, b => { S.onizleme = { blob: b, url: URL.createObjectURL(b), chat, tek: false }; S.ekMenu = false; render(); }, 1280, false, ayna); }
  else if (amac === "hikaye") { S.hikayeMenu = false; toast("Hikaye yükleniyor..."); kucult(f, b => dene(async () => {
    const yol = await API.yukle("hikaye", Date.now() + ".jpg", b); await API.hikayeEkle(yol); await yukleHikayeler(); render(); }, "Hikayen paylaşıldı · 24 saat görünür"), 1440, false, ayna); }
  else if (amac === "profil") { S.fotoMenu = false; toast("Fotoğraf yükleniyor..."); kucult(f, b => dene(async () => {
    await API.fotoYukle(b, S.user.foto); await yukleUyeler(); render(); }, "Profil fotoğrafı güncellendi"), 512, true, ayna); }
  secici.value = "";
});
document.addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target.id, v = id => $("#" + id).value.trim();
  if (f === "fGiris") { const ku = v("lu"), sf = $("#lp").value; S.mesgul = true; S.err = ""; S.bilgi = ""; render();
    try { await API.giris(ku, sf); S.mesgul = false; return baslat(); } catch (er) { S.err = er.message; S.mesgul = false; return render(); } }
  if (f === "fBasvuru") { const bilgi = { username: v("bu"), eposta: v("be").toLowerCase(), sifre: $("#bp").value, ad: v("bad"), motor: v("bm"), plaka: v("bpl").toLocaleUpperCase("tr"), tel: v("bt") };
    S.mesgul = true; S.err = ""; render();
    try { await API.kayit(bilgi); S.mesgul = false; return baslat(); } catch (er) { S.err = er.message; S.mesgul = false; return render(); } }
  if (f === "fUnuttum") { const k = v("uk"); S.mesgul = true; S.err = ""; render();
    try { await API.sifreSifirla(k); S.bilgi = "Bu bilgiyle kayıtlı bir hesap varsa e-postana yenileme linki gönderdik. Gelmezse spam klasörüne bak."; S.loginMode = "giris"; }
    catch (er) { S.err = er.message; }
    S.mesgul = false; return render(); }
  if (f === "fEpostaZorunlu") { const ep = v("ez");
    try { await API.epostaKaydet(ep); S.epostam = ep.toLowerCase(); S.err = ""; toast("E-posta kaydedildi"); return baslat(); } catch (er) { S.err = er.message; return render(); } }
  if (f === "fYeniSifre") { const a = $("#ns").value, b = $("#ns2").value; if (a !== b) { S.err = "Şifreler aynı değil."; return render(); }
    try { await API.sifreDegistir(a); S.err = ""; history.replaceState(null, "", location.pathname); toast("Şifren yenilendi"); return baslat(); } catch (er) { S.err = er.message; return render(); } }
  if (S.durum !== "hazir") return;
  if (f === "fDuyuru") { const baslik = v("db"), metin = v("dm");
    return dene(async () => { await API.duyuruEkle({ baslik, metin, pin: $("#dp").checked }); await yukleDuyurular(); render(); }, "Duyuru yayınlandı, bildirimler gidiyor"); }
  if (f === "fEtk") { const e2 = { baslik: v("eb"), tarih: v("et"), saat: v("es"), yer: v("ey"), rota: v("er"), harita: v("eh") };
    return dene(async () => { await API.etkinlikEkle(e2); await yukleEtkinlikler(); render(); }, "Etkinlik oluşturuldu, bildirimler gidiyor"); }
  if (f === "fAnket") { const sec = ["ao0","ao1","ao2","ao3"].map(v).filter(Boolean); if (sec.length < 2) return toast("En az 2 seçenek gir");
    const soru = v("as");
    return dene(async () => { await API.anketEkle({ soru, secenekler: sec, coklu: $("#ac").checked, bitis: new Date(now() + (+$("#asr").value) * 36e5).toISOString() });
      await yukleAnketler(); render(); }, "Anket açıldı, bildirimler gidiyor"); }
  if (f === "fAidat") { const b = { aktif: true, tutar: +v("at"), alici: v("aal"), iban: v("aib").toUpperCase().replace(/\s+/g, " "), aciklama: v("aac") };
    if (!/^TR\d{2}[\d ]{20,30}$/.test(b.iban.replace(/\s/g, " ").trim()) || b.iban.replace(/\s/g, "").length !== 26) return toast("⚠️ IBAN TR ile başlamalı ve 26 karakter olmalı.");
    const ilk = !S.aidat.aktif; return dene(async () => { await API.aidatAyar(b); S.aidatForm = false; await yukleAidat(); render(); }, ilk ? "Aidat başlatıldı" : "Aidat bilgileri kaydedildi"); }
  if (f === "fAd") { const ad = v("yad").replace(/\s+/g, " "), uid = e.target.dataset.uid; if (ad.length < 2) return toast("⚠️ Ad en az 2 harf olmalı.");
    S.sheet = null; return dene(async () => { await API.adDegistir(uid, ad); await yukleUyeler(); if (uid === S.user.id) S.user.ad = ad; render(); }, "✏️ Ad değiştirildi"); }
  if (f === "fProfil") { const ep = v("pe");
    return dene(async () => { await API.profilGuncelle({ motor: v("pm"), plaka: v("ppl").toLocaleUpperCase("tr"), tel: v("pt") }); if (ep && ep !== S.epostam) { await API.epostaKaydet(ep); S.epostam = ep.toLowerCase(); } await yukleUyeler(); render(); }, "Profil kaydedildi"); }
  if (f === "fSifre") return dene(async () => { await API.sifreDegistir($("#ys").value); e.target.reset(); }, "Şifren değişti");
  if (f === "fToplu") { const konu = v("tk"), metin = v("tm");
    return dene(async () => { const r = await API.topluEposta(konu, metin); if (!r.brevo) return toast("E-posta servisi henüz kurulmadı."); e.target.reset(); toast("📧 " + r.gonderilen + " kişiye gönderildi"); }); }
  if (f === "fGrup") return dene(async () => { await API.grupAyarla(v("ga"), null); chatBul(GRUP).aciklama = v("ga"); render(); }, "Açıklama kaydedildi");
  if (f === "fSvy") { const txt = v("svy"); if (!txt) return; const uid = S.hv.uid; hikayeKapat();
    return dene(async () => { const id = await API.dmAc(uid); if (!chatBul(id)) await yukleSohbetler(); await gonderMsg({ text: txt, hikayeYaniti: true }, null, id); }, "Yanıtın gönderildi"); }
});

/* ======================= CANLI GÜNCELLEME ======================= */
let Canli = null, tazeleT = {};
function gecikmeli(ad, f) { clearTimeout(tazeleT[ad]); tazeleT[ad] = setTimeout(async () => { try { await f(); render(); } catch (_) {} }, 300); }
async function degisti(tablo, p) {
  const r = p.new && Object.keys(p.new).length ? p.new : p.old;
  if (tablo === "mesajlar") {
    if (p.eventType === "DELETE") { const id = p.old?.id; S.chats.forEach(c => { const i = c.mesajlar.findIndex(x => x.id === id); if (i >= 0) c.mesajlar.splice(i, 1); }); return render(); }
    const c = chatBul(r.chat_id); if (!c) return gecikmeli("sohbet", async () => { await yukleSohbetler(); await yukleSonMesajlar(); });
    const m = await mesajCoz(r), i = c.mesajlar.findIndex(x => x.id === m.id);
    if (i >= 0) { if (c.mesajlar[i].from === S.user.id && p.eventType === "INSERT") return;
      const eskiM = c.mesajlar[i]; c.mesajlar[i] = m.silindi ? { ...m } : { ...eskiM, ...m }; if (m.silindi) delete S.tepki[m.id]; }
    else if (!c.mesajlar.some(x => x.bekliyor && x.from === m.from)) {
      c.mesajlar.push(m); c.mesajlar.sort((a, b) => a.id - b.id);
      if (S.yaziyor[c.id]?.uid === m.from) delete S.yaziyor[c.id];
      if (m.from !== S.user.id) {
        if (S.chatOpen === c.id && document.visibilityState === "visible") { c.okuma[S.user.id] = now(); API.okundu(c.id).catch(() => {}); S.scrollBottom = enAltta(); }
        else toast((m.herkes ? "📣 " + uye(m.from).ad + " herkesten bahsetti" : (m.bahs || []).includes(S.user.id) ? "@ " + uye(m.from).ad + " senden bahsetti" : "💬 " + chatAd(c) + ": " + onizle(m).replace(/&[^;]+;/g, "")));
      }
    }
    return render();
  }
  if (tablo === "chat_uyeler") { const c = chatBul(r.chat_id);
    if (c && p.eventType === "UPDATE" && r.uid) { c.okuma[r.uid] = ms(r.son_okuma); return render(); }
    return gecikmeli("sohbet", async () => { await yukleSohbetler(); await yukleSonMesajlar(); }); }
  if (tablo === "hikayeler" && p.eventType === "INSERT" && r.uid && r.uid !== S.user.id) toast("📸 " + uye(r.uid).ad + " yeni hikaye paylaştı");
  if (tablo === "chats") { const c = chatBul(r.id); if (c && p.new) { c.aciklama = r.aciklama || ""; c.kapali = !!r.kapali; return render(); } return; }
  const harita = { tek_goren: yukleTekGoren, tepkiler: yukleTepkiler, duyurular: yukleDuyurular, etkinlikler: yukleEtkinlikler, katilim: yukleEtkinlikler, anketler: yukleAnketler, oylar: yukleAnketler, hikayeler: yukleHikayeler, profiles: yukleUyeler };
  if (harita[tablo]) gecikmeli(tablo, harita[tablo]);
}
function yaziyorGeldi(p) { if (p.uid === S.user?.id) return; S.yaziyor[p.chat] = { uid: p.uid, t: now() }; render(); setTimeout(render, 3600); }
function onlineGeldi(l, bakis) { S.onlineHam = [l, bakis]; S.online = l.filter(bilinen); S.bakis = Object.fromEntries(Object.entries(bakis || {}).filter(([u]) => bilinen(u)));
  if (S.durum !== "hazir") return; const imza = S.online.join(",");
  if (!S.chatOpen || S.grupBilgi) { if (imza !== S.onlineImza) { S.onlineImza = imza; render(); } return; }
  const el = $("#grupDurum"), c = chatBul(S.chatOpen); if (el && c) el.innerHTML = grupDurumYazi(c); }
const bakanlar = c => Object.entries(S.bakis || {}).filter(([u, ch]) => ch === c.id && c.uyeler.includes(u)).map(([u]) => u);
function grupDurumYazi(c) { return (c.kapali ? "🔒 Grup kapalı · " : "") + c.uyeler.filter(bilinen).length + " üye · 🟢 " + S.online.filter(u => c.uyeler.includes(u)).length + " çevrimiçi · 👀 " + bakanlar(c).length + " bakıyor"; }
function bakisGuncelle() { try { const h = S.durum === "hazir" && S.chatOpen && !S.grupBilgi && document.visibilityState === "visible" ? S.chatOpen : null;
  if (Canli && S.sonBakis !== h) { S.sonBakis = h; Canli.bak(h); } } catch (_) {} }

/* ======================= BAŞLAT ======================= */
async function baslat() {
  S.durum = "yukleniyor"; render();
  try {
    if (/error_description=/.test(location.hash)) { S.err = "Link geçersiz veya süresi dolmuş. Yeniden 'Şifremi unuttum' de."; history.replaceState(null, "", location.pathname); S.durum = "giris"; return render(); }
    const uid = await API.oturum();
    if (!uid) { S.durum = "giris"; return render(); }
    if (API.kurtarmaModu()) { S.durum = "yenisifre"; return render(); }
    S.user = await API.profilim();
    if (!S.user.onay) { S.durum = "bekliyor"; render(); clearTimeout(baslat.t); baslat.t = setTimeout(baslat, 20000); return; }
    S.anahtarHazir = Sifre.hazirla(uid).then(acik => { if (!Sifre.ayni(acik, S.user.pubkey)) API.profilGuncelle({ pubkey: acik }); }).catch(() => {});
    await hepsiniYukle();
    if (!S.epostam) { S.durum = "eposta"; S.err = ""; return render(); }
    S.durum = "hazir"; render();
    if (!Canli) Canli = API.canli(degisti, yaziyorGeldi, onlineGeldi, () => !!S.user?.gizli);
    bakisGuncelle();
    Bildirim.giris();
    API.eskiHikayelerimiTemizle().catch(() => {});
  } catch (e) { console.error(e); S.err = e.message || "Bilinmeyen hata"; S.durum = (await API.oturum().catch(() => null)) ? "hata" : "giris"; render(); }
}
API.kurtarmaDinle(() => { if (S.durum !== "yenisifre") { S.durum = "yenisifre"; render(); } });
document.addEventListener("visibilitychange", () => {
  bakisGuncelle();
  if (document.visibilityState !== "visible" || S.durum !== "hazir") return;
  API.tazele();
  gecikmeli("hepsi", async () => { await hepsiniYukle(); if (S.chatOpen) { const c = chatBul(S.chatOpen); c.okuma[S.user.id] = now(); API.okundu(c.id).catch(() => {}); } });
});
setInterval(() => { if (S.durum === "hazir" && (S.chatOpen ? !document.activeElement?.matches("input,textarea") : S.tab === "sohbet")) render(); }, 30000);
Bildirim.baslat().catch(() => {});
baslat();

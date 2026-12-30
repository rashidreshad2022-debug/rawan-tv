{
const $ = i => document.getElementById(i), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const yt = id => 'https://www.youtube.com/watch?v=' + id, pl = id => 'https://www.youtube.com/playlist?list=' + id;
const PLAY = '<svg viewBox="0 0 24 24"><path d="M5 3l16 9-16 9z"/></svg>';

/* header */
const head = $('top'); const solid = () => head.classList.toggle('solid', scrollY > innerHeight * .9); solid();
$('menu').onclick = () => { const o = $('nav').classList.toggle('open'); $('menu').setAttribute('aria-expanded', o); head.classList.toggle('solid', o || scrollY > innerHeight * .9); };
$('nav').onclick = () => { $('nav').classList.remove('open'); $('menu').setAttribute('aria-expanded', false); };

/* چهار چوکات: four frames you travel through */
const WORLDS = [
  ['موسیقی', 'هنگامه، وحید صابری، استاد شادکام، کیانوش رحیمی، قیس الفت', ''],
  ['خنده', 'ابراهیم عابد، سیر متین، نبی روشن', 'low end'],
  ['رسانه', 'نظیره کریمی، لطف‌الله نجفی‌زاده، همایون دانشیار', 'end'],
  ['سیاست و قلم', 'شینکۍ کړوخېل، عبدالباري جهاني', 'low']];
const GAP = 1000, cam = $('cam');
cam.innerHTML = WORLDS.map((w, i) => `<div class="fr" style="transform:translateZ(${-i * GAP}px)"></div><div class="ft ${w[2]}" style="transform:translateZ(${-i * GAP}px)"><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join('') +
  `<div id="cc" style="transform:translate(-50%,-50%) translateZ(${-4 * GAP}px)"><img src="img/chawkat.png" alt="چهار چوکات"></div>`;
const frs = [...cam.querySelectorAll('.fr')], fts = [...cam.querySelectorAll('.ft')], sec = $('chawkat');
const tunnel = () => {
  const r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || still) return;
  const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight) * 1.08)), z = -140 + p * (4 * GAP + 60);
  cam.style.transform = `translateZ(${z}px) rotateZ(${Math.sin(p * 9) * 1.6}deg)`;
  frs.forEach((f, i) => { const d = z - i * GAP; f.style.opacity = d > 760 ? 0 : d > 300 ? 1 - (d - 300) / 460 : Math.max(.12, 1 + d / 4200); f.style.visibility = d > 760 ? 'hidden' : '';
    fts[i].style.opacity = Math.max(0, 1 - Math.max(0, d - 130) / 240 - Math.max(0, -d - 260) / 420); });
  $('ccopy').style.opacity = p > .93 ? 1 : 0; $('ccopy').style.pointerEvents = p > .93 ? '' : 'none';
};

/* episodes */
const EPS = [
  ['استاد شادکام', 'از خاطرات دو رئیس‌جمهور تا ۵۰۰ آهنگ ماندگار', '1:05:33', '42', 'Fg6JPHTMQvQ', 0],
  ['کیانوش رحیمی', 'از ستارهٔ افغان تا قلب میلیون‌ها افغان', '57:24', '28', 'auP2wnzdqy0', 0],
  ['شینکۍ کړوخېل', 'از وکالت تا سفارت', '59:23', '1.6', 'G-vrv6G15IM', 3],
  ['وحید صابری', 'تلخ و شیرین زندگی؛ یادش گرامی', '58:48', '91', 'tIHuynfuMxA', 0],
  ['هنگامه', '۵۱ سال آوازخوانی', '1:26:35', '111', 'X2tgqnNRISY', 0],
  ['ابراهیم عابد', 'خنداندن مردم افتخار ماست', '51:57', '19', 'I9PUdsJz9UQ', 1],
  ['سیر متین', 'از شبکهٔ خنده تا روزهای مهاجرت', '49:39', '59', 'FJrrjRlqslk', 1],
  ['عبدالباري جهاني', 'د ملي سرود شاعر خپله کیسه کوي', '1:01:47', '55', 'Al7rbbmFPMg', 3],
  ['نظیره کریمی', 'از کاخ سفید تا رسانه؛ ناگفته‌ها پس از ۴۰ سال', '57:55', '85', 'kCU2eJYZubg', 2],
  ['همایون دانشیار', '۲۰ سال حضور در رسانه', '47:11', '41', '_h3tNI017xg', 2],
  ['قیس الفت', 'ناگفته‌ها و خاطرات شنیدنی', '57:12', '29', 'VP2eZHKOSq0', 0],
  ['لطف‌الله نجفی‌زاده', 'از طلوع‌نیوز تا تلویزیون آمو', '31:51', '39', '5OpFzU7oSJ4', 2],
  ['نبی روشن', 'کمیدین محبوب کشور، قسمت اول', '32:58', '21', 'wfLNKfAta9w', 1]];
const PIC = [['theatre', 'mixer', 'mic'], ['mic', 'theatre'], ['broadcast', 'camera', 'control'], ['desk', 'radio']], reel = $('reel'); let cat = -1;
const norm = s => s.replace(/[ۍېي]/g, 'ی').replace(/ك|ګ/g, 'ک').replace(/ړ/g, 'ر').replace(/\u200c|\s/g, '');
$('find').insertAdjacentHTML('beforeend', ['همه', ...WORLDS.map(w => w[0])].map((n, i) => `<button class="chip" data-c="${i - 1}" aria-pressed="${!i}">${n}</button>`).join(''));
const tilt3 = () => { if (still) return; const m = reel.clientWidth / 2, A = innerWidth < 700 ? 12 : 26; for (const c of reel.children) { const b = c.offsetLeft - reel.scrollLeft + c.offsetWidth / 2 - reel.offsetLeft; const k = Math.max(-1, Math.min(1, (b - m) / m)); c.style.setProperty('--r', k * -A + 'deg'); c.style.setProperty('--z', -Math.abs(k) * 90 + 'px'); } };
const list = () => {
  const s = norm($('q').value), e = EPS.filter(x => (cat < 0 || x[5] === cat) && norm(x[0] + x[1]).includes(s));
  const seen = [0, 0, 0, 0];
  reel.innerHTML = e.map(x => `<a class="ep" href="${yt(x[4])}"><img src="img/${PIC[x[5]][seen[x[5]]++ % PIC[x[5]].length]}.jpg" alt="" loading="lazy"><span class="pl">${PLAY}</span><h3>${x[0]}</h3><p>${x[1]}</p><span class="meta"><span dir="ltr">${fa(x[2])}</span><span>${fa(x[3].replace('.', '٫'))} هزار بیننده</span></span></a>`).join('');
  reel.hidden = !e.length; reel.style.display = e.length ? '' : 'none'; $('none').hidden = !!e.length; reel.scrollLeft = 0; tilt3();
};
$('find').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; cat = +b.dataset.c; for (const c of $('find').querySelectorAll('.chip')) c.setAttribute('aria-pressed', c === b); list(); };
$('q').oninput = list; list(); reel.addEventListener('scroll', () => requestAnimationFrame(tilt3), { passive: true });
const step = d => reel.scrollBy({ left: d * (reel.firstElementChild.offsetWidth + 22), behavior: still ? 'auto' : 'smooth' });
$('next').onclick = () => step(-1); $('prev').onclick = () => step(1);
reel.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); step(d); } };

/* TV set */
const P = [
  ['چهار چوکات', 'گفتگو با چهره‌های هنر، خنده، رسانه و سیاست', 'theatre', 'https://www.youtube.com/@RawanTV2/videos'],
  ['یارانه', '۳۲ ویدیو؛ گفتگو با هنرمندان', 'mic', pl('PLcsM9K_z3IWxwG61p8wsz6wSJNiyE3Thy')],
  ['سفر', '۲۳ ویدیو از راه و دیدنی‌ها', 'bandeamir', pl('PLcsM9K_z3IWw5VHxmI2aYa4-4_ssN_90N')],
  ['دیدار', '۱۸ ویدیو', 'camera', pl('PLcsM9K_z3IWxToD103E56y5WbBYlZRlnV')],
  ['ستاره‌های درخشان', '۱۴ ویدیو', 'broadcast', pl('PLcsM9K_z3IWykrt1cFCvBFZCGKryHV8ML')],
  ['عید با یاران', '۱۳ ویدیو؛ ویژه‌برنامهٔ عید', 'mazar', pl('PLcsM9K_z3IWycwRIg2dNBnGl9s775FEKt')],
  ['۶۰ ثانیه', '۱۰ ویدیوی کوتاه', 'timeline', pl('PLcsM9K_z3IWxgWyEmHzQIiYmk2Cfc8CsR')],
  ['سبد ترانه', '۷ ویدیوی موسیقی', 'mixer', pl('PLcsM9K_z3IWwi8oBbNpzbZZMseDnHQ85g')],
  ['کانادا', '۴ ویدیو', 'toronto', pl('PLcsM9K_z3IWxqVZmMWjSoxMRYNqf_UH36')],
  ['راه نور', '۱۲ قسمت با موضوعات دینی', 'minaret', yt('U7twiyiBq3c')],
  ['چهار فصل', '۱ ویدیو', 'edit', pl('PLcsM9K_z3IWyfC78Zg-a2HF7Us0yDRZfR')]];
const nz = $('noise'), nx = nz.getContext('2d'); let snow = 0;
const hiss = () => { const d = nx.createImageData(160, 90); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 235; d.data[i] = v * .85; d.data[i + 1] = v; d.data[i + 2] = v; d.data[i + 3] = 255; } nx.putImageData(d, 0, 0); if (--snow > 0) requestAnimationFrame(hiss); else nz.style.opacity = 0; };
$('keys').innerHTML = P.map((p, i) => `<button data-i="${i}"><b>${fa(i + 1)}</b>${p[0]}</button>`).join('');
const chan = i => { const p = P[i]; $('pic').src = `img/${p[2]}.jpg`; $('pn').textContent = p[0]; $('pd').textContent = p[1]; $('ch').textContent = fa(String(i + 1).padStart(2, '0')); $('scr').href = p[3]; $('scr').setAttribute('aria-label', p[0] + '، تماشا در یوتیوب'); for (const b of $('keys').children) b.setAttribute('aria-pressed', +b.dataset.i === i); };
$('keys').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (!still) { snow = 16; nz.style.opacity = 1; hiss(); } chan(+b.dataset.i); };
chan(0);
const lean = (box, el, f) => { if (still) return; box.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = box.getBoundingClientRect(); f(el.style, (e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); }, { passive: true }); };
lean($('programs'), $('tv'), (s, x, y) => { s.setProperty('--ry', x * 22 + 'deg'); s.setProperty('--rx', -y * 9 + 'deg'); s.setProperty('--px', -x * 5 + '%'); s.setProperty('--py', -y * 4 + '%'); });
lean($('founders'), $('tamim'), (s, x, y) => { s.setProperty('--fy', x * 20 + 'deg'); s.setProperty('--fx', -y * 9 + 'deg'); });
/* touch screens have no pointer to follow, so the TV and the founder panel turn as the page scrolls past */
const sway = () => { if (still || !matchMedia('(hover:none)').matches) return; for (const [i, p, q] of [['tv', '--ry', '--rx'], ['tamim', '--fy', '--fx']]) { const r = $(i).getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue; const k = Math.max(-1, Math.min(1, (r.top + r.height / 2) / innerHeight * 2 - 1)); $(i).style.setProperty(p, 8 + k * 12 + 'deg'); $(i).style.setProperty(q, k * 4 + 'deg'); } };

/* radio */
const S = [['چهار چوکات', 'گفتگوهای بلند', P[0][3]], ['سبد ترانه', 'موسیقی', P[7][3]], ['یارانه', 'با هنرمندان', P[1][3]], ['ستاره‌های درخشان', 'چهره‌ها', P[4][3]], ['راه نور', 'موضوعات دینی', P[9][3]]];
$('dial').insertAdjacentHTML('afterbegin', Array.from({ length: 41 }, (_, i) => `<i class="tick" style="left:${2 + i * 2.4}%;height:${i % 10 === 5 ? 54 : i % 5 ? 18 : 32}px"></i>`).join(''));
$('bars').innerHTML = Array.from({ length: 18 }, (_, i) => `<i style="animation-duration:${.5 + (i * 37 % 60) / 70}s;animation-delay:${-i * .13}s"></i>`).join('');
let cur = -1; const tune = () => { const v = +$('tune').value, i = Math.min(4, Math.floor(v / 20.01)); $('needle').style.left = `calc(${v}% - ${v * .04}px)`; $('bars').style.opacity = 1 - Math.min(.7, Math.abs(v - (i * 20 + 10)) / 13); if (i === cur) return; cur = i; $('stn').textContent = S[i][0]; $('std').textContent = S[i][1]; $('stl').href = S[i][2]; };
$('tune').oninput = tune; tune();

/* team + photo slots: a chosen photo stays only in this browser */
const T = [['camera', 'کمره‌مین'], ['control', 'کارگردان پخش'], ['mixer', 'انجنیر صدا'], ['edit', 'ادیتور ویدیو'], ['radio', 'گویندهٔ رادیو'], ['desk', 'مدیر تولید']];
$('crew').innerHTML = T.map((t, i) => `<label class="ph"><input type="file" accept="image/*" id="f-t${i}" data-k="t${i}" aria-label="انتخاب عکس ${t[1]}"><img src="img/${t[0]}.jpg" alt="" loading="lazy"><span><b>${t[1]}</b>نام همکار</span></label>`).join('');
const show = (inp, url) => { const l = inp.parentElement, pane = l.querySelector('.pane'); if (pane) { pane.querySelector('.my')?.remove(); const m = new Image(); m.className = 'my'; m.alt = ''; m.src = url; pane.append(m); } else l.querySelector('img').src = url; };
for (const inp of document.querySelectorAll('.ph input')) {
  const k = 'rawan-photo-' + inp.dataset.k; try { const s = localStorage.getItem(k); if (s) show(inp, s); } catch { }
  inp.onchange = () => { const f = inp.files[0]; if (!f) return; const im = new Image(), u = URL.createObjectURL(f); im.onload = () => { const s = Math.min(1, 1100 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); const d = c.toDataURL('image/jpeg', .84); show(inp, d); URL.revokeObjectURL(u); try { localStorage.setItem(k, d); } catch { } }; im.src = u; };
}

/* world clocks */
const Z = [['کابل', 'Asia/Kabul'], ['هامبورگ', 'Europe/Berlin'], ['لندن', 'Europe/London'], ['تورنتو', 'America/Toronto'], ['کالیفورنیا', 'America/Los_Angeles']];
$('clk').innerHTML = Z.map((z, i) => `<div><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="${i ? '#fff' : '#f39184'}"/><circle cx="50" cy="50" r="43" fill="none" stroke="#22859a" stroke-width="1.2"/>${Array.from({ length: 12 }, (_, k) => `<path d="M50 11v${k % 3 ? 4 : 8}" stroke="#0b3f4d" stroke-width="${k % 3 ? 1.4 : 2.8}" transform="rotate(${k * 30} 50 50)"/>`).join('')}<path class="h" d="M50 54V28" stroke="#072a34" stroke-width="4.5" stroke-linecap="round"/><path class="m" d="M50 56V17" stroke="#072a34" stroke-width="2.6" stroke-linecap="round"/><path class="s" d="M50 60V14" stroke="${i ? '#e0604f' : '#fff'}" stroke-width="1.2"/><circle cx="50" cy="50" r="3.2" fill="#072a34"/></svg><b>${z[0]}</b><span class="t"></span></div>`).join('');
const tick = () => { const d = new Date(); [...$('clk').children].forEach((el, i) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: Z[i][1], hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(d).map(x => [x.type, x.value])), h = +p.hour % 24, m = +p.minute, s = +p.second; const r = (c, a) => el.querySelector(c).setAttribute('transform', `rotate(${a} 50 50)`); r('.h', h * 30 + m / 2); r('.m', m * 6 + s / 10); r('.s', s * 6); const t = fa(`${h}:${p.minute}`); const o = el.querySelector('.t'); if (o.textContent !== t) o.textContent = t; }); };
tick(); setInterval(tick, 1000);

/* about: photo cube, turns by itself and by drag */
const F = [['bandeamir', 'از دل افغانستان'], ['toronto', 'تا کانادا و جهان'], ['camera', 'تلویزیون'], ['radio', 'رادیو']], cube = $('cube');
cube.innerHTML = '<i class="sh"></i>' + F.map((f, i) => `<figure style="transform:rotateY(${i * 90}deg) translateZ(calc(var(--s)/2))"><img src="img/${f[0]}.jpg" alt="" loading="lazy" draggable="false"><figcaption>${f[1]}</figcaption></figure>`).join('') + '<i class="lid"><img src="img/logo.png" alt="" style="height:calc(var(--s)*.72);filter:brightness(0) invert(1)"></i>';
let ry = -32, vy = 0, grab = null, seen3 = false;
const spinCube = () => { if (!seen3) return; if (grab === null) { ry += -.16 + vy; vy *= .94; } cube.style.transform = `rotateX(-13deg) rotateY(${ry}deg)`; if (!still || grab !== null) requestAnimationFrame(spinCube); };
new IntersectionObserver(x => { const was = seen3; seen3 = x[0].isIntersecting; if (seen3 && !was && !still) spinCube(); }).observe($('box'));
$('box').onpointerdown = e => { grab = e.clientX; vy = 0; $('box').setPointerCapture(e.pointerId); };
$('box').onpointermove = e => { if (grab === null) return; vy = (e.clientX - grab) * .4; ry += vy; grab = e.clientX; cube.style.transform = `rotateX(-13deg) rotateY(${ry}deg)`; };
$('box').onpointerup = $('box').onpointercancel = () => grab = null;

/* social */
const IC = { y: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>', f: '<path d="M14 22v-8h3l.6-3.6H14V8.2c0-1.2.5-2 2-2h1.8V3c-.6-.1-1.6-.2-2.6-.2-2.8 0-4.6 1.7-4.6 4.8v2.8H7.4V14h3.2v8"/>', i: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>', t: '<path d="M13 3v12.5a3.8 3.8 0 1 1-3.8-3.8M13 3c.3 3 2.4 5 5.6 5.2"/>' };
const SO = [
  ['y', 'یوتیوب روان', '۱۴٫۱ هزار مشترک', 'https://www.youtube.com/@RawanTV2', '#f39184', '#b4574b', '#072a34'],
  ['f', 'فیسبوک روان', '۱۸ هزار دنبال‌کننده', 'https://www.facebook.com/profile.php?id=100050216811405', '#0b3f4d', '#05222b', '#fff'],
  ['i', 'انستاگرام', 'پامیر کاکړ', 'https://instagram.com/pamir_kakar1', '#fbe3de', '#d3a59c', '#072a34'],
  ['t', 'تیک‌تاک', 'پامیر کاکړ', 'https://www.tiktok.com/@pamir_kakar', '#fff', '#b9cdd2', '#072a34'],
  ['f', 'فیسبوک', 'پامیر کاکړ', 'https://www.facebook.com/profile.php?id=100076111334800', '#0f5262', '#073039', '#fff']];
$('bricks').innerHTML = SO.map(x => `<a class="br" href="${x[3]}" style="--c:${x[4]};--e:${x[5]};--t:${x[6]}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[x[0]]}</svg><b>${x[1]}</b><span>${x[2]}</span></a>`).join('');

/* forms: they build a message to copy, nothing is sent */
$('topics').insertAdjacentHTML('beforeend', ['همکاری', 'اعلان و سپانسر', 'خبر یا سوژه', 'نظر و پیشنهاد'].map((t, i) => `<label class="opt"><input type="radio" name="topic" id="c-o${i}" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join(''));
const val = i => $(i).value.trim();
const form = (f, out, msg, cp, text) => {
  $(f).onsubmit = e => { e.preventDefault(); $(msg).textContent = text(); $(out).hidden = false; $(cp).textContent = 'کاپی پیام'; };
  $(cp).onclick = async () => { try { await navigator.clipboard.writeText($(msg).textContent); $(cp).textContent = 'کاپی شد'; } catch { const r = document.createRange(); r.selectNodeContents($(msg)); getSelection().removeAllRanges(); getSelection().addRange(r); $(cp).textContent = 'متن انتخاب شد، کاپی کنید'; } };
};
form('gf', 'out', 'msg', 'copy', () => `سلام به تیم روان!\nبرای چهار چوکات این مهمان را پیشنهاد می‌کنم: ${val('g-guest')}\nلطفاً از او بپرسید: ${val('g-ask')}${val('g-me') ? '\nبا احترام، ' + val('g-me') : ''}`);
form('cf', 'cout', 'cmsg', 'ccopybtn', () => `سلام به تیم روان!\nموضوع: ${document.querySelector('[name=topic]:checked').value}\n${val('c-text')}\n\n${val('c-name')}\nراه تماس: ${val('c-reply')}`);

const onS = () => { if (!$('nav').classList.contains('open')) solid(); tunnel(); sway(); };
addEventListener('scroll', () => requestAnimationFrame(onS), { passive: true }); addEventListener('resize', () => { onS(); tilt3(); }); onS();
}

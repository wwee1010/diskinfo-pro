{
  const $ = id => document.getElementById(id);
  const icons = {
    ok: 'M12 3a9 9 0 1 0 .01 0M8 12l3 3 5-6', warn: 'M12 4 2.5 20h19zM12 10v4M12 17h.01', bad: 'M8 3h8l5 5v8l-5 5H8l-5-5V8zM12 8v5M12 16h.01', unk: 'M12 3a9 9 0 1 0 .01 0M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .8-1 1.700M12 16.5h.01',
    check: 'M10.5 3.5a7 7 0 1 0 .01 0M15.7 15.7 21 21M7.5 10.5l2.2 2.2 3.8-4.2', health: 'M12 20.5C5 15.5 3 12 3 8.700A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 9 1.700c0 3.300-2 6.800-9 11.800zM5.5 12H9l1.500-3 2.500 5.500 1.500-2.500h4',
    temp: 'M10 14V5a2 2 0 0 1 4 0v9a4.200 4.200 0 1 1-4 0zM12 9v8M17 6h2.500M17 10h2.500', speed: 'M4 18a8.500 8.500 0 1 1 16 0M12 15l4-5', usage: 'M12 3a9 9 0 1 0 .01 0M12 7.500V12l3.500 2',
    info: 'M4 6c0-3.500 14-3.500 14 0s-14 3.500-14 0v11c0 1.800 3 2.700 6 2.700M18 6v5M4 11.500c0 1.800 3 2.700 6.500 2.700M17 13.500a4 4 0 1 0 .01 0M17 16.800v2.500M17 15.300h.01', bulb: 'M9 17.500h6M9.800 20.500h4.400M9 17.500c0-2.500-3-3.800-3-7.500a6 6 0 0 1 12 0c0 3.700-3 5-3 7.500'
  };
  const icon = (k, c) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${c ? ` style="stroke:${c}"` : ''}><path d="${icons[k]}"/></svg>`;
  const grades = [
    { name: 'ممتازة', colour: '#4c86d9', angle: 15, icon: 'ok', when: 'لا مشكلة، والعمر المتبقي 90% أو أكثر.' },
    { name: 'جيدة', colour: '#20a66a', angle: 67, icon: 'ok', when: 'لا مشكلة، والعمر المتبقي أقل من 90%، أو لا يعلن القرص نسبة.' },
    { name: 'تحذير', colour: '#f0b93a', angle: 112, icon: 'warn', when: 'بقي 10% من عمره أو أقل، أو ظهرت أخطاء بيانات أو قطاعات تالفة.' },
    { name: 'حرجة', colour: '#d94b4b', angle: 157, icon: 'bad', when: 'القرص نفسه يعلن خللاً، أو القطاعات المهددة تزداد. انسخ ملفاتك الآن.' }
  ];
  const tint = { ok: '#17905a', warn: '#c98a00', bad: '#cf3d3d', unk: '#6b7690' };
  const at = (r, d) => { const a = Math.PI * (1 - d / 180); return `${(150 + r * Math.cos(a)).toFixed(1)} ${(150 - r * Math.sin(a)).toFixed(1)}`; };
  const gauge = (g, label) => `<svg class="gauge" viewBox="0 0 300 176" role="img" aria-label="${label}">${grades.map((x, i) => `<path fill="${g < 0 ? '#c3cad9' : x.colour}" d="M${at(132, i * 45 + .9)}A132 132 0 0 1 ${at(132, i * 45 + 44.1)}L${at(66, i * 45 + 44.1)}A66 66 0 0 0 ${at(66, i * 45 + .9)}z"/>`).join('')}${g < 0 ? '<text x="150" y="150" text-anchor="middle" font-size="46" font-weight="700" fill="#1c2536">?</text>' : `<g class="needle" style="transform:rotate(${grades[g].angle}deg)"><path fill="#2b426e" stroke="#fff" stroke-width="3" paint-order="stroke" d="M38 150 150 139v22z"/></g><circle cx="150" cy="150" r="17" fill="#2b426e"/><circle cx="150" cy="150" r="6" fill="#fff"/>`}</svg>`;

  // The made-up drives of the working model.
  const drives = [
    { tab: 'القرص الأول', letters: 'C: NVMe', art: 0, kind: 'NVMe SSD داخلي', size: '256 GB', grade: 0, left: 93, temp: 37, hours: '4,210', starts: '980', speed: [2100, 950], summary: 'استهلك القرص 7% من عمره المقدّر، ولا توجد مشكلة مسجلة.', line: 'العمر المتبقي 93%', why: [['المساحة الاحتياطية كاملة', 0], ['لا أخطاء في سلامة البيانات', 0]] },
    { tab: 'القرص الثاني', letters: 'D: HDD', art: 1, kind: 'HDD داخلي', size: '1 TB', grade: 2, temp: 38, hours: '23,100', starts: '2,001', speed: [142, 131], summary: 'قطاعات قد تفشل قراءتها: 8.', line: 'لا توجد نسبة، لأن أقراص HDD لا تعلنها', why: [['قطاعات قد تفشل قراءتها: 8', 2], ['قطاعات تالفة استبدلها القرص: 16', 2]] },
    { tab: 'القرص الثالث', letters: 'E: USB', art: 3, kind: 'قرص USB خارجي', size: '2 TB', grade: 3, locked: true, temp: 30, hours: '1,310', starts: '1,132', speed: [410, 380], summary: 'القرص يعلن أن موثوقيته انخفضت.', line: 'استهلاك الكتابة 1% فقط، لكن في القرص خللاً آخر', why: [['القرص يعلن أن موثوقيته انخفضت', 3], ['أخطاء في سلامة البيانات: 99', 2]] }
  ];
  const sections = [['check', 'فحص القرص', 'يقرأ حالته الآن'], ['health', 'حالة القرص', 'سليم أم يحتاج انتباهك'], ['temp', 'الحرارة', 'درجة حرارة القرص'], ['speed', 'قياس السرعة', 'سرعة القراءة والكتابة'], ['usage', 'ساعات التشغيل', 'مدة عمله وعدد مرات تشغيله'], ['info', 'معلومات القرص', 'نوعه وسعته واتصاله']];
  let now = 0, page = 'home', busy = 0, run = 0;
  const known = d => !d.locked;
  const mb = v => `<bdi>${v >= 1000 ? (v / 1000).toFixed(2) + ' GB/s' : v + ' MB/s'}</bdi>`;
  const value = (k, d) => ({
    check: '<em class="go">ابدأ</em>', health: known(d) ? `<em>${grades[d.grade].name}${d.left ? ` <bdi>${d.left}%</bdi>` : ''}</em>` : '<em class="go">اسمح بالقراءة</em>',
    temp: `<em>${known(d) ? `<bdi>${d.temp} °C</bdi>` : 'غير متاحة'}</em>`, speed: `<em>${d.done ? mb(d.speed[0]) : 'لم تُقَس بعد'}</em>`, usage: `<em>${known(d) ? `<bdi>${d.hours}</bdi> ساعة` : 'غير متاحة'}</em>`, info: `<em><bdi>${d.size}</bdi></em>`
  })[k];
  const why = d => `<ul class="why">${d.why.map(([t, g]) => `<li style="--c:${g ? grades[g].colour : '#20a66a'}">${t}</li>`).join('')}</ul>`;
  const allow = '<div class="card"><p>يسمح ويندوز بقراءة صحة هذا القرص بصلاحية المسؤول فقط.</p><p style="margin-top:12px"><button class="p" data-do="allow">اسمح بالقراءة</button></p></div>';
  const pane = d => {
    if (page === 'info') return `<div class="card"><dl class="rows">${[['النوع', d.kind], ['السعة', `<bdi>${d.size}</bdi>`], ['الاتصال', ['NVMe', 'SATA', 'USB'][now]], ['الحرف', `<bdi>${d.letters.slice(0, 2)}</bdi>`]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>`;
    if (page === 'speed') return `<div class="card"><div class="two">${['القراءة', 'الكتابة'].map((n, i) => { const p = d.done ? 1 : Math.min(1, Math.max(0, busy * 2 - i)); return `<div><small>${n}</small><div class="big">${p ? mb(Math.round(d.speed[i] * (.6 + .4 * p))) : '—'}</div><div class="meter"><i style="width:${p * d.speed[i] / d.speed[0] * 100}%"></i></div></div>`; }).join('')}</div><p style="margin-top:16px">${busy ? 'يقيس الآن بملف مؤقت…' : d.done ? 'حُذف الملف المؤقت.' : 'يستخدم ملفاً مؤقتاً ويحذفه بعد القياس.'}</p></div>`;
    if (!known(d)) return (page === 'health' ? `<div class="card">${gauge(-1, 'الحالة غير معروفة')}<h4>غير معروفة</h4></div><div style="height:10px"></div>` : '') + allow;
    if (page === 'health') return `<div class="card">${gauge(d.grade, `المؤشر على ${grades[d.grade].name}`)}<h4>${grades[d.grade].name}</h4><p>${d.line}</p>${why(d)}</div>`;
    if (page === 'temp') return `<div class="card"><div class="big"><bdi>${d.temp} °C</bdi></div><small>أدنى <bdi>${d.temp - 2} °C</bdi>، أعلى <bdi>${d.temp + 3} °C</bdi></small><svg viewBox="0 0 400 130" style="width:100%;display:block;margin-top:12px" aria-hidden="true"><path d="M0 25h400M0 65h400M0 105h400" stroke="#e3e8f1"/><path d="M0 84 50 78 100 86 150 60 200 34 250 42 300 58 350 66 396 62V130H0z" fill="#3a62ad" opacity=".13"/><path d="M0 84 50 78 100 86 150 60 200 34 250 42 300 58 350 66 396 62" fill="none" stroke="#3a62ad" stroke-width="2.500"/><circle cx="394" cy="62" r="5" fill="#3a62ad"/></svg></div>`;
    if (page === 'usage') return `<div class="card two"><div><small>ساعات التشغيل</small><div class="big"><bdi>${d.hours}</bdi></div></div><div><small>مرات التشغيل</small><div class="big"><bdi>${d.starts}</bdi></div></div></div>`;
    return `<div class="card"><b>نتيجة الفحص: ${grades[d.grade].name}</b>${why(d)}<ul class="why" style="border:0;margin-top:0;padding-top:8px"><li>الحرارة <bdi>${d.temp} °C</bdi></li></ul></div>`;
  };
  const advice = d => !known(d) ? 'اضغط «اسمح بالقراءة» لتعرف حالة هذا القرص.' : d.grade > 1 ? 'انسخ ملفاتك المهمة من هذا القرص إلى قرص آخر الآن.' : 'قرصك سليم. احتفظ دائماً بنسخة ثانية من ملفاتك المهمة.';
  const win = $('win');
  const draw = focus => {
    const d = drives[now], s = sections.find(x => x[0] === page);
    const mark = x => known(x) ? grades[x.grade].icon : 'unk';
    win.innerHTML = `<header><bdi>DiskInfo Pro</bdi><span>نموذج</span></header>
      <div class="tabs" role="tablist" aria-label="الأقراص">${drives.map((x, i) => `<button id="t${i}" role="tab" aria-selected="${i === now}" data-tab="${i}">${icon(mark(x), tint[mark(x)])}<span>${x.tab}<small><bdi>${x.letters}</bdi></small></span></button>`).join('')}</div>
      <div class="body"><div class="pane">${s ? `<div class="head"><div><b>${s[1]}</b><small>${page === 'health' && known(d) ? d.summary : s[2]}</small></div>${page === 'speed' ? `<button id="go" class="p" data-do="speed">${busy ? 'إيقاف' : d.done ? 'إعادة' : 'ابدأ القياس'}</button>` : ''}<button id="back" data-page="home">رجوع</button></div>${pane(d)}` : `<ul class="items">${sections.map(([k, a, b]) => `<li><button id="i-${k}" data-page="${k}"><span class="ic">${icon(k, k === 'health' && known(d) ? ['#5fe0a8', '#5fe0a8', '#f6be55', '#ff8d8d'][d.grade] : '')}</span><span><b>${a}</b><small>${b}</small></span>${value(k, d)}</button></li>`).join('')}</ul>`}</div>
      <div class="pic"><div><img src="img/drive-${d.art}.webp" alt=""></div><span><b>${d.kind}</b><bdi>${d.size}</bdi></span></div></div>
      <div class="tip">${icon('bulb')}<span>${advice(d)}</span></div>`;
    if (focus) $(focus)?.focus({ preventScroll: true });
  };
  const stop = () => { clearInterval(run); busy = 0; };
  win.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.tab) { stop(); now = +b.dataset.tab; page = 'home'; draw(b.id); }
    else if (b.dataset.do === 'allow') { drives[now].locked = false; page = 'health'; draw('back'); }
    else if (b.dataset.do === 'speed') {
      const d = drives[now];
      if (busy) { stop(); draw('go'); return; }
      d.done = false; busy = .02;
      run = setInterval(() => { busy += .05; if (busy >= 1) { stop(); d.done = true; } draw(document.activeElement?.id); }, 140);
      draw('go');
    }
    else { stop(); const from = page; page = b.dataset.page; draw(page === 'home' ? 'i-' + from : 'back'); }
  });
  draw();

  // First screen: the arm turns to the chosen track and the page takes the colour of the state.
  const buttons = [...document.querySelectorAll('.states button')], tracks = [...document.querySelectorAll('.track')], arm = document.querySelector('.arm');
  const centre = [430, 470], pivot = [848, 880], reach = 540;
  const show = i => {
    const [dx, dy] = [centre[0] - pivot[0], centre[1] - pivot[1]], far = Math.hypot(dx, dy), r = +tracks[i].getAttribute('r');
    const turn = Math.atan2(dy, dx) + Math.acos((far * far + reach * reach - r * r) / (2 * far * reach));
    arm.style.transform = `rotate(${turn * 180 / Math.PI}deg)`;
    document.documentElement.style.setProperty('--g', `var(--g${i})`);
    tracks.forEach((t, k) => t.classList.toggle('on', k === i));
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    $('hub').textContent = grades[i].name;
  };
  buttons.forEach((b, i) => b.onclick = () => show(i));
  show(2);

  const names = [...document.querySelectorAll('.names button')];
  names.forEach(b => b.onclick = () => {
    names.forEach(x => x.setAttribute('aria-pressed', x === b));
    $('shot').src = `img/${b.dataset.src}.webp`; $('shot').alt = 'صورة البرنامج: ' + b.textContent; $('about').textContent = b.dataset.about;
  });
}

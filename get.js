// The program is stored in parts beside the page. The button fetches them, joins them,
// checks the SHA-256 shown on the page and only then saves the file.
(() => {
  const file = 'DiskInfoPro-1.0.1.exe', folder = 'download/1.0.1/', parts = 9, size = 81927964;
  const hash = 'e18b5ab75b91072697cb72cd390ff81b3859595c324ca7fc88e68bde1dda03f4';
  const buttons = [...document.querySelectorAll('.take')];
  const names = buttons.map(b => b.textContent);
  const say = text => buttons.forEach((b, i) => b.textContent = text || names[i]);
  let busy = false, ready = null;

  const read = async (n, whole, onBytes, signal) => {
    const answer = await fetch(`${folder}part-${n}.bin`, { signal });
    if (!answer.ok) throw new Error(`part ${n}: ${answer.status}`);
    const reader = answer.body.getReader(), chunks = [];
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value); onBytes(value.length);
    }
    whole[n - 1] = new Blob(chunks);
  };

  const build = async () => {
    const whole = [], halt = new AbortController();
    let got = 0, next = 1;
    const count = n => { if (halt.signal.aborted) return; got += n; say(`جارٍ التحميل ${Math.min(99, Math.floor(got / size * 100))}%`); };
    const worker = async () => { while (next <= parts && !halt.signal.aborted) await read(next++, whole, count, halt.signal); };
    try { await Promise.all([worker(), worker(), worker()]); } catch (e) { halt.abort(); throw e; }
    say('جارٍ التحقق من الملف');
    const bytes = await new Blob(whole).arrayBuffer();
    const sum = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(b => b.toString(16).padStart(2, '0')).join('');
    if (bytes.byteLength !== size || sum !== hash) throw new Error('the file does not match its SHA-256');
    return new Blob([bytes], { type: 'application/octet-stream' });
  };

  const take = async () => {
    if (busy) return;
    busy = true; say('جارٍ التحميل 0%');
    try {
      ready ??= await build();
      const link = document.createElement('a'), url = URL.createObjectURL(ready);
      link.href = url; link.download = file;
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      say('تم التحميل'); setTimeout(() => say(), 5000);
    } catch (e) {
      console.error(e); say('تعذر التحميل، حاول مرة أخرى');
    }
    busy = false;
  };
  buttons.forEach(b => b.onclick = take);
})();

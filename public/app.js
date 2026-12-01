const btn = document.getElementById('menuBtn');
btn?.addEventListener('click', () => {
  const open = document.getElementById('menu').classList.toggle('open');
  btn.setAttribute('aria-expanded', String(open));
});

// Formato y letra de control del DNI/NIE. PlacetaID repite la comprobación.
const normalizeDocument = value => {
  const id = String(value || '').toUpperCase().replace(/[\s.-]/g, '');
  if (!/^(\d{8}|[XYZ]\d{7})[A-Z]$/.test(id) || ['00000000T', '00000001R', '12345678Z', '99999999R'].includes(id)) return null;
  const number = Number(id.slice(0, -1).replace(/^[XYZ]/, letter => 'XYZ'.indexOf(letter)));
  return 'TRWAGMYFPDXBNJZSQVHLCKE'[number % 23] === id.slice(-1) ? id : null;
};
const toBytes = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
// El número solo sale del navegador cifrado con la clave pública de PlacetaID.
const encryptDocument = async (id, publicKey) => {
  const key = await crypto.subtle.importKey('spki', toBytes(publicKey), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
  const encrypted = await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, key, new TextEncoder().encode(id));
  return btoa(String.fromCharCode(...new Uint8Array(encrypted)));
};

const signup = document.getElementById('signup');
if (signup) {
  const button = signup.querySelector('[type="submit"]');
  const error = signup.querySelector('.error');
  const done = document.getElementById('done');
  const show = key => {
    error.textContent = signup.getAttribute(`data-msg-${key}`) || signup.getAttribute('data-msg-failed');
    error.hidden = false;
  };
  button.disabled = false;

  // Menores de 16: se oculta el resto del formulario y se destaca Placeta Junior.
  const birth = signup.elements.birthDate;
  const junior = document.getElementById('juniorBox');
  const isMinor = () => {
    if (!birth.value || birth.value < '1900-01-01') return false;
    const limit = new Date();
    limit.setFullYear(limit.getFullYear() - 16);
    const pad = n => String(n).padStart(2, '0');
    return birth.value > `${limit.getFullYear()}-${pad(limit.getMonth() + 1)}-${pad(limit.getDate())}`;
  };
  const checkAge = () => {
    const minor = isMinor();
    junior.classList.toggle('on', minor);
    signup.classList.toggle('minor', minor);
    button.disabled = minor;
    if (minor) error.hidden = true;
  };
  birth.addEventListener('input', checkAge);
  signup.addEventListener('reset', () => setTimeout(() => { junior.classList.remove('on'); signup.classList.remove('minor'); }));

  signup.addEventListener('submit', async event => {
    event.preventDefault();
    error.hidden = true;
    if (isMinor()) return checkAge();
    const data = Object.fromEntries(new FormData(signup));
    if (data.password !== data.repeat) return show('mismatch');
    delete data.repeat;
    const id = normalizeDocument(data.document);
    delete data.document;
    if (!id) return show('invalid_document');
    data.acceptPrivacy = Boolean(data.acceptPrivacy);
    button.disabled = true;
    try {
      const keyResponse = await fetch(`${signup.action}/key`, { signal: AbortSignal.timeout(20000) });
      const keyData = await keyResponse.json().catch(() => ({}));
      if (!keyData.publicKey) return show(String(keyData.error || 'failed').toLowerCase());
      data.encryptedDocument = await encryptDocument(id, keyData.publicKey);
      const response = await fetch(signup.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout(20000) });
      const result = await response.json().catch(() => ({}));
      if (result.error === 'PARENTAL_CONTROL_REQUIRED') junior.classList.add('on');
      if (!response.ok || !result.dip) return show(String(result.error || 'failed').toLowerCase());
      signup.reset();
      signup.hidden = true;
      done.querySelector('output').textContent = result.dip;
      done.hidden = false;
      done.focus();
    } catch {
      show('network');
    } finally {
      button.disabled = isMinor();
    }
  });
  document.getElementById('copyDip').addEventListener('click', async event => {
    const target = event.currentTarget;
    try {
      await navigator.clipboard.writeText(done.querySelector('output').textContent);
      target.textContent = target.dataset.copied;
    } catch { /* El DIP sigue visible para copiarlo a mano. */ }
  });
}

// El reproductor de YouTube solo se carga cuando la persona lo pide.
document.querySelectorAll('[data-yt]').forEach(b => b.addEventListener('click', () => {
  const box = document.createElement('div');
  box.className = 'player';
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
  f.title = b.textContent.trim();
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  box.append(f);
  b.replaceWith(box);
  f.focus();
}));

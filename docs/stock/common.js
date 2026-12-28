const REMOTE = 'https://port-0-powerful-spring-boot-5o1j2llh1wq9rp.sel4.cloudtype.app';
const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
const useLocal = () => isLocal && localStorage.getItem('useLocalApi') !== 'false';

const $ = s => document.querySelector(s);
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

async function api(path, body, method) {
  const base = useLocal() ? 'http://localhost:8000' : REMOTE;
  const options = body
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
    : { method: method ?? 'GET' };
  const res = await fetch(base + path, options);
  if (!res.ok) throw new Error(`요청 실패 (${res.status})`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

function toast(message) {
  const t = el('div', { className: 'toast', role: 'status', textContent: message });
  document.body.append(t);
  setTimeout(() => t.remove(), 2500);
}
const fail = e => toast(e.message);

const header = el('header', {},
  el('nav', { className: 'row', style: 'margin:0' },
    el('a', { href: 'index.html', textContent: '게임 목록' }),
    el('a', { href: 'input.html', textContent: '정보 입력' })));
header.querySelectorAll('a').forEach(a => {
  if (a.pathname === location.pathname) a.ariaCurrent = 'page';
});
if (isLocal) {
  const box = el('input', { type: 'checkbox', checked: useLocal() });
  box.onchange = () => {
    localStorage.setItem('useLocalApi', box.checked);
    location.reload();
  };
  header.append(el('label', {}, box, ' 로컬 API (localhost:8000)'));
}
document.body.prepend(header);

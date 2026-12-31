// node check.mjs <port>: play a running app (started with --remote-debugging-port) and check that it works
import { writeFileSync } from 'node:fs';
const port = process.argv[2], sleep = ms => new Promise(r => setTimeout(r, ms));
let t; for (let i = 0; i < 120 && !t; i++) { await sleep(500); try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page' && x.url.includes('index.html')); } catch {} }
if (!t) { console.log('FAIL app did not open'); process.exit(1); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0, fail = 0; const wait = {}, errors = [];
ws.onmessage = m => { m = JSON.parse(m.data); wait[m.id]?.(m.result); if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text); };
const send = (method, params = {}) => new Promise(r => { wait[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
const ev = async x => (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true })).result.value;
const key = (type, key, code, vk) => send('Input.dispatchKeyEvent', { type, key, code, windowsVirtualKeyCode: vk });
const check = (name, ok, info = '') => { if (!ok) fail++; console.log(ok ? 'PASS' : 'FAIL', name, info); };
await send('Runtime.enable'); await sleep(1500);
const [x, y] = await ev("(()=>{const r=$('play').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()");
for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
await sleep(4000);
const s = await ev("({playing, full: !!document.fullscreenElement, sound: ac?.state, pops: pops.length, words: Object.keys(SOUNDS.voice).length, size: innerWidth + 'x' + innerHeight, screen: screen.width + 'x' + screen.height})");
check('Play starts full screen with all words', s.playing && s.full && s.sound === 'running' && s.pops > 10 && s.words > 200, JSON.stringify(s));
for (const k of [['a', 'KeyA', 65], ['F5', 'F5', 116], ['Tab', 'Tab', 9], [' ', 'Space', 32]]) { await key('keyDown', ...k); await key('keyUp', ...k); }
check('every key pops something', await ev('playing && items.length') === 4);
check('all pictures load', await ev("Promise.all(EMOJI.map(n=>new Promise(r=>{const i=new Image;i.onload=()=>r(1);i.onerror=()=>r(0);i.src='assets/emoji/'+n+'.svg'}))).then(a=>a.every(Boolean))"));
check('words are spoken', await ev('Object.keys(voices).length') > 0);
check('every word and animal sound can be unpacked', await ev("Promise.all([...Object.values(SOUNDS.voice), ...Object.values(SOUNDS.animal)].map(b=>ac.decodeAudioData(bytes(b)).then(x=>x.duration>.3))).then(a=>a.every(Boolean))"));
await key('keyDown', 'Escape', 'Escape', 27); await sleep(200); await key('keyUp', 'Escape', 'Escape', 27); await sleep(1000);
check('a quick Esc keeps playing', await ev('playing && !!document.fullscreenElement'));
writeFileSync('check.png', Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));
await key('keyDown', 'Escape', 'Escape', 27); await sleep(2300); await key('keyUp', 'Escape', 'Escape', 27); await sleep(1200);
check('holding Esc returns to the first page', await ev('!playing && !start.hidden && !document.fullscreenElement'));
check('numbers 1 to 10 have the right things to count', await ev("NUMBERS.every((w,i)=>numberPicture(i+1,'#000').split('<image').length===i+2)"));
check('no errors', !errors.length, errors.join(' | '));
process.exit(fail ? 1 : 0);

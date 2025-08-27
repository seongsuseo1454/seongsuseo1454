/* Global Modal Controls */
const modal = document.getElementById('experienceModal');
const modalBody = document.getElementById('modalBody');
document.getElementById('year').textContent = new Date().getFullYear();

function openExperience(kind) {
  modal.setAttribute('aria-hidden', 'false');
  // Render per experience
  switch (kind) {
    case '스토리텔링':
      renderStoryTelling();
      break;
    case 'art':
      renderArt();
      break;
    case '코딩':
      renderCoding();
      break;
    case '음악':
      renderMusic();
      break;
    default:
      modalBody.innerHTML = '<p>알 수 없는 체험 유형입니다.</p>';
  }
  // Trap focus entry
  setTimeout(() => {
    const focusable = modal.querySelector('button, [href], input, select, textarea');
    if (focusable) focusable.focus();
  }, 0);
}

function closeExperience() {
  modal.setAttribute('aria-hidden', 'true');
  modalBody.innerHTML = '';
}

/* ========== Storytelling ========== */
function renderStoryTelling() {
  modalBody.innerHTML = `
    <h3>AI 스토리텔링</h3>
    <p class="note">키워드를 조합해 이야기를 생성합니다. 장르와 분위기를 바꿔보세요.</p>
    <div class="controls">
      <div class="col-4">
        <label>장르</label>
        <select id="storyGenre">
          <option>동화</option>
          <option>모험</option>
          <option>미스터리</option>
          <option>SF</option>
          <option>판타지</option>
        </select>
      </div>
      <div class="col-4">
        <label>분위기</label>
        <select id="storyTone">
          <option>따뜻한</option>
          <option>유쾌한</option>
          <option>긴장감</option>
          <option>서정적</option>
          <option>서사적</option>
        </select>
      </div>
      <div class="col-4">
        <label>길이</label>
        <select id="storyLength">
          <option value="short">짧게</option>
          <option value="medium" selected>보통</option>
          <option value="long">길게</option>
        </select>
      </div>
      <div class="col-6">
        <label>주인공</label>
        <input id="storyHero" type="text" placeholder="예: 용감한 고양이, 호기심 많은 소년" />
      </div>
      <div class="col-6">
        <label>키워드</label>
        <input id="storyKeywords" type="text" placeholder="쉼표로 구분 (예: 별, 비밀 지도, 문)" />
      </div>
      <div class="col-12 btn-row">
        <button class="btn" id="btnStorySurprise">랜덤 키워드</button>
        <button class="btn primary" id="btnStoryGenerate">이야기 생성</button>
      </div>
      <div class="col-12 story-output" id="storyOutput"></div>
    </div>
  `;

  const hero = document.getElementById('storyHero');
  const keywords = document.getElementById('storyKeywords');
  const output = document.getElementById('storyOutput');

  document.getElementById('btnStorySurprise').addEventListener('click', () => {
    const pool = ['은하수', '낡은 나침반', '정체불명 편지', '빛나는 돌', '시간의 문', '작은 용', '바람의 노래', '잔상'];
    const pick = () => pool[Math.floor(Math.random() * pool.length)];
    hero.value = hero.value || ['용감한 고양이', '외로운 로봇', '호기심 많은 소녀'][Math.floor(Math.random()*3)];
    keywords.value = [pick(), pick(), pick()].join(', ');
  });

  document.getElementById('btnStoryGenerate').addEventListener('click', () => {
    const genre = document.getElementById('storyGenre').value;
    const tone = document.getElementById('storyTone').value;
    const length = document.getElementById('storyLength').value;
    const heroV = hero.value.trim() || '이름 없는 여행자';
    const kws = keywords.value.split(',').map(s => s.trim()).filter(Boolean);

    const sentences = generateStory({ genre, tone, length, hero: heroV, keywords: kws });
    output.innerHTML = sentences.map(s => `<p>${s}</p>`).join('');
  });
}

function generateStory({ genre, tone, length, hero, keywords }) {
  const openers = [
    `${tone} 바람이 불던 밤, ${hero}은(는) 뜻밖의 발견을 했다.`,
    `아침 햇살이 번지는 순간, ${hero}의 하루는 조용히 뒤집혔다.`,
    `${hero}은(는) 오래된 전설처럼 소문난 장소에 발을 들였다.`,
  ];
  const mid = [
    `주머니 속에는 ${pick(keywords, '비밀')}의 단서가 하나씩 늘어갔다.`,
    `발자국은 ${genre}의 세계로 이어졌고, 길은 점점 ${tone} 색으로 물들었다.`,
    `${pick(['낯선 동료','작은 안내자','말없는 그림자'])}와 나눈 대화는 수수께끼를 더했다.`,
  ];
  const twists = [
    `하지만 결정적인 순간, ${pick(['문 하나','지도 한 장','별빛 조각'])}이(가) 방향을 바꾸었다.`,
    `모든 것이 진실처럼 보였지만, 마지막 조각은 ${pick(['거울','노래','침묵'])} 속에 숨어 있었다.`,
  ];
  const endings = [
    `${hero}은(는) 마침내 이해했다. 여행은 끝이 아니라, 다음 이야기의 시작이라는 것을.`,
    `그리고 ${hero}은(는) 알았다. 헤매는 모든 길에도 자신만의 별이 있다는 것을.`,
    `그날 이후, ${hero}의 이름은 조용히 전설이 되었다.`,
  ];

  const len = length === 'short' ? 3 : length === 'long' ? 7 : 5;
  const result = [];
  result.push(pick(openers));
  for (let i = 0; i < len - 2; i++) {
    const base = Math.random() < 0.6 ? pick(mid) : pick(twists);
    const kw = keywords.length ? ` (${pick(keywords)})` : '';
    result.push(base + kw);
  }
  result.push(pick(endings));
  return result;
}

/* ========== Art ========== */
function renderArt() {
  modalBody.innerHTML = `
    <h3>AI 아트 갤러리</h3>
    <p class="note">스타일과 시드를 바꾸며 절차적 SVG 아트를 생성합니다.</p>
    <div class="controls">
      <div class="col-3">
        <label>스타일</label>
        <select id="artStyle">
          <option value="character">캐릭터</option>
          <option value="city">미래 도시</option>
          <option value="fantasy">판타지</option>
          <option value="abstract" selected>추상</option>
        </select>
      </div>
      <div class="col-3">
        <label>시드</label>
        <input type="number" id="artSeed" value="42"/>
      </div>
      <div class="col-6 btn-row">
        <button class="btn" id="btnArtRandom">랜덤 시드</button>
        <button class="btn primary" id="btnArtGenerate">생성</button>
        <button class="btn" id="btnArtDownload">SVG 다운로드</button>
      </div>
      <div class="col-12 art-stage" id="artStage"></div>
    </div>
  `;

  const seedInput = document.getElementById('artSeed');
  const stage = document.getElementById('artStage');

  document.getElementById('btnArtRandom').addEventListener('click', () => {
    seedInput.value = String(Math.floor(Math.random() * 1e6));
  });
  const render = () => {
    const style = document.getElementById('artStyle').value;
    const seed = parseInt(seedInput.value || '0', 10);
    stage.innerHTML = generateArtSVG(style, seed);
  };
  document.getElementById('btnArtGenerate').addEventListener('click', render);
  document.getElementById('btnArtDownload').addEventListener('click', () => {
    const svg = stage.querySelector('svg');
    if (!svg) return;
    const data = new Blob([svg.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(data);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-art-${Date.now()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  });
  render();
}

function generateArtSVG(style, seed) {
  const rng = mulberry32(seed);
  const w = 900, h = 520;
  const palette = pickPalette(style, rng);
  const bg = palette[0];
  const layers = [];
  // Background
  layers.push(`<rect width="100%" height="100%" fill="${bg}"/>`);
  // Shapes
  const shapeCount = 18;
  for (let i = 0; i < shapeCount; i++) {
    const x = Math.floor(rng() * w);
    const y = Math.floor(rng() * h);
    const r = Math.floor(20 + rng() * 140);
    const color = palette[1 + (i % (palette.length - 1))];
    const opacity = (0.25 + rng() * 0.6).toFixed(2);
    const rotate = Math.floor(rng() * 360);
    if (rng() < 0.5) {
      layers.push(`<circle cx="${x}" cy="${y}" r="${Math.floor(r/2)}" fill="${color}" opacity="${opacity}"/>`);
    } else {
      layers.push(`<rect x="${x}" y="${y}" width="${r}" height="${r}" fill="${color}" opacity="${opacity}" transform="rotate(${rotate} ${x} ${y})" rx="${Math.floor(r/6)}"/>`);
    }
  }
  // Lines
  for (let i = 0; i < 10; i++) {
    const x1 = Math.floor(rng() * w);
    const y1 = Math.floor(rng() * h);
    const x2 = Math.floor(rng() * w);
    const y2 = Math.floor(rng() * h);
    const color = palette[1 + (i % (palette.length - 1))];
    layers.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-opacity="0.35" stroke-width="${(1 + rng()*6).toFixed(1)}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${layers.join('')}</svg>`;
}

function pickPalette(style, rng) {
  const palettes = {
    character: ['#0b1020', '#ffd166', '#06d6a0', '#ef476f', '#118ab2'],
    city: ['#0b1020', '#8ec5ff', '#7c9bff', '#04d6d6', '#b07cff'],
    fantasy: ['#0b1020', '#ffafcc', '#cdb4db', '#bde0fe', '#a2d2ff'],
    abstract: ['#0b1020', '#f472b6', '#60a5fa', '#34d399', '#fbbf24'],
  };
  const set = palettes[style] || palettes.abstract;
  // Shuffle palette (Fisher-Yates)
  const arr = set.slice();
  for (let i = arr.length - 1; i > 1; i--) {
    const j = 1 + Math.floor(rng() * i);
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}

/* ========== Coding ========== */
function renderCoding() {
  modalBody.innerHTML = `
    <h3>AI 코딩 챌린지</h3>
    <p class="note">문제를 고르고 코드를 작성한 뒤 테스트를 실행해보세요.</p>
    <div class="controls">
      <div class="col-6">
        <label>문제</label>
        <select id="challenge">
          <option value="sumArray">배열의 합 (sumArray)</option>
          <option value="isPalindrome">회문인지 검사 (isPalindrome)</option>
          <option value="fizzBuzz">FizzBuzz 생성 (fizzBuzz)</option>
        </select>
      </div>
      <div class="col-6 btn-row">
        <button class="btn" id="btnLoadTemplate">템플릿 불러오기</button>
        <button class="btn primary" id="btnRunTests">테스트 실행</button>
      </div>
      <div class="col-12 editor"><textarea id="codeEditor" spellcheck="false" placeholder="여기에 함수를 작성하세요"></textarea></div>
      <div class="col-12 test-results" id="testResults"></div>
    </div>
  `;

  const editor = document.getElementById('codeEditor');
  const results = document.getElementById('testResults');
  const challengeSelect = document.getElementById('challenge');

  document.getElementById('btnLoadTemplate').addEventListener('click', () => {
    editor.value = getTemplate(challengeSelect.value);
  });
  document.getElementById('btnRunTests').addEventListener('click', () => {
    const name = challengeSelect.value;
    const code = editor.value;
    runTests(name, code, results);
  });

  // Initialize
  editor.value = getTemplate(challengeSelect.value);
}

function getTemplate(name) {
  if (name === 'sumArray') {
    return `function sumArray(numbers) {
  // numbers: number[] -> sum: number
  let total = 0;
  for (const value of numbers) {
    total += value;
  }
  return total;
}`;
  }
  if (name === 'isPalindrome') {
    return `function isPalindrome(text) {
  // text: string -> boolean
  const s = String(text).toLowerCase().replace(/[^a-z0-9가-힣]/g, '');
  const r = s.split('').reverse().join('');
  return s === r;
}`;
  }
  return `function fizzBuzz(n) {
  // n: number -> string[]
  const out = [];
  for (let i = 1; i <= n; i++) {
    let w = '';
    if (i % 3 === 0) w += 'Fizz';
    if (i % 5 === 0) w += 'Buzz';
    out.push(w || String(i));
  }
  return out;
}`;
}

function runTests(name, code, el) {
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function(`${code}; return ${name};`)();
    const cases = getCases(name);
    const lines = [];
    let passCount = 0;
    for (const [input, expected] of cases) {
      const actual = Array.isArray(input) && name !== 'sumArray' ? fn(...input) : fn(input);
      const ok = deepEqual(actual, expected);
      passCount += ok ? 1 : 0;
      lines.push(`<div class="${ok ? 'test-pass' : 'test-fail'}">${ok ? '✓' : '✗'} input=${pretty(input)} expected=${pretty(expected)} actual=${pretty(actual)}</div>`);
    }
    const header = `<div class="${passCount === cases.length ? 'test-pass' : 'test-fail'}"><strong>${passCount}/${cases.length} passed</strong></div>`;
    el.innerHTML = header + lines.join('');
  } catch (err) {
    el.innerHTML = `<div class="test-fail">오류: ${escapeHtml(String(err))}</div>`;
  }
}

function getCases(name) {
  if (name === 'sumArray') return [
    [[1,2,3,4], 10],
    [[-5,5], 0],
    [[100], 100],
  ];
  if (name === 'isPalindrome') return [
    ['토마토', true],
    ['level', true],
    ['hello', false],
    ['다시 합창합시다', true],
  ];
  return [
    [5, ['1','2','Fizz','4','Buzz']],
    [3, ['1','2','Fizz']],
    [15, ['1','2','Fizz','4','Buzz','Fizz','7','8','Fizz','Buzz','11','Fizz','13','14','FizzBuzz']],
  ];
}

function deepEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}
function pretty(v) {
  return typeof v === 'string' ? `'${escapeHtml(v)}'` : escapeHtml(JSON.stringify(v));
}
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
}

/* ========== Music ========== */
let audioCtx = null;
function renderMusic() {
  modalBody.innerHTML = `
    <h3>AI 음악 작곡</h3>
    <p class="note">스케일과 템포를 정하고 멜로디를 자동 생성해 들어보세요.</p>
    <div class="controls">
      <div class="col-3">
        <label>스케일</label>
        <select id="scale">
          <option value="C major">C major</option>
          <option value="A minor">A minor</option>
          <option value="G major">G major</option>
          <option value="E minor">E minor</option>
        </select>
      </div>
      <div class="col-3">
        <label>템포 (BPM)</label>
        <input id="tempo" type="number" value="110"/>
      </div>
      <div class="col-6 btn-row">
        <button class="btn primary" id="btnPlay">재생</button>
        <button class="btn" id="btnStop">정지</button>
        <button class="btn" id="btnNew">새 멜로디</button>
      </div>
      <div class="col-12">
        <div class="pills" id="melodyView"></div>
      </div>
    </div>
  `;

  const scaleSel = document.getElementById('scale');
  const tempoEl = document.getElementById('tempo');
  const melodyView = document.getElementById('melodyView');

  let melody = generateMelody(scaleSel.value);
  renderMelodyPills(melody, melodyView);

  document.getElementById('btnNew').addEventListener('click', () => {
    melody = generateMelody(scaleSel.value);
    renderMelodyPills(melody, melodyView);
  });
  document.getElementById('btnPlay').addEventListener('click', () => playMelody(melody, Number(tempoEl.value || 110)));
  document.getElementById('btnStop').addEventListener('click', stopAudio);
}

function renderMelodyPills(melody, container) {
  container.innerHTML = melody.map(n => `<span class="pill">${n.note}${n.octave}</span>`).join('');
}

function generateMelody(scaleName) {
  const scale = getScale(scaleName);
  const len = 16;
  const out = [];
  for (let i = 0; i < len; i++) {
    const note = scale[Math.floor(Math.random() * scale.length)];
    const octave = 4 + Math.floor(Math.random() * 2);
    out.push({ note, octave, dur: Math.random() < 0.15 ? 0.5 : 0.25 });
  }
  return out;
}

function getScale(name) {
  const map = {
    'C major': ['C','D','E','F','G','A','B'],
    'A minor': ['A','B','C','D','E','F','G'],
    'G major': ['G','A','B','C','D','E','F#'],
    'E minor': ['E','F#','G','A','B','C','D'],
  };
  return map[name] || map['C major'];
}

function playMelody(melody, bpm) {
  stopAudio();
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const now = audioCtx.currentTime;
  let t = now + 0.05;
  const secPerBeat = 60 / (bpm || 110);
  for (const n of melody) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = noteToFreq(n.note, n.octave);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.5, t + 0.01);
    const end = t + n.dur * secPerBeat;
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(end + 0.02);
    t = end;
  }
}

function stopAudio() {
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
  }
}

function noteToFreq(note, octave) {
  const A4 = 440;
  const notes = {
    'C': -9, 'C#': -8, 'Db': -8,
    'D': -7, 'D#': -6, 'Eb': -6,
    'E': -5,
    'F': -4, 'F#': -3, 'Gb': -3,
    'G': -2, 'G#': -1, 'Ab': -1,
    'A': 0, 'A#': 1, 'Bb': 1,
    'B': 2,
  };
  const semitone = notes[note] ?? 0;
  const n = semitone + (octave - 4) * 12;
  return A4 * Math.pow(2, n / 12);
}

/* ===== Utils ===== */
function mulberry32(a) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}
function pick(arr, fallback) {
  if (!arr || arr.length === 0) return fallback;
  return arr[Math.floor(Math.random() * arr.length)];
}


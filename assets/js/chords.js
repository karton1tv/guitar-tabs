const chordsDatabase = [
  {
    id: "kino/zvezda",
    title: "Звезда по имени Солнце",
    artist: "Кино",
    themes: ["кино"],
    performers: ["Кино"]
  },
  {
    id: "ddt/dojd",
    title: "Дождь",
    artist: "ДДТ",
    themes: ["армейские"],
    performers: ["ДДТ"]
  },
  {
    id: "lyube/kombat",
    title: "Комбат",
    artist: "Любэ",
    themes: ["армейские", "дворовые"],
    performers: ["Любэ"]
  },
  {
  id: "kino/gruppa-krovi",
  title: "Группа крови",
  artist: "Кино",
  themes: ["рок"],
  performers: ["Кино"]
},
{
  id: "ddt/osen",
  title: "Осень",
  artist: "ДДТ",
  themes: ["армейские"],
  performers: ["ДДТ"]
},
{
  id: "nautilus/chep",
  title: "Скованные одной цепью",
  artist: "Наутилус Помпилиус",
  themes: ["кино"],
  performers: ["Наутилус Помпилиус"]
},
// {
//   id: "bi-2-compromis",
//   title: "Компромисс",
//   artist: "Би-2",
//   themes: ["рок"],
//   performers: ["Би-2"]
// },
{
  id: "kino/vosmiklassnitsa",
  title: "Восьмиклассница",
  artist: "Кино",
  themes: ["дворовые"],
  performers: ["Кино"]
},
{
  id: "kis/kamnem-po-golove",
  title: "Камнем по голове",
  artist: "Король и Шут",
  themes: ["рок"],
  performers: ["Король и Шут"]
},
{
  id: "acdc/highway",
  title: "Highway to Hell",
  artist: "AC/DC",
  themes: ["рок"],
  performers: ["AC/DC"]
},
// {
//   id: "bi-2-glaza",
//   title: "Ее глаза",
//   artist: "Би-2",
//   themes: ["рок"],
//   performers: ["Би-2"]
// },
{
  id: "lyube/kon",
  title: "Конь",
  artist: "Любэ",
  themes: ["армейские", "дворовые"],
  performers: ["Любэ"]
},
{
  id: "kino/peremen",
  title: "Перемен",
  artist: "Кино",
  themes: ["рок"],
  performers: ["Кино"]
}
];

// Сохранение состояния
function saveChordsState() {
  const search = document.getElementById('search-input').value;
  const filters = { theme: [], performer: [] };
  document.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
    filters[cb.dataset.filter].push(cb.value);
  });
  sessionStorage.setItem('chordsPageState', JSON.stringify({ search, filters }));
}

// Восстановление состояния
function restoreChordsState() {
  const saved = sessionStorage.getItem('chordsPageState');
  if (!saved) return;

  const { search, filters } = JSON.parse(saved);
  document.getElementById('search-input').value = search || '';

  Object.entries(filters).forEach(([key, values]) => {
    values.forEach(val => {
      const cb = document.querySelector(`input[data-filter="${key}"][value="${val}"]`);
      if (cb) cb.checked = true;
    });
  });
}

// Рендер списка
function renderSongs(songs) {
  const container = document.getElementById('songs-list');
  container.innerHTML = songs.map(song => `
    <div class="song-item">
      <a href="../songs/chords/${song.id}.html"
         onclick="sessionStorage.setItem('lastChordsFilters', sessionStorage.getItem('chordsPageState'))">
        ${song.artist} — ${song.title}
      </a>
    </div>
  `).join('');
}

// Фильтрация
function applyFilters() {
  const query = document.getElementById('search-input').value.toLowerCase();
  const themes = Array.from(document.querySelectorAll('input[data-filter="theme"]:checked')).map(cb => cb.value);
  const performers = Array.from(document.querySelectorAll('input[data-filter="performer"]:checked')).map(cb => cb.value);

  const filtered = chordsDatabase.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(query) || song.artist.toLowerCase().includes(query);
    const matchesTheme = themes.length === 0 || themes.some(t => song.themes.includes(t));
    const matchesPerformer = performers.length === 0 || performers.includes(song.artist);
    return matchesSearch && matchesTheme && matchesPerformer;
  });

  renderSongs(filtered);
  saveChordsState();
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
  restoreChordsState();
  applyFilters();

  document.getElementById('search-input').addEventListener('input', applyFilters);
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', applyFilters);
  });
});



// === Глобальные данные ===
const chromaticScale = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// База аппликатур (можно расширять)
const chordDiagrams = {
  // Мажорные
  'C': `E ──0──\nB ──1──\nG ──0──\nD ──2──\nA ──3──\nE ─────`,
  'C#': `E ──1──\nB ──2──\nG ──1──\nD ──3──\nA ──4──\nE ─────`,
  'D': `E ─────\nB ──3──\nG ──2──\nD ──0──\nA ─────\nE ──x──`,
  'D#': `E ─────\nB ──4──\nG ──3──\nD ──1──\nA ─────\nE ──x──`,
  'E': `E ──0──\nB ──0──\nG ──1──\nD ──2──\nA ──2──\nE ──0──`,
  'F': `E ──1──\nB ──1──\nG ──2──\nD ──3──\nA ──3──\nE ──1──`,
  'F#': `E ──2──\nB ──2──\nG ──3──\nD ──4──\nA ──4──\nE ──2──`,
  'G': `E ──3──\nB ──3──\nG ──0──\nD ──0──\nA ──2──\nE ──3──`,
  'G#': `E ──4──\nB ──4──\nG ──1──\nD ──1──\nA ──3──\nE ──4──`,
  'A': `E ──0──\nB ──2──\nG ──2──\nD ──2──\nA ──0──\nE ─────`,
  'A#': `E ──1──\nB ──3──\nG ──3──\nD ──3──\nA ──1──\nE ─────`,
  'B': `E ──2──\nB ──4──\nG ──4──\nD ──4──\nA ──2──\nE ─────`,

  // Минорные
  'Cm': `E ──x──\nB ──4──\nG ──5──\nD ──5──\nA ──3──\nE ─────`,
  'C#m': `E ──1──\nB ──2──\nG ──1──\nD ──3──\nA ──4──\nE ─────`,
  'Dm': `E ─────\nB ──3──\nG ──2──\nD ──0──\nA ─────\nE ──x──`,
  'D#m': `E ─────\nB ──4──\nG ──3──\nD ──1──\nA ─────\nE ──x──`,
  'Em': `E ──0──\nB ──0──\nG ──0──\nD ──2──\nA ──2──\nE ──0──`,
  'Fm': `E ──1──\nB ──1──\nG ──1──\nD ──3──\nA ──3──\nE ──1──`,
  'F#m': `E ──2──\nB ──2──\nG ──2──\nD ──4──\nA ──4──\nE ──2──`,
  'Gm': `E ──3──\nB ──3──\nG ──3──\nD ──5──\nA ──5──\nE ──3──`,
  'G#m': `E ──4──\nB ──4──\nG ──4──\nD ──6──\nA ──6──\nE ──4──`,
  'Am': `E ──0──\nB ──1──\nG ──2──\nD ──2──\nA ──0──\nE ─────`,
  'A#m': `E ──6──\nB ──6──\nG ──6──\nD ──8──\nA ──8──\nE ──6──`,
  'Bm': `E ──2──\nB ──3──\nG ──4──\nD ──4──\nA ──2──\nE ─────`,

  // Септаккорды
  'C7': `E ──0──\nB ──2──\nG ──0──\nD ──2──\nA ──0──\nE ─────`,
  'C#7': `E ──0──\nB ──2──\nG ──0──\nD ──2──\nA ──0──\nE ─────`,  
  'D7': `E ─────\nB ──1──\nG ──2──\nD ──0──\nA ─────\nE ──x──`,
  'D#7': `E ──0──\nB ──2──\nG ──0──\nD ──2──\nA ──0──\nE ─────`,
  'E7': `E ──0──\nB ──0──\nG ──1──\nD ──0──\nA ──2──\nE ──0──`,
  'F7': `E ──0──\nB ──2──\nG ──0──\nD ──2──\nA ──0──\nE ─────`,
  'F#7': `E ──0──\nB ──2──\nG ──0──\nD ──2──\nA ──0──\nE ─────`,
  'G7': `E ──0──\nB ──2──\nG ──0──\nD ──2──\nA ──0──\nE ─────`,
  'G#7': `E ──0──\nB ──2──\nG ──0──\nD ──2──\nA ──0──\nE ─────`,
  'A7': `E ──0──\nB ──2──\nG ──0──\nD ──2──\nA ──0──\nE ─────`,
  'A#7': `E ──0──\nB ──2──\nG ──0──\nD ──2──\nA ──0──\nE ─────`,
  'B7': `E ──0──\nB ──2──\nG ──0──\nD ──2──\nA ──0──\nE ─────`,

  // Инверсии
  'Am/C': `E ──0──\nB ──1──\nG ──2──\nD ──2──\nA ──3──\nE ─────`,
  'C/E': `E ──0──\nB ──1──\nG ──0──\nD ──2──\nA ──2──\nE ─────`
};

// === Вспомогательные функции ===
function getRoot(chord) {
  if (chord.startsWith('C#') || chord.startsWith('Db')) return 'C#';
  if (chord.startsWith('D#') || chord.startsWith('Eb')) return 'D#';
  if (chord.startsWith('F#') || chord.startsWith('Gb')) return 'F#';
  if (chord.startsWith('G#') || chord.startsWith('Ab')) return 'G#';
  if (chord.startsWith('A#') || chord.startsWith('Bb')) return 'A#';
  return chord[0];
}

function transposeChord(chord, semitones) {
  if (!chord || chord === "") return chord;
  const root = getRoot(chord);
  const suffix = chord.slice(root.length);
  const idx = chromaticScale.indexOf(root);
  if (idx === -1) return chord;
  const newIndex = (idx + semitones + 12) % 12;
  return chromaticScale[newIndex] + suffix;
}

// === Функции рендеринга ===
function renderLyrics(originalLyrics, transposeOffset = 0) {
  const container = document.getElementById('lyricsContainer');
  if (!container) return;
  container.innerHTML = '';
  originalLyrics.forEach(line => {
    const lineDiv = document.createElement('div');
    lineDiv.className = 'lyrics-line';
    line.forEach(item => {
      const newChord = transposeChord(item.chord, transposeOffset);
      const span = document.createElement('span');
      span.className = 'chord-word';
      const chordSpan = newChord ? `<span class="chord">${newChord}</span>` : '';
      span.innerHTML = `${chordSpan}<span class="word">${item.word}</span>`;
      lineDiv.appendChild(span);
    });
    container.appendChild(lineDiv);
  });
}

function renderChordSidebar(originalLyrics, transposeOffset = 0) {
  const sidebar = document.getElementById('chordsSidebar');
  if (!sidebar) return;
  const chords = new Set();
  originalLyrics.flat().forEach(item => {
    if (item.chord) {
      const newChord = transposeChord(item.chord, transposeOffset);
      chords.add(newChord);
    }
  });

  let html = '<h3>Аппликатуры аккордов</h3>';
  chords.forEach(chord => {
    const diagram = chordDiagrams[chord] || 'Диаграмма недоступна';
    html += `
      <div class="chord-diagram">
        <h4>${chord}</h4>
        <pre>${diagram}</pre>
      </div>
    `;
  });
  sidebar.innerHTML = html;
}

// === Навигация ===
function goBackToChords() {
  const saved = sessionStorage.getItem('lastChordsFilters');
  if (saved) {
    const { search, filters } = JSON.parse(saved);
    let url = '../../../chords/index.html';
    const params = new URLSearchParams();
    if (search) params.set('q', search);
    Object.entries(filters).forEach(([key, values]) => {
      if (values.length > 0) params.set(key, values.join(','));
    });
    if (params.toString()) url += '?' + params.toString();
    window.location.href = url;
  } else {
    window.location.href = '../../../chords/index.html';
  }
}

// === Инициализация страницы песни ===
function initSongPage(originalLyrics, songInfoText, otherSongsList) {
  let transposeOffset = 0;
  let scrollInterval = null;

  // Вставляем "О песне"
  const infoEl = document.querySelector('.song-info');
  if (infoEl && songInfoText) infoEl.textContent = songInfoText;

  // Вставляем "Другие песни"
  const otherSongsEl = document.querySelector('.other-songs-list ul');
  if (otherSongsEl && otherSongsList) {
    otherSongsEl.innerHTML = otherSongsList.map(song => `
      <li><a href="${song.href}">${song.title}</a></li>
    `).join('');
  }

  // Рендерим текст
  renderLyrics(originalLyrics, transposeOffset);
  renderChordSidebar(originalLyrics, transposeOffset);

  // Транспонирование
  window.transpose = function(semitones) {
    transposeOffset += semitones;
    document.getElementById('transposeLabel').textContent = `Тональность: ${transposeOffset > 0 ? '+' : ''}${transposeOffset}`;
    renderLyrics(originalLyrics, transposeOffset);
    renderChordSidebar(originalLyrics, transposeOffset);
  };

  // Автопрокрутка
  const toggleBtn = document.getElementById('toggleScroll');
  const speedSelect = document.getElementById('scrollSpeed');
  if (toggleBtn && speedSelect) {
    toggleBtn.addEventListener('click', function () {
      if (scrollInterval) {
        clearInterval(scrollInterval);
        scrollInterval = null;
        toggleBtn.textContent = '▶ Автопрокрутка';
      } else {
        const speed = parseInt(speedSelect.value);
        scrollInterval = setInterval(() => {
          window.scrollBy(0, 1);
          if (window.scrollY + window.innerHeight >= document.body.scrollHeight) {
            clearInterval(scrollInterval);
            scrollInterval = null;
            toggleBtn.textContent = '▶ Автопрокрутка';
          }
        }, speed / 100);
        toggleBtn.textContent = '⏸ Остановить';
      }
    });
  }
}
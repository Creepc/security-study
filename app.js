"use strict";

const chapters = window.STUDY_DATA.sort((a, b) => a.id - b.id);
const priorities = { core: "최우선", study: "공부 필요", later: "시간 남으면" };
const questionTypes = { choice: "객관식", short: "단답형", written: "서술형" };
const practiceSizes = { quick: 5, round: 10 };
const lectures = window.LECTURES ?? {};
const sourceFigures = window.STUDY_FIGURES ?? {};
const sourceConcepts = window.STUDY_CONCEPTS ?? {};
const studySources = window.STUDY_SOURCES ?? {};
const coreTopics = window.STUDY_CORE_TOPICS ?? {};
const defenseGuides = window.STUDY_DEFENSES ?? {};
const countermeasures = window.STUDY_COUNTERMEASURES ?? {};
const questionReferences = window.STUDY_FIGURE_REFERENCES ?? {};
const figuresByChapter = new Map(chapters.map(chapter => [chapter.id, new Map()]));
for (const [key, figures] of Object.entries(sourceFigures)) {
  for (const figure of figures) {
    const chapterId = figure.chapter ?? Number.parseInt(key, 10);
    figuresByChapter.get(chapterId)?.set(figure.src, figure);
  }
}
const chapterColors = {
  5: ["#e8edf9", "#405887"], 6: ["#f6ebe4", "#75472d"],
  7: ["#e1f3ef", "#17645b"], 8: ["#e6edf9", "#3a5380"],
  9: ["#ecedf7", "#4e5384"], 10: ["#e3f1f6", "#265a73"]
};
const bank = chapters.flatMap(chapter => chapter.questions.map((question, index) => ({
  ...question, chapter, id: chapter.id + "-" + index
})));
const priorityClues = window.STUDY_PRIORITY ?? { reasons: {}, questions: [] };
const priorityById = new Map(priorityClues.questions.map(([id, ...reasons], rank) => [id, { rank, reasons }]));
const priorityQuestions = bank.filter(question => priorityById.has(question.id))
  .sort((a, b) => priorityById.get(a.id).rank - priorityById.get(b.id).rank);
const nav = document.querySelector("#navigation");
const main = document.querySelector("#main");
const storageKey = "security-study-progress-v1";
let progress = loadProgress();
let studyMinutes = 30;
let session = null;
let lastRoute = "";

function loadProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey));
    return { learned: value?.learned ?? {}, attempts: value?.attempts ?? {} };
  } catch {
    return { learned: {}, attempts: {} };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    document.querySelector(".sidebar-note").textContent = "브라우저 저장을 사용할 수 없습니다.";
  }
  updateReviewCount();
}

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function chapterUrl(id, tab = "learn", lesson) {
  return "#chapter/" + id + "/" + tab + (lesson === undefined ? "" : "/" + lesson);
}

function quizUrl(chapter, type = "all", lesson = "all", batch) {
  return "#quiz/" + chapter + "/" + type + "/" + lesson + (batch ? "/" + batch : "");
}

function priorityBadge(question) {
  return priorityById.has(question.id) ? '<span class="priority question-priority"><span aria-hidden="true">★</span> 최우선</span>' : "";
}

function priorityReason(question) {
  return (priorityById.get(question.id)?.reasons ?? []).map(code => priorityClues.reasons[code]).filter(Boolean).join(" · ");
}

function chapterBadge(id) {
  const [tint, ink] = chapterColors[id];
  return `<span class="chapter-num" style="--num-tint:${tint};--num-ink:${ink}">${String(id).padStart(2, "0")}</span>`;
}

function updateReviewCount() {
  const count = bank.filter(question => progress.attempts[question.id]?.correct === false).length;
  const badge = document.querySelector("#review-count");
  badge.textContent = count;
  badge.hidden = count === 0;
  return count;
}

function renderNavigation(active) {
  const links = [
    ["home", "⌂", "학습 홈"], ["essentials", "◆", "핵심"], ["key-questions", "Q", "핵심문제"], ["glossary", "≡", "암기용 용어집"], ["lectures/7", "▸", "영상 강의"], ["cram", "★", "벼락치기"], ["practice", "✓", "문제은행"],
    ["mock", "▤", "기말 모의고사"], ["review", "↻", "오답 노트"]
  ];
  const primary = links.map(([key, icon, label]) => `<a class="nav-link" href="#${key}" ${active === key ? 'aria-current="page"' : ""}><span class="nav-icon" aria-hidden="true">${icon}</span>${label}</a>`).join("");
  const lessons = chapters.map(chapter => `<a class="nav-link" href="${chapterUrl(chapter.id)}" ${active === chapter.id ? 'aria-current="page"' : ""}><span class="nav-number">${String(chapter.id).padStart(2, "0")}</span>${safe(chapter.title)}</a>`).join("");
  nav.innerHTML = `<div class="nav-group">${primary}</div><p class="nav-label">시험 범위 · 5~10장</p><div class="nav-group">${lessons}</div>`;
  nav.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function progressSummary(chapter) {
  const learned = chapter.lessons.filter((_, index) => progress.learned[chapter.id + "-" + index]).length;
  const answered = chapter.questions.filter((_, index) => progress.attempts[chapter.id + "-" + index]).length;
  return { learned, answered };
}

function renderHome() {
  const icon = '<div class="hero-art" aria-hidden="true"><span class="orbit outer"></span><span class="orbit"><i class="node"></i></span><span class="orbit inner"><i class="node"></i></span><i class="outer-node"></i><span class="shield"><i class="lock"></i></span></div>';
  const cards = chapters.map(chapter => {
    const { learned, answered } = progressSummary(chapter);
    return `<a class="chapter-card" href="${chapterUrl(chapter.id)}">
      <div class="card-top">${chapterBadge(chapter.id)}<h3>${safe(chapter.title)}</h3></div>
      <p>${safe(chapter.intro)}</p>
      <div class="card-meta"><span>개념 복습 ${learned}/${chapter.lessons.length}</span><span>문제 ${answered}/${chapter.questions.length}</span></div>
      <progress value="${learned}" max="${chapter.lessons.length}" aria-label="${chapter.id}장 학습 진도"></progress>
    </a>`;
  }).join("");
  const good = bank.filter(question => progress.attempts[question.id]?.correct === true).length;
  const learned = Object.values(progress.learned).filter(Boolean).length;
  return `<section class="hero">
      <div class="hero-copy"><div class="hero-kicker">5~10장 기말고사 범위</div>
      <h1>컴퓨터보안 기말고사</h1>
      <p class="hero-description">강의 영상으로 원리를 이해하고, 핵심문제와 모범답안으로 계산과 서술을 연습해 보세요.</p>
      <div class="actions"><a class="button light" href="#essentials">핵심 개념 보기</a><a class="button ghost" href="#key-questions">핵심문제와 정답</a><a class="button ghost" href="#lectures/7"><span aria-hidden="true">▸</span> 영상 강의 먼저 보기</a><a class="button ghost" href="#cram">벼락치기</a></div></div>${icon}
    </section>
    <div class="dashboard-lower">
      <section class="section"><div class="section-head"><div><h2>장별 학습</h2><p class="muted">PDF 순서로 개념, 원본 그림과 표, 유형별 문제를 공부하세요.</p></div></div><div class="chapter-grid">${cards}</div></section>
      <aside class="section">
        <section class="panel small-panel"><h2>나의 학습 기록</h2><p>이 브라우저에서 완료한 학습입니다.</p>
          <div class="summary-grid small-panel"><div class="stat"><strong>${learned}</strong><span>익힌 개념</span></div><div class="stat"><strong>${good}</strong><span>맞힌 문항</span></div><div class="stat"><strong>${updateReviewCount()}</strong><span>오답</span></div></div>
          <a class="button quiet full" href="#review">오답 노트 열기</a>
        </section>
      </aside>
    </div>`;
}

function renderPlan() {
  const coreLesson = (chapter, diagram) => chapterUrl(chapter, "learn", chapters.find(item => item.id === chapter).lessons.findIndex(item => item.diagram === diagram));
  const plans = {
    20: [[7, "플레이페어 계산", 7, coreLesson(7, "playfair")], [8, "인증서와 전자서명", 8, coreLesson(8, "pki")], [8, "전자상거래 5문제", 5, quizUrl(8, "all", "all", "quick")]],
    30: [[7, "플레이페어 계산", 10, coreLesson(7, "playfair")], [8, "전자봉투와 이중서명", 15, coreLesson(8, "envelope")], [8, "전자상거래 5문제", 5, quizUrl(8, "all", "all", "quick")]],
    50: [[7, "플레이페어 계산", 10, coreLesson(7, "playfair")], [8, "전자봉투와 이중서명", 15, coreLesson(8, "envelope")], [9, "방화벽과 IDS 비교", 15, chapterUrl(9, "learn", 0)], [8, "전자상거래 10문제", 10, quizUrl(8, "all", "all", "round")]]
  };
  const plan = plans[studyMinutes].map(([chapter, title, minutes, href]) => `<li><a href="${href}"><span class="timeline-dot" aria-hidden="true">${chapter}</span><span><strong>${title}</strong><small>${chapter}장 · ${minutes}분</small></span></a></li>`).join("");
  const options = [20, 30, 50].map(minutes => `<button type="button" data-minutes="${minutes}" aria-pressed="${studyMinutes === minutes}">${minutes}분</button>`).join("");
  return `<h2>오늘 공부</h2><p>공부할 시간에 맞춰 먼저 볼 내용을 고르세요.</p>
    <div class="segments" role="group" aria-label="공부 시간">${options}</div><ol class="plan-list">${plan}</ol>
    <a class="button primary full" href="${plans[studyMinutes][0][3]}">오늘 학습 시작</a>`;
}

function renderMemory(memory, id) {
  if (!memory) return "";
  return `<section class="memory-panel" aria-labelledby="memory-title-${id}">
    <div class="memory-header">
      <h3 id="memory-title-${id}">암기 팁</h3>
      <button type="button" class="button memory-button" data-memory-recall aria-expanded="false" aria-controls="memory-recall-${id}">가리고 떠올리기</button>
    </div>
    <p class="memory-tip" data-memory-tip>${safe(memory.tip)}</p>
    <div id="memory-recall-${id}" class="memory-challenge" data-memory-challenge hidden>
      <p class="memory-prompt" tabindex="-1">${safe(memory.cue)}</p>
      <button type="button" class="button memory-button" data-memory-answer aria-expanded="false" aria-controls="memory-answer-${id}">답 확인</button>
      <p id="memory-answer-${id}" class="memory-answer" aria-live="polite" hidden>${safe(memory.answer)}</p>
    </div>
  </section>`;
}

function renderSourceFigure(figure, chapter, contextNote) {
  const src = safe(figure.src);
  const caption = safe(figure.caption);
  const note = [figure.note, contextNote].filter(Boolean).join(" ");
  return `<figure class="study-figure source-figure">
    <a class="source-figure-view" href="${src}" target="_blank" rel="noopener">
      <img src="${src}" alt="${safe(figure.alt)}" loading="lazy" decoding="async">
      <span class="source-figure-zoom">크게 보기</span>
    </a>
    <figcaption><strong>${caption}</strong><span>강의 PDF ${safe(figure.chapter ?? chapter)}장 ${safe(figure.page)}쪽 · 원본</span></figcaption>
    ${note ? `<p class="figure-note">${safe(note)}</p>` : ""}
  </figure>`;
}

function renderLessonVisuals(lesson, id, chapter) {
  const figures = sourceFigures[id] ?? [];
  if (!figures.length) return renderDiagram(lesson.diagram);
  const originals = figures.map(figure => renderSourceFigure(figure, chapter)).join("");
  const exercise = lesson.diagram === "playfair"
    ? `<details class="practice-figure"><summary>표에서 직접 암호화 연습</summary>${renderDiagram("playfair")}</details>` : "";
  return originals + exercise;
}

function renderLesson(chapter, lesson, index) {
  const id = chapter.id + "-" + index;
  const learned = Boolean(progress.learned[id]);
  const figureCount = sourceFigures[id]?.length ?? 0;
  const paragraphs = lesson.body.map(paragraph => `<p>${safe(paragraph)}</p>`).join("");
  const hasQuiz = chapter.questions.some(question => question.lesson === index);
  const sourceLink = chapterUrl(chapter.id, "learn", "p" + lessonSourcePage(lesson));
  return `<details class="lesson" id="lesson-${index}" open>
    <summary><span class="lesson-title">${safe(lesson.title)}</span><span class="lesson-meta">강의 PDF ${safe(lesson.pages)}쪽${figureCount ? " · 원본 " + figureCount + "개" : ""}${learned ? " · 학습 완료" : ""}</span></summary>
    <div class="lesson-content">
      <div class="concept-back"><a class="button quiet" href="${sourceLink}"><span aria-hidden="true">←</span> 개념 정리와 PDF 원문 표현 보기</a></div>
      ${renderMemory(lesson.memory, id)}
      <div class="lesson-explanation">${paragraphs}${renderLessonVisuals(lesson, id, chapter.id)}
        <p class="takeaway"><strong>기억할 점</strong>${safe(lesson.takeaway)}</p>
      </div>
      <div class="actions"><button class="button ${learned ? "quiet" : "primary"}" type="button" data-learned="${id}" aria-pressed="${learned}">${learned ? "완료 표시 해제" : "개념 학습 완료"}</button>
      ${hasQuiz ? `<a class="button quiet" href="${quizUrl(chapter.id, "all", index)}">관련 문제 풀기</a>` : ""}</div>
    </div>
  </details>`;
}

function lessonSourcePage(lesson) {
  return Number.parseInt(lesson.pages, 10);
}

function includesPage(section, page) {
  return section.page <= page && page <= (section.end ?? section.page);
}

function conceptSearchText(value) {
  return value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

// A term can span more than one slide. Additional citations follow the
// primary [page, quotation, heading] as separate tuples.
function conceptReferences(chapter, names) {
  return names.flatMap(name => {
    const reference = studySources[chapter]?.[name];
    if (!reference) return [];
    const parts = [reference, ...reference.slice(3)];
    return parts.map(([page, original, heading]) => ({
      page, original, subject: heading || name,
      // With a separate citation for each table row, its row heading is already specific.
      term: names.length > 1 && parts.length === 1 ? name : null
    }));
  });
}

function renderOriginalLines(original) {
  const lines = original.split(/\s*•\s*|\n+/).map(line => line.trim()).filter(Boolean);
  return lines.length > 1
    ? `<ul>${lines.map(line => `<li>${safe(line)}</li>`).join("")}</ul>`
    : safe(lines[0]);
}

// A comparison can cite several glossary terms. Keep each subject with its own
// passage, and show a shared passage only once when the PDF defines both together.
function renderConceptSources(chapter, references) {
  const passages = new Map();
  for (const { page, original, subject, term } of references) {
    const key = page + ":" + (original || subject);
    if (!passages.has(key)) passages.set(key, { page, original, subjects: new Set(), term });
    const passage = passages.get(key);
    passage.subjects.add(subject);
    if (passage.term !== term) passage.term = null;
  }
  if (!passages.size) return "";
  const rows = Array.from(passages.values(), ({ page, original, subjects, term }) => {
    const subject = [...subjects].join(" · ");
    const showTerm = term && !subject.includes(term);
    const credit = original ? "원문" : "관련";
    return `<div class="concept-source">
      <div class="source-subject">
        <strong>${safe(showTerm ? term : subject)}</strong>
        ${showTerm ? `<span class="source-heading">${safe(subject)}</span>` : ""}
        <span>(PDF ${chapter}장 ${page}쪽 ${credit})</span>
      </div>
      ${original ? `<blockquote>${renderOriginalLines(original)}</blockquote>` : '<span class="muted">개념 이해를 위한 보충 설명입니다.</span>'}
    </div>`;
  });
  return `<div class="concept-sources">${rows.join("")}</div>`;
}

function renderConceptTerm(chapter, term, href) {
  const name = safe(term.label ?? term.name);
  const label = href ? `<a href="${href}">${name}</a>` : name;
  const sources = renderConceptSources(chapter, conceptReferences(chapter, term.sources ?? [term.name]));
  return `<div><dt>${label}</dt><dd>${safe(term.definition)}</dd>${sources ? `<dd class="term-sources">${sources}</dd>` : ""}</div>`;
}

function chapterDefenses(chapter) {
  const sections = sourceConcepts[chapter] ?? [];
  return (defenseGuides[chapter] ?? []).map(guide => {
    const section = sections.find(item => item.terms.some(term => term.name === guide.terms[0]));
    return { ...guide, page: section?.page };
  });
}

function renderDefenseStudy(chapter, guides, inEssentials = false) {
  if (!guides.length) return "";
  const cards = guides.map(guide => {
    const name = safe(guide.title);
    const title = inEssentials && guide.page
      ? `<a href="${chapterUrl(chapter, "learn", "p" + guide.page)}">${name}</a>` : name;
    const references = conceptReferences(chapter, guide.terms).sort((a, b) => a.page - b.page);
    return `<article class="defense-card">
      <h4>${title}</h4>
      <dl class="defense-facts">
        <div class="defense-problem"><dt>문제 상황</dt><dd><strong>${safe(guide.problem.name)}</strong> ${safe(guide.problem.description)}</dd></div>
        <div><dt>보호 대상</dt><dd>${safe(guide.target)}</dd></div>
        <div><dt>대응 방법</dt><dd>${safe(guide.method)}</dd></div>
        <div><dt>효과와 한계</dt><dd>${safe(guide.effect)}</dd></div>
      </dl>
      ${renderConceptSources(chapter, references)}
    </article>`;
  }).join("");
  return inEssentials
    ? `<details class="defense-study defense-disclosure"><summary><h3>보호 대상과 효과·한계 복습 <span>${guides.length}개</span></h3></summary><div class="defense-list">${cards}</div></details>`
    : `<section class="defense-study"><h3>보호·방어 정리</h3><div class="defense-list">${cards}</div></section>`;
}

function attackId(chapter, item) {
  return "a" + item.topic + "-" + (countermeasures[chapter].filter(row => row.topic === item.topic).indexOf(item) + 1);
}

function attackLink(chapter, item) {
  return `<a href="#essentials/defenses/${chapter}/${attackId(chapter, item)}">${safe(item.attack)}</a>`;
}

function renderCountermeasure(chapter, item) {
  const steps = item.responses.map(response => {
    const note = response.related ? "관련 원문을 적용한 설명" : response.shared ? "PDF 공통 대책" : "";
    const quotes = response.refs.map(([page, original, subject]) => `
      <div class="response-source">
        <strong>${subject ? safe(subject) + " " : ""}(PDF ${chapter}장 ${page}쪽 원문)</strong>
        <blockquote>${renderOriginalLines(original)}</blockquote>
      </div>`).join("");
    return `<div><dt>${safe(response.label)}${note ? `<span>${note}</span>` : ""}</dt>
      <dd><p>${safe(response.text)}</p>${quotes}</dd></div>`;
  }).join("");
  return `<article class="attack-guide" id="essentials-${chapter}-${attackId(chapter, item)}">
    <div class="attack-heading">
      <h5 tabindex="-1"><span>대응책</span>${safe(item.attack)}</h5>
      <a href="${chapterUrl(chapter, "learn", "p" + item.page)}">개념 보기 · ${chapter}장 ${item.page}쪽</a>
    </div>
    <p class="attack-risk"><strong>문제 상황</strong> ${safe(item.risk)}</p>
    <dl class="response-list">${steps}</dl>
  </article>`;
}

function renderConcepts(chapter, sourcePage) {
  const sections = [...(sourceConcepts[chapter.id] ?? [])];
  const defenses = chapterDefenses(chapter.id);
  const figures = [...figuresByChapter.get(chapter.id).values()].sort((a, b) => a.page - b.page);
  const lessons = chapter.lessons.map((lesson, index) => ({ lesson, index, page: lessonSourcePage(lesson) }));
  for (const { page } of [...figures, ...lessons]) {
    if (!sections.some(section => includesPage(section, page))) {
      const title = lessons.find(lesson => lesson.page === page)?.lesson.title ?? figures.find(figure => figure.page === page).caption;
      sections.push({ page, title, terms: [] });
    }
  }
  sections.sort((a, b) => a.page - b.page);
  const current = sections.find(section => includesPage(section, sourcePage)) ?? sections[0];
  const groups = sections.map(section => {
    const relatedLessons = lessons.filter(lesson => includesPage(section, lesson.page));
    const illustrations = figures.filter(figure => includesPage(section, figure.page));
    const relatedDefenses = defenses.filter(guide => includesPage(section, guide.page));
    const attacks = (countermeasures[chapter.id] ?? []).filter(item => includesPage(section, item.page));
    const attackLinks = attacks.map(item => `<li>${attackLink(chapter.id, item)}</li>`).join("");
    const termList = section.terms.map(term => renderConceptTerm(chapter.id, term)).join("");
    const terms = termList ? `<dl class="concept-glossary">${termList}</dl>` : "";
    const links = relatedLessons.map(({ lesson, index }) => `<li><a href="${chapterUrl(chapter.id, "learn", index)}">${safe(lesson.title)}</a></li>`).join("");
    const defenseKeywords = relatedDefenses.length
      ? ["보호·방어", ...relatedDefenses.flatMap(guide => [guide.title, guide.problem.name])] : [];
    const termKeywords = section.terms.flatMap(term => [
      term.name, term.label, ...(term.aliases ?? []), ...conceptReferences(chapter.id, term.sources ?? [term.name])
        .flatMap(({ subject, original }) => [subject, original])
    ]).filter(Boolean);
    const topicKeywords = (coreTopics[chapter.id] ?? []).flatMap(unit => unit.topics
      .filter(topic => includesPage(section, topic.page) || includesPage(topic, section.page))
      .flatMap(topic => [unit.title, topic.title]));
    const attackKeywords = attacks.flatMap(item => ["대응책", item.attack, ...item.responses.map(response => response.label)]);
    const keywords = [section.title, ...termKeywords, ...topicKeywords, ...illustrations.map(figure => figure.caption), ...defenseKeywords, ...attackKeywords];
    return `<details class="lesson concept-section" id="concept-${section.page}" data-concepts="${safe(keywords.map(conceptSearchText).join(" "))}" ${current === section ? "open" : ""}>
      <summary><span class="concept-page">${section.page}${section.end && section.end !== section.page ? "–" + section.end : ""}쪽</span><span class="lesson-title">${safe(section.title)}${attackLinks || relatedDefenses.length ? ' <span class="defense-tag">보호·방어</span>' : ""}</span></summary>
      <div class="lesson-content">
        ${attackLinks ? `<div class="concept-related attack-links"><h3>공격별 대응책과 PDF 원문</h3><ul>${attackLinks}</ul></div>` : ""}
        ${terms}${illustrations.map(figure => renderSourceFigure(figure, chapter.id)).join("")}
        ${renderDefenseStudy(chapter.id, relatedDefenses)}
        ${links ? `<div class="concept-related"><h3>암기 팁과 연습</h3><ul>${links}</ul></div>` : ""}
      </div></details>`;
  }).join("");
  return `<section class="concept-toolbar" aria-labelledby="concept-title">
    <h2 id="concept-title">강의 PDF 순서</h2>
    <a class="button quiet" href="#glossary/${chapter.id}">이 장의 암기용 용어집</a>
    <div class="concept-search"><label for="concept-search">이 장의 시험 용어 찾기</label>
      <input id="concept-search" type="search" placeholder="용어 이름을 입력하세요" autocomplete="off" aria-controls="concept-results">
      <span class="muted" id="concept-status" role="status"></span>
    </div></section>
    <div class="lesson-list" id="concept-results">${groups}</div>`;
}

function renderCoreTopic(chapter, topic, available, onlyDefenses) {
  const attacks = (countermeasures[chapter] ?? []).filter(item => item.topic === topic.page);
  if (onlyDefenses && !attacks.length) return "";
  const items = onlyDefenses ? "" : topic.terms.map(pick => {
    const name = typeof pick === "string" ? pick : pick.name;
    const entry = available.get(name);
    if (!entry) return "";
    const term = typeof pick === "string" ? entry.term : { ...entry.term, ...pick };
    return renderConceptTerm(chapter, term, chapterUrl(chapter, "learn", "p" + entry.page));
  }).join("");
  const pages = topic.page + (topic.end && topic.end !== topic.page ? "–" + topic.end : "");
  return `<section class="core-topic" id="essentials-${chapter}-p${topic.page}">
    <div class="core-topic-heading"><h4 tabindex="-1">${safe(topic.title)}</h4><a href="${chapterUrl(chapter, "learn", "p" + topic.page)}">PDF ${pages}쪽</a></div>
    ${items ? `<dl class="concept-glossary">${items}</dl>` : ""}
    ${attacks.map(item => renderCountermeasure(chapter, item)).join("")}
  </section>`;
}

function renderEssentials(onlyDefenses = false) {
  const base = onlyDefenses ? "#essentials/defenses" : "#essentials";
  const chapterLinks = chapters.map(chapter =>
    `<a class="button quiet" href="${base}/${chapter.id}">${chapter.id}장 ${safe(chapter.title)}</a>`
  ).join("");
  const content = chapters.map(chapter => {
    const units = coreTopics[chapter.id] ?? [];
    const sections = sourceConcepts[chapter.id] ?? [];
    const available = new Map(sections.flatMap(section =>
      section.terms.map(term => [term.name, { term, page: section.page }])
    ));
    const attacks = countermeasures[chapter.id] ?? [];
    const topics = units.map(unit => {
      const body = unit.topics.map(topic => renderCoreTopic(chapter.id, topic, available, onlyDefenses)).join("");
      return body ? `<section class="core-unit"><h3>${safe(unit.title)}</h3>${body}</section>` : "";
    }).join("");
    const titleId = "essentials-title-" + chapter.id;
    const defenses = onlyDefenses ? "" : renderDefenseStudy(chapter.id, chapterDefenses(chapter.id), true);
    const switchLink = onlyDefenses
      ? `<a href="#essentials/${chapter.id}">이 장의 핵심 개념도 보기</a>`
      : `<a href="#essentials/defenses/${chapter.id}">공격·위험 ${attacks.length}개 대응책만 보기</a>`;
    const index = onlyDefenses ? `<nav class="attack-index" aria-label="${chapter.id}장 대응책 바로가기">
      ${attacks.map(item => attackLink(chapter.id, item)).join("")}</nav>` : "";
    return `<section class="panel essentials-chapter" id="essentials-${chapter.id}" aria-labelledby="${titleId}">
      <header>${chapterBadge(chapter.id)}<h2 id="${titleId}" tabindex="-1">${chapter.id}장 ${safe(chapter.title)}</h2><span>${switchLink}</span></header>
      ${index}${topics}${defenses}
    </section>`;
  }).join("");
  return `<section class="page-intro essentials-intro"><h1>${onlyDefenses ? "공격별 대응책" : "핵심"}</h1>
    <p>${onlyDefenses ? "공격 이름을 누르면 문제 상황과 대응책, PDF 원문으로 이동합니다." : "강의 PDF 순서로 핵심 개념과 공격별 대응책을 정리했습니다. 용어나 쪽수를 누르면 장별 설명과 원본 도표를 볼 수 있습니다."}</p>
    <nav class="actions" aria-label="핵심 보기 방식">
      <a class="button ${onlyDefenses ? "quiet" : "primary"}" href="#essentials" aria-current="${!onlyDefenses}">개념과 대응책</a>
      <a class="button ${onlyDefenses ? "primary" : "quiet"}" href="#essentials/defenses" aria-current="${onlyDefenses}">공격별 대응책만 보기</a>
      <a class="button quiet" href="#glossary/core">핵심 용어 암기</a>
      <a class="button quiet" href="#key-questions">핵심문제와 정답</a>
    </nav>
    ${onlyDefenses ? `<div class="concept-search attack-search"><label for="attack-search">5~10장 공격 이름·대응책·원문 찾기</label>
      <input id="attack-search" type="search" placeholder="메모리 해킹, 랜섬웨어, SET 등" autocomplete="off" aria-controls="core-results">
      <span class="muted" id="attack-status" role="status"></span></div>` : ""}
    <nav class="actions" id="core-chapters" aria-label="핵심 장 바로가기">${chapterLinks}</nav>
  </section><div class="lesson-list" id="core-results">${content}</div>`;
}

function durationLabel(seconds) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

function renderLectures(chapter) {
  const lecture = lectures[chapter.id];
  if (!lecture) return '<section class="panel"><h1>영상 강의</h1><p>현재 이 장의 영상이 없습니다.</p></section>';
  const selection = [7, 8, 5, 6, 9, 10].filter(id => lectures[id]).map(id => {
    const item = chapters.find(candidate => candidate.id === id);
    return `<a class="lecture-link" href="#lectures/${id}" ${id === chapter.id ? 'aria-current="page"' : ""}>
      ${chapterBadge(id)}<span><strong>${safe(item.title)}</strong><small>${durationLabel(lectures[id].duration)}</small></span>${id === chapter.id ? '<span aria-hidden="true">▸</span>' : ""}</a>`;
  }).join("");
  const chaptersList = lecture.segments.map(segment =>
    `<li><button type="button" data-video-time="${segment.time}"><span>${durationLabel(segment.time)}</span>${safe(segment.title)}</button></li>`
  ).join("");
  return `<section class="page-intro lecture-intro"><h1>${chapter.id}장 영상 강의</h1><p>${safe(lecture.subtitle)}</p></section>
    <div class="lecture-layout">
      <div>
        <section class="video-panel" aria-label="${safe(lecture.title)} 동영상">
          <video id="lecture-video" controls playsinline preload="metadata" poster="${safe(lecture.poster)}" aria-label="${safe(lecture.title)}">
            <source src="${safe(lecture.video)}" type="video/mp4">
            <track default kind="captions" srclang="ko" label="한국어" src="${safe(lecture.captions)}">
            <a href="${safe(lecture.video)}">영상 파일 열기</a>
          </video>
          <div class="video-bar"><span>${durationLabel(lecture.duration)} · 한국어 음성 및 자막</span>
            <label>재생 속도 <select data-video-rate><option value="0.8">0.8×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label>
          </div>
        </section>
        <section class="panel lecture-timeline"><h2>영상 목차</h2><ol>${chaptersList}</ol>
          <div class="actions"><a class="button primary" href="${chapterUrl(chapter.id, "learn", lecture.lesson)}">영상에서 본 개념 정리</a>
            <a class="button quiet" href="${chapterUrl(chapter.id, "practice")}">이 장 문제 풀기</a></div></section>
      </div>
      <aside class="panel lecture-list"><h2>장별 영상</h2><div>${selection}</div></aside>
    </div>`;
}

function renderChapter(chapter, tab, selected, sourcePage) {
  const { learned, answered } = progressSummary(chapter);
  const videoLink = lectures[chapter.id] ? `<div class="actions"><a class="button primary" href="#lectures/${chapter.id}"><span aria-hidden="true">▸</span> 영상 강의 먼저 보기 · ${durationLabel(lectures[chapter.id].duration)}</a></div>` : "";
  const intro = `<section class="page-intro chapter-intro">${chapterBadge(chapter.id)}
    <h1>${chapter.id}장 ${safe(chapter.title)}</h1><p>${safe(chapter.intro)}</p>
    <p class="source-note">개념 복습 ${learned}/${chapter.lessons.length} · 풀이 ${answered}/${chapter.questions.length}</p>
    <progress value="${learned}" max="${chapter.lessons.length}" aria-label="이 장의 개념 학습 진도"></progress>${videoLink}
  </section><nav class="tabbar" aria-label="이 장의 학습 메뉴">
    <a href="${chapterUrl(chapter.id)}" ${tab === "learn" ? 'aria-current="page"' : ""}>개념 정리</a>
    <a href="${chapterUrl(chapter.id, "practice")}" ${tab === "practice" ? 'aria-current="page"' : ""}>유형별 문제</a>
    <a href="${chapterUrl(chapter.id, "review")}" ${tab === "review" ? 'aria-current="page"' : ""}>이 장 오답</a>
  </nav>`;
  if (tab === "review") return intro + renderReview(chapter.id);
  if (tab === "practice") {
    const formats = Object.entries(questionTypes).map(([type, name]) => {
      const count = chapter.questions.filter(question => question.type === type).length;
      return `<div><a class="button quiet" href="${quizUrl(chapter.id, type)}">${name} ${count}문제</a></div>`;
    }).join("");
    return intro + `<section class="panel"><h2>${chapter.id}장 문제 풀이</h2>
      <p>10문제 연습은 유형을 섞고, 각 유형에서 아직 풀지 않은 문제부터 고릅니다.</p>
      <div class="actions small-panel"><a class="button primary" href="${quizUrl(chapter.id, "all", "all", "round")}">10문제 연습 시작</a><a class="button quiet" href="${quizUrl(chapter.id)}">전체 ${chapter.questions.length}문제</a></div>
      <h3 class="practice-type-heading">유형별로 풀기</h3><div class="actions">${formats}</div></section>`;
  }
  const lesson = chapter.lessons[selected];
  return intro + (lesson ? renderLesson(chapter, lesson, selected) : renderConcepts(chapter, sourcePage));
}

function renderPractice() {
  const cards = chapters.map(chapter => {
    const { answered } = progressSummary(chapter);
    return `<article class="chapter-card practice-card">
      <div class="card-top">${chapterBadge(chapter.id)}<h3>${safe(chapter.title)}</h3></div>
      <p>${chapter.questions.length}문제 · 미풀이 ${chapter.questions.length - answered}개</p>
      <div class="actions">
        <a class="button primary" href="${quizUrl(chapter.id, "all", "all", "round")}" aria-label="${chapter.id}장 10문제 연습">10문제 연습</a>
        <a class="button quiet" href="${chapterUrl(chapter.id, "practice")}" aria-label="${chapter.id}장 전체 및 유형별 문제">전체·유형별</a>
      </div></article>`;
  }).join("");
  const formats = Object.entries(questionTypes).map(([type, label]) => {
    const count = bank.filter(question => question.type === type).length;
    return `<span class="type-label">${label} ${count}문제</span>`;
  }).join("");
  return `<section class="page-intro practice-intro"><h1>문제은행 <span>${bank.length}문제</span></h1>
      <p>10문제씩 풀고 바로 해설을 읽어 보세요. 다시 시작하면 유형별로 아직 안 푼 문제를 먼저 고릅니다.</p>
      <div class="actions practice-formats">${formats}</div>
      <div class="actions"><a class="button primary" href="${quizUrl("mixed", "all", "all", "round")}">전 범위 10문제 연습</a><a class="button quiet" href="#key-questions">핵심문제와 정답</a><a class="button quiet" href="#mock">12문제 모의고사</a><a class="button quiet" href="#cram">벼락치기</a></div>
    </section><div class="section-head"><h2>장별로 연습</h2></div><div class="chapter-grid">${cards}</div>`;
}

function renderCramConcepts() {
  const studyOrder = [7, 8, 5, 6, 9, 10].map(id => chapters.find(chapter => chapter.id === id));
  return Object.entries(priorities).map(([priority, label]) => {
    const items = studyOrder.flatMap(chapter => chapter.lessons.flatMap((lesson, index) => {
      if (lesson.priority !== priority) return [];
      return `<li><a href="${chapterUrl(chapter.id, "learn", index)}"><strong>${safe(lesson.title)}</strong><small>${chapter.id}장 · PDF ${safe(lesson.pages)}쪽</small></a></li>`;
    }));
    return `<details class="lesson" ${priority === "core" ? "open" : ""}>
      <summary><span class="priority ${priority}">${label}</span><span class="lesson-meta">${items.length}개</span></summary>
      <div class="lesson-content"><ul class="priority-list">${items.join("")}</ul></div>
    </details>`;
  }).join("");
}

function renderCram() {
  const remaining = priorityQuestions.filter(question => !progress.attempts[question.id]).length;
  const groups = chapters.map(chapter => {
    const picked = priorityQuestions.filter(question => question.chapter.id === chapter.id);
    if (!picked.length) return "";
    const left = picked.filter(question => !progress.attempts[question.id]).length;
    const entries = picked.map(question => {
      const attempted = progress.attempts[question.id];
      const status = !attempted ? "" : attempted.correct ? " · 맞힘" : " · 다시 풀기";
      return `<li><a href="${quizUrl("priority", "all", question.id)}">
        <strong>${safe(question.prompt)}</strong>
        <small>${questionTypes[question.type]} · ${safe(priorityReason(question))}${status}</small>
      </a></li>`;
    }).join("");
    return `<details class="lesson" ${chapter.id === 7 ? "open" : ""}>
      <summary><span class="lesson-title">${chapter.id}장 ${safe(chapter.title)}</span><span class="lesson-meta">${picked.length}문제 · 미풀이 ${left}개</span></summary>
      <div class="lesson-content"><a class="button priority-button" href="${quizUrl("priority", "all", chapter.id)}">${chapter.id}장 최우선 문제만 풀기</a><ul class="priority-list">${entries}</ul></div>
    </details>`;
  }).join("");
  return `<section class="page-intro priority-intro"><h1>벼락치기</h1>
      <p>교재 311–312쪽 플레이페어, 전자상거래 출제 단서, 2021년 중간·기말 기출을 참고해 우선순위를 정했습니다.</p>
      <p class="source-note">아직 안 푼 문제 ${remaining}개 · 10문제 풀기는 미풀이 문항을 먼저 보여줍니다.</p>
      <div class="actions"><a class="button priority-button" href="${quizUrl("priority", "all", "all", "round")}">최우선 10문제 풀기</a>
        <a class="button quiet" href="${quizUrl("priority")}">최우선 전체 ${priorityQuestions.length}문제</a>
        <a class="button quiet" href="#practice">전체 문제은행</a></div>
    </section>
    <div class="cram-layout">
      <section aria-labelledby="cram-concepts"><div class="section-head"><h2 id="cram-concepts">먼저 볼 개념</h2></div><div class="lesson-list">${renderCramConcepts()}</div></section>
      <div><section class="panel" id="today-plan">${renderPlan()}</section>
        <section class="cram-questions" aria-labelledby="cram-questions"><div class="section-head"><h2 id="cram-questions">장별 최우선 문제와 선정 근거</h2></div><div class="lesson-list">${groups}</div></section>
      </div>
    </div>`;
}

function renderMock() {
  return `<section class="page-intro"><h1>기말 모의고사</h1><p>5~10장에서 두 문제씩 뽑아 객관식·단답형·서술형 12문제를 풉니다. 마지막 답안을 제출하면 결과와 해설을 볼 수 있습니다.</p>
      <div class="actions"><a class="button primary" href="#quiz/mock/all/all">모의고사 시작</a><a class="button quiet" href="#home">장별 학습</a></div></section>
    <section class="panel"><h2>출제 방식</h2><p>2021년 시험 예시의 용어 맞히기, 도식 해석, 비교·대응책 설명을 참고해 새로 작성한 문제입니다. 모의고사를 시작할 때 문제 조합이 달라질 수 있습니다.</p></section>`;
}

function renderReview(chapterId) {
  const wrong = bank.filter(question => (!chapterId || question.chapter.id === chapterId) && progress.attempts[question.id]?.correct === false)
    .sort((a, b) => progress.attempts[b.id].date - progress.attempts[a.id].date);
  const title = chapterId ? "이 장 오답" : "오답 노트";
  const heading = chapterId ? `<h2>${title}</h2>` : `<h1>${title}</h1>`;
  const restart = chapterId ? chapterUrl(chapterId, "practice") : "#home";
  if (!wrong.length) {
    return `<section class="panel empty">${heading}<p class="muted">저장된 오답이 없습니다. 다시 풀어 맞히면 이 목록에서 사라집니다.</p><a class="button primary" href="${restart}">학습 화면</a></section>`;
  }
  const items = wrong.map(question => `<details><summary><span class="type-label">${question.chapter.id}장 · ${questionTypes[question.type]}</span> ${safe(question.prompt)}</summary>
    ${renderFeedback(question, progress.attempts[question.id], false)}
    <a class="button quiet" href="${chapterUrl(question.chapter.id, "learn", question.lesson)}">관련 개념 보기</a></details>`).join("");
  return `<section class="page-intro">${heading}<p>다시 풀 문제 ${wrong.length}개</p><div class="actions"><a class="button primary" href="#quiz/review/all/${chapterId || "all"}">오답 다시 풀기</a></div></section><div class="results-list">${items}</div>`;
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

function practiceRound(pool, size) {
  const ranked = shuffle(pool).sort((a, b) =>
    (progress.attempts[a.id]?.date ?? -1) - (progress.attempts[b.id]?.date ?? -1)
  );
  const formats = shuffle(Object.keys(questionTypes));
  const chosen = formats.flatMap((format, index) => {
    const quota = Math.floor(size / formats.length) + (index < size % formats.length ? 1 : 0);
    return ranked.filter(question => question.type === format).slice(0, quota);
  });
  const selected = new Set(chosen.map(question => question.id));
  const remaining = ranked.filter(question => !selected.has(question.id)).slice(0, size - chosen.length);
  return shuffle([...chosen, ...remaining]);
}

function questionSet(scope, type, lesson, batch) {
  const size = Object.hasOwn(practiceSizes, batch) ? practiceSizes[batch] : 0;
  if (scope === "priority") {
    const pool = priorityQuestions.filter(question => lesson === "all" ||
      lesson === String(question.chapter.id) || lesson === question.id);
    if (!size) return pool;
    return pool.sort((a, b) => (progress.attempts[a.id]?.date ?? -1) - (progress.attempts[b.id]?.date ?? -1))
      .slice(0, size);
  }
  if (scope === "mock") {
    const formats = shuffle(Object.keys(questionTypes));
    return shuffle(shuffle(chapters).flatMap((chapter, index) => [index % 3, (index + 1) % 3].map(format =>
      shuffle(bank.filter(question => question.chapter.id === chapter.id && question.type === formats[format]))[0]
    ))).filter(Boolean);
  }
  if (scope === "review") {
    return bank.filter(question => progress.attempts[question.id]?.correct === false && (lesson === "all" || question.chapter.id === Number(lesson)));
  }
  const pool = bank.filter(question => (scope === "mixed" || question.chapter.id === Number(scope)) &&
    (type === "all" || question.type === type) && (lesson === "all" || question.lesson === Number(lesson)));
  return size ? practiceRound(pool, size) : pool;
}

function normalize(text) {
  return String(text ?? "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}.%]/gu, "");
}

function shortAnswer(text) {
  const value = String(text ?? "").normalize("NFKC").trim().replace(/[.!?。！？]+$/u, "").replaceAll("−", "-");
  const number = value.match(/^([+-]?\d*\.?\d+)\s*(%)?$/u);
  return number ? String(Number(number[1])) + (number[2] ?? "") : normalize(value);
}

function grade(question, response) {
  const result = { response, date: Date.now(), correct: false };
  if (response === null) {
    if (question.type === "written") result.criteria = question.criteria.map(() => false);
    return result;
  }
  if (question.type === "choice") {
    result.correct = Number(response) === question.answer;
  } else if (question.type === "short") {
    result.correct = [question.answer, ...(question.accept ?? [])].some(answer => shortAnswer(answer) === shortAnswer(response));
  } else {
    const text = normalize(response);
    result.criteria = question.criteria.map(item => item.keywords.some(keyword => text.includes(normalize(keyword))));
    result.correct = result.criteria.every(Boolean);
  }
  return result;
}

function renderFeedback(question, result, editable, order, showPriority = false) {
  const model = question.type === "choice" ? question.options[question.answer] : question.answer;
  const label = question.type === "written" ? "서술형 답안 확인" : result.correct ? "정답입니다" : "해설을 확인하세요";
  const response = result.response === null ? "해설부터 확인함" :
    question.type === "choice" ? question.options[Number(result.response)] : result.response;
  const checklist = question.type === "written"
    ? `<p class="source-note">키워드로 먼저 표시했습니다. 뜻이 같은 표현은 항목을 직접 체크해 채점을 조정하세요.</p>
       <ul class="rubric">${question.criteria.map((item, index) => `<li>${editable
         ? `<label><input type="checkbox" data-criteria="${question.id}" data-criterion-index="${index}" ${result.criteria?.[index] ? "checked" : ""}>${safe(item.label)}</label>`
         : `<span>${result.criteria?.[index] ? "충족" : "복습"} · ${safe(item.label)}</span>`}</li>`).join("")}</ul>` : "";
  const steps = question.steps?.length
    ? `<ol class="solution-steps">${question.steps.map(step => `<li>${safe(step)}</li>`).join("")}</ol>` : "";
  const why = question.type === "choice" && question.optionNotes?.length === question.options.length
    ? `<div class="choice-explanations"><h4>선택지별 해설</h4><ul>${(order ?? question.options.map((_, index) => index)).map(index => {
      const isAnswer = index === question.answer;
      const picked = result.response !== null && Number(result.response) === index;
      return `<li class="${isAnswer ? "answer-option" : ""}"><div><strong>${safe(question.options[index])}</strong>
        ${isAnswer ? '<span class="option-status correct-status">정답</span>' : ""}
        ${picked ? '<span class="option-status">내 선택</span>' : ""}</div>
        <p>${safe(question.optionNotes[index])}</p></li>`;
    }).join("")}</ul></div>` : "";
  const reason = showPriority ? priorityReason(question) : "";
  return `<div class="feedback ${result.correct ? "" : "is-wrong"}" aria-live="polite" tabindex="-1"><h3>${label}</h3>
    <p><strong>내 답</strong> · ${safe(response)}</p>
    <p><strong>${question.type === "written" ? "예시 답안" : "정답"}</strong> · ${safe(model)}</p>
    ${checklist}<div class="answer-explanation"><h4>왜 이 답인가</h4><p>${safe(question.explanation)}</p>${steps}</div>
    ${why}<p class="source-note">${safe(question.source)}${reason ? ` · 최우선 근거 ${safe(reason)}` : ""}</p></div>`;
}

function renderQuestionFigure(question) {
  if (question.chapter.lessons[question.lesson]?.diagram === "playfair") {
    return questionReferences.playfair
      ? renderSourceFigure(questionReferences.playfair, 7) : renderDiagram("playfair", true);
  }
  if (Array.isArray(question.matrix) && question.matrix.length === 4 &&
      question.matrix.every(value => Number.isInteger(value) && value >= 0)) {
    return renderConfusionTable(question.matrix);
  }
  if (question.figure === "blocks") {
    return questionReferences.blocks
      ? renderSourceFigure(questionReferences.blocks, 8, "그림의 블록을 왼쪽부터 문제의 A, B, C로 읽으세요.")
      : renderDiagram("blocks");
  }
  return "";
}

function renderQuiz(scope, type, lesson, batch, route) {
  if (!session || session.route !== route) {
    const items = questionSet(scope, type, lesson, batch);
    const choiceOrders = Object.fromEntries(items.filter(item => item.type === "choice")
      .map(item => [item.id, shuffle(item.options.map((_, index) => index))]));
    session = { route, scope, items, choiceOrders, index: 0, answers: {}, finished: false };
  }
  const { items, index, finished, answers, choiceOrders } = session;
  const mock = scope === "mock";
  const cram = scope === "priority";
  const special = {
    mock: ["기말 모의고사", "#mock"], review: ["오답 다시 풀기", "#review"],
    mixed: ["전 범위 문제 연습", "#practice"], priority: ["벼락치기 문제 풀이", "#cram"]
  };
  const [pageTitle, returnTo] = special[scope] ?? [Number(scope) + "장 문제 풀이", chapterUrl(Number(scope), "practice")];
  const batchSize = Object.hasOwn(practiceSizes, batch) ? practiceSizes[batch] : 0;
  if (!items.length) return `<section class="panel empty"><h1>${pageTitle}</h1><p class="muted">현재 풀 문제가 없습니다.</p><a class="button primary" href="${returnTo}">이전 화면</a></section>`;
  if (finished) {
    const score = items.filter(question => answers[question.id].correct).length;
    const results = items.map(question => `<details><summary><span class="type-label">${question.chapter.id}장 · ${questionTypes[question.type]}</span> ${cram ? priorityBadge(question) : ""} ${safe(question.prompt)}</summary>
      ${renderFeedback(question, answers[question.id], true, choiceOrders[question.id], cram)}<a class="button quiet" href="${chapterUrl(question.chapter.id, "learn", question.lesson)}">관련 개념 보기</a></details>`).join("");
    const restart = mock || batchSize ? `<button class="button primary" type="button" data-restart>${mock ? "새 모의고사 풀기" : "다른 " + batchSize + "문제 풀기"}</button>` : "";
    return `<div class="quiz-layout"><section class="page-intro"><h1>풀이 결과</h1><p>정답 <strong id="session-score">${score} / ${items.length}</strong></p>
      <div class="actions">${restart}<a class="button ${restart ? "quiet" : "primary"}" href="#review">오답 노트</a><a class="button quiet" href="${returnTo}">학습 화면</a></div></section><div class="results-list">${results}</div></div>`;
  }
  const question = items[index];
  const result = answers[question.id];
  const referenceFigure = renderQuestionFigure(question);
  const order = choiceOrders[question.id];
  const input = question.type === "choice"
    ? order.map(choice => `<label class="option"><input type="radio" name="response" value="${choice}" required>${safe(question.options[choice])}</label>`).join("")
    : question.type === "short"
      ? '<label for="response">답안</label><input id="response" name="response" type="text" placeholder="용어나 숫자를 입력하세요" maxlength="180" autocomplete="off" required>'
      : '<label for="response">답안</label><textarea id="response" name="response" rows="5" placeholder="문제에서 요구한 항목을 빠짐없이 설명하세요." maxlength="2000" required></textarea>';
  const questionPanel = result
    ? `${renderFeedback(question, result, true, order, cram)}<div class="actions"><button class="button primary" type="button" data-next>${index + 1 === items.length ? "결과 보기" : "다음 문제"}</button>
        <a class="button quiet" href="${chapterUrl(question.chapter.id, "learn", question.lesson)}" target="_blank" rel="noopener">관련 개념 새 탭에서 보기</a></div>`
    : `<form id="question-form">${input}<div class="actions"><button class="button primary" type="submit">${mock ? index + 1 === items.length ? "제출하고 채점" : "답안 저장 후 다음" : "정답 확인"}</button>
        ${mock ? "" : '<button class="button quiet" type="button" data-show-explanation>모르겠어요 · 해설 보기</button>'}</div></form>`;
  return `<div class="quiz-layout"><section class="page-intro"><h1>${pageTitle}</h1><p>${mock ? "마지막 문항 제출 후 채점합니다." : "문제를 풀고 해설에서 놓친 부분을 확인하세요."}</p></section>
    <progress value="${index + (result ? 1 : 0)}" max="${items.length}" aria-label="문제 풀이 진도"></progress>
    <section class="question-card"><div class="quiz-meta"><span>${index + 1} / ${items.length}</span><span class="type-label">${questionTypes[question.type]}</span><span>${question.chapter.id}장 ${safe(question.chapter.title)}</span>${cram ? priorityBadge(question) : ""}</div>
      <h2>${safe(question.prompt)}</h2>${referenceFigure}${questionPanel}</section></div>`;
}

function moveQuestion() {
  if (session.index + 1 >= session.items.length) {
    session.finished = true;
    Object.assign(progress.attempts, session.answers);
    saveProgress();
  } else {
    session.index += 1;
  }
}

function render({ preserveScroll = false } = {}) {
  const route = location.hash.slice(1) || "home";
  const [name, value, param, detail, batch] = route.split("/");
  const changed = route !== lastRoute;
  if (name !== "quiz") session = null;
  const chapter = chapters.find(item => item.id === Number(value));
  let active = name;
  let label = "학습 대시보드";
  let scrollTarget;

  if (name === "chapter" && chapter) {
    const tab = ["learn", "practice", "review"].includes(param) ? param : "learn";
    const selected = /^\d+$/.test(detail ?? "") ? Number(detail) : undefined;
    const sourcePage = /^p\d+$/.test(detail ?? "") ? Number(detail.slice(1)) : undefined;
    main.innerHTML = renderChapter(chapter, tab, selected, sourcePage);
    if (changed && tab === "learn" && detail) {
      scrollTarget = sourcePage === undefined ? document.getElementById("lesson-" + selected)
        : main.querySelector(".concept-section[open]");
    }
    active = chapter.id;
    label = chapter.id + "장 " + chapter.title;
  } else if (name === "lectures") {
    main.innerHTML = renderLectures(chapter ?? chapters.find(item => item.id === 7));
    active = "lectures/7";
    label = "영상 강의";
  } else if (name === "key-questions") {
    main.innerHTML = renderKeyQuestions(value);
    bindKeyQuestions();
    label = "핵심문제";
  } else if (name === "glossary") {
    main.innerHTML = renderGlossary(chapter, value === "core", value === "reverse" || param === "reverse");
    bindGlossary();
    label = "암기용 용어집";
  } else if (name === "essentials") {
    const onlyDefenses = value === "defenses";
    const current = onlyDefenses ? chapters.find(item => item.id === Number(param)) : chapter;
    main.innerHTML = renderEssentials(onlyDefenses);
    if (current) {
      const id = "essentials-" + current.id;
      scrollTarget = document.getElementById(id + "-" + (onlyDefenses ? detail : param)) ?? document.getElementById(id);
    }
    label = onlyDefenses ? "핵심 · 공격별 대응책" : "핵심";
  } else if (name === "mock") {
    main.innerHTML = renderMock();
    label = "기말 모의고사";
  } else if (name === "practice") {
    main.innerHTML = renderPractice();
    label = "문제은행";
  } else if (name === "cram" || name === "priority") {
    main.innerHTML = renderCram();
    active = "cram";
    label = "벼락치기";
  } else if (name === "review") {
    main.innerHTML = renderReview();
    label = "오답 노트";
  } else if (name === "quiz" && (chapter || ["review", "mock", "mixed", "priority"].includes(value))) {
    main.innerHTML = renderQuiz(value, param || "all", detail || "all", batch, route);
    active = chapter?.id ?? ({ mixed: "practice", priority: "cram" }[value] ?? value);
    label = value === "mock" ? "기말 모의고사" : value === "review" ? "오답 다시 풀기" :
      value === "priority" ? "벼락치기 문제 풀이" : "문제 풀이";
  } else {
    main.innerHTML = renderHome();
    active = "home";
  }
  if (changed || !lastRoute) renderNavigation(active);
  document.querySelector("#breadcrumb").textContent = label;
  document.title = label + " | 보안 학습실";
  updateReviewCount();
  bindPlayfair();
  if (!preserveScroll) {
    if (scrollTarget) {
      scrollTarget.scrollIntoView({ block: "start" });
      scrollTarget.querySelector("summary, h2, h4, h5")?.focus({ preventScroll: true });
    } else {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }
  lastRoute = route;
}

function showMemoryAnswer(button, expanded) {
  document.getElementById(button.getAttribute("aria-controls")).hidden = !expanded;
  button.setAttribute("aria-expanded", String(expanded));
  button.textContent = expanded ? "답 다시 가리기" : "답 확인";
}

function toggleMemoryRecall(button) {
  const panel = button.closest(".memory-panel");
  const challenge = panel.querySelector("[data-memory-challenge]");
  const showChallenge = challenge.hidden;
  challenge.hidden = !showChallenge;
  panel.querySelector("[data-memory-tip]").hidden = showChallenge;
  button.closest(".lesson-content").querySelector(".lesson-explanation").hidden = showChallenge;
  button.setAttribute("aria-expanded", String(showChallenge));
  button.textContent = showChallenge ? "개념 다시 보기" : "가리고 떠올리기";
  showMemoryAnswer(panel.querySelector("[data-memory-answer]"), false);
  if (showChallenge) challenge.querySelector(".memory-prompt").focus({ preventScroll: true });
}

document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});

main.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.minutes) {
    studyMinutes = Number(button.dataset.minutes);
    document.querySelector("#today-plan").innerHTML = renderPlan();
    document.querySelector('[data-minutes="' + studyMinutes + '"]').focus();
  } else if (button.dataset.learned) {
    const id = button.dataset.learned;
    const learned = !progress.learned[id];
    progress.learned[id] = learned;
    saveProgress();
    button.setAttribute("aria-pressed", learned);
    button.textContent = learned ? "완료 표시 해제" : "개념 학습 완료";
    button.classList.toggle("quiet", learned);
    button.classList.toggle("primary", !learned);
    const meta = button.closest("details").querySelector(".lesson-meta");
    meta.textContent = meta.textContent.replace(/ · 학습 완료$/, "") + (learned ? " · 학습 완료" : "");
    const chapter = chapters.find(item => item.id === Number(id.split("-")[0]));
    const summary = progressSummary(chapter);
    main.querySelector(".chapter-intro progress").value = summary.learned;
    main.querySelector(".chapter-intro .source-note").textContent = "개념 복습 " + summary.learned + "/" + chapter.lessons.length + " · 풀이 " + summary.answered + "/" + chapter.questions.length;
  } else if (button.hasAttribute("data-next")) {
    moveQuestion();
    render();
  } else if (button.hasAttribute("data-restart")) {
    session = null;
    render();
  } else if (button.hasAttribute("data-show-explanation")) {
    submitAnswer(null);
  } else if (button.hasAttribute("data-memory-recall")) {
    toggleMemoryRecall(button);
  } else if (button.hasAttribute("data-memory-answer")) {
    showMemoryAnswer(button, button.getAttribute("aria-expanded") !== "true");
  } else if (button.dataset.videoTime !== undefined) {
    const video = main.querySelector("#lecture-video");
    video.currentTime = Number(button.dataset.videoTime);
  }
});

main.addEventListener("input", event => {
  if (!["concept-search", "attack-search"].includes(event.target.id)) return;
  const query = conceptSearchText(event.target.value);
  const words = event.target.value.split(/\s+/).map(conceptSearchText).filter(Boolean);
  const matchesTerms = text => text.includes(query) || words.every(word => text.includes(word));
  let matches = 0;
  if (event.target.id === "attack-search") {
    const acronym = /^[a-z]{2,}$/i.test(event.target.value.trim());
    for (const card of main.querySelectorAll(".attack-guide")) {
      const topic = card.closest(".core-topic").querySelector("h4").textContent;
      const text = topic + " " + card.textContent;
      card.hidden = acronym
        ? !text.toLowerCase().split(/[^a-z]+/).includes(query)
        : !matchesTerms(conceptSearchText(text));
      if (!card.hidden) matches++;
    }
    for (const group of main.querySelectorAll(".core-topic, .core-unit, .essentials-chapter")) {
      group.hidden = !group.querySelector(".attack-guide:not([hidden])");
    }
    for (const index of main.querySelectorAll(".attack-index")) index.hidden = Boolean(query);
    document.getElementById("core-chapters").hidden = Boolean(query);
    document.getElementById("attack-status").textContent = !query ? "" : matches
      ? `관련 공격·위험 ${matches}개를 찾았습니다.` : "검색 결과가 없습니다. 다른 용어로 찾아보세요.";
    return;
  }
  for (const section of main.querySelectorAll(".concept-section")) {
    const { concepts, openBeforeSearch } = section.dataset;
    if (query) {
      if (openBeforeSearch === undefined) section.dataset.openBeforeSearch = String(section.open);
      const found = matchesTerms(concepts);
      section.hidden = !found;
      section.open = found;
      matches += Number(found);
    } else if (openBeforeSearch !== undefined) {
      section.hidden = false;
      section.open = openBeforeSearch === "true";
      delete section.dataset.openBeforeSearch;
    }
  }
  document.querySelector("#concept-status").textContent = !query ? "" : matches
    ? `${matches}개 구간에서 찾았습니다.` : "일치하는 용어가 없습니다.";
});

main.addEventListener("submit", event => {
  if (event.target.id !== "question-form") return;
  event.preventDefault();
  const response = new FormData(event.target).get("response")?.toString().trim();
  if (response) submitAnswer(response);
});

function submitAnswer(response) {
  const question = session.items[session.index];
  const answer = grade(question, response);
  session.answers[question.id] = answer;
  if (session.scope === "mock") {
    moveQuestion();
  } else {
    progress.attempts[question.id] = answer;
    saveProgress();
  }
  render({ preserveScroll: session.scope !== "mock" });
  main.querySelector(".question-card .feedback")?.focus();
}

main.addEventListener("change", event => {
  const checkbox = event.target;
  if (checkbox.hasAttribute("data-video-rate")) {
    main.querySelector("#lecture-video").playbackRate = Number(checkbox.value);
    return;
  }
  const id = checkbox.dataset.criteria;
  if (!id || !session?.answers[id]) return;
  const result = session.answers[id];
  result.criteria[Number(checkbox.dataset.criterionIndex)] = checkbox.checked;
  result.correct = result.criteria.every(Boolean);
  progress.attempts[id] = result;
  saveProgress();
  checkbox.closest(".feedback").classList.toggle("is-wrong", !result.correct);
  const score = document.querySelector("#session-score");
  if (score) score.textContent = session.items.filter(question => session.answers[question.id].correct).length + " / " + session.items.length;
});

window.addEventListener("hashchange", () => render());
render();

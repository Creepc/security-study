"use strict";

const chapters = window.STUDY_DATA.sort((a, b) => a.id - b.id);
const priorities = { core: "최우선", study: "공부 필요", later: "시간 남으면" };
const questionTypes = { choice: "객관식", short: "단답형", written: "서술형" };
const lectures = window.LECTURES ?? {};
const chapterColors = {
  5: ["#e8edf9", "#405887"], 6: ["#f6ebe4", "#75472d"],
  7: ["#e1f3ef", "#17645b"], 8: ["#e6edf9", "#3a5380"],
  9: ["#ecedf7", "#4e5384"], 10: ["#e3f1f6", "#265a73"]
};
const bank = chapters.flatMap(chapter => chapter.questions.map((question, index) => ({
  ...question, chapter, id: chapter.id + "-" + index
})));
const nav = document.querySelector("#navigation");
const main = document.querySelector("#main");
const storageKey = "security-study-progress-v1";
let progress = loadProgress();
let studyMinutes = 30;
let lessonFilter = "all";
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

function quizUrl(chapter, type = "all", lesson = "all") {
  return "#quiz/" + chapter + "/" + type + "/" + lesson;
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
    ["home", "⌂", "학습 홈"], ["lectures/7", "▸", "영상 강의"], ["mock", "▤", "기말 모의고사"], ["review", "↻", "오답 노트"]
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
      <div class="card-meta"><span>개념 ${learned}/${chapter.lessons.length}</span><span>문제 ${answered}/${chapter.questions.length}</span></div>
      <progress value="${learned}" max="${chapter.lessons.length}" aria-label="${chapter.id}장 학습 진도"></progress>
    </a>`;
  }).join("");
  const good = bank.filter(question => progress.attempts[question.id]?.correct === true).length;
  const learned = Object.values(progress.learned).filter(Boolean).length;
  return `<section class="hero">
      <div class="hero-copy"><div class="hero-kicker">5~10장 기말고사 범위</div>
      <h1>컴퓨터보안 기말고사</h1>
      <p class="hero-description">짧은 영상으로 원리를 이해하고, 기출 유형에 맞춰 계산하고 설명해 보세요.</p>
      <div class="actions"><a class="button light" href="#lectures/7"><span aria-hidden="true">▸</span> 영상 강의 먼저 보기</a><a class="button ghost" href="#mock">기말 모의고사</a></div></div>${icon}
    </section>
    <div class="dashboard-lower">
      <section class="section"><div class="section-head"><div><h2>장별 학습</h2><p class="muted">핵심 개념 · 도식 · 유형별 문제</p></div></div><div class="chapter-grid">${cards}</div></section>
      <aside class="section">
        <section class="panel" id="today-plan">${renderPlan()}</section>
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
    20: [[7, "플레이페어 계산", 7, coreLesson(7, "playfair")], [8, "인증서와 전자서명", 8, coreLesson(8, "pki")], [8, "전자상거래 문제", 5, quizUrl(8)]],
    30: [[7, "플레이페어 계산", 10, coreLesson(7, "playfair")], [8, "전자봉투와 이중서명", 15, coreLesson(8, "envelope")], [8, "전자상거래 문제", 5, quizUrl(8)]],
    50: [[7, "플레이페어 계산", 10, coreLesson(7, "playfair")], [8, "전자봉투와 이중서명", 15, coreLesson(8, "envelope")], [9, "방화벽과 IDS 비교", 15, chapterUrl(9, "learn", 0)], [8, "전자상거래 문제", 10, quizUrl(8)]]
  };
  const plan = plans[studyMinutes].map(([chapter, title, minutes, href]) => `<li><a href="${href}"><span class="timeline-dot" aria-hidden="true">${chapter}</span><span><strong>${title}</strong><small>${chapter}장 · ${minutes}분</small></span></a></li>`).join("");
  const options = [20, 30, 50].map(minutes => `<button type="button" data-minutes="${minutes}" aria-pressed="${studyMinutes === minutes}">${minutes}분</button>`).join("");
  return `<h2>오늘 공부</h2><p>공부할 시간에 맞춰 먼저 볼 내용을 고르세요.</p>
    <div class="segments" role="group" aria-label="공부 시간">${options}</div><ol class="plan-list">${plan}</ol>
    <a class="button primary full" href="${plans[studyMinutes][0][3]}">오늘 학습 시작</a>`;
}

function renderLesson(chapter, lesson, index, open) {
  const id = chapter.id + "-" + index;
  const learned = Boolean(progress.learned[id]);
  const paragraphs = lesson.body.map(paragraph => `<p>${safe(paragraph)}</p>`).join("");
  const heading = `<span class="priority ${lesson.priority}">${priorities[lesson.priority]}</span><span class="lesson-title">${safe(lesson.title)}</span>`;
  const hasQuiz = chapter.questions.some(question => question.lesson === index);
  return `<details class="lesson" id="lesson-${index}" ${open ? "open" : ""}>
    <summary>${heading}<span class="lesson-meta">강의 PDF ${safe(lesson.pages)}쪽${learned ? " · 학습 완료" : ""}</span></summary>
    <div class="lesson-content">${paragraphs}${renderDiagram(lesson.diagram)}
      <p class="takeaway"><strong>기억할 점</strong>${safe(lesson.takeaway)}</p>
      <div class="actions"><button class="button ${learned ? "quiet" : "primary"}" type="button" data-learned="${id}" aria-pressed="${learned}">${learned ? "완료 표시 해제" : "개념 학습 완료"}</button>
      ${hasQuiz ? `<a class="button quiet" href="${quizUrl(chapter.id, "all", index)}">관련 문제 풀기</a>` : ""}</div>
    </div>
  </details>`;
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

function renderChapter(chapter, tab, selected) {
  const { learned, answered } = progressSummary(chapter);
  const videoLink = lectures[chapter.id] ? `<div class="actions"><a class="button primary" href="#lectures/${chapter.id}"><span aria-hidden="true">▸</span> 영상 강의 먼저 보기 · ${durationLabel(lectures[chapter.id].duration)}</a></div>` : "";
  const intro = `<section class="page-intro chapter-intro">${chapterBadge(chapter.id)}
    <h1>${chapter.id}장 ${safe(chapter.title)}</h1><p>${safe(chapter.intro)}</p>
    <p class="source-note">개념 ${learned}/${chapter.lessons.length} · 풀이 ${answered}/${chapter.questions.length}</p>
    <progress value="${learned}" max="${chapter.lessons.length}" aria-label="이 장의 개념 학습 진도"></progress>${videoLink}
  </section><nav class="tabbar" aria-label="이 장의 학습 메뉴">
    <a href="${chapterUrl(chapter.id)}" ${tab === "learn" ? 'aria-current="page"' : ""}>핵심 개념</a>
    <a href="${chapterUrl(chapter.id, "practice")}" ${tab === "practice" ? 'aria-current="page"' : ""}>유형별 문제</a>
    <a href="${chapterUrl(chapter.id, "review")}" ${tab === "review" ? 'aria-current="page"' : ""}>이 장 오답</a>
  </nav>`;
  if (tab === "review") return intro + renderReview(chapter.id);
  if (tab === "practice") {
    const formats = Object.entries(questionTypes).map(([type, name]) => {
      const count = chapter.questions.filter(question => question.type === type).length;
      return `<div><a class="button quiet" href="${quizUrl(chapter.id, type)}">${name} ${count}문제</a></div>`;
    }).join("");
    return intro + `<section class="panel"><h2>${chapter.id}장 문제 풀이</h2><p>한 문제씩 풀고 정답·해설을 바로 확인할 수 있습니다.</p><div class="actions small-panel"><a class="button primary" href="${quizUrl(chapter.id)}">전체 ${chapter.questions.length}문제</a>${formats}</div></section>`;
  }
  const filters = [["all", "전체"], ...Object.entries(priorities)]
    .map(([value, label]) => `<button type="button" data-filter="${value}" aria-pressed="${lessonFilter === value}">${label}</button>`).join("");
  const ordered = chapter.lessons.map((lesson, index) => ({ lesson, index }))
    .sort((a, b) => Object.keys(priorities).indexOf(a.lesson.priority) - Object.keys(priorities).indexOf(b.lesson.priority))
    .filter(({ lesson }) => lessonFilter === "all" || lesson.priority === lessonFilter);
  const first = selected ?? ordered[0]?.index;
  const content = ordered.map(({ lesson, index }) => renderLesson(chapter, lesson, index, index === first)).join("");
  return intro + `<div class="filterbar" role="group" aria-label="학습 우선순위">${filters}</div>
    <div class="lesson-list">${content || '<div class="panel">이 우선순위에 해당하는 항목이 없습니다.</div>'}</div>`;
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

function questionSet(scope, type, lesson) {
  if (scope === "mock") {
    const formats = Object.keys(questionTypes);
    return shuffle(chapters.flatMap((chapter, index) => [index % 3, (index + 1) % 3].map(format =>
      shuffle(bank.filter(question => question.chapter.id === chapter.id && question.type === formats[format]))[0]
    ))).filter(Boolean);
  }
  if (scope === "review") {
    return bank.filter(question => progress.attempts[question.id]?.correct === false && (lesson === "all" || question.chapter.id === Number(lesson)));
  }
  return bank.filter(question => question.chapter.id === Number(scope) && (type === "all" || question.type === type) && (lesson === "all" || question.lesson === Number(lesson)));
}

function normalize(text) {
  return String(text ?? "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}.%]/gu, "");
}

function grade(question, response) {
  const result = { response, date: Date.now(), correct: false };
  if (question.type === "choice") {
    result.correct = Number(response) === question.answer;
  } else if (question.type === "short") {
    result.correct = [question.answer, ...(question.accept ?? [])].some(answer => normalize(answer) === normalize(response));
  } else {
    const text = normalize(response);
    result.criteria = question.criteria.map(item => item.keywords.some(keyword => text.includes(normalize(keyword))));
    result.correct = result.criteria.every(Boolean);
  }
  return result;
}

function renderFeedback(question, result, editable) {
  const model = question.type === "choice" ? question.options[question.answer] : question.answer;
  const label = question.type === "written" ? "서술형 답안 확인" : result.correct ? "정답입니다" : "해설을 확인하세요";
  const response = question.type === "choice" ? question.options[Number(result.response)] : result.response;
  const checklist = question.type === "written"
    ? `<p class="source-note">키워드로 먼저 표시했습니다. 뜻이 같은 표현은 항목을 직접 체크해 채점을 조정하세요.</p>
       <ul class="rubric">${question.criteria.map((item, index) => `<li>${editable
         ? `<label><input type="checkbox" data-criteria="${question.id}" data-criterion-index="${index}" ${result.criteria?.[index] ? "checked" : ""}>${safe(item.label)}</label>`
         : `<span>${result.criteria?.[index] ? "충족" : "복습"} · ${safe(item.label)}</span>`}</li>`).join("")}</ul>` : "";
  return `<div class="feedback ${result.correct ? "" : "is-wrong"}" aria-live="polite"><h3>${label}</h3>
    <p><strong>내 답</strong> · ${safe(response)}</p>
    <p><strong>${question.type === "written" ? "예시 답안" : "정답"}</strong> · ${safe(model)}</p>
    ${checklist}<p>${safe(question.explanation)}</p><p class="source-note">${safe(question.source)}</p></div>`;
}

function renderQuiz(scope, type, lesson, route) {
  if (!session || session.route !== route) {
    session = { route, scope, items: questionSet(scope, type, lesson), index: 0, answers: {}, finished: false };
  }
  const { items, index, finished, answers } = session;
  const mock = scope === "mock";
  const returnTo = mock ? "#mock" : scope === "review" ? "#review" : chapterUrl(Number(scope), "practice");
  const pageTitle = mock ? "기말 모의고사" : scope === "review" ? "오답 다시 풀기" : scope + "장 문제 풀이";
  if (!items.length) return `<section class="panel empty"><h1>${pageTitle}</h1><p class="muted">현재 풀 문제가 없습니다.</p><a class="button primary" href="${returnTo}">이전 화면</a></section>`;
  if (finished) {
    const score = items.filter(question => answers[question.id].correct).length;
    const results = items.map(question => `<details><summary><span class="type-label">${question.chapter.id}장 · ${questionTypes[question.type]}</span> ${safe(question.prompt)}</summary>
      ${renderFeedback(question, answers[question.id], true)}<a class="button quiet" href="${chapterUrl(question.chapter.id, "learn", question.lesson)}">관련 개념 보기</a></details>`).join("");
    return `<div class="quiz-layout"><section class="page-intro"><h1>풀이 결과</h1><p>정답 <strong id="session-score">${score} / ${items.length}</strong></p>
      <div class="actions"><a class="button primary" href="#review">오답 노트</a><a class="button quiet" href="${returnTo}">학습 화면</a></div></section><div class="results-list">${results}</div></div>`;
  }
  const question = items[index];
  const result = answers[question.id];
  const diagram = question.chapter.lessons[question.lesson]?.diagram;
  const referenceFigure = diagram === "playfair" ? renderDiagram(diagram, true) : "";
  const input = question.type === "choice"
    ? question.options.map((option, choice) => `<label class="option"><input type="radio" name="response" value="${choice}" required>${safe(option)}</label>`).join("")
    : question.type === "short"
      ? '<label for="response">답안</label><input id="response" name="response" type="text" placeholder="용어나 숫자를 입력하세요" maxlength="180" autocomplete="off" required>'
      : '<label for="response">답안</label><textarea id="response" name="response" rows="5" placeholder="문제에서 요구한 항목을 빠짐없이 설명하세요." maxlength="2000" required></textarea>';
  const questionPanel = result
    ? `${renderFeedback(question, result, true)}<button class="button primary" type="button" data-next>${index + 1 === items.length ? "결과 보기" : "다음 문제"}</button>`
    : `<form id="question-form">${input}<div class="actions"><button class="button primary" type="submit">${mock ? index + 1 === items.length ? "제출하고 채점" : "답안 저장 후 다음" : "정답 확인"}</button></div></form>`;
  return `<div class="quiz-layout"><section class="page-intro"><h1>${pageTitle}</h1><p>${mock ? "마지막 문항 제출 후 채점합니다." : "문제를 풀고 해설에서 놓친 부분을 확인하세요."}</p></section>
    <progress value="${index + (result ? 1 : 0)}" max="${items.length}" aria-label="문제 풀이 진도"></progress>
    <section class="question-card"><div class="quiz-meta"><span>${index + 1} / ${items.length}</span><span class="type-label">${questionTypes[question.type]}</span><span>${question.chapter.id}장 ${safe(question.chapter.title)}</span></div>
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
  const [name, value, param, detail] = route.split("/");
  const changed = route !== lastRoute;
  if (changed) lessonFilter = "all";
  if (name !== "quiz") session = null;
  const chapter = chapters.find(item => item.id === Number(value));
  let active = name;
  let label = "학습 대시보드";

  if (name === "chapter" && chapter) {
    const tab = ["learn", "practice", "review"].includes(param) ? param : "learn";
    const selected = detail !== undefined && Number.isInteger(Number(detail)) ? Number(detail) : undefined;
    main.innerHTML = renderChapter(chapter, tab, selected);
    active = chapter.id;
    label = chapter.id + "장 " + chapter.title;
  } else if (name === "lectures") {
    main.innerHTML = renderLectures(chapter ?? chapters.find(item => item.id === 7));
    active = "lectures/7";
    label = "영상 강의";
  } else if (name === "mock") {
    main.innerHTML = renderMock();
    label = "기말 모의고사";
  } else if (name === "review") {
    main.innerHTML = renderReview();
    label = "오답 노트";
  } else if (name === "quiz" && (chapter || ["review", "mock"].includes(value))) {
    main.innerHTML = renderQuiz(value, param || "all", detail || "all", route);
    active = chapter?.id ?? value;
    label = value === "mock" ? "기말 모의고사" : value === "review" ? "오답 다시 풀기" : "문제 풀이";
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
    const target = changed && name === "chapter" && param === "learn" && detail !== undefined
      ? document.getElementById("lesson-" + detail)
      : null;
    if (target) {
      target.scrollIntoView({ block: "start" });
      target.querySelector("summary")?.focus({ preventScroll: true });
    } else {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }
  lastRoute = route;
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
  } else if (button.dataset.filter) {
    lessonFilter = button.dataset.filter;
    const route = location.hash.split("/");
    if (route[3] !== undefined) {
      history.replaceState(null, "", route.slice(0, 3).join("/"));
      lastRoute = location.hash.slice(1);
    }
    render({ preserveScroll: true });
    document.querySelector('[data-filter="' + lessonFilter + '"]').focus();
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
    main.querySelector(".chapter-intro .source-note").textContent = "개념 " + summary.learned + "/" + chapter.lessons.length + " · 풀이 " + summary.answered + "/" + chapter.questions.length;
  } else if (button.hasAttribute("data-next")) {
    moveQuestion();
    render();
  } else if (button.dataset.videoTime !== undefined) {
    const video = main.querySelector("#lecture-video");
    video.currentTime = Number(button.dataset.videoTime);
  }
});

main.addEventListener("submit", event => {
  if (event.target.id !== "question-form") return;
  event.preventDefault();
  const response = new FormData(event.target).get("response")?.toString().trim();
  if (!response) return;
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
  main.querySelector("[data-next]")?.focus({ preventScroll: true });
});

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

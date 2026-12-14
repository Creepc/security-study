"use strict";

// These are independent study prompts. They don't affect the question bank or its grades.
const examItems = Object.entries(window.examPractice).flatMap(([chapter, items]) =>
  items.map(item => ({ ...item, chapter: Number(chapter) }))
).sort((a, b) => a.chapter - b.chapter || parseInt(a.page, 10) - parseInt(b.page, 10));
const examFirst = examItems.filter(item => item.rank).sort((a, b) => a.rank - b.rank);
const examTopics = new Set(examFirst.map(item => item.rank)).size;
const examStorage = "security-study-exam-marks-v1";
const examMarks = new Set();
const examDrafts = new Map();
let examCover = false;
try {
  const ids = JSON.parse(localStorage.getItem(examStorage));
  if (Array.isArray(ids)) {
    for (const item of examItems) if (ids.includes(item.id)) examMarks.add(item.id);
  }
} catch { /* Marks work in memory if browser storage is unavailable. */ }

function examImage(q, file) {
  const src = "./figures/" + file + ".png";
  const figure = figuresByChapter.get(q.chapter)?.get(src) ?? (file === "ch06-p07-by-purpose"
    ? { src, caption: "표 6-2 목적에 의한 악성 코드 분류", alt: "악성 코드의 목적에 따른 명칭과 설명", page: 7 }
    : null);
  return figure ? renderSourceFigure(figure, q.chapter) : "";
}

function examExcerpts(q) {
  const terms = glossary.find(ch => ch.id === q.chapter).groups.flatMap(g => g.terms);
  const rows = q.refs.map(name => {
    const term = terms.find(t => t.name === name);
    if (!term?.quotes.length) return "";
    return `<div><dt>${glossaryTermTitle(term)} <small>${glossaryPages(term).join("·")}쪽</small></dt>
      <dd>${renderGlossaryQuotes(term)}</dd></div>`;
  }).join("");
  const image = q.figure ? examImage(q, q.figure) : "";
  return `<details class="exam-sources"><summary>강의 원문${image ? "과 그림" : ""} 보기</summary>
    ${image}<dl>${rows}</dl></details>`;
}

function examCard(q, number) {
  const marked = examMarks.has(q.id);
  const draft = examDrafts.get(q.id) || "";
  const alphabet = "①②③④⑤⑥⑦⑧⑨⑩";
  const choices = q.options ? `<fieldset class="exam-options"><legend>보기 중 하나를 선택하세요.</legend>${q.options.map((option, i) =>
    `<label><input type="radio" name="choice-${q.id}" value="${i + 1}" ${draft === String(i + 1) ? "checked" : ""}><span>${alphabet[i]} ${safe(option)}</span></label>`
  ).join("")}</fieldset>` : "";
  const markers = q.options ? "㉠㉡㉢㉣㉤" : alphabet;
  const listed = q.given ? `<ol class="exam-given">${q.given.map((line, i) =>
    `<li><b>${markers[i]}</b> ${safe(line)}</li>`).join("")}</ol>` : "";
  const correct = q.options ? `<p class="exam-choice"><b>${alphabet[q.correct - 1]} ${safe(q.options[q.correct - 1])}</b></p>
    <p data-result role="status"></p>` : "";
  const note = q.options ? "" : `<details class="exam-note" ${draft ? "open" : ""}><summary>내 답 적기</summary>
    <textarea rows="3" maxlength="2000" aria-label="${number}번 내 답" placeholder="답을 적고 모범답안과 비교하세요. 새로고침하면 지워집니다.">${safe(draft)}</textarea></details>`;
  return `<article id="eq-${q.id}" class="exam-card panel" data-item="${q.id}" aria-labelledby="eq-title-${q.id}">
    <header class="eq-bar">
      <strong>Q${String(number).padStart(2, "0")}</strong>
      <span>${q.chapter}장</span><span>${safe(q.type)}</span>
      ${q.rank ? `<span class="eq-rank">핵심 ${q.rank}</span>` : ""}
      <button type="button" class="eq-mark" data-mark aria-pressed="${marked}">${marked ? "★ 저장됨" : "☆ 저장"}</button>
    </header>
    <div class="exam-columns">
      <div class="exam-prompt">
        <h2 id="eq-title-${q.id}" tabindex="-1">${safe(q.ask)}</h2>
        ${q.table ? examImage(q, q.table) : ""}${listed}${choices}${note}
        <button type="button" class="button ${examCover ? "primary" : "quiet"} eq-toggle" data-reveal
          aria-expanded="${!examCover}" aria-controls="eq-answer-${q.id}">${examCover ? "정답 보기" : "정답 가리기"}</button>
      </div>
      <section class="exam-answer" id="eq-answer-${q.id}" ${examCover ? "hidden" : ""}>
        <h3>${q.options ? "정답과 해설" : q.type === "계산형" ? "정답과 풀이" : "모범답안"} · ${safe(q.topic)}</h3>
        ${correct}${q.answer.map(line => `<p>${safe(line)}</p>`).join("")}
        <div class="eq-keys" aria-label="답안 핵심어">${q.keys.map(key => `<span>${safe(key)}</span>`).join("")}</div>
        <div class="eq-trap"><b>주의</b> ${safe(q.trap)}</div>
        ${examExcerpts(q)}
      </section>
    </div>
    <footer><span>PDF ${q.chapter}장 ${safe(q.page)}쪽</span>
      <a href="${chapterUrl(q.chapter, "learn", "p" + parseInt(q.page, 10))}" target="_blank" rel="noopener">관련 개념 ↗</a>
    </footer></article>`;
}

function renderKeyQuestions(scope) {
  const chapter = chapters.find(ch => ch.id === Number(scope));
  const saved = scope === "saved";
  const first = !chapter && scope !== "all" && !saved;
  const list = first ? examFirst : saved ? examItems.filter(q => examMarks.has(q.id)) :
    chapter ? examItems.filter(q => q.chapter === chapter.id) : examItems;
  const intro = first ? "마지막 주제인 AI 보안은 스팸 메일 탐지와 침입 탐지로 나눴어요." :
    saved ? "이 브라우저에서 별표를 누른 문제를 모았어요." : "강의 PDF 순서로 정리했어요.";
  const link = (suffix, title, active) => `<a href="#key-questions${suffix}" ${active ? 'aria-current="page"' : ""}>${title}</a>`;
  return `<div id="exam-study">
    <section class="page-intro essentials-intro exam-intro">
      <div class="eq-head">
        <h1>핵심문제</h1>
        <button type="button" id="eq-cover" class="button primary" ${list.length ? "" : "hidden"}>${examCover ? "정답 모두 보기" : "정답 모두 가리기"}</button>
      </div>
      <p>5~10장 강의자료로 만든 예상문제입니다. 답안의 핵심어와 강의 원문을 함께 확인하세요.</p>
      <nav class="eq-scopes" aria-label="문제 모음">
        ${link("", `먼저 볼 ${examTopics}주제`, first)}
        ${link("/all", `전체 ${examItems.length}문제`, scope === "all")}
        ${link("/saved", `★ 저장한 문제 <span id="eq-count">${examMarks.size}</span>`, saved)}
      </nav>
      <div class="eq-tools">
        <select id="eq-chapter" aria-label="장별 문제 보기">
          <option value="" disabled ${!chapter ? "selected" : ""}>장별로 보기</option>
          ${chapters.map(ch => `<option value="${ch.id}" ${chapter === ch ? "selected" : ""}>${ch.id}장 ${safe(ch.title)}</option>`).join("")}
        </select>
        <select id="eq-jump" aria-label="문제 바로가기" ${list.length ? "" : "disabled"}>
          <option value="">문제 바로가기</option>
          ${list.map((q,i) => `<option value="${q.id}">${i+1}. ${q.chapter}장 · ${safe(q.topic)}</option>`).join("")}
        </select>
      </div>
      <div class="eq-status" role="status"><strong>${list.length}문제</strong> ${intro}</div>
    </section>
    <div id="eq-list" class="lesson-list">${list.map((q,i) => examCard(q, i + 1)).join("")}</div>
    ${!list.length ? `<section class="panel eq-empty"><h2>저장한 문제가 없습니다.</h2><p>다시 풀고 싶은 문제에서 ‘☆ 저장’을 누르세요.</p>
      <a class="button quiet" href="#key-questions">먼저 볼 문제로 이동</a></section>` : ""}
    <div class="eq-bottom">
      <button type="button" class="button quiet" id="eq-top">맨 위로 ↑</button>
      <a class="button primary" href="${first ? "#key-questions/all" : "#key-questions"}">${first ? "전체 문제 보기" : `먼저 볼 ${examTopics}주제`}</a>
    </div></div>`;
}


function bindKeyQuestions() {
  const root = document.getElementById("exam-study");
  const jump = root.querySelector("#eq-jump");
  const cover = root.querySelector("#eq-cover");
  const cards = [...root.querySelectorAll(".exam-card")];
  const itemFor = card => examItems.find(q => q.id === card.dataset.item);
  const resetJump = () => {
    cards.forEach((card, i) => {
      const q = itemFor(card);
      const hidden = card.querySelector(".exam-answer").hidden;
      jump.options[i+1].textContent = `${i+1}. ${q.chapter}장 · ${hidden ? q.type : q.topic}`;
    });
  };
  function updateGrade(card) {
    const result = card.querySelector("[data-result]");
    if (!result) return;
    const selected = card.querySelector("input:checked");
    const q = itemFor(card);
    result.textContent = !selected ? "" : Number(selected.value) === q.correct
      ? "맞혔어요!" : `내가 고른 답은 ${selected.value}번입니다. 아래 해설과 비교해 보세요.`;
    result.classList.toggle("eq-miss", Boolean(selected && Number(selected.value) !== q.correct));
  }
  function reveal(card, show) {
    const answer = card.querySelector(".exam-answer");
    const toggle = card.querySelector("[data-reveal]");
    answer.hidden = !show;
    toggle.setAttribute("aria-expanded", String(show));
    toggle.textContent = show ? "정답 가리기" : "정답 보기";
    toggle.classList.toggle("primary", !show);
    toggle.classList.toggle("quiet", show);
    if (!show) answer.querySelector("details").open = false;
  }
  function updateCoverButton() {
    examCover = cards.length > 0 && cards.every(card => card.querySelector(".exam-answer").hidden);
    cover.textContent = examCover ? "정답 모두 보기" : "정답 모두 가리기";
    resetJump();
  }
  resetJump();
  cards.forEach(updateGrade);
  root.querySelector("#eq-chapter").addEventListener("change", e => {
    location.hash = "key-questions/" + e.target.value;
  });
  jump.addEventListener("change", () => {
    const card = document.getElementById("eq-" + jump.value);
    jump.value = "";
    if (!card) return;
    card.scrollIntoView({ block: "start" });
    card.querySelector("h2").focus({ preventScroll: true });
  });
  root.querySelector("#eq-top").addEventListener("click", () => {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  });
  cover.addEventListener("click", () => {
    for (const card of cards) reveal(card, examCover);
    updateCoverButton();
  });
  root.addEventListener("input", e => {
    const card = e.target.closest(".exam-card");
    if (!card) return;
    examDrafts.set(card.dataset.item, e.target.value);
    updateGrade(card);
  });
  root.addEventListener("click", e => {
    const button = e.target.closest("button");
    const card = button?.closest(".exam-card");
    if (!card) return;
    if (button.hasAttribute("data-reveal")) {
      const show = card.querySelector(".exam-answer").hidden;
      reveal(card, show);
      updateCoverButton();
      // Bring the answer into view on phones and when a long prompt reflows.
      const answer = card.querySelector(".exam-answer");
      if (show && answer.getBoundingClientRect().top > window.innerHeight - 130) {
        button.scrollIntoView({ block: "center" });
      } else if (show && answer.getBoundingClientRect().top < 0) {
        card.scrollIntoView({ block: "start" });
      } else if (!show) button.scrollIntoView({ block: "nearest" });
    }
    if (button.hasAttribute("data-mark")) {
      const id = card.dataset.item;
      const add = !examMarks.has(id);
      if (add) examMarks.add(id);
      else examMarks.delete(id);
      button.setAttribute("aria-pressed", String(add));
      button.textContent = add ? "★ 저장됨" : "☆ 저장";
      root.querySelector("#eq-count").textContent = examMarks.size;
      if (!add && location.hash === "#key-questions/saved") {
        const next = card.nextElementSibling || card.previousElementSibling;
        const target = next?.id;
        render({ preserveScroll: true });
        (document.getElementById(target)?.querySelector("[data-mark]") ?? main.querySelector(".eq-empty a"))?.focus();
      }
      try { localStorage.setItem(examStorage, JSON.stringify([...examMarks])); }
      catch { document.querySelector(".eq-status").textContent = "브라우저 저장이 제한되어 새로고침 전까지만 유지됩니다."; }
    }
  });
}

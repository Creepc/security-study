"use strict";

// These passages come from a labelled figure/table rather than the slide text.
// The key is the start of the concept section. The file name gives the source page.
const glossaryFigures = {
  "5-5": "ch05-p05-memory", "5-7": "ch05-p07-registers",
  "6-7": "ch06-p07-by-purpose", "6-8": "ch06-p09-infection-signs",
  "7-11": "ch07-p11-playfair-pairs",
  "8-8": "ch08-p11-public-keys", "8-28": "ch08-p29-set-dual-signature", "8-45": "ch08-p45-block-header",
  "10-4": "ch10-p05-iot-risk-table", "10-14": "ch10-p14-ai-ml-dl-relation", "10-32": "ch10-p33-detection-features"
};

// Some slides give just a label or a very short example. In reverse mode
// only, let students request a separate clue for those cases.
const shortClues = new Set([
  "어셈블리어", "실행 인자와 환경 변수", "컴파일", "셸", "파이프라인", "와일드카드", "셸 스크립트",
  "SetUID 적용 제한", "AddressSanitizer", "최소 권한과 격리", "분리 백업", "과거 분석 화면", "LISTENING",
  "현재 작업 디렉터리", "숨김 파일과 시스템 파일", "검증된 제거 또는 재설치", "네트워크 격리",
  "전자서명", "TLS의 서버 인증", "ECDHE", "HKDF", "AEAD", "ML-DSA", "SLH-DSA",
  "PAA와 PCA", "초기 PGP의 IDEA와 RSA", "동기화형·기기 결합형 패스키",
  "패킷 필터링·상태 기반 검사·응용 프록시", "내부 이동", "엑스레이 검사기·금속 탐지기", "적대적 학습"
]);

const extraClues = {
  "SetUID 적용 제한": "실행 파일 소유자의 권한을 얻는 기능이 특정 조건에서는 효력을 내지 못합니다.",
  "스택 카나리": "함수가 반환되기 전에 미리 저장한 보호값이 바뀌었는지 확인합니다.",
  "앞부분·뒷부분에 붙는 감염": "원래 프로그램을 기준으로 코드가 추가되는 두 위치를 떠올리세요.",
  "문자쌍 전처리": "한 쌍에 같은 글자가 오면 사이에 채움 문자를 넣고 다시 짝을 짓습니다. 마지막 한 글자에도 채움 문자를 붙입니다.",
  "DSS": "디지털 서명에 관한 표준을 가리키는 영문 약어입니다.",
  "망막·홍채 인증": "눈 안쪽의 혈관 분포와 동공 주변의 무늬를 각각 이용하는 두 방식입니다.",
  "패킷 필터링·상태 기반 검사·응용 프록시": "주소와 포트를 살피는 방식, 연결의 상태까지 살피는 방식, 응용 계층에서 통신을 중계하는 방식을 떠올리세요."
};

// The web view and the two printable editions use the same terms, quotations
// and core membership. Keep a table heading with the passage it qualifies.
function buildGlossary(data, concepts, sources, topics) {
  return [...data].sort((a, b) => a.id - b.id).map(({ id, title }) => {
    const core = new Set(topics[id].flatMap(unit => unit.topics.flatMap(topic =>
      topic.terms.flatMap(term => term.sources ?? [term.name ?? term])
    )));
    const groups = concepts[id].map(section => ({
      title: section.title,
      page: section.page,
      figure: glossaryFigures[id + "-" + section.page],
      terms: section.terms.map(term => {
        const ref = sources[id][term.name];
        const quotes = [ref, ...ref.slice(3)].filter(part => part[1])
          .map(([page, text, heading]) => ({
            page, text, heading: heading && heading !== term.name ? heading : ""
          }));
        // A diagram's label is the term, not part of the accompanying sentence.
        let originalName = "";
        if (quotes.length === 1 && /^(데이터\(\.bss\)|데이터\(\.data\)|코드\(\.text\)|EFLAGS|merklehash)$/.test(quotes[0].heading)
            && term.name !== "세그먼테이션 오류") {
          originalName = quotes[0].heading;
          quotes[0].heading = "";
        }
        // A name on a diagram is not a definition. Keep the teaching note
        // separate from the actual text on the slide.
        const nameOnly = quotes.length === 1 && (quotes[0].text === term.name || term.name === "오수락·오거부" ||
          ["셸코드 예시", "GDB", "SMTP 서버", "문자열 길이와 버퍼의 경계"].includes(quotes[0].text));
        return {
          name: term.name, originalName, core: core.has(term.name), page: ref[0], quotes,
          aliases: [term.label, ...(term.aliases ?? [])].filter(Boolean),
          hint: extraClues[term.name] ?? (nameOnly || shortClues.has(term.name) ? term.definition.split(/(?<=\.)\s/)[0] : ""),
          note: !quotes.length ? term.definition.split(/(?<=\.)\s/)[0] : ""
        };
      }).sort((a, b) => a.page - b.page)
    }));
    return { id, title, groups };
  });
}

const glossary = buildGlossary(window.STUDY_DATA, window.STUDY_CONCEPTS, window.STUDY_SOURCES, window.STUDY_CORE_TOPICS);

function glossaryPages(term) {
  return [...new Set(term.quotes.map(quote => quote.page))];
}

function glossaryTermTitle(term) {
  return term.originalName ? `${safe(term.originalName)}<span class="glossary-alias">${safe(term.name)}</span>` : safe(term.name);
}

function renderGlossaryQuotes(term, mask) {
  const pages = glossaryPages(term);
  const sources = term.quotes.map(({ page, text, heading }) => {
    const caption = [pages.length > 1 ? page + "쪽" : "", mask ? "" : heading].filter(Boolean).join(" · ");
    const passage = renderOriginalLines(mask ? mask(text) : text);
    return `<div class="glossary-passage">${caption ? `<strong>${safe(caption)}</strong>` : ""}${passage}</div>`;
  }).join("");
  if (term.note) return `<p class="glossary-note"><b>보충</b> ${safe(mask ? mask(term.note) : term.note)}</p>`;
  if (!mask || !term.hint) return sources;
  const thin = conceptSearchText(mask(term.quotes.map(q => q.text).join(" ")).replaceAll("〔빈칸〕", "")).length < 7;
  return sources + `<details class="glossary-note" ${thin ? "open" : ""}><summary>보충 단서</summary>${safe(mask(term.hint))}</details>`;
}

function renderGlossaryTerm(chapter, group, term) {
  const id = "quote-" + chapter + "-" + group.page + "-" + group.terms.indexOf(term);
  const pages = glossaryPages(term);
  const keywords = [group.title, term.name, term.originalName, ...term.aliases, ...term.quotes.flatMap(ref => [ref.heading, ref.text]), term.note];
  const acronyms = [...new Set(keywords.join(" ").toLowerCase().match(/[a-z]+/g))];
  return `<div class="glossary-row" data-core="${term.core}" data-index="${safe(keywords.map(conceptSearchText).join(" "))}" data-acronyms="${acronyms.join(" ")}">
    <dt><a href="${chapterUrl(chapter, "learn", "p" + group.page)}">${glossaryTermTitle(term)}</a>
      <small>${term.core ? "<b>핵심</b> " : ""}${term.quotes.length ? "PDF" : "관련"} ${chapter}장 ${pages.length ? pages.join("·") : term.page}쪽</small></dt>
    <dd><button type="button" class="glossary-reveal" aria-expanded="true" aria-controls="${id}" hidden>다시 가리기</button>
      <div id="${id}">${renderGlossaryQuotes(term)}</div></dd>
  </div>`;
}

function renderGlossaryFigure(chapter, group) {
  if (!group.figure) return "";
  const page = Number(group.figure.match(/-p(\d+)/)[1]);
  const path = "./figures/" + group.figure + ".png";
  const label = `PDF ${chapter}장 ${page}쪽 원본 그림·표`;
  return `<details class="glossary-figure" ${chapter === 5 && page === 5 ? "open" : ""}>
    <summary>${label}</summary>
    <a href="${path}" target="_blank" rel="noopener"><img src="${path}" loading="lazy" alt="${safe(group.title)} · ${label}"><span>크게 보기 ↗</span></a>
  </details>`;
}

function renderGlossary(chapter, coreOnly, reverse = false) {
  const count = glossary.flatMap(ch => ch.groups.flatMap(group => group.terms)).length;
  const body = glossary.map(ch => `<section class="panel glossary-chapter" data-chapter="${ch.id}">
    <h2>${chapterBadge(ch.id)} ${safe(ch.title)}</h2>
    ${ch.groups.map(group => `<section class="glossary-group">
      <h3>${safe(group.title)}</h3>
      <dl class="concept-glossary">${group.terms.map(t => renderGlossaryTerm(ch.id, group, t)).join("")}</dl>
      ${renderGlossaryFigure(ch.id, group)}
    </section>`).join("")}
  </section>`).join("");
  return `<section class="page-intro essentials-intro glossary-intro">
    <h1>암기용 용어집</h1>
    <p>5~10장 용어 ${count}개와 강의 PDF 원문을 모았습니다. 용어를 누르면 장별 개념으로 이동합니다. 추가한 설명은 <strong>보충</strong>으로 표시했습니다.</p>
    <div class="actions">
      <a class="button quiet" href="./glossary-core.pdf?v=recall-1" download="컴퓨터보안_암기용_용어집_핵심.pdf">핵심 PDF 받기 ↓</a>
      <a class="button quiet" href="./glossary-all.pdf?v=recall-1" download="컴퓨터보안_암기용_용어집_전체.pdf">전체 PDF 받기 ↓</a>
    </div>
    <div class="glossary-tools">
      <label>장 선택<select id="glossary-chapter"><option value="">5~10장 전체</option>${glossary.map(ch =>
        `<option value="${ch.id}" ${chapter?.id === ch.id ? "selected" : ""}>${ch.id}장 ${safe(ch.title)}</option>`).join("")}</select></label>
      <label>용어·원문 검색<input id="glossary-query" type="search" autocomplete="off" placeholder="검색어 입력"></label>
      <label><input type="checkbox" id="glossary-core" ${coreOnly ? "checked" : ""}> 핵심만</label>
    </div>
    <div class="glossary-modes" role="group" aria-label="암기 방식">
      <button type="button" data-study-mode="read" aria-pressed="${!reverse}">모두 보기</button>
      <button type="button" data-study-mode="cover" aria-pressed="false">원문 가리기</button>
      <button type="button" data-study-mode="reverse" aria-pressed="${reverse}">용어 가리기</button>
    </div>
    <p id="glossary-status" role="status"></p>
  </section><section class="panel" id="term-practice" aria-label="원문으로 용어 맞히기" hidden></section>
    <div class="lesson-list" id="glossary-body" ${reverse ? "hidden" : ""}>${body}</div>`;
}

function bindGlossary() {
  const body = document.getElementById("glossary-body");
  const chapter = document.getElementById("glossary-chapter");
  const core = document.getElementById("glossary-core");
  const modes = document.querySelector(".glossary-modes");
  let mode = modes.querySelector('[aria-pressed="true"]').dataset.studyMode;
  const practice = bindTermPractice(document.getElementById("term-practice"));
  const entries = glossary.flatMap(ch => ch.groups.flatMap(group => group.terms.map(term => ({ch, group, term}))));
  const search = document.getElementById("glossary-query");
  const status = document.getElementById("glossary-status");
  function filter() {
    const words = search.value.split(/\s+/).map(conceptSearchText).filter(Boolean);
    const query = words.join("");
    const acronym = /^[a-z]{2,}$/i.test(search.value.trim());
    const selectedTerms = [];
    let pos = 0;
    for (const ch of body.querySelectorAll(".glossary-chapter")) {
      const selected = !chapter.value || chapter.value === ch.dataset.chapter;
      let visible = 0;
      for (const group of ch.querySelectorAll(".glossary-group")) {
        let found = 0;
        for (const row of group.querySelectorAll(".glossary-row")) {
          const index = row.dataset.index;
          const matches = acronym ? row.dataset.acronyms.split(" ").includes(query)
            : index.includes(query) || words.every(word => index.includes(word));
          row.hidden = !selected || (core.checked && row.dataset.core !== "true") || !matches;
          if (!row.hidden) {
            found++;
            selectedTerms.push(entries[pos]);
          }
          pos++;
        }
        visible += found;
        group.hidden = !found;
      }
      ch.hidden = !visible;
    }
    body.hidden = mode === "reverse";
    practice(mode === "reverse" ? selectedTerms : []);
    const count = selectedTerms.length;
    const tip = mode === "cover" ? " · 뜻을 떠올린 뒤 하나씩 확인하세요." :
      mode === "reverse" ? " · 원문을 읽고 가려진 용어를 맞혀 보세요." : "";
    status.textContent = count ? `${count}개 용어${tip}`
      : "조건에 맞는 용어가 없습니다. 검색어 또는 장 선택을 바꿔 보세요.";
  }
  function reveal(button, show) {
    document.getElementById(button.getAttribute("aria-controls")).hidden = !show;
    button.setAttribute("aria-expanded", String(show));
    button.textContent = show ? "다시 가리기" : "뜻 확인";
  }
  for (const control of [chapter, core, search]) control.addEventListener("input", filter);
  modes.addEventListener("click", event => {
    const clicked = event.target.closest("button");
    if (!clicked || mode === clicked.dataset.studyMode) return;
    mode = clicked.dataset.studyMode;
    for (const button of modes.querySelectorAll("button")) button.setAttribute("aria-pressed", String(button === clicked));
    for (const figure of body.querySelectorAll(".glossary-figure")) figure.hidden = mode !== "read";
    for (const button of body.querySelectorAll(".glossary-reveal")) {
      button.hidden = mode !== "cover";
      reveal(button, mode !== "cover");
    }
    filter();
  });
  body.addEventListener("click", event => {
    const button = event.target.closest(".glossary-reveal");
    if (button) reveal(button, button.getAttribute("aria-expanded") !== "true");
  });
  filter();
}

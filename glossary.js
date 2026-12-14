"use strict";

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
      terms: section.terms.map(term => {
        const ref = sources[id][term.name];
        const quotes = [ref, ...ref.slice(3)].filter(part => part[1])
          .map(([page, text, heading]) => ({
            page, text, heading: heading && heading !== term.name ? heading : ""
          }));
        // A name on a diagram is not a definition. Keep the teaching note
        // separate from the actual text on the slide.
        const nameOnly = quotes.length === 1 && (quotes[0].text === term.name || term.name === "오수락·오거부" ||
          ["셸코드 예시", "GDB", "SMTP 서버", "문자열 길이와 버퍼의 경계"].includes(quotes[0].text));
        return {
          name: term.name, core: core.has(term.name), page: ref[0], quotes,
          aliases: [term.label, ...(term.aliases ?? [])].filter(Boolean),
          note: term.name === "문자쌍 전처리"
            ? "한 쌍에 같은 글자가 오면 사이에 채움 문자를 넣고 다시 짝을 짓습니다. 마지막 한 글자에도 채움 문자를 붙입니다."
            : !quotes.length || nameOnly ? term.definition.split(/(?<=\.)\s/)[0] : ""
        };
      }).sort((a, b) => a.page - b.page)
    }));
    return { id, title, groups };
  });
}

const glossary = buildGlossary(window.STUDY_DATA, window.STUDY_CONCEPTS, window.STUDY_SOURCES, window.STUDY_CORE_TOPICS);

function renderGlossaryTerm(chapter, group, term) {
  const id = "quote-" + chapter + "-" + group.page + "-" + group.terms.indexOf(term);
  const pages = [...new Set(term.quotes.map(quote => quote.page))];
  const sources = term.quotes.map(({ page, text, heading }) => {
    const caption = [pages.length > 1 ? page + "쪽" : "", heading].filter(Boolean).join(" · ");
    return `<div class="glossary-passage">${caption ? `<strong>${safe(caption)}</strong> ` : ""}${renderOriginalLines(text)}</div>`;
  }).join("");
  const keywords = [group.title, term.name, ...term.aliases, ...term.quotes.flatMap(ref => [ref.heading, ref.text]), term.note];
  const acronyms = [...new Set(keywords.join(" ").toLowerCase().match(/[a-z]+/g))];
  return `<div class="glossary-row" data-core="${term.core}" data-index="${safe(keywords.map(conceptSearchText).join(" "))}" data-acronyms="${acronyms.join(" ")}">
    <dt><a href="${chapterUrl(chapter, "learn", "p" + group.page)}">${safe(term.name)}</a>
      <small>${term.core ? "<b>핵심</b> " : ""}${term.quotes.length ? "PDF" : "관련"} ${chapter}장 ${pages.length ? pages.join("·") : term.page}쪽</small></dt>
    <dd><button type="button" class="glossary-reveal" aria-expanded="true" aria-controls="${id}" hidden>다시 가리기</button>
      <div id="${id}">${sources}${term.note ? `<p class="glossary-note"><b>보충</b> ${safe(term.note)}</p>` : ""}</div></dd>
  </div>`;
}

function renderGlossary(chapter, coreOnly) {
  const count = glossary.flatMap(ch => ch.groups.flatMap(group => group.terms)).length;
  const body = glossary.map(ch => `<section class="panel glossary-chapter" data-chapter="${ch.id}">
    <h2>${chapterBadge(ch.id)} ${safe(ch.title)}</h2>
    ${ch.groups.map(group => `<section class="glossary-group">
      <h3>${safe(group.title)}</h3>
      <dl class="concept-glossary">${group.terms.map(t => renderGlossaryTerm(ch.id, group, t)).join("")}</dl>
    </section>`).join("")}
  </section>`).join("");
  return `<section class="page-intro essentials-intro glossary-intro">
    <h1>암기용 용어집</h1>
    <p>5~10장의 용어 ${count}개를 강의 순서로 모았습니다. 용어를 누르면 장별 개념으로 이동합니다. <strong>보충</strong>은 원문에 정의가 없는 경우 덧붙인 설명입니다.</p>
    <div class="actions">
      <a class="button quiet" href="./glossary-core.pdf?v=terms-1" download="컴퓨터보안_암기용_용어집_핵심.pdf">핵심 PDF 받기 ↓</a>
      <a class="button quiet" href="./glossary-all.pdf?v=terms-1" download="컴퓨터보안_암기용_용어집_전체.pdf">전체 PDF 받기 ↓</a>
    </div>
    <div class="glossary-tools">
      <label>장 선택<select id="glossary-chapter"><option value="">5~10장 전체</option>${glossary.map(ch =>
        `<option value="${ch.id}" ${chapter?.id === ch.id ? "selected" : ""}>${ch.id}장 ${safe(ch.title)}</option>`).join("")}</select></label>
      <label>용어·원문 검색<input id="glossary-query" type="search" autocomplete="off" placeholder="스택, SET, 스팸 메일 등"></label>
      <label><input type="checkbox" id="glossary-core" ${coreOnly ? "checked" : ""}> 핵심만</label>
      <label><input type="checkbox" id="glossary-cover"> 원문 가리기</label>
    </div>
    <p id="glossary-status" role="status"></p>
  </section><div class="lesson-list" id="glossary-body">${body}</div>`;
}

function bindGlossary() {
  const body = document.getElementById("glossary-body");
  const chapter = document.getElementById("glossary-chapter");
  const core = document.getElementById("glossary-core");
  const cover = document.getElementById("glossary-cover");
  const search = document.getElementById("glossary-query");
  const status = document.getElementById("glossary-status");
  function filter() {
    const words = search.value.split(/\s+/).map(conceptSearchText).filter(Boolean);
    const query = words.join("");
    const acronym = /^[a-z]{2,}$/i.test(search.value.trim());
    let count = 0;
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
          if (!row.hidden) found++;
        }
        visible += found;
        group.hidden = !found;
      }
      count += visible;
      ch.hidden = !visible;
    }
    status.textContent = count ? `${count}개 용어${cover.checked ? " · 뜻을 떠올린 뒤 하나씩 확인하세요." : ""}`
      : "조건에 맞는 용어가 없습니다. 검색어 또는 장 선택을 바꿔 보세요.";
  }
  function reveal(button, show) {
    document.getElementById(button.getAttribute("aria-controls")).hidden = !show;
    button.setAttribute("aria-expanded", String(show));
    button.textContent = show ? "다시 가리기" : "뜻 확인";
  }
  for (const control of [chapter, core, search]) control.addEventListener("input", filter);
  cover.addEventListener("change", () => {
    for (const button of body.querySelectorAll(".glossary-reveal")) {
      button.hidden = !cover.checked;
      reveal(button, !cover.checked);
    }
    filter();
  });
  body.addEventListener("click", event => {
    const button = event.target.closest(".glossary-reveal");
    if (button) reveal(button, button.getAttribute("aria-expanded") !== "true");
  });
  filter();
}

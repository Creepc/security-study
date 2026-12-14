"use strict";

// Search tags and partial masks can refer to related concepts. Only accept
// whole-answer equivalents here, alongside the term and its printed label.
const recallAnswers = {
  "BSS 영역": [".bss"], "데이터 영역": [".data"], "코드 영역": [".text", "텍스트 영역"],
  "스택 영역": ["스택", "stack"], "힙 영역": ["힙", "heap"], "후입선출": ["LIFO"],
  "스택 카나리": ["stack canary"], "포맷 스트링 공격": ["포맷 문자열 공격", "format string attack"],
  "서비스 거부 공격": ["DoS"], "분산 서비스 거부 공격": ["DDoS"],
  "공개키 기반 구조": ["PKI", "Public Key Infrastructure"], "이중서명": ["dual signature"],
  "SET": ["Secure Electronic Transaction"], "패스키": ["passkey"],
  "다중요소 인증": ["MFA"], "OTP": ["일회용 비밀번호", "일회용 패스워드", "One-Time Password"],
  "IDS": ["침입 탐지 시스템"], "IPS": ["침입 방지 시스템"], "VPN": ["가상 사설망"],
  "IoT": ["사물 인터넷", "Internet of Things"],
  "나이브 베이즈 분류기": ["나이브 베이즈", "Naive Bayes", "Naive Bayes classifier"]
};

function termAnswers(term) {
  return [term.name, term.originalName, ...(recallAnswers[term.name] ?? [])].filter(Boolean);
}

// Match across typesetting differences, but replace only the matching span
// of the original. Keep Korean particles and punctuation outside the answer.
function termMasker(chapter, term) {
  const forms = [...termAnswers(term), ...(glossaryMasks[chapter]?.[term.name] ?? [])];
  const keys = [...new Set(forms.filter(Boolean).map(conceptSearchText))].filter(Boolean);
  return source => {
    const starts = [], ends = [];
    let flat = "", offset = 0;
    for (const char of source) {
      const chunk = conceptSearchText(char);
      for (let i = 0; i < chunk.length; i++) {
        starts.push(offset);
        ends.push(offset + char.length);
      }
      flat += chunk;
      offset += char.length;
    }
    const spans = [];
    for (const key of keys) {
      for (let p = flat.indexOf(key); p !== -1; p = flat.indexOf(key, p + 1)) {
        const start = starts[p], end = ends[p + key.length - 1];
        if (/^[a-z0-9]/.test(key) && /[a-z0-9]/i.test(source[start - 1] || "")) continue;
        if (/[a-z0-9]$/.test(key) && /[a-z0-9]/i.test(source[end] || "")) continue;
        // Do not join the last word of a bullet to the start of the next one.
        if (!/[\n•]/.test(source.slice(start, end))) spans.push([start, end]);
      }
    }
    let result = "", cursor = 0;
    for (const [start, end] of spans.sort((a, b) => a[0] - b[0] || b[1] - a[1])) {
      if (start >= cursor) result += source.slice(cursor, start) + "〔빈칸〕";
      cursor = Math.max(cursor, end);
    }
    return result + source.slice(cursor);
  };
}

function termClue({ ch, term }) {
  const mask = termMasker(ch.id, term);
  return renderGlossaryQuotes(term, mask).replaceAll("〔빈칸〕",
    '<span class="term-blank" role="img" aria-label="빈칸">_____</span>');
}

function bindTermPractice(panel) {
  let entries = [], order = [], index = 0, mixed = false;
  const current = () => order[index];
  function draw(focus = false) {
    panel.hidden = !order.length;
    if (!order.length) {
      panel.replaceChildren();
      return;
    }
    const { ch, term } = current();
    const pages = glossaryPages(term);
    const source = pages.length ? `PDF ${ch.id}장 ${pages.join("·")}쪽` : `${ch.id}장 ${term.page}쪽 관련 보충`;
    panel.innerHTML = `<div class="term-top">
        <span>${source}</span><strong>${index + 1} / ${order.length}</strong>
        <button type="button" class="button quiet" data-action="mix" ${order.length < 2 ? "disabled" : ""}>${mixed ? "강의 순서로" : "순서 섞기"}</button>
      </div>
      <h2>어떤 용어일까요?</h2>
      <div id="term-clue" class="term-clue">${termClue(current())}</div>
      <form id="term-guess" autocomplete="off">
        <input type="text" maxlength="120" aria-label="용어 입력" placeholder="떠올린 용어를 입력하거나 바로 확인하세요" spellcheck="false">
        <button class="button primary" type="submit" aria-expanded="false" aria-controls="term-answer">정답 확인</button>
      </form>
      <div id="term-answer" role="status" hidden></div>
      <div class="term-nav">
        <button class="button quiet" type="button" data-action="back" ${index ? "" : "disabled"}>이전</button>
        <button class="button quiet" type="button" data-action="next">${index + 1 === order.length ? "처음부터" : "다음 용어 →"}</button>
      </div>`;
    if (focus) panel.querySelector("input").focus({ preventScroll: true });
  }
  panel.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.target;
    const answer = panel.querySelector("#term-answer");
    if (!answer.hidden) {
      draw(true);
      return;
    }
    const { ch, group, term } = current();
    const input = form.querySelector("input");
    const guess = conceptSearchText(input.value);
    const match = guess && termAnswers(term).some(s => conceptSearchText(s) === guess);
    const verdict = match ? "맞혔어요!" : guess ? "입력한 답과 비교해 보세요." : "정답";
    input.readOnly = true;
    form.querySelector("button").textContent = "다시 가리기";
    form.querySelector("button").setAttribute("aria-expanded", "true");
    panel.querySelector("#term-clue").hidden = true;
    answer.hidden = false;
    answer.innerHTML = `<span>${verdict}</span>
      <h3>${safe(term.name)}${term.originalName ? " · " + safe(term.originalName) : ""}</h3>
      <a href="${chapterUrl(ch.id, "learn", "p" + group.page)}">${safe(group.title)} ↗</a>
      <div class="term-clue">${renderGlossaryQuotes(term)}</div>`;
  });
  panel.addEventListener("click", event => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (!action) return;
    if (action === "mix") {
      mixed = !mixed;
      order = mixed ? shuffle(entries) : entries;
      index = 0;
    } else {
      index = action === "back" ? Math.max(0, index - 1) : (index + 1) % order.length;
    }
    draw();
    panel.scrollIntoView({ block: "nearest" });
  });
  return items => {
    entries = items;
    order = mixed ? shuffle(items) : items;
    index = 0;
    draw();
  };
}

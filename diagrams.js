"use strict";

const flows = {
  memory: {
    label: "프로그램 주소 공간의 주요 영역",
    rows: [[["스택", "함수 호출 정보와 지역 데이터"], ["힙", "실행 중 동적으로 할당"], ["데이터", "전역·정적 데이터"], ["코드", "실행 명령"]]]
  },
  incident: {
    label: "악성 코드 의심 상황에서의 대응 흐름",
    rows: [[["1. 발견", "경보와 초기 정황 기록"], ["2. 격리", "추가 확산 방지 및 보고"], ["3. 조사", "증거 보존과 영향 범위 확인"], ["4. 복구", "검증 후 복구하고 재감염 확인"]]]
  },
  keys: {
    label: "전자서명 및 공개키 암호화의 키 역할",
    rows: [[["서명 생성", "송신자의 개인키"], ["서명 검증", "송신자의 공개키"]], [["콘텐츠 키 보호", "수신자의 공개키"], ["콘텐츠 키 획득", "수신자의 개인키"]]]
  },
  pki: {
    label: "신뢰하는 루트까지의 인증서 경로",
    rows: [[["서버 인증서", "서버 이름·사용 목적·유효기간"], ["중간 CA", "서명과 CA 권한 확인"], ["루트 CA", "클라이언트 신뢰 저장소의 앵커"]]]
  },
  envelope: {
    label: "하이브리드 암호화 방식의 전자봉투",
    rows: [[["콘텐츠 암호화", "새 대칭키로 메시지 보호"], ["전자봉투", "수신자 공개키로 콘텐츠 키 보호"], ["키 복구", "수신자 개인키로 콘텐츠 키 획득"], ["복호화", "대칭키로 메시지 열기"]]]
  },
  set: {
    label: "SET 이중서명이 묶는 두 종류의 정보",
    rows: [[["구매 정보", "상점이 확인하는 주문 데이터"], ["한 거래로 연결", "두 정보의 해시를 결합하고 고객이 서명"], ["지불 정보", "지불 게이트웨이가 확인하는 데이터"]]]
  },
  blocks: {
    label: "블록에 포함되는 이전 블록의 해시",
    rows: [[["블록 A", "거래 묶음 A · 헤더 해시 A"], ["블록 B", "이전 블록 해시 = A"], ["블록 C", "이전 블록 해시 = B"]]]
  },
  tls: {
    label: "TLS 인증서 기반 연결에서 사용하는 기술의 역할",
    rows: [[["서버 인증", "인증서 경로·서버 서명 검증"], ["키 설정", "키 공유 결과에서 통신 키 도출"], ["연결 확인", "Finished로 핸드셰이크 검증"], ["데이터 보호", "AEAD로 애플리케이션 데이터 보호"]]]
  },
  network: {
    label: "네트워크 보안 장비의 배치 예시",
    rows: [[["인터넷", "외부 연결"], ["방화벽", "정책에 따라 통신 허용·차단"], ["DMZ·내부망", "보호하는 자산과 구간"], ["NIDS", "미러 트래픽을 분석해 경보"]]]
  },
  iot: {
    label: "IoT 기기의 수명주기와 보안 책임",
    rows: [[["등록", "기기 식별 및 고유 자격 증명"], ["운영", "최소 권한·통신 분리·로그"], ["업데이트", "서명 검증과 실패 복구"], ["이전·폐기", "권한 회수와 키·개인정보 삭제"]]]
  }
};

const playfairLetters = "ASINTORBCDEFGHJKLM PQUVWXY".replaceAll(" ", "");

function renderConfusionTable(values) {
  const [tp, fn, fp, tn] = values ?? ["TP", "FN", "FP", "TN"];
  const caption = values ? "탐지 결과 · 건수" : "정밀도는 탐지한 것 중 실제 공격, 재현율은 실제 공격 중 탐지한 비율입니다.";
  return `<figure class="study-figure"><table class="diagram-table">
    <thead><tr><th scope="col">분류 기준</th><th scope="col">탐지</th><th scope="col">미탐지</th></tr></thead>
    <tbody><tr><th scope="row">실제 공격</th><td>${tp}</td><td>${fn}</td></tr><tr><th scope="row">실제 정상</th><td>${fp}</td><td>${tn}</td></tr></tbody>
  </table><figcaption>${caption}</figcaption></figure>`;
}

function renderDiagram(key, referenceOnly = false) {
  if (key === "matrix") {
    return renderConfusionTable();
  }
  if (key === "playfair") {
    if (referenceOnly) {
      const rows = Array.from({ length: 5 }, (_, row) => {
        const group = playfairLetters.slice(row * 5, row * 5 + 5);
        return `<tr>${[...group].map(letter => `<td>${letter === "Q" ? "Q/Z" : letter}</td>`).join("")}</tr>`;
      }).join("");
      return `<figure class="study-figure"><table class="diagram-table playfair-reference" aria-label="문제의 플레이페어 암호표"><tbody>${rows}</tbody></table><figcaption>플레이페어 암호표 · 강의 PDF 7장 11–12쪽 참고</figcaption></figure>`;
    }
    const cells = [...playfairLetters].map(letter => `<button type="button" data-letter="${letter}">${letter === "Q" ? "Q/Z" : letter}</button>`).join("");
    return `<figure class="study-figure playfair" data-playfair>
      <div class="playfair-wrap">
        <div class="playfair-board" aria-label="플레이페어 암호표">${cells}</div>
        <form class="playfair-controls">
          <label for="pair">글자쌍을 입력하거나 표에서 두 글자를 고르세요.</label>
          <div class="actions"><input id="pair" name="pair" type="text" maxlength="2" value="BE" spellcheck="false" autocapitalize="characters" autocomplete="off"><button class="button primary" type="submit">변환 확인</button></div>
          <p class="figure-note" aria-live="polite" data-pair-result>예시로 BE를 입력해 두었습니다.</p>
        </form>
      </div>
      <figcaption>강의 PDF 7장 11–12쪽을 바탕으로 재구성한 암호표입니다. 이 예시에서 Q와 Z는 같은 칸을 사용합니다.</figcaption>
    </figure>`;
  }
  if (!Object.hasOwn(flows, key)) return "";
  const diagram = flows[key];
  const rows = diagram.rows.map(row => `<ol class="diagram-flow diagram-row">${row.map(([title, body]) => `<li><b>${title}</b><span>${body}</span></li>`).join("")}</ol>`).join("");
  return `<figure class="study-figure">${rows}<figcaption>${diagram.label} · 학습용 재구성</figcaption></figure>`;
}

function bindPlayfair() {
  const figure = document.querySelector("[data-playfair]");
  if (!figure) return;
  const form = figure.querySelector("form");
  const input = form.elements.pair;
  const output = figure.querySelector("[data-pair-result]");
  const cells = [...figure.querySelectorAll("[data-letter]")];
  const normalize = value => value.toUpperCase().replace(/[^A-Z]/g, "").replaceAll("Z", "Q").slice(0, 2);

  function showPair(convert) {
    const pair = normalize(input.value);
    input.value = pair;
    cells.forEach(cell => {
      cell.classList.toggle("picked", pair.includes(cell.dataset.letter));
      cell.classList.remove("result");
    });
    if (!convert) {
      output.textContent = "변환 확인을 누르면 적용한 규칙과 두 글자가 표시됩니다.";
      return;
    }
    if (pair.length !== 2 || pair[0] === pair[1]) {
      output.textContent = "서로 다른 두 글자를 선택하세요. 같은 글자가 반복되면 먼저 채움 글자 규칙을 적용합니다.";
      return;
    }
    const [a, b] = [...pair].map(letter => playfairLetters.indexOf(letter));
    const [aRow, aCol, bRow, bCol] = [Math.floor(a / 5), a % 5, Math.floor(b / 5), b % 5];
    let result;
    let rule;
    if (aRow === bRow) {
      result = [aRow * 5 + (aCol + 1) % 5, bRow * 5 + (bCol + 1) % 5];
      rule = "같은 행 · 오른쪽으로 한 칸씩 이동";
    } else if (aCol === bCol) {
      result = [((aRow + 1) % 5) * 5 + aCol, ((bRow + 1) % 5) * 5 + bCol];
      rule = "같은 열 · 아래로 한 칸씩 이동";
    } else {
      result = [aRow * 5 + bCol, bRow * 5 + aCol];
      rule = "직사각형 · 각 글자의 행을 유지하고 열을 교환";
    }
    result.forEach(index => cells[index].classList.add("result"));
    output.textContent = pair + " → " + result.map(index => playfairLetters[index]).join("") + " · " + rule;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    showPair(true);
  });
  input.addEventListener("input", () => showPair(false));
  cells.forEach(cell => cell.addEventListener("click", () => {
    const pair = normalize(input.value);
    input.value = (pair.length === 2 ? "" : pair) + cell.dataset.letter;
    showPair(false);
  }));
}

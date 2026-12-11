{
  const playfairTable = {
    src: './figures/ch07-p11-playfair.png',
    alt: '플레이페어 5×5 표. 1행 A, S, I, N, T. 2행 O, R, B, C, D. 3행 E, F, G, H, J. 4행 K, L, M, P, Q와 Z가 같은 칸. 5행 U, V, W, X, Y.',
    caption: '플레이페어 암호화 표',
    page: 11,
    chapter: 7
  };

  const blockChain = {
    src: './figures/ch08-p46-block-chain.png',
    alt: '왼쪽부터 블록 n, 블록 n+1, 블록 n+2. 각 블록에 블록해시, 이전 블록해시, 거래 세 개가 있고 화살표가 한 블록의 블록해시를 다음 블록의 이전 블록해시에 연결합니다.',
    caption: '세 블록의 구성과 해시 연결',
    page: 46,
    chapter: 8
  };

  const signatureRoles = {
    src: './figures/ch07-p24-signature-sign-verify.png',
    alt: '철수가 문서와 자신의 개인키로 서명값을 생성합니다. 영희가 문서와 서명값을 철수의 공개키로 검증하면 유효 또는 무효 결과가 나옵니다.',
    caption: '송신자 키 쌍으로 서명 생성과 검증',
    page: 24,
    chapter: 7
  };

  const tlsRoles = {
    src: './figures/ch07-p27-tls-roles.png',
    alt: 'TLS 1.3의 역할 구성도. 인증서와 전자서명은 서버를 인증하며, ECDHE로 공유 비밀을 합의합니다. HKDF로 통신용 키를 도출하고 AEAD로 HTTP 데이터를 보호합니다.',
    caption: 'TLS 1.3의 인증, 키 설정, 데이터 보호',
    page: 27,
    chapter: 7
  };

  window.STUDY_FIGURES = {
    ...(window.STUDY_FIGURES || {}),
    '7-0': [playfairTable],
    '7-1': [
      {
        src: './figures/ch07-p22-key-roles.png',
        alt: '공개키는 공유하고 개인키는 소유자가 보관합니다. 기밀성에는 수신자 공개키와 개인키를, 전자서명에는 송신자 개인키와 공개키를 사용합니다.',
        caption: '기밀성과 전자서명에서 사용하는 키',
        page: 22
      },
      signatureRoles,
      {
        src: './figures/ch07-p23-public-key-encryption.png',
        alt: '철수가 평문을 영희의 공개키로 암호화해 보냅니다. 영희는 자신의 개인키로 복호화해 평문을 얻습니다.',
        caption: '수신자 키 쌍으로 메시지 암호화와 복호화',
        page: 23
      },
      {
        src: './figures/ch07-p05-crypto-roles.png',
        alt: '암호화는 평문을 암호문으로 바꾸고 키로 복호화합니다. 해시는 메시지의 해시값을 비교해 변경을 확인합니다. 전자서명은 개인키로 생성하고 공개키로 검증합니다.',
        caption: '암호화, 해시, 전자서명 비교',
        page: 5
      }
    ],
    '7-2': [
      {
        src: './figures/ch07-p28-hash-output.png',
        alt: 'hello와 마침표를 붙인 hello.를 각각 SHA-256으로 해시하면 서로 다른 256비트 출력이 생깁니다. 도식에는 출력값의 앞부분만 표시되어 있습니다.',
        caption: '입력에 마침표를 추가했을 때 바뀌는 SHA-256 출력',
        page: 28
      },
      {
        src: './figures/ch07-p31-password-verification.png',
        alt: '가입할 때 비밀번호와 솔트, 비용 설정으로 해시값을 저장합니다. 로그인할 때 입력한 비밀번호에 저장한 솔트와 비용을 적용해 다시 해시하고 저장값과 비교합니다.',
        caption: '가입과 로그인에서 비밀번호 해시를 사용하는 흐름',
        page: 31
      }
    ],
    '7-3': [
      {
        src: './figures/ch07-p08-letter-frequency.png',
        alt: '영어 알파벳의 등장 빈도를 큰 값부터 표시한 막대그래프입니다. E는 11.2%, A는 8.5%이고, J와 Q는 각각 0.2%입니다.',
        caption: '단일 치환에서 글자 출현 빈도가 단서가 되는 이유',
        note: '그래프는 강의에 실린 영어 알파벳 분포 예시입니다. 실제 메시지의 글자 빈도는 문서에 따라 달라집니다.',
        page: 8
      },
      {
        src: './figures/ch07-p10-vigenere-table.png',
        alt: '비즈네르 알파벳 표입니다. 맨 위와 왼쪽에 a부터 z까지 있으며, 각 행이 이전 행을 한 칸 이동한 알파벳입니다.',
        caption: '키 글자에 따라 이동량이 달라지는 비즈네르 표',
        page: 10
      }
    ],
    '7-4': [
      {
        src: './figures/ch07-p16-aes-gcm.png',
        alt: 'AES-GCM은 평문, 키, nonce에서 암호문과 인증 태그를 만듭니다. 동일한 키에서 nonce는 매번 달라야 하며 수신자는 태그를 확인합니다.',
        caption: 'AES-GCM의 입력과 출력 및 수신 조건',
        page: 16
      }
    ],
    '7-5': [
      {
        src: './figures/ch07-p19-dh-agreement.png',
        alt: '공개 매개변수 p는 23, g는 5입니다. 철수와 영희는 공개값 8과 19를 교환하고 각자의 비밀값으로 상대 공개값을 계산해 같은 공유값 2를 얻습니다.',
        caption: 'DH 키 합의에서 공개값을 교환하는 계산 예시',
        page: 19
      },
      tlsRoles
    ],
    '7-7': [
      {
        src: './figures/ch07-p32-hash-algorithms.png',
        alt: 'MD5는 128비트, SHA-1은 160비트, SHA-256과 SHA3-256은 256비트, SHA-512는 512비트로 표시된 해시 알고리즘 비교표입니다.',
        caption: '해시 알고리즘 계열과 출력 길이',
        page: 32
      }
    ],
    '8-1': [
      {
        src: './figures/ch08-p12-pki-tree.png',
        alt: '트리형 공개키 기반 구조에서 PAA와 PCA 아래에 인증기관 CA와 등록기관 RA가 놓이고, 하단에는 인증서 이용자가 배치되어 있습니다.',
        caption: '공개키 기반 구조의 계층 예시',
        note: 'PAA와 PCA는 원본이 든 정책 기관의 예시입니다. 인증서 검증에서는 신뢰 저장소의 루트까지 경로가 이어지는지 확인합니다.',
        page: 12
      }
    ],
    '8-2': [
      {
        src: './figures/ch08-p23-signature.png',
        alt: '위쪽 도식에서 철수가 자신의 개인키로 서명합니다. 아래쪽 도식에서 영희는 받은 문서의 해시와 철수의 공개키를 사용해 서명을 확인합니다.',
        caption: '전자서명 생성과 서명된 문서의 확인',
        note: '도식의 ‘암호화된 해시값’과 ‘해독’은 이 그림에서 각각 서명값과 서명 검증을 나타냅니다.',
        page: 23
      },
      signatureRoles
    ],
    '8-3': [
      {
        src: './figures/ch08-p25-envelope-send.png',
        alt: '철수는 문서와 서명을 비밀키로 암호화합니다. 그 비밀키는 영희의 공개키로 보호해 전자봉투에 담고 암호문과 함께 보냅니다.',
        caption: '전자봉투의 송신과 세션키 보호',
        note: '본문을 암호화하는 비밀키는 이 메시지의 대칭 세션키입니다. 도식에서 철수의 개인키 사용은 별도의 서명 생성입니다.',
        page: 25
      },
      {
        src: './figures/ch08-p26-envelope-receive.png',
        alt: '영희가 자신의 개인키로 전자봉투에서 비밀키를 복구하고 그 키로 암호문을 복호화합니다. 철수의 공개키는 서명 확인에 사용합니다.',
        caption: '전자봉투의 수신과 세션키 복구',
        note: '오른쪽에서 철수의 공개키를 쓰는 단계는 서명 검증입니다. 봉투에서 세션키를 복구할 때는 영희의 개인키를 사용합니다.',
        page: 26
      }
    ],
    '8-4': [
      {
        src: './figures/ch08-p29-set-dual-signature.png',
        alt: '구매 정보와 지불 정보의 해시값을 각각 구하고 합친 뒤 다시 해시합니다. 고객의 개인키로 결합 해시에 서명합니다.',
        caption: 'SET 이중서명에서 구매 정보와 지불 정보 연결',
        note: '그림 오른쪽의 고객 개인키 사용 단계는 이중서명 생성입니다.',
        page: 29
      },
      {
        src: './figures/ch08-p31-set-merchant-verify.png',
        alt: '상점은 구매 정보의 해시와 지불 정보 해시를 결합해 다시 해시하고, 고객의 공개키를 사용해 이중서명을 검증합니다.',
        caption: '상점이 구매 정보와 이중서명을 검증하는 흐름',
        note: '도식의 고객 공개키 사용 단계는 이중서명 검증입니다.',
        page: 31
      },
      {
        src: './figures/ch08-p33-set-gateway-verify.png',
        alt: '지불 게이트웨이는 자신의 개인키로 비밀키를 복구해 지불 정보를 읽습니다. 지불 정보 해시와 구매 정보 해시를 결합하고 고객의 공개키로 이중서명을 검증합니다.',
        caption: '지불 게이트웨이가 지불 정보를 확인하는 흐름',
        note: '위쪽은 지불 정보 복호화 과정이고, 아래쪽의 고객 공개키 사용은 이중서명 검증입니다.',
        page: 33
      }
    ],
    '8-5': [
      {
        src: './figures/ch08-p41-smartcard-static-auth.png',
        alt: '스마트카드와 카드 리더기의 정적 데이터 인증 도식입니다. 리더기가 CA 공개키로 발급자 인증서를 확인한 뒤 발급자 공개키로 서명된 정적 응용 데이터를 검증합니다.',
        caption: '스마트카드의 정적 데이터 인증',
        page: 41
      }
    ],
    '8-6': [
      blockChain,
      {
        src: './figures/ch08-p45-block-header.png',
        alt: '블록 헤더 구성 표입니다. 버전, 이전 블록 해시, 머클 루트, 생성 시각, 난이도 목표 정보를 담은 bits, nonce를 표시합니다.',
        caption: '비트코인 블록 헤더의 여섯 필드',
        note: '거래 목록은 머클 루트로 요약됩니다. 표의 nonce 증가 과정은 해시 조건을 찾는 예시입니다.',
        page: 45
      }
    ],
    '8-7': [tlsRoles],
    '8-8': [
      {
        src: './figures/ch08-p59-smime.png',
        alt: 'S/MIME 메시지가 송신 에이전트와 SMTP, 메일 서버, POP 또는 IMAP, 수신 에이전트를 거칩니다. 양쪽에 MIME과 X.509 인증서 관리 구성 요소가 있습니다.',
        caption: 'S/MIME 메시지와 인증서가 사용되는 지점',
        page: 59
      }
    ]
  };

  window.STUDY_FIGURE_REFERENCES = {
    ...(window.STUDY_FIGURE_REFERENCES || {}),
    playfair: playfairTable,
    blocks: blockChain
  };
}

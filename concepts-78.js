window.STUDY_CONCEPTS = {
  ...(window.STUDY_CONCEPTS || {}),
  7: [
    {
      page: 4,
      title: '암호화와 복호화의 기본 용어',
      terms: [
        {name: '암호', definition: '키와 정해진 규칙을 사용해 정보를 보호하는 기술입니다. 내용을 숨길 때는 암호화를 적용해 평문을 암호문으로 바꿉니다.', aliases: ['cryptography', '크립토그래피']},
        {name: '평문', definition: '암호화에 넣기 전의 원래 데이터입니다. 문자 메시지나 파일 모두 평문이 될 수 있습니다.', aliases: ['plaintext', 'plain text']},
        {name: '암호문', definition: '평문에 암호화 알고리즘과 키를 적용해 얻은 데이터입니다. 복호화에 필요한 키를 가진 쪽이 원래 내용을 복구합니다.', aliases: ['ciphertext', 'cipher text']},
        {name: '암호화', definition: '의도한 상대만 내용을 읽도록, 키를 이용해 평문을 암호문으로 바꾸는 과정입니다.', aliases: ['encryption']},
        {name: '복호화', definition: '적절한 복호화 키와 절차로 암호문에서 평문을 얻는 과정입니다.', aliases: ['decryption']},
        {name: '암호화 알고리즘', definition: '평문과 암호문을 변환하는 규칙입니다. 같은 알고리즘이라도 사용한 키에 따라 변환이 달라집니다.', aliases: ['cipher algorithm', '암호 알고리즘']},
        {name: '암호화 키', definition: '암호화 알고리즘의 동작을 결정하는 입력값입니다. 대칭 암호의 공유 키와 공개키 방식의 개인키는 안전하게 보관합니다.', aliases: ['encryption key', '암호키']},
        {name: '스테가노그래피', definition: '메시지를 이미지나 다른 매체에 넣어 메시지의 존재를 알아차리기 어렵게 합니다. 강의에서 밀랍으로 글을 덮은 사례가 이 목적을 보여줍니다.', aliases: ['steganography', '정보 은닉']}
      ]
    },
    {
      page: 5,
      title: '암호화, 해시, 전자서명의 목적',
      terms: [
        {name: '기밀성', definition: '허락된 사람만 데이터를 읽을 수 있도록 보호하는 성질입니다. 강의의 비교 도식에서 이 목적에는 암호화를 사용합니다.', aliases: ['confidentiality']},
        {name: '해시', definition: '메시지에서 고정 길이 요약값을 계산합니다. 신뢰할 수 있는 기준 해시값과 새로 계산한 값을 비교하면 변경 여부를 점검할 수 있습니다.', aliases: ['hash', '해시 함수']},
        {name: '전자서명', definition: '송신자가 자기 개인키로 특정 메시지에 대한 서명값을 생성합니다. 검증자는 송신자의 공개키를 사용하며, 메시지의 기밀성은 별도의 암호화로 확보합니다.', aliases: ['전자 서명', '디지털 서명', 'digital signature']}
      ]
    },
    {
      page: 6, end: 8,
      title: '전치, 단일 치환, 빈도 분석',
      terms: [
        {name: '전치법', definition: '글자 자체는 그대로 두고 순서를 재배열하는 방법입니다. 띠를 봉에 감아 메시지의 배열을 바꾸는 옛 봉 암호가 그 예입니다.', aliases: ['transposition', '전치 암호', '스키테일', 'scytale']},
        {name: '대체법', definition: '평문의 글자를 대응 규칙에 따라 다른 글자나 기호로 바꾸는 방법입니다.', aliases: ['substitution', '치환 암호', '치환법']},
        {name: '시저 암호', definition: '알파벳을 모든 자리에서 같은 칸 수만큼 순환 이동하는 단일 치환입니다. 예를 들어 세 칸 오른쪽으로 옮기면 A→D, Z→C입니다.', aliases: ['Caesar cipher', '시저 암호화']},
        {name: '모노 알파베틱 암호', definition: '평문의 각 글자를 치환표에 있는 고정된 다른 글자로 바꾸는 단일 치환입니다. 한 평문 글자가 여러 차례 나와도 같은 암호문 글자로 바뀝니다.', aliases: ['monoalphabetic cipher', '단일 치환', '모노 알파베틱 암호화']},
        {name: '빈도 분석법', definition: '고전 단일 치환에서는 같은 글자가 같은 기호로 바뀌므로 등장 횟수의 패턴이 남습니다. 암호문과 해당 언어의 글자 분포를 비교하면 치환 관계를 추정할 단서를 얻습니다.', aliases: ['frequency analysis', '문자 출현 빈도']}
      ]
    },
    {
      page: 9, end: 10,
      title: '다중 치환과 비즈네르 계산',
      terms: [
        {name: '다중 치환', definition: '키의 해당 자리에 따라 치환 규칙을 바꾸는 방식입니다. 같은 평문 글자라도 서로 다른 키 글자와 만나면 다른 결과가 나올 수 있습니다.', aliases: ['polyalphabetic substitution', '다중 치환 암호화']},
        {name: '비즈네르 암호', definition: '평문 각 글자에 대응하는 키 글자를 정하고, 키 글자가 가리키는 만큼 알파벳을 순환 이동합니다. 짧은 키워드는 평문의 길이에 맞게 반복해 배치합니다.', aliases: ['비즈네르 암호화', 'Vigenère cipher', 'Vigenere cipher']},
        {name: '비즈네르 표', definition: '평문 글자 열과 키 글자 행이 만나는 칸에서 암호문을 읽습니다. A=0으로 번호를 붙이면 A+C는 0+2라서 C이고, 복호화는 암호문 번호에서 키 번호를 뺀 뒤 26으로 순환합니다.', aliases: ['tabula recta', '비즈네르 복호화']}
      ]
    },
    {
      page: 11, end: 12,
      title: '플레이페어 표와 세 가지 이동 규칙',
      terms: [
        {name: '플레이페어 암호', definition: '알파벳을 5×5 표에 배치하고 평문을 두 글자씩 변환하는 고전 암호입니다. 강의 표에서는 Q와 Z가 한 칸을 공유하므로 문제에서 주어진 표를 그대로 사용합니다.', aliases: ['플레이페어 암호화', 'Playfair cipher', '교재 311–312쪽']},
        {name: '문자쌍 전처리', label: '플레이페어의 문자쌍 전처리', definition: '앞에서부터 두 글자씩 묶다가 같은 글자가 한 쌍에 만나면 문제에서 지정한 채움 문자를 사이에 넣고 둘째 글자는 다음 쌍에서 사용합니다. 끝에 한 글자가 남아도 채움 문자를 붙이며, X 기준으로 BALLOON은 BA, LX, LO, ON으로 나뉩니다.', aliases: ['digraph', '채움 문자', '패딩', '문자 쌍']},
        {name: '같은 행 규칙', label: '플레이페어의 같은 행 규칙', definition: '암호화는 각 글자를 오른쪽으로 한 칸 이동하고 맨 오른쪽에서는 같은 행의 첫 칸으로 돌아갑니다. 강의 표에서 TA는 AS가 되며 복호화 때는 왼쪽으로 이동합니다.', aliases: ['행 순환', '플레이페어 같은 행']},
        {name: '같은 열 규칙', label: '플레이페어의 같은 열 규칙', definition: '암호화는 각 글자를 아래로 한 칸 이동하고 맨 아래에서는 같은 열의 맨 위로 돌아갑니다. 강의 표에서 OU는 EA가 되며 복호화 때는 위로 이동합니다.', aliases: ['열 순환', '플레이페어 같은 열']},
        {name: '직사각형 규칙', label: '플레이페어의 직사각형 규칙', definition: '두 글자의 행과 열이 모두 다르면 각자의 행 안에서 상대의 열로 옮겨 처음 입력 순서를 유지합니다. 강의 표의 SE는 AF가 되며, 복호화에도 같은 열 교환을 적용합니다.', aliases: ['열 교환', '플레이페어 직사각형']}
      ]
    },
    {
      page: 13, end: 14,
      title: 'DES와 트리플 DES',
      terms: [
        {name: 'DES', definition: '블록 64비트와 유효 키 56비트를 쓰는 대칭 블록 암호입니다. 짧은 키 길이로 보안에 한계가 있었고 강의에 따르면 NIST는 2005년에 이 표준을 철회했습니다.', aliases: ['Data Encryption Standard', 'DES 알고리즘']},
        {name: 'XOR', definition: '두 비트가 서로 다르면 1, 같으면 0을 내는 연산입니다. DES는 라운드에서 확장한 데이터와 라운드 키를 XOR합니다.', aliases: ['배타적 논리합', 'exclusive OR']},
        {name: 'S-Box', definition: '비트 묶음을 정해진 표에 따라 비선형으로 바꾸는 단계입니다. DES에서는 8개의 S-Box가 각각 6비트를 4비트로 치환해 합계 48비트를 32비트로 변환합니다.', aliases: ['치환 상자', 'substitution box']},
        {name: '트리플 DES', definition: 'DES를 세 번 조합하는 역사적 대칭 암호입니다. 독립 키 세 개를 쓰거나 첫째·셋째에 같은 키를 사용하며, 강의에서는 2024년부터 신규 데이터 보호에서 제외하고 기존 암호문의 복호화 같은 제한적 처리를 따로 구분합니다.', aliases: ['3DES', 'Triple DES', 'TDEA']},
        {name: 'EDE', label: '트리플 DES의 EDE', definition: '트리플 DES에서 K1로 암호화하고 K2로 복호화한 후 K3으로 다시 암호화하는 순서입니다. 복호화는 반대 순서의 키로 복호화, 암호화, 복호화를 적용합니다.', aliases: ['Encrypt Decrypt Encrypt']}
      ]
    },
    {
      page: 15,
      title: 'AES, SEED, ARIA의 블록과 키',
      terms: [
        {name: 'AES', definition: 'Rijndael을 바탕으로 표준화한 대칭 블록 암호입니다. 블록 크기는 128비트로 고정되고 키 길이는 128·192·256비트에서 선택합니다.', aliases: ['Advanced Encryption Standard', 'Rijndael', '라인달']},
        {name: 'SEED', definition: '국내에서 개발한 대칭 블록 암호입니다. 강의의 SEED-128은 128비트 데이터 블록과 128비트 키를 사용합니다.', aliases: ['SEED-128', '시드']},
        {name: 'ARIA', definition: '국내 환경을 고려해 개발한 128비트 블록 암호입니다. 키 길이는 128·192·256비트를 지원합니다.', aliases: ['아리아', 'ARIA 알고리즘']}
      ]
    },
    {
      page: 16,
      title: 'AES-GCM과 nonce 및 인증 태그',
      terms: [
        {name: 'AES-GCM', definition: 'AES를 GCM 운용 모드로 사용해 암호문과 인증 태그를 함께 만드는 방식입니다. 기밀성과 변조 탐지를 제공하는 AEAD의 예입니다.', aliases: ['GCM', 'Galois/Counter Mode', 'AEAD']},
        {name: 'nonce', label: 'AES-GCM의 nonce', definition: '같은 키로 암호화할 때 각각의 호출을 구분하는 값입니다. AES-GCM에서는 같은 키에 동일한 nonce가 재사용되지 않게 관리해야 합니다.', aliases: ['논스', 'number used once']},
        {name: '인증 태그', label: 'AES-GCM의 인증 태그', definition: '암호문과 인증 대상 데이터를 받는 쪽에서 검증할 수 있게 만든 확인값입니다. 인증 태그 검증을 통과한 경우에만 복호화된 데이터를 사용합니다.', aliases: ['authentication tag', '인증값']}
      ]
    },
    {
      page: 17,
      title: '양자 키 분배와 양자내성암호',
      terms: [
        {name: '양자 키 분배', definition: '양자 채널과 인증된 고전 채널을 이용해 공유 비밀키를 설정하는 기술입니다. 설정한 키를 이용한 본문의 암호화는 AES 같은 데이터 보호 기법이 맡을 수 있습니다.', aliases: ['QKD', 'Quantum Key Distribution']},
        {name: 'BB84', definition: '베넷과 브라사르가 1984년에 제안한 양자 키 분배 프로토콜입니다. 광자의 양자 상태를 측정해 후보 비트를 얻고, 일부를 비교해 오류를 평가한 뒤 오류 정정과 프라이버시 증폭을 적용합니다.', aliases: ['Bennett Brassard 1984']},
        {name: '프라이버시 증폭', definition: '오류 정정 등을 거친 공유 비트열을 짧은 키로 압축해 외부에서 알 수 있는 부분의 영향을 줄이는 절차입니다.', aliases: ['privacy amplification']},
        {name: '양자내성암호', definition: '양자컴퓨터의 공격 가능성을 고려해 설계한 수학적 암호 기법입니다. 일반 컴퓨터에서도 실행하며 키 설정과 전자서명에 쓰는 알고리즘이 각각 있습니다.', aliases: ['PQC', 'Post-Quantum Cryptography']}
      ]
    },
    {
      page: 18,
      title: '기타 대칭 블록 암호의 특징',
      terms: [
        {name: 'IDEA', definition: '64비트 블록과 128비트 키를 쓰는 대칭 블록 암호입니다. 8라운드와 마지막 출력 변환을 적용하며 초기 PGP에서 메시지의 대칭 암호화에 쓰인 예가 있습니다.', aliases: ['International Data Encryption Algorithm']},
        {name: 'RC5', definition: '블록 크기, 키 길이, 라운드 수를 정해 사용하는 매개변수형 대칭 암호입니다. 강의의 32·64·128비트는 가능한 블록 크기이며 키 길이는 별도입니다.', aliases: ['Rivest Cipher 5']},
        {name: 'Skipjack', definition: '64비트 블록, 80비트 키, 32라운드를 쓰는 대칭 암호입니다. 미국 NSA가 개발했고 클리퍼 칩에 사용된 역사적 사례입니다.', aliases: ['스킵잭', 'Clipper Chip']},
        {name: 'LEA', definition: '가벼운 연산으로 빠르게 동작하도록 국내에서 개발한 대칭 블록 암호입니다. 블록은 128비트이고 키 길이는 128·192·256비트입니다.', aliases: ['Lightweight Encryption Algorithm']}
      ]
    },
    {
      page: 19, end: 20,
      title: 'DH 키 합의와 상대방 인증',
      terms: [
        {name: '디피-헬먼 키 합의', definition: '각자가 비밀값은 보관하고 그 값에서 만든 공개값만 교환해 동일한 공유값을 계산하는 방식입니다. 공유값은 키 도출에 사용합니다.', aliases: ['DH', 'Diffie-Hellman', '디피–헬먼', '키 교환']},
        {name: '공개 매개변수와 공유값', label: 'DH의 공개 매개변수와 공유값', definition: '연습용으로 p=17, g=3, 두 비밀값을 2와 3으로 두면 공개값은 9와 10입니다. 각자 받은 공개값에 자기 비밀 지수를 적용하면 10² mod 17과 9³ mod 17의 결과가 모두 15가 됩니다.'},
        {name: '인증된 키 합의', definition: '공유값을 계산하면서 인증서와 서명 등으로 공개값을 교환한 상대의 신원도 확인합니다. 인증서 기반 TLS에서 서버가 보낸 연결 정보를 신뢰할 근거입니다.', aliases: ['authenticated key agreement']},
        {name: '중간자 공격', definition: '통신 사이에 있는 제삼자가 서로를 사칭해 양쪽이 상대의 연결이라고 믿게 만드는 위협입니다. 상대방의 신원을 확인하는 인증 절차로 이런 위험을 줄입니다.', aliases: ['MITM', 'man-in-the-middle']}
      ]
    },
    {
      page: 21,
      title: 'RSA와 공개·개인 지수',
      terms: [
        {name: 'RSA', definition: '리베스트, 샤미르, 애들먼의 이름에서 온 공개키 방식입니다. 키를 만들 때 큰 소수 두 개를 사용하며 목적에 따라 표준 암호화 또는 전자서명 절차를 적용합니다.', aliases: ['Rivest Shamir Adleman', 'RSA 알고리즘']},
        {name: 'RSA 공개키', definition: '두 소수 p와 q의 곱인 모듈러스 n과 공개 지수 e의 쌍입니다. 예를 들어 학습용 p=11, q=13이라면 n은 143입니다.', aliases: ['RSA (n, e)', '공개 지수']},
        {name: 'RSA 개인키', definition: '기본 표기는 (n, d)이며 d는 공개하지 않는 개인 지수입니다. 구현에서 사용하는 소수 p와 q 등의 비밀 파라미터도 보호합니다.', aliases: ['RSA (n, d)', '개인 지수']}
      ]
    },
    {
      page: 22, end: 25,
      title: '대칭키와 공개키의 역할, 서명과 부인 방지',
      terms: [
        {name: '대칭키', definition: '송신자와 수신자가 같은 비밀키를 암호화와 복호화에 사용하는 방식입니다. 양쪽에 키를 안전하게 배포하고 관리해야 합니다.', aliases: ['symmetric key', '공유 비밀키', 'shared secret key']},
        {name: '공개키·개인키', definition: '비대칭 암호에서 수학적으로 연결된 키 쌍입니다. 공개키는 소유자와의 연결을 확인해 배포하고, 개인키는 소유자가 보호합니다.', aliases: ['비대칭키', 'public key', 'private key', '비공개키']},
        {name: '공개키 암호화', definition: '송신자가 수신자의 공개키로 암호화하면 수신자가 자신이 보관한 개인키로 복호화합니다. 보호 대상이 메시지일 때 목적은 기밀성입니다.', aliases: ['public-key encryption']},
        {name: '서명 생성과 검증', label: '전자서명 생성과 검증', definition: '송신자는 자기 개인키로 메시지에 대한 서명값을 생성합니다. 수신자는 원문과 서명값, 신뢰할 수 있는 송신자의 공개키로 검증합니다.', aliases: ['sign', 'verify', '전자서명']},
        {name: '부인 방지', label: '전자서명과 부인 방지', definition: '당사자가 서명이나 거래 사실을 나중에 부정하더라도 판단할 근거를 남기는 성질입니다. 공개키와 신원의 연결, 개인키 보호, 서명 시점과 거래 기록 같은 조건을 함께 확인합니다.', aliases: ['non-repudiation', '전자서명 증거']}
      ]
    },
    {
      page: 26,
      title: 'ML-KEM, ML-DSA, SLH-DSA',
      terms: [
        {name: 'ML-KEM', definition: '양쪽이 같은 공유 비밀을 확보하는 양자내성 키 캡슐화 메커니즘입니다. 강의에서 FIPS 203에 해당하는 역할입니다.', aliases: ['FIPS 203', '키 캡슐화', 'KEM']},
        {name: 'ML-DSA', definition: '격자 기반 양자내성 전자서명입니다. 개인키로 서명을 만들고 공개키로 검증하며, 강의에서 FIPS 204로 소개합니다.', aliases: ['FIPS 204', '격자 기반 서명']},
        {name: 'SLH-DSA', definition: '해시 기반 양자내성 전자서명입니다. 강의에서는 FIPS 205로 소개하며, 키 캡슐화와 서명은 각 용도에 맞춰 조합합니다.', aliases: ['FIPS 205', '해시 기반 서명']}
      ]
    },
    {
      page: 27,
      title: 'TLS에서 인증, 키 합의, 키 도출, 데이터 보호',
      terms: [
        {name: 'TLS의 서버 인증', label: 'TLS 1.3의 서버 인증', definition: '인증서 경로와 접속한 이름을 확인하고 서버의 서명을 검증해 접속 상대를 확인합니다. 서버 인증서의 RSA 키도 서명에 사용될 수 있습니다.', aliases: ['TLS 1.3', 'HTTPS', '서버 인증서']},
        {name: 'ECDHE', definition: '일회성 타원곡선 디피-헬먼 키 교환입니다. 연결에서 사용할 공유 비밀을 양쪽이 합의하는 역할을 맡습니다.', aliases: ['타원곡선 디피-헬먼', 'Ephemeral ECDH']},
        {name: 'HKDF', definition: '공유 비밀 등의 입력에서 정해진 목적에 맞는 키를 도출하는 HMAC 기반 절차입니다. TLS 1.3에서는 이를 이용해 트래픽 키를 비롯한 여러 키를 만듭니다.', aliases: ['key derivation', '키 도출', 'HMAC-based KDF']},
        {name: 'AEAD', definition: '암호문과 태그를 함께 생성해 데이터를 숨기고 변조 여부를 검증하는 방식입니다. TLS 1.3은 도출한 대칭 트래픽 키로 이 절차를 적용합니다.', aliases: ['인증 암호화', 'Authenticated Encryption with Associated Data']}
      ]
    },
    {
      page: 28,
      title: '해시 함수의 출력과 세 가지 저항성',
      terms: [
        {name: '암호학적 해시', definition: '임의 길이 입력을 고정 길이 요약값으로 바꾸며, 같은 입력에 항상 같은 결과를 냅니다. 전자서명, 메시지 인증, 키 도출 등의 일부로 사용할 수 있습니다.', aliases: ['cryptographic hash', '해시 다이제스트']},
        {name: '눈사태 효과', definition: '입력 비트가 조금만 바뀌어도 출력이 크게 달라지는 특성입니다. 입력 후보를 찾아내기 어려운 정도는 역상 저항성으로 별도로 판단합니다.', aliases: ['avalanche effect']},
        {name: '역상 저항성', definition: '이미 해시값 h가 주어졌을 때 H(x)=h가 되도록 입력 x를 찾기 어렵다는 성질입니다.', aliases: ['원상 저항성', 'preimage resistance']},
        {name: '제2역상 저항성', definition: '원문 x가 주어졌을 때 원문과 다르면서 H(y)=H(x)를 만족하는 y를 찾기 어렵다는 성질입니다.', aliases: ['제2역상', '2차 역상 저항성', 'second preimage resistance']},
        {name: '충돌 저항성', definition: '두 입력을 자유롭게 골라도 서로 다르면서 해시값이 같은 쌍을 찾기 어렵다는 성질입니다. 같은 해시값을 가지는 이런 입력 쌍을 충돌이라고 부릅니다.', aliases: ['collision resistance', '해시 충돌']}
      ]
    },
    {
      page: 29, end: 30,
      title: '파일 무결성 비교와 메시지 인증 코드',
      terms: [
        {name: '파일 무결성 검증', definition: '내려받은 파일의 해시를 계산한 뒤 신뢰할 수 있는 배포 경로에서 받은 기준 해시와 비교합니다. 파일과 기준값을 둘 다 바꿀 수 있는 환경에서는 별도로 배포자 서명 등을 검증합니다.', aliases: ['무결성 확인', 'checksum', 'SHA-256 비교']},
        {name: '파일의 바이트 표현', label: '파일 해시에 반영되는 바이트', definition: '해시 입력은 화면에 보이는 글자만이 아니라 인코딩과 줄바꿈을 포함한 실제 바이트입니다. 같은 단어를 저장했어도 끝에 줄바꿈을 붙이면 일반적으로 SHA-256 값이 달라집니다.', aliases: ['파일 인코딩', '줄바꿈', 'Get-FileHash']},
        {name: '메시지 인증 코드', definition: '송수신자가 공유하는 비밀키를 사용해 메시지의 인증 태그를 계산하고 검증합니다. 키 없는 해시 비교와 달리 키를 공유한 당사자 사이에서 출처와 무결성 검증의 근거가 되며, HMAC은 해시를 기반으로 만든 예입니다.', aliases: ['MAC', 'Message Authentication Code', 'HMAC']}
      ]
    },
    {
      page: 31,
      title: '비밀번호 저장과 로그인 검증',
      terms: [
        {name: '솔트', label: '비밀번호 해싱의 솔트', definition: '비밀번호 해시에 함께 넣는 계정별 무작위 값입니다. 같은 비밀번호라도 사용자가 다른 솔트를 쓰면 입력 조합이 달라지며, 검증을 위해 해시와 함께 저장할 수 있습니다.', aliases: ['salt', '솔트값']},
        {name: '비밀번호 해싱', definition: '비밀번호, 솔트, 비용 설정으로 저장할 요약값을 계산하는 절차입니다. 로그인할 때 같은 매개변수로 입력값을 처리하고 저장된 요약값과 비교합니다.', aliases: ['password hashing', '로그인 검증']},
        {name: '비용 설정', label: '비밀번호 해싱의 비용 설정', definition: '비밀번호 해시 한 번을 계산하는 데 필요한 시간이나 메모리 등의 비용을 정하는 값입니다. 적절한 비용으로 대량의 비밀번호 추측을 어렵게 합니다.', aliases: ['work factor', 'cost parameter']}
      ]
    },
    {
      page: 32,
      title: 'MD5, SHA-1, SHA-2, SHA-3의 차이',
      terms: [
        {name: 'MD5', definition: '128비트 길이의 해시값을 내는 역사적 알고리즘입니다. 실제 충돌을 만들 수 있으므로 충돌 저항성이 필요한 용도에는 강한 해시 함수를 고릅니다.', aliases: ['Message Digest 5', 'MD2', 'MD4', 'MD 계열']},
        {name: 'SHA-1', definition: '160비트 출력을 내는 해시 방식입니다. 서명처럼 충돌 저항성이 중요한 새 설계에서는 SHA-2나 SHA-3 계열을 사용합니다.', aliases: ['SHA1']},
        {name: 'SHA-2', definition: 'SHA-256과 SHA-512 등을 포함하는 해시 계열입니다. SHA-256은 256비트, SHA-512는 512비트 출력을 냅니다.', aliases: ['SHA-256', 'SHA-512', 'SHA256', 'SHA512']},
        {name: 'SHA-3', definition: 'SHA-2와 내부 구조가 다른 해시 계열입니다. SHA3-256 역시 출력은 256비트이지만 SHA-256과는 다른 함수입니다.', aliases: ['SHA3-256', 'Keccak']}
      ]
    }
  ],
  8: [
    {
      page: 4, end: 5,
      title: '전화선의 온라인 서비스에서 초기 웹 상점까지',
      terms: [
        {name: '비디오텍스', definition: '전화선과 화면 단말을 사용해 정보 조회나 거래를 하던 초기 서비스입니다. 강의에서는 마이클 올드리치의 TV 기반 쇼핑과 은행의 홈뱅킹 사례를 소개합니다.', aliases: ['videotex', '비디오택스', '마이클 올드리치']},
        {name: '초기 웹 전자상거래', definition: '브라우저에서 상품 확인과 주문을 할 수 있도록 옮겨간 형태입니다. 강의의 사례로는 1994년 피자헛 웹 주문과 1995년 아마존 온라인 서점이 있습니다.', aliases: ['웹 주문', '피자헛', '아마존']},
        {name: 'SSL', definition: '초기 웹에서 전송 데이터 보호를 위해 사용한 프로토콜입니다. 강의에서는 넷스케이프 사례와 함께 소개하며 현재의 웹 통신 보호는 후속 프로토콜 TLS로 이어집니다.', aliases: ['Secure Sockets Layer', '넷스케이프']}
      ]
    },
    {
      page: 6, end: 7,
      title: '전자상거래의 보안 요건과 분쟁 증거',
      terms: [
        {name: '인증 공격', definition: '거래 상대가 실제 고객이나 상점인 것처럼 사칭해 신원 확인을 속이는 상황입니다. 인증은 연결이나 요청을 누가 시작했는지 확인하는 데 쓰입니다.', aliases: ['인증', 'authentication', '신원 확인']},
        {name: '송수신 부인 공격', definition: '상대가 나중에 주문, 대금 수령, 상품 수신 사실 등을 부정하는 상황입니다. 전자서명과 승인 시점의 거래 기록은 분쟁 때 확인할 증거가 됩니다.', aliases: ['송신 부인', '수신 부인', '부인 방지', 'non-repudiation']},
        {name: '기밀성 공격', definition: '인증 정보나 카드 번호처럼 공개해서는 안 되는 정보가 제삼자에게 보이는 상황입니다. 권한 있는 당사자만 읽을 수 있도록 암호화와 접근 통제를 적용합니다.', aliases: ['기밀성', 'confidentiality']},
        {name: '무결성에 대한 공격', definition: '정상 거래 데이터가 허가 없이 바뀌는 상황입니다. 예를 들어 주문 금액이나 입금할 계좌가 변경되면 처리 전에 값의 일치 여부를 확인해야 합니다.', aliases: ['무결성 공격', '무결성', 'integrity']},
        {name: '거래 승인과 감사 기록', definition: '상대의 신원 확인, 주문 데이터 검증, 결제 승인은 각각 다른 확인입니다. 사건이 발생하면 중재자는 서명과 감사 기록을 함께 이용하며 분산원장도 합의 규칙과 키 관리에 의존합니다.', aliases: ['분쟁 처리', '감사 로그', '분산원장']}
      ]
    },
    {
      page: 8, end: 11,
      title: 'PKI의 구성과 공개키를 사용하는 이유',
      terms: [
        {name: '공개키 기반 구조', definition: '주체와 공개키의 연결을 관리하기 위해 인증서를 발급·배포·검증·폐기하는 체계입니다. 인증서를 받은 쪽은 사용 목적에 맞는 신뢰 경로를 확인합니다.', aliases: ['PKI', 'Public Key Infrastructure', '공개 키 기반 구조']},
        {name: '인증기관', definition: '인증서 내용에 자신의 개인키로 서명해 발급하고 필요할 때 폐기하는 기관입니다. 발급자 서명은 검증자가 확보한 CA 공개키로 확인합니다.', aliases: ['CA', 'Certification Authority', 'Certificate Authority']},
        {name: '등록기관', definition: '인증서가 발급되기 전에 신청자를 확인하고 등록을 지원하는 기관입니다. 실제 역할 분담은 인증서 정책에 따르며 인증서 서명은 CA의 역할입니다.', aliases: ['RA', 'Registration Authority']},
        {name: '대칭키 전달', definition: '송신자와 수신자가 같은 비밀키를 사전에 설정하거나 안전하게 전달해야 하는 문제입니다. 공유 키를 얻은 제삼자가 있으면 그 키로 보호해야 할 기밀성과 인증이 영향을 받습니다.', aliases: ['대칭키 방식의 한계', '공유키 배포']},
        {name: '비대칭키', definition: '공개키와 개인키를 한 쌍으로 사용합니다. 기밀성을 보호할 때는 수신자의 공개키로 암호화하고 개인키로 복호화하며, 전자서명은 메시지·서명값·송신자 공개키를 사용한 검증 절차를 따릅니다.', aliases: ['공개키 암호', 'private key', 'public key']}
      ]
    },
    {
      page: 12, end: 14,
      title: '계층형 PKI, 상호 인증, 신뢰 경로',
      terms: [
        {name: '계층형 PKI', definition: '루트 CA 아래에 중간 CA를 두고, 중간 CA가 최종 사용자나 서버의 인증서를 발급하는 구조입니다. 검증자는 최종 인증서에서 이미 신뢰하는 루트까지 경로를 구성합니다.', aliases: ['hierarchical PKI', '루트 CA', '중간 CA']},
        {name: 'PAA와 PCA', label: 'PKI의 정책 조직 PAA와 PCA', definition: '강의의 PKI 도식에 있는 상위 정책 기관 예시입니다. PAA와 PCA 표기가 없더라도 루트와 하위 CA를 사용한 계층형 신뢰 경로를 구성할 수 있습니다.', aliases: ['PAA', 'PCA', '정책 기관']},
        {name: '상호 인증서', definition: '서로 다른 인증기관이 상대 기관의 공개키를 인증해 각자의 영역을 연결하는 인증서입니다. 계층형 경로와 함께 네트워크 형태의 연결을 구성할 수 있습니다.', aliases: ['상호 인증', '교차 인증', 'cross-certificate', 'cross certification']},
        {name: '신뢰 앵커', label: 'PKI의 신뢰 앵커', definition: '검증자가 신뢰 정책에 따라 이미 인정하는 인증기관의 키입니다. 자체서명한 루트도 검증자의 신뢰 저장소에 등록되는 등 신뢰의 출발점이 정해져야 합니다.', aliases: ['trust anchor', '신뢰 저장소', 'trust store']},
        {name: '인증서 신뢰 경로 검증', definition: '각 단계의 발급자 공개키로 서명을 확인하고 유효기간과 CA 제약을 검사합니다. 최종 인증서는 접속 대상 이름과 키의 사용 목적에도 맞아야 합니다.', aliases: ['certificate chain', '인증서 체인', '경로 검증']}
      ]
    },
    {
      page: 15, end: 16,
      title: 'X.509 인증서에 들어 있는 데이터와 서명',
      terms: [
        {name: 'X.509 인증서', definition: '사람이나 서버의 이름 같은 식별 정보와 그 주체의 공개키를 발급자 서명으로 연결하는 문서입니다. 인증서와 공개키는 배포할 수 있으며 대응 개인키는 소유자가 따로 보관합니다.', aliases: ['공개키 인증서', '공인 인증서', 'X509']},
        {name: 'TBSCertificate', label: 'X.509의 TBSCertificate', definition: '인증서에서 발급기관이 서명한 본문입니다. 버전, 주체와 발급자, 일련번호, 유효기간, 주체 공개키 정보와 확장 필드 등을 담습니다.', aliases: ['TBS Certificate', '서명 대상 데이터']},
        {name: 'subjectPublicKeyInfo', label: 'X.509의 subjectPublicKeyInfo', definition: '인증서를 받은 주체의 공개키와 그 키 형식을 나타내는 알고리즘 정보입니다. 예를 들어 서버 인증서에서는 서버 이름과 연결된 서버 공개키를 여기에서 얻습니다.', aliases: ['SPKI', '주체 공개키 정보']},
        {name: 'signatureAlgorithm', label: 'X.509의 signatureAlgorithm', definition: '발급자가 인증서 본문에 서명할 때 사용한 알고리즘을 나타내는 필드입니다. 예를 들어 검증자가 어떤 알고리즘으로 발급 서명을 검사해야 할지 결정하는 데 사용합니다.', aliases: ['인증서 서명 알고리즘']},
        {name: 'signatureValue', label: 'X.509의 signatureValue', definition: 'CA가 발급자 개인키로 인증서 본문에 만든 실제 서명값입니다. 인증서 검증에 사용하는 키는 발급 CA 공개키이고, 인증서가 보증하는 키는 주체 공개키입니다.', aliases: ['인증서 서명값', 'CA 서명값']}
      ]
    },
    {
      page: 17, end: 18,
      title: '인증서의 날짜, 폐기 상태와 접속 이름',
      terms: [
        {name: '만료', label: '인증서 만료', definition: '인증서에 기록된 유효기간의 끝을 지난 상태입니다. 서명에 이상이 없어도 현재 시각이 기간 밖이면 인증서의 기간 검사를 통과할 수 없습니다.', aliases: ['expiration', '유효기간', 'notAfter', 'notBefore']},
        {name: '폐기', label: '인증서 폐기', definition: '개인키 유출 등으로 발급기관이 유효기간이 남은 인증서의 신뢰를 철회하는 조치입니다. 인증서에는 날짜가 그대로 있어도 폐기 목록이나 상태 응답으로 철회를 확인할 수 있습니다.', aliases: ['revocation', '인증서 폐지', '인증서 해지']},
        {name: '인증서 폐기 목록', definition: '발급자가 서명해 주기적으로 배포하는 폐기 인증서 목록입니다. 검증자는 목록의 최신성, 발급자 서명과 적용 범위를 확인하고 다른 인증서 검사도 별도로 합니다.', aliases: ['CRL', 'Certificate Revocation List']},
        {name: 'OCSP', definition: '특정 인증서의 폐기 상태를 상태 응답 서버에 조회하는 프로토콜입니다. 응답에 대한 서명과 유효 시각을 검사하고 조회 실패 처리는 검증 정책을 따릅니다.', aliases: ['Online Certificate Status Protocol', '인증서 상태 조회']},
        {name: '서버 이름 검사', label: '서버 인증서의 이름 검사', definition: '접속하려는 이름이 인증서가 보증하는 이름에 포함되는지를 확인합니다. 서명이 유효하고 기간이 남아도 알려진 이름이 shop.example뿐이면 checkout.example의 이름 검사를 충족하지 못합니다.', aliases: ['호스트명 검증', 'hostname validation', 'SAN']}
      ]
    },
    {
      page: 19, end: 24,
      title: '전자서명의 생성, 검증, 보장 범위',
      terms: [
        {name: '전자서명과 디지털 서명', definition: '전자서명은 문서와 서명자의 연결을 표현하는 전자적 정보입니다. 공개키 암호에 기반한 디지털 서명은 서명자가 개인키로 서명값을 만들고 검증자가 해당 공개키로 확인하는 구현 방식입니다.', aliases: ['전자 서명', 'electronic signature', 'digital signature']},
        {name: '서명 검증', label: '전자서명 검증', definition: '검증 알고리즘에 원문, 서명값, 신뢰할 수 있는 송신자의 공개키를 입력합니다. 내용이 바뀌거나 다른 사람의 서명을 그 공개키로 검사하면 검증에 실패합니다.', aliases: ['Verify', 'signature verification']},
        {name: '서명 대상 데이터', definition: '서명 알고리즘에 실제로 입력한 문서 데이터나 정해진 표현입니다. 검증 프로그램은 형식과 알고리즘에 맞춰 같은 데이터를 재현하고, 사용자가 보는 내용이 서명 대상과 일치하는지 확인합니다.', aliases: ['signed data', '서명된 데이터']},
        {name: '서명자와 공개키의 연결', definition: '서명은 해당 공개키에 대응하는 개인키가 사용됐음을 검증하는 근거입니다. 그 키가 실제 주체의 것인지는 인증서로 확인하며, 개인키 유출 시에는 폐기 상태와 서명 시점을 함께 살핍니다.', aliases: ['서명자 인증', '키 소유자', '키 유출']},
        {name: '서명과 문서 무결성', definition: '서명값은 서명한 데이터와 결합되어 있어 값 하나를 바꾼 새 문서에서는 기존 서명의 검증에 실패합니다. 같은 서명된 요청이 반복된 경우에는 거래 식별자나 시각을 별도로 확인합니다.', aliases: ['변경 탐지', '서명 재사용', '재전송']},
        {name: '부인 방지의 근거', definition: '유효한 서명은 서명 사실을 확인하는 증거가 될 수 있습니다. 개인키 보관, 위임, 서명 시각, 상대방의 승인과 관련 거래 기록도 분쟁에서 함께 검토합니다.', aliases: ['non-repudiation', '부인방지']},
        {name: 'DSS', definition: '공개키 기반 전자서명에 관한 표준입니다. 서명 알고리즘에 따른 기술적 검증 결과와 거래 당사자의 동의 여부는 근거를 각각 확인합니다.', aliases: ['Digital Signature Standard', '전자서명 표준']}
      ]
    },
    {
      page: 25, end: 27,
      title: '전자봉투에서 보호하는 본문과 세션키',
      terms: [
        {name: '전자봉투', definition: '본문을 대칭키로 암호화하고 그 키를 수신자에게 공개키 방식으로 전달하는 구조입니다. 본문 암호문과 보호된 대칭키가 함께 전송됩니다.', aliases: ['전자 봉투', 'digital envelope', '하이브리드 암호화']},
        {name: '콘텐츠 암호화 키', label: '전자봉투의 콘텐츠 암호화 키', definition: '실제 파일이나 메시지의 암호화와 복호화에 쓰는 대칭 세션키입니다. 전자봉투에서는 수신자 공개키를 이용해 이 키를 안전하게 전달할 수 있습니다.', aliases: ['CEK', '대칭 세션키', 'content encryption key']},
        {name: '전자봉투의 수신 순서', definition: '수신자는 자신의 개인키로 콘텐츠 키를 얻은 뒤 그 대칭키로 본문을 복호화합니다. 수신자의 개인키와 콘텐츠 키가 쓰이는 단계를 따로 기억합니다.', aliases: ['봉투 복호화', '세션키 복구']},
        {name: '전자봉투와 선택적 서명', definition: '발신자 확인이 필요하면 송신자는 자기 개인키로 원문에 서명한 뒤 원문과 서명값을 전자봉투로 보호할 수 있습니다. 수신자는 내용을 복호화한 뒤 신뢰하는 송신자 공개키로 서명을 검증합니다.', aliases: ['서명과 봉투', '발신자 검증']}
      ]
    },
    {
      page: 28, end: 29,
      title: 'SET의 참여자와 구매·지불 정보 분리',
      terms: [
        {name: 'SET', definition: '카드 소지자, 상점, 지불 게이트웨이 등이 참여하는 역사적 전자 카드결제 설계입니다. 구매와 지불 정보를 나눠 전달하면서 같은 거래임을 확인할 수 있도록 설계했습니다.', aliases: ['Secure Electronic Transaction', '전자결제 프로토콜']},
        {name: '카드 소지자와 상점', label: 'SET의 카드 소지자와 상점', definition: '고객은 주문을 제출하고 개인키로 서명합니다. 상점은 구매 정보를 받아 주문을 처리하며, 지불 정보는 게이트웨이가 열 수 있도록 보호된 형태로 전달합니다.', aliases: ['SET 사용자', 'SET 상점', 'merchant', 'cardholder']},
        {name: '지불 게이트웨이', label: 'SET의 지불 게이트웨이', definition: '상점과 카드 결제망 사이의 처리를 담당합니다. 보호된 지불 정보를 열어 확인하고 은행·카드사의 승인 또는 지불 절차와 연결합니다.', aliases: ['payment gateway', '결제 게이트웨이']},
        {name: '카드 회사, 은행, 인증기관', label: 'SET의 카드 회사, 은행, 인증기관', definition: '카드 회사는 카드 발급과 고객 인증을 지원하며 은행은 상점 계좌와 결제 처리를 지원합니다. CA는 참여자 인증서에 서명해 그들의 신원과 공개키를 연결합니다.', aliases: ['SET 결제 참여자', '발급사', 'CA']},
        {name: '구매 정보와 지불 정보', label: 'SET의 구매 정보와 지불 정보', definition: 'SET에서 구매 정보(OI)는 주문 품목이나 수량처럼 상점이 처리할 정보입니다. 지불 정보(PI)는 결제에 필요한 민감 데이터이며 지불 게이트웨이만 읽을 수 있도록 보호해 전달합니다.', aliases: ['OI', 'PI', 'Order Information', 'Payment Information', 'OI와 PI', 'SET 구매 정보와 지불 정보', 'SET 결제 정보 분리']}
      ]
    },
    {
      page: 30, end: 33,
      title: 'SET 이중서명의 생성과 양쪽의 확인 단계',
      terms: [
        {name: '이중서명', label: 'SET 이중서명', definition: 'SET에서 고객은 구매 정보와 지불 정보를 각각 해시한 뒤, 두 해시를 정해진 순서로 결합해 다시 해시하고 그 값에 개인키로 서명합니다. 두 정보가 같은 거래에 속하는지 상점과 게이트웨이가 고객 공개키로 확인합니다.', aliases: ['이중 서명', 'dual signature', 'OI 해시', 'PI 해시', 'SET dual signature', '구매와 지불 정보 연결']},
        {name: '지불 정보의 보호', label: 'SET의 지불 정보 보호', definition: '고객은 지불 정보를 새 대칭키로 암호화하고, 그 대칭키는 지불 게이트웨이의 공개키로 보호합니다. 게이트웨이의 개인키가 대칭키를 복구하는 데 필요합니다.', aliases: ['PI 암호화', '게이트웨이 공개키']},
        {name: '상점의 이중서명 검증', label: 'SET 상점의 이중서명 검증', definition: '상점은 받은 구매 정보의 해시를 구하고 고객이 보낸 지불 정보 해시와 결합해 같은 요약값을 재현합니다. 고객의 공개키로 이 요약에 대한 서명을 검증합니다.', aliases: ['SET 상점 검증', '구매 정보 확인']},
        {name: '상점에서 게이트웨이로 전달', label: 'SET의 상점에서 게이트웨이로 전달', definition: '상점은 보호된 지불 정보와 세션키, 이중서명, 구매 정보 해시 등 게이트웨이가 검증에 사용할 데이터를 넘깁니다. 게이트웨이는 구매 정보 원문 없이도 이중서명을 검사할 수 있습니다.', aliases: ['SET 데이터 전달', '구매 정보 다이제스트']},
        {name: '게이트웨이의 이중서명 검증', label: 'SET 게이트웨이의 이중서명 검증', definition: '게이트웨이는 자기 개인키로 대칭키를 복구하고 지불 정보를 읽습니다. 지불 정보를 직접 해시해 구매 정보 해시와 결합한 뒤 고객 공개키로 서명을 검증합니다.', aliases: ['SET 게이트웨이 검증', '지불 정보 확인']}
      ]
    },
    {
      page: 34, end: 36,
      title: '간편결제, EMV 토큰, 카드 데이터 보호',
      terms: [
        {name: '간편결제', definition: '결제수단을 등록해 주문할 때 번호를 반복 입력하는 과정을 줄이는 서비스입니다. 기기 결합, 거래 승인, 위험 분석, 토큰화를 조합해 계정과 결제정보를 보호할 수 있습니다.', aliases: ['간편 결제', '기기 결합', '거래 승인']},
        {name: '패스키', definition: '서비스 도메인에 묶인 공개키 자격증명을 사용해 로그인하는 방식입니다. 가짜 사이트가 다른 서비스의 자격증명을 그대로 받기 어렵게 하며 로그인 뒤의 세션과 거래도 별도로 보호합니다.', aliases: ['passkey', '피싱저항 인증', '피싱 저항 인증']},
        {name: 'PAN', label: '카드 기본계좌번호(PAN)', definition: '카드 기본계좌번호를 뜻합니다. 결제 토큰은 시스템 곳곳에 PAN을 노출해야 하는 범위를 줄이는 대체값입니다.', aliases: ['Primary Account Number', '기본계좌번호', '카드 번호']},
        {name: 'EMV 결제 토큰화', definition: 'PAN 대신 특정 기기, 상점이나 용도에서 쓸 수 있는 대체값을 전달하는 방식입니다. 토큰 발급 및 폐기와 함께 전송 채널의 TLS 보호, 결제 승인을 각각 적용합니다.', aliases: ['payment tokenization', '결제 토큰', '토큰화', 'EMV']},
        {name: 'PCI DSS', definition: '카드회원 데이터를 저장·처리·전송하는 환경의 보안 요구사항입니다. 강의는 v4.0.1을 제시하며 실제 데이터 흐름을 기준으로 적용 대상을 확인하고, 외부 업체를 쓰는 경우에도 자신의 책임 범위를 살핍니다.', aliases: ['Payment Card Industry Data Security Standard', '카드 데이터 보안 표준', 'PCI DSS v4.0.1']}
      ]
    },
    {
      page: 37,
      title: '전자적 지급수단과 운영 위험',
      terms: [
        {name: '전자화폐와 선불수단', definition: '전자적 가치로 지급하는 수단입니다. 미리 충전하는지, 누가 발행하는지, 발행자와 이용자의 권리는 무엇인지를 구분해 보면 카드 결제나 가상자산과의 차이를 이해할 수 있습니다.', aliases: ['전자화폐', '선불 지급수단', '전자적 가치']},
        {name: '전자적 가치의 보안', definition: '잔액의 무단 변경, 같은 가치의 이중 사용, 계정 탈취, 분실 후 복구는 구별되는 위험입니다. 각 위험에 맞춰 잔액 검증, 거래 처리, 계정 보호와 복구 절차를 살핍니다.', aliases: ['잔액 무결성', '이중 사용', '분실 복구']}
      ]
    },
    {
      page: 38, end: 39,
      title: '접촉식·비접촉식 카드와 가입자 보안 모듈',
      terms: [
        {name: '접촉식 스마트카드', definition: '카드와 리더기의 단자가 물리적으로 닿아 칩과 통신하는 방식입니다. 인증이나 서명 기능에 사용할 수 있으며 반복 사용으로 접점이 마모될 수 있습니다.', aliases: ['접촉식 카드', 'contact smart card', 'IC 칩']},
        {name: '비접촉식 스마트카드', definition: '칩과 연결된 안테나를 통해 리더기와 무선으로 통신합니다. 수동 카드에서는 리더기의 전파로 전력을 얻을 수 있어 교통이나 유통의 빠른 인식에 사용합니다.', aliases: ['비접촉식 카드', 'contactless smart card', 'RF']},
        {name: '콤비 카드', definition: '접촉식과 비접촉식 인터페이스를 함께 제공하는 카드입니다. 두 방식이 자원을 공유하는 만큼 카드 내부 애플리케이션과 키를 적절히 격리합니다.', aliases: ['combi card', '이중 인터페이스', 'dual interface']},
        {name: 'SIM·USIM', definition: '이동통신망에서 가입자를 인증하는 보안 모듈입니다. 물리 카드 또는 기기에 내장된 형태로 제공되며 비밀키 관리와 분실·재발급 통제가 필요합니다.', aliases: ['SIM', 'USIM', '가입자 인증', '가입자 식별 모듈']}
      ]
    },
    {
      page: 40, end: 42,
      title: '스마트카드의 정적 데이터 인증과 동적 데이터 인증',
      terms: [
        {name: '정적 데이터 인증', label: '정적 데이터 인증(SDA)', definition: '발급자가 미리 서명해 둔 카드의 응용 데이터를 검증하는 방식입니다. 검증 대상은 저장된 데이터의 무결성이며, 그 순간 카드에 개인키가 있는지는 새 도전값을 사용하는 동적 절차에서 확인합니다.', aliases: ['SDA', 'Static Data Authentication']},
        {name: 'SDA의 발급과 리더기 검증', definition: '발급자는 자기 개인키로 정적 데이터에 서명하고 발급자 공개키 인증서를 카드에서 사용할 수 있게 합니다. 리더기는 이미 신뢰하는 CA 공개키로 발급자 인증서를 검증한 뒤 발급자 공개키로 정적 데이터 서명을 확인합니다.', aliases: ['발급자 공개키', '정적 서명', '카드 리더기']},
        {name: '동적 데이터 인증', label: '동적 데이터 인증(DDA)', definition: '단말이 새 도전값을 보내면 카드가 자기 개인키로 응답에 서명하고 단말은 카드 공개키를 확인해 검증합니다. 42쪽 아래 도식은 정적 인증 예시이고, 동적 절차는 본문에 설명된 새 도전값과 카드 서명으로 기억합니다.', aliases: ['DDA', 'Dynamic Data Authentication']},
        {name: '도전값', label: '스마트카드 동적 인증의 도전값', definition: '이번 인증에만 사용할 새 값입니다. 카드가 이 값을 포함해 서명하게 하면 과거 거래에서 받은 서명을 그대로 내밀었을 때 이번 도전값과의 불일치를 확인할 수 있습니다.', aliases: ['challenge', '도전 응답', 'challenge-response']}
      ]
    },
    {
      page: 43, end: 44,
      title: '비트코인과 지갑의 공개 주소 및 개인키',
      terms: [
        {name: '비트코인', definition: '공개키 서명으로 거래를 승인하고 작업증명과 합의 규칙을 사용해 분산 원장을 유지하는 거래 시스템입니다. 시장 가격과 법정통화 지위, 법률상 전자화폐 분류는 각각 다른 기준으로 봅니다.', aliases: ['Bitcoin', 'BTC', '가상 화폐', '가상자산']},
        {name: '지갑', label: '비트코인 지갑', definition: '거래에 필요한 키와 관련 정보를 관리하는 소프트웨어나 장치입니다. 자산의 지출 가능 상태는 원장의 유효한 거래 기록에서 확인합니다.', aliases: ['wallet', '비트코인 지갑']},
        {name: '공개 주소', label: '비트코인의 공개 주소', definition: '상대에게 알려줘 거래 출력의 수신 대상을 지정할 수 있게 하는 값입니다. 거래를 지출하는 능력은 주소에 대응하는 지출 조건을 충족해야 얻습니다.', aliases: ['public address', '수신 주소']},
        {name: '지갑 개인키', definition: '지출 승인에 필요한 서명을 만드는 비밀값입니다. 개인키가 유출되면 그 키를 가진 제삼자도 유효한 서명을 만들 수 있으므로 보관과 사용 환경을 보호해야 합니다.', aliases: ['private key', '비밀키', '지출 서명']},
        {name: '시드와 복구 구문', label: '지갑의 시드와 복구 구문', definition: '서로 관련된 지갑 키를 다시 생성하는 근거가 될 수 있는 비밀값입니다. 안전하게 보관하고 복구 방법을 확인해 유출 또는 분실에 따른 위험을 줄입니다.', aliases: ['seed', 'seed phrase', '니모닉', 'mnemonic']}
      ]
    },
    {
      page: 45, end: 47,
      title: '블록 헤더, 해시 연결과 작업증명',
      terms: [
        {name: '블록체인', definition: '블록이 앞 블록의 헤더 해시를 참조하며 이어지는 원장 구조입니다. 앞 블록의 거래가 바뀌면 헤더 해시가 바뀌므로 다음 블록에 저장된 이전 해시와의 불일치를 검출할 수 있습니다.', aliases: ['blockchain', '블록 연결', '이전 블록 참조']},
        {name: '블록 헤더', label: '비트코인 블록 헤더', definition: '비트코인에서는 버전, 이전 블록 해시, 머클 루트, 타임스탬프, 압축된 목표값 bits, nonce의 여섯 항목을 담습니다. 거래 본문은 블록에 포함되고 그 요약이 헤더의 머클 루트에 반영됩니다.', aliases: ['block header', 'previousblockhash', 'bits', 'nonce', 'timestamp']},
        {name: '머클 루트', definition: '블록에 들어 있는 거래의 해시를 트리 형태로 결합해 얻는 최상단 요약값입니다. 거래가 변경되면 이 루트의 검증 결과가 달라질 수 있습니다.', aliases: ['Merkle root', 'merklehash', '머클 해시']},
        {name: '블록 해시', label: '비트코인 블록 해시', definition: '비트코인에서 블록 헤더를 SHA-256으로 두 번 처리한 256비트 값입니다. 블록을 식별하고 후속 블록의 이전 블록 해시 필드에 연결하는 데 사용합니다.', aliases: ['block hash', 'double SHA-256', '블록해시']},
        {name: '작업증명', label: '비트코인의 작업증명(PoW)', definition: '채굴자는 블록 헤더의 해시가 지정된 수치 기준을 충족하는 블록 후보를 찾습니다. 검증 노드는 그 해시 조건과 함께 블록의 거래 서명과 합의 규칙도 따로 확인합니다.', aliases: ['PoW', 'Proof of Work', '채굴', '목표값']},
        {name: '채굴 풀', definition: '여러 채굴자가 작업에 참여하고 풀 운영 방식에 따라 보상을 나누는 형태입니다. 풀 내부의 기여도에 따른 분배와 비트코인 네트워크가 인정하는 블록 보상은 서로 다른 절차입니다.', aliases: ['mining pool', '풀 기여도', '채굴 보상']}
      ]
    },
    {
      page: 48, end: 49,
      title: '거래 전파, 블록 포함, 확인 수',
      terms: [
        {name: '거래 입력과 출력', label: '비트코인 거래의 입력과 출력', definition: '입력은 소비하려는 앞 거래의 출력을 참조하고, 새 출력은 수신 대상과 금액 등의 지출 조건을 설정합니다. 지갑은 필요한 서명을 붙여 거래를 네트워크에 전파합니다.', aliases: ['transaction input', 'transaction output', 'UTXO', '미사용 거래 출력']},
        {name: '거래 전파와 검증', label: '비트코인 거래 전파와 검증', definition: '노드는 전파받은 거래의 서명과 지출 조건 등을 검사합니다. 채굴자가 이를 블록에 포함하기 전에는 전파된 거래가 아직 미확인 상태일 수 있습니다.', aliases: ['미확인 거래', 'unconfirmed transaction', '거래 서명']},
        {name: '확인 수', label: '비트코인 거래의 확인 수', definition: '거래가 포함된 블록부터 후속 블록이 얼마나 이어졌는지 나타냅니다. 일반적인 계산에서 포함된 직후는 1회이며 바로 다음 블록이 붙으면 2회입니다.', aliases: ['confirmations', '블록 확인']},
        {name: '확률적 확정성', label: '비트코인의 확률적 확정성', definition: '통상 후속 블록이 쌓일수록 거래가 들어 있는 블록이 재구성으로 제외될 가능성이 작아집니다. 서비스를 운영할 때는 거래 위험을 고려해 필요한 확인 수를 정합니다.', aliases: ['probabilistic finality', '거래 확정']}
      ]
    },
    {
      page: 50, end: 51,
      title: '원장과 지갑의 보안 책임',
      terms: [
        {name: '원장 재구성', label: '비트코인 원장 재구성', definition: '합의 규칙에 따라 노드가 이전에 받아들인 블록 뒤쪽 일부를 다른 유효한 체인으로 교체하는 일입니다. 우세한 채굴 자원이 생기면 최근 거래에 대한 재구성과 이중지불 위험이 커질 수 있습니다.', aliases: ['chain reorganization', 'reorg', '체인 재편']},
        {name: '이중지불', definition: '같은 지출 가능 자산을 서로 충돌하는 거래에 사용하려는 문제입니다. 노드의 거래와 체인 검증 및 서비스의 확인 수 정책으로 이 위험을 관리합니다.', aliases: ['double spending', '이중 지불']},
        {name: '지갑의 신뢰 경계', definition: '지갑, 이용 단말, 거래소는 블록체인 원장 바깥의 시스템입니다. 정상적으로 원장이 검증되더라도 개인키가 유출되거나 단말이 잘못된 주소를 보여주면 자산을 잃을 수 있습니다.', aliases: ['지갑 보안', '거래소 보안', '개인키 탈취']},
        {name: '분리된 서명 장치', label: '지갑의 분리된 서명 장치', definition: '지갑 개인키를 일반 네트워크 단말과 분리해 서명 장치에 보관하는 방식입니다. 장치가 격리되어 있어도 서명 전에 화면에 표시된 수신 주소와 금액이 맞는지 확인해야 합니다.', aliases: ['하드웨어 지갑', '오프라인 지갑', '콜드 월렛']},
        {name: '수탁과 직접 보관', label: '지갑 키의 수탁과 직접 보관', definition: '수탁형에서는 서비스가 키와 지출·복구 절차를 관리하고, 직접 보관에서는 사용자가 이를 맡습니다. 직접 보관할 때에는 복구 구문을 보호하는 책임도 사용자에게 있습니다.', aliases: ['custodial wallet', 'self-custody', '비수탁 지갑']}
      ]
    },
    {
      page: 52, end: 54,
      title: '터널링과 IPsec의 구성 요소',
      terms: [
        {name: '터널링', definition: '어떤 프로토콜의 트래픽을 다른 프로토콜 안에 넣어 네트워크를 건너 전달하는 방식입니다. 기밀성이나 상대 인증을 얻으려면 해당 보호 기능이 함께 적용되는지 확인합니다.', aliases: ['tunneling', '캡슐화', 'encapsulation']},
        {name: 'PPTP, L2TP, L2F', definition: '강의의 역사적 비교에 나오는 터널링 계열입니다. L2TP의 PPP 전달 자체에는 사용자 데이터 암호화가 없으므로 기밀성이 필요한 경우 IPsec 같은 통신 보호를 조합합니다.', aliases: ['PPTP', 'L2TP', 'L2F', 'PPP', 'Layer 2 Tunneling Protocol']},
        {name: 'IPsec', definition: 'IP 계층에서 정책에 따라 패킷을 보호하는 프로토콜 집합입니다. 보호에 쓰는 AH·ESP와 키 및 보안 설정을 마련하는 IKE의 역할을 확인합니다.', aliases: ['IP Security', 'IP 보안', 'IPsec VPN']},
        {name: 'AH', label: 'IPsec의 AH', definition: '패킷 데이터의 무결성과 출처 인증을 확인하는 IPsec 기능입니다. 기밀성이 필요하면 암호화를 제공하는 설정을 추가로 선택합니다.', aliases: ['Authentication Header', '인증 헤더']},
        {name: 'ESP', label: 'IPsec의 ESP', definition: '설정에 따라 IPsec에서 패킷 데이터의 기밀성과 무결성·인증을 제공하는 기능입니다. 암호화를 하도록 설정한 ESP로 보호된 범위의 내용을 숨길 수 있습니다.', aliases: ['Encapsulating Security Payload', '캡슐화 보안 페이로드']},
        {name: 'IKE', label: 'IPsec의 IKE', definition: 'IPsec 접속 상대를 인증하고 사용할 키와 보안 설정을 협상하는 프로토콜입니다. 연결에서 합의한 설정은 보안 연관으로 관리합니다.', aliases: ['Internet Key Exchange', 'SA', 'Security Association', '보안 연관']}
      ]
    },
    {
      page: 55, end: 56,
      title: 'TLS 1.3 연결과 응용 데이터 보호',
      terms: [
        {name: 'TLS 1.3', definition: '통신 상대를 인증하고 연결을 지나가는 데이터의 기밀성과 무결성을 보호하는 프로토콜입니다. 일반 웹 연결에서는 서버 인증을 검증하고, 필요한 경우 클라이언트 인증도 구성합니다.', aliases: ['Transport Layer Security', 'TLS', 'HTTPS']},
        {name: 'TLS 핸드셰이크', definition: '클라이언트와 서버가 버전과 알고리즘 후보, 키 공유 정보를 교환하고 보호에 필요한 키를 설정합니다. 인증서 기반 서버 인증에서는 경로와 서비스 이름을 확인한 뒤 서버 서명을 검증합니다.', aliases: ['handshake', '키 공유', '서버 인증서 검증']},
        {name: 'Finished 메시지', label: 'TLS의 Finished 메시지', definition: '도출된 값으로 핸드셰이크 기록을 인증해 앞서 교환한 메시지가 변경되지 않았는지 확인합니다. 이후 상대와 합의한 통신용 키로 응용 데이터 보호를 이어갑니다.', aliases: ['TLS Finished', '핸드셰이크 무결성']},
        {name: '트래픽 키와 AEAD', label: 'TLS의 트래픽 키와 AEAD', definition: '키 설정 결과에서 대칭 트래픽 키를 도출하고 응용 레코드를 암호화하며 인증 태그를 생성합니다. 수신자는 이 태그로 레코드가 유효한지 확인합니다.', aliases: ['traffic key', 'AEAD', '인증 암호화']}
      ]
    },
    {
      page: 57,
      title: 'TLS의 보호 범위와 0-RTT',
      terms: [
        {name: 'TLS 보호 구간', definition: '설정한 TLS 연결의 두 끝 사이에 성립하는 보호 범위입니다. 프록시가 연결을 종료하면 프록시와 원본 서버 사이의 새 연결은 별도로 확인해야 합니다.', aliases: ['TLS termination', 'TLS 종료', 'TLS 프록시']},
        {name: '인증서로 확인할 수 있는 신뢰', label: 'TLS 인증서로 확인할 수 있는 신뢰', definition: '검증된 인증서는 특정 이름과 공개키가 연결된다는 근거입니다. 상품의 신뢰도, 계정 탈취, 단말 보안, 서버에 저장된 결제 데이터는 각각 다른 검증과 보호가 필요합니다.', aliases: ['도메인 검증', '서버 신원', '잔여 위험']},
        {name: '0-RTT', label: 'TLS 1.3의 0-RTT', definition: '이전 연결 정보로 세션을 재개하며 클라이언트가 초기에 데이터를 보내는 기능입니다. 같은 초기 데이터가 반복 전달될 수 있어 결제처럼 상태가 바뀌는 동작에는 적용 정책을 별도로 정합니다.', aliases: ['early data', '0 RTT', '세션 재개', '재전송 위험']}
      ]
    },
    {
      page: 58, end: 59,
      title: 'OpenPGP, S/MIME, PEM의 이메일 보호',
      terms: [
        {name: 'OpenPGP', definition: '새 대칭 세션키로 메시지를 암호화하고 수신자 공개키를 이용해 그 세션키를 보호하는 메시지 형식입니다. 수신자는 자기 개인키로 세션키를 복구하며, 서명은 송신자의 공개키로 검증합니다.', aliases: ['PGP', 'Pretty Good Privacy', '전자 우편 암호화']},
        {name: '초기 PGP의 IDEA와 RSA', definition: '역사적 조합에서 IDEA는 본문을 처리하는 대칭 암호의 예이고 RSA에는 공개키를 이용한 키 보호 등의 역할이 있었습니다. 알고리즘 선택과 키 신뢰 방식은 실제 구현과 적용 정책에서 확인합니다.', aliases: ['PGP IDEA', 'PGP RSA', '대칭 세션키']},
        {name: 'S/MIME', definition: 'X.509 인증서와 CMS 형식을 이용해 이메일에 전자서명이나 암호화를 적용하는 방식입니다. 수신자는 송신자 공개키로 서명을 검증하고, 본문을 자신만 읽게 하는 암호화에는 수신자 키 쌍을 사용합니다.', aliases: ['Secure/Multipurpose Internet Mail Extensions', '메일 전자서명']},
        {name: 'CMS', label: 'S/MIME의 CMS 형식', definition: '전자서명한 데이터와 암호화한 데이터 등을 전달할 수 있게 구조를 정한 형식입니다. S/MIME은 CMS로 보호한 본문 데이터를 MIME 메시지에 담아 전달할 수 있습니다.', aliases: ['Cryptographic Message Syntax', 'MIME']},
        {name: 'PEM', definition: '강의에서 이메일의 기밀성과 인증을 보호하려 한 역사적 설계로 소개하는 프로토콜입니다.', aliases: ['Privacy-Enhanced Mail', 'Privacy Enhanced Mail']}
      ]
    },
    {
      page: 60,
      title: '거래 데이터의 신뢰 경계와 중복 처리',
      terms: [
        {name: '거래 데이터의 신뢰 경계', definition: '고객 기기, 상점, 결제사, 발급사가 각자 어떤 값을 받고 확인하는지 구분한 경계입니다. TLS는 연결, 토큰화는 카드번호 노출 범위, 인증은 계정이나 상대의 신원 확인을 맡습니다.', aliases: ['trust boundary', '전자결제 통제']},
        {name: '서버 측 거래 검증', definition: '서버가 신뢰하는 주문 정보와 실제 금액·수신처·결제 결과를 연결해 검사하는 일입니다. 클라이언트가 보낸 값과 서버가 기록한 주문이 일치해야 정상 결제로 처리할 수 있습니다.', aliases: ['금액 검증', '결제 승인 검증', '서버 검증']},
        {name: '거래 식별자', label: '결제 중복 처리를 막는 거래 식별자', definition: '같은 주문에 대한 재전송을 새 주문과 구별하는 값입니다. 서버는 이미 처리한 식별자의 요청에 저장된 처리 결과를 반환하는 등의 방식으로 중복 청구를 방지합니다.', aliases: ['transaction ID', '재전송', '중복 처리', '멱등성']}
      ]
    },
    {
      page: 61,
      title: '스테가노그래피와 디지털 워터마크',
      terms: [
        {name: '스테가노그래피', definition: '이미지나 음원처럼 겉으로 정상인 매체에 데이터를 숨겨 메시지가 있다는 사실을 알아보기 어렵게 하는 기술입니다. 숨긴 내용까지 읽을 수 없게 하려면 암호화를 함께 적용할 수 있습니다.', aliases: ['steganography', '정보 은닉']},
        {name: '워터마크', definition: '콘텐츠에 제작자, 권리 또는 배포 경로를 확인하는 표식을 삽입하는 기술입니다. 눈에 보이는 표식과 평상시 잘 보이지 않게 만든 표식이 있습니다.', aliases: ['디지털 워터마크', 'digital watermark', '전자 워터마크']},
        {name: '워터마크 내구성과 검출', definition: '저장 형식 변경이나 편집 후에도 표식이 남는지, 표식을 신뢰할 수 있게 찾거나 검증할 수 있는지를 확인합니다. 무단 복제 방지는 접근 통제 등 별도 보호와 함께 고려합니다.', aliases: ['워터마크 검출', '내구성', '위조 가능성']}
      ]
    }
  ]
};

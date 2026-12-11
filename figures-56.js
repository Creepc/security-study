window.STUDY_FIGURES = {
  ...(window.STUDY_FIGURES || {}),
  '5-0': [
    {
      src: './figures/ch05-p05-memory.png',
      alt: '상위 주소부터 환경변수와 인자, 스택, 힙, BSS, 초기화 데이터, 코드가 배치된 메모리 예시. 스택과 힙의 확장 방향이 화살표로 표시되어 있다.',
      caption: '그림 5-2. 스택·힙·데이터·코드 영역이 담는 정보',
      page: 5
    }
  ],
  '5-1': [
    {
      src: './figures/ch05-p23-buffer-boundary.png',
      alt: '10바이트 배열에 9바이트 본문과 NUL은 들어가며, 10바이트 본문을 채우면 NUL이 버퍼 밖에 놓인다.',
      caption: '본문과 NUL을 함께 셌을 때의 정상 저장과 경계 초과',
      page: 23
    }
  ],
  '5-2': [
    {
      src: './figures/ch05-p32-memory-protection.png',
      alt: '입력 확인, 안전한 복사, 메모리 사용, 실행 단계에 따른 보호 조치와 ASLR, 경계값 테스트, AddressSanitizer의 역할.',
      caption: '예방, 스택 손상 검사, 주소 무작위화, 실행 제한을 적용하는 단계',
      page: 32
    }
  ],
  '5-3': [
    {
      src: './figures/ch05-p38-format-separation.png',
      alt: '외부 문자열을 출력 형식으로 전달하는 구조와 출력을 고정 형식으로 지정하고 외부 문자열을 데이터 인자로 넘기는 구조의 비교.',
      caption: '외부 입력과 형식 문자열을 분리하는 방법',
      page: 38
    }
  ],
  '5-4': [
    {
      src: './figures/ch05-p40-trust-boundary.png',
      alt: '사용자가 바꿀 수 있는 클라이언트의 표시 값이 검증 경계를 지나며, 서버에서는 규칙과 권한, 기존 기록을 확인한다.',
      caption: '클라이언트의 표시 값과 서버가 확정하는 기록 사이의 검증 경계',
      page: 40
    }
  ],
  '5-5': [
    {
      src: './figures/ch05-p12-function-call-stack.png',
      alt: '32비트 함수 호출 전후의 스택 예시. 정수 인자, 함수의 복귀 주소, 저장된 프레임 포인터 값이 차례로 표시되어 있다.',
      caption: '그림 5-6·5-7. 인자와 복귀 위치, 프레임 정보가 저장되는 예',
      page: 12
    }
  ],
  '6-0': [
    {
      src: './figures/ch06-p06-malware-types.png',
      alt: '숙주 파일에 붙는 바이러스, 독립적으로 복제하는 웜, 정상 프로그램처럼 위장하는 트로이목마, 사용자가 원치 않는 PUP와 PUA를 비교한 표.',
      caption: '바이러스·웜·트로이목마·PUP의 특징을 비교한 표',
      page: 6
    }
  ],
  '6-1': [
    {
      src: './figures/ch06-p08-propagation-and-function.png',
      alt: '왼쪽은 전파와 위장 방식이고 오른쪽은 랜섬웨어, 정보 탈취, 백도어 등 수행 기능과 피해다. 화살표가 한 프로그램에서 성립할 수 있는 조합을 보여준다.',
      caption: '전파·위장 방식과 수행 기능을 각각 분류하는 예',
      page: 8
    },
    {
      src: './figures/ch06-p24-ransomware-defenses.png',
      alt: '랜섬웨어 피해가 정보 유출이나 파일 암호화로 이어지는 개념도 아래에 출처 확인, 최소 권한, 이상 행동 탐지, 격리와 분리 백업이 표시되어 있다.',
      caption: '랜섬웨어 사고의 흐름과 단계별로 위험을 줄이는 조치',
      page: 24
    }
  ],
  '6-2': [
    {
      src: './figures/ch06-p35-process-evidence.png',
      alt: '이름이 같은 두 가상 프로세스를 파일 경로, 게시자 서명, 실행 맥락, 자동 실행과 연결 흔적으로 비교한 표.',
      caption: '이름이 같은 프로세스라도 조사 근거를 종합하는 이유',
      page: 35
    },
    {
      src: './figures/ch06-p09-infection-signs.png',
      alt: '악성 코드 감염 의심 징후를 시스템, 네트워크, 하드디스크, 파일과 화면 등에서 관찰되는 변화로 나눈 표.',
      caption: '표 6-3. 증상이 없을 때도 있는 악성 프로그램 감염 징후',
      page: 9
    }
  ],
  '6-3': [
    {
      src: './figures/ch06-p39-incident-response.png',
      alt: '사용자가 네트워크를 격리하고 담당자에게 보고해 상황을 기록한 뒤 담당자가 증거 보존과 영향 범위 확인, 검증된 조치, 복구와 재감염 점검을 진행한다.',
      caption: '감염 의심 시 사용자와 담당자가 각각 수행하는 격리·복구 절차',
      page: 39
    }
  ]
};

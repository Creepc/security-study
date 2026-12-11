window.STUDY_FIGURES = {
  ...(window.STUDY_FIGURES || {}),
  '9-0': [
    { src: './figures/ch09-p17-firewall-rules.png', alt: '출발지와 목적지 주소 및 포트 조건에 따라 허용 또는 거부하는 두 방화벽 규칙', caption: '방화벽 룰셋의 예', page: 17 }
  ],
  '9-1': [
    { src: './figures/ch09-p27-ids-placement.png', alt: '인터넷, 라우터, 방화벽, 내부망과 DMZ 사이의 침입 탐지 시스템 설치 후보 다섯 곳', caption: '침입 탐지 시스템의 위치', page: 27 },
    { src: './figures/ch09-p32-ips-flow.png', alt: '침입 방지 시스템에서 무결성 검사와 공격 검사 필터를 거치는 트래픽', caption: '침입 방지 시스템의 동작 원리', page: 32 }
  ],
  '9-2': [
    { src: './figures/ch09-p37-vpn-connections.png', alt: 'VPN 클라이언트의 외부 접속과 두 사설 네트워크 사이를 연결하는 VPN 터널', caption: 'VPN 원격 접속과 지점 간 터널링', page: 37 },
    { src: './figures/ch09-p40-vlan-trunk.png', alt: '두 스위치의 VLAN 1과 VLAN 2가 트렁크 포트를 통해 각각 연결되는 구조', caption: '트렁크 포트를 이용한 스위치 간 VLAN 통신', page: 40 }
  ],
  '9-3': [
    { src: './figures/ch09-p12-sso-flow.png', alt: '클라이언트가 서비스에 접속을 요청하고 SSO 서버의 인증을 거쳐 여러 서버에 접속하는 흐름', caption: 'SSO에 의한 인증', page: 12 }
  ],
  '9-4': [
    { src: './figures/ch09-p41-nac-functions.png', alt: 'NAC의 접근 제어와 인증, 장치 무결성 확인 및 유해 트래픽 통제 기능을 정리한 표', caption: 'NAC의 주요 기능', page: 41 },
    { src: './figures/ch09-p46-nac-8021x.png', alt: '클라이언트와 RADIUS 서버 사이에서 802.1X 스위치가 비인증 포트를 차단하는 구조', caption: '802.1X 방식을 이용한 NAC 구현', page: 46 },
    { src: './figures/ch09-p47-nac-vlan.png', alt: '스위치가 접근 허용 VLAN과 접근 차단 VLAN을 분리한 구조', caption: 'VLAN 방식을 이용한 NAC 구현', page: 47 }
  ],
  '9-5': [
    { src: './figures/ch09-p57-drm-module.png', alt: '응용 프로그램과 저장 장치 사이에서 문서를 암호화하고 복호화할 때 접근 권한을 확인하는 DRM 모듈', caption: '문서 접근 시 DRM 모듈의 역할', page: 57 }
  ],
  '9-6': [
    { src: './figures/ch09-p35-physical-hardware.png', alt: '감시 카메라, 엑스레이 검사 장비와 검사 화면', caption: '감시 카메라와 엑스레이 검사 장비', page: 35 }
  ],
  '10-0': [
    { src: './figures/ch10-p05-iot-risk-table.png', alt: '멀티미디어 제품, 생활 가전, 네트워크 제품, 제어 제품, 센서 제품의 보안 위협과 발생 원인을 비교한 표', caption: 'IoT 유형별 주요 보안 위협', page: 5 }
  ],
  '10-1': [
    { src: './figures/ch10-p14-ai-ml-dl-relation.png', alt: '인공지능에 머신 러닝이 포함되고 머신 러닝에 딥 러닝이 포함되는 관계', caption: '인공지능, 머신 러닝, 딥 러닝의 관계', page: 14 },
    { src: './figures/ch10-p15-learning-types.png', alt: '머신 러닝을 지도 학습, 비지도 학습, 강화 학습으로 구분한 그림', caption: '머신 러닝 분류', page: 15 }
  ],
  '10-2': [
    { src: './figures/ch10-p19-ai-inference-error.png', alt: '학습한 인공지능이 변화된 입력을 받아 다른 대상을 출력하는 판단 오류 예시', caption: '인공지능의 판단 오류', page: 19 }
  ],
  '10-4': [
    { src: './figures/ch10-p28-naive-bayes-training.png', alt: '스팸 메일과 정상 메일의 훈련 문구 표 및 새 문구에 대한 나이브 베이즈 점수 계산', caption: '나이브 베이즈 분류기의 훈련 자료와 계산 예시', page: 28 }
  ],
  '10-5': [
    { src: './figures/ch10-p31-detection-metrics.png', alt: '가상 탐지 결과에서 TP, FN, FP, TN 수로 재현율 80퍼센트와 정밀도 약 47.1퍼센트 등을 계산한 예시', caption: '탐지 지표를 읽는 예', page: 31 }
  ],
  '10-6': [
    { src: './figures/ch10-p33-detection-features.png', alt: 'API 호출, 실행 로그, 시스템 자원 사용과 네트워크 정보의 분석 의미를 정리한 표', caption: '안드로이드 응용 프로그램의 행위 기반 분석에 사용되는 특징', page: 33 }
  ]
};

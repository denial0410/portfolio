[포트폴리오 과제] 2023100895 염경호

1. 기능 체크리스트
- 구조: header, nav, main, section, footer 시맨틱 태그 사용
        섹션 id - hero, about, skills, projects, contact / 모든 이미지에 alt 작성
- 파일 분리: css/style.css, js/script.js
- CSS: 메뉴, Skills 카드, Projects 카드, Contact를 flex로 배치
       색(파랑 포인트 + 남색), 글꼴(Pretendard), 여백을 변수(:root)로 통일
- 반응형: 768px 이하 - 햄버거 메뉴, 카드들을 세로 배치, About 사진/글 세로 배치
          400px 이하 - 버튼 세로 배치, 여백 조정 (375px 화면 가로 스크롤 없음)
- Header: 768px 이하 햄버거 메뉴 클릭으로 열기/닫기, 메뉴 클릭 시 해당 섹션으로 이동 후 자동 닫힘
- Skills: Front-end / Tools 탭 메뉴
- Projects: 카드 클릭 시 상세 모달 (X 버튼, 바깥 배경, Esc 키로 닫기)
- 이벤트: 모두 addEventListener 사용
- 애니메이션
  · 직접 - 스크롤하면 나타나기 (IntersectionObserver + .reveal / .show 클래스)
           Hero 아래 스크롤 안내 아이콘 (@keyframes), 탭 전환 fadeIn
  · 라이브러리 - AOS (Projects 카드 fade-up)

2. 사용한 라이브러리
- AOS 2.3.1  https://unpkg.com/aos@2.3.1/dist/aos.js
             https://unpkg.com/aos@2.3.1/dist/aos.css
- Pretendard 글꼴  https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css

3. 참고 사이트·이미지 출처
- MDN classList 문서  https://developer.mozilla.org/ko/docs/Web/API/Element/classList
- MDN IntersectionObserver 문서  https://developer.mozilla.org/ko/docs/Web/API/Intersection_Observer_API
- AOS 공식 문서  https://michalsnik.github.io/aos/
- Projects 이미지: 이번 학기 수업 실습 결과물을 직접 캡처 (프로필 카드, 쇼핑몰 메인, 회원가입 폼)

4. 배포 주소
https://denial0410.github.io/portfolio/

[AI 사용 서약]
본 과제의 코드, 디자인, 글은 생성형 AI(ChatGPT, Claude,
Gemini, Copilot 등)를 사용하지 않고 직접 작성했습니다.
참고한 자료는 아래 "참고 사이트"에 모두 적었으며,
제출한 코드에 대해 설명을 요청받으면 직접 설명할 수 있습니다.
 
학번: 2023100895
이름: 염경호
날짜: 2026. 12. 08

// =========================================
// 1. 햄버거 메뉴 열고 닫기 (768px 이하)
// =========================================
const header = document.querySelector('#header');
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('#nav');
const navLinks = document.querySelectorAll('.nav-list a');

function closeMenu() {
  nav.classList.remove('open');
  menuBtn.classList.remove('active');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', function () {
  // toggle은 클래스가 없으면 붙이고, 있으면 뗀다 (붙였으면 true)
  const isOpen = nav.classList.toggle('open');
  menuBtn.classList.toggle('active', isOpen);
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});

// 메뉴를 누르면 해당 섹션으로 이동하고 메뉴는 닫기
navLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});

// 스크롤을 내리면 헤더에 그림자 넣기
window.addEventListener('scroll', function () {
  header.classList.toggle('scrolled', window.scrollY > 10);
});


// =========================================
// 2. 탭 메뉴 (Skills 섹션)
// =========================================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    // 모든 버튼·패널에서 active 지우기
    tabBtns.forEach(function (b) {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    tabPanels.forEach(function (panel) {
      panel.classList.remove('active');
    });

    // 누른 버튼과, data-tab에 적힌 id의 패널만 active
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});


// =========================================
// 3. 모달 (Projects 카드 클릭 시 상세 보기)
// =========================================
const projects = {
  work1: {
    img: 'images/work1.png',
    tag: 'HTML · CSS',
    title: '자기소개 프로필 카드',
    desc: 'HTML과 CSS의 박스모델, display 속성을 배우면서 만든 자기소개 카드입니다. 이름, 상태 배지, 소개 글, 해시태그, 버튼을 하나의 카드 안에 정리했습니다.',
    points: [
      'padding·margin·border로 카드 안쪽 여백과 테두리 조절',
      'inline-block으로 "학생", "수업 중" 배지와 해시태그를 한 줄에 배치',
      'border-radius와 그림자로 부드러운 카드 모양 표현',
      '주요 버튼(포트폴리오)과 보조 버튼(연락하기)의 색을 다르게 구분'
    ]
  },
  work2: {
    img: 'images/work2.png',
    tag: 'HTML · CSS · Flex',
    title: '쇼핑몰 메인 페이지',
    desc: '건강기능식품 쇼핑몰의 메인 화면을 따라 만든 실습입니다. 쿠폰 배너, 추천 카테고리 아이콘, 인기상품 카드로 구성했습니다.',
    points: [
      '배너 2개와 카테고리 아이콘 6개를 flex로 가로 배치',
      '인기상품 카드에 순위 번호 배지를 position으로 겹쳐 표시',
      '원래 가격은 취소선, 할인율은 빨간색으로 강조',
      '상품명·설명·가격의 글자 크기와 색으로 정보 순서 표현'
    ]
  },
  work3: {
    img: 'images/work3.png',
    tag: 'HTML Form',
    title: '회원가입 폼',
    desc: 'HTML 폼 요소를 연습하기 위해 만든 회원가입 양식입니다. table로 항목 이름과 입력칸을 나란히 배치했습니다.',
    points: [
      '이름·아이디·이메일은 text/email, 비밀번호는 password 입력칸 사용',
      '취미는 여러 개 고를 수 있게 checkbox, 전공은 하나만 고르게 radio 사용',
      '전화번호 통신사는 select로 선택',
      '전송(submit)과 초기화(reset) 버튼 배치'
    ]
  }
};

const modal = document.querySelector('#modal');
const modalImg = document.querySelector('#modal-img');
const modalTag = document.querySelector('#modal-tag');
const modalTitle = document.querySelector('#modal-title');
const modalDesc = document.querySelector('#modal-desc');
const modalPoints = document.querySelector('#modal-points');
const projectBtns = document.querySelectorAll('.project-btn');
const closeBtns = document.querySelectorAll('[data-close]');

function openModal(key) {
  const data = projects[key];

  modalImg.src = data.img;
  modalImg.alt = data.title + ' 결과 화면';
  modalTag.textContent = data.tag;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.desc;

  // 특징 목록을 li로 만들어 넣기
  modalPoints.innerHTML = '';
  data.points.forEach(function (text) {
    const li = document.createElement('li');
    li.textContent = text;
    modalPoints.appendChild(li);
  });

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll'); // 모달 뒤 화면 스크롤 막기
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

projectBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    openModal(btn.dataset.project);
  });
});

// X 버튼, 바깥 어두운 배경을 누르면 닫기
closeBtns.forEach(function (btn) {
  btn.addEventListener('click', closeModal);
});

// Esc 키로 닫기
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});


// =========================================
// 4. 직접 만든 애니메이션: 스크롤하면 나타나기
//    IntersectionObserver로 요소가 화면에 들어오면 .show 추가
// =========================================
const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target); // 한 번 나타나면 더 이상 관찰 안 함
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(function (item) {
  observer.observe(item);
});


// =========================================
// 5. 라이브러리 애니메이션: AOS (Projects 카드)
// =========================================
if (window.AOS) {
  AOS.init({
    duration: 800,
    once: true
  });
}

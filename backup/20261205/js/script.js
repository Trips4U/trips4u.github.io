/* =========================================================
   Tabi Flow - script.js
   - 모바일 네비게이션 토글
   - 부드러운 스크롤 / 현재 섹션 표시
   - 스크롤 등장 효과
   - 도시·스타일 필터링, 일정 렌더링, 경비 계산
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 공통 유틸 ---------- */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const formatWon = (value) => Math.round(value).toLocaleString('ko-KR') + '원';

  /* ---------- 데모용 데이터 (예시 값) ---------- */
  const CITIES = {
    tokyo:    { name: '도쿄',     flight: 320000, hotel: 130000, food: 45000, transport: 12000 },
    osaka:    { name: '오사카',   flight: 290000, hotel: 100000, food: 40000, transport: 10000 },
    kyoto:    { name: '교토',     flight: 290000, hotel: 120000, food: 42000, transport: 10000 },
    hokkaido: { name: '홋카이도', flight: 380000, hotel: 110000, food: 42000, transport: 14000 }
  };

  const STYLES = {
    food:    { name: '미식',      foodMul: 1.3, extra: 0 },
    culture: { name: '문화/역사', foodMul: 1.0, extra: 0 },
    free:    { name: '자유/쇼핑', foodMul: 1.0, extra: 30000 }
  };

  const TAG_LABELS = { food: '미식', culture: '문화/역사', free: '자유/쇼핑' };

  /* 각 도시 10개 스팟, 스타일별로 5개씩 해당되도록 태그 구성 (cost: 1인 기준, 원) */
  const SPOTS = {
    tokyo: [
      { title: '츠키지 장외시장 아침 투어', area: '츠키지', desc: '신선한 해산물 꼬치와 계란말이로 여는 하루.', cost: 25000, tags: ['food'] },
      { title: '도쿄역 라멘 스트리트', area: '마루노우치', desc: '인기 라멘집이 모인 지하 거리, 대기 시간은 앱이 미리 안내합니다.', cost: 16000, tags: ['food'] },
      { title: '아사쿠사 센소지 & 나카미세 거리', area: '아사쿠사', desc: '도쿄에서 가장 오래된 사찰과 전통 길거리 간식.', cost: 18000, tags: ['food', 'culture'] },
      { title: '메이지 신궁 숲길 산책', area: '하라주쿠', desc: '도심 한가운데서 만나는 울창한 숲과 신사 참배.', cost: 5000, tags: ['culture'] },
      { title: '팀랩 플래닛 도쿄', area: '도요스', desc: '몰입형 디지털 아트 체험, 시간대 예약 연동.', cost: 38000, tags: ['culture', 'free'] },
      { title: '시부야 스카이 전망대', area: '시부야', desc: '노을 시간대 입장 슬롯을 추천받는 도심 전망 명소.', cost: 24000, tags: ['culture', 'free'] },
      { title: '시모키타자와 빈티지 숍 투어', area: '시모키타자와', desc: '개성 넘치는 중고 의류와 레코드 가게 골목.', cost: 40000, tags: ['free'] },
      { title: '하라주쿠·오모테산도 쇼핑', area: '오모테산도', desc: '편집숍과 브랜드 스토어를 한 동선으로 둘러봅니다.', cost: 60000, tags: ['free'] },
      { title: '아메요코 시장 먹거리 & 쇼핑', area: '우에노', desc: '활기찬 시장에서 즉석 간식과 기념품 쇼핑.', cost: 30000, tags: ['free', 'food'] },
      { title: '긴자 스시 런치 코스', area: '긴자', desc: '장인의 스시를 합리적인 런치 코스로 경험합니다.', cost: 90000, tags: ['food', 'culture'] }
    ],
    osaka: [
      { title: '도톤보리 타코야키 & 오코노미야키', area: '난바', desc: '오사카 소울푸드를 한 번에 맛보는 먹거리 코스.', cost: 22000, tags: ['food'] },
      { title: '구로몬 시장 해산물 아침', area: '닛폰바시', desc: '“오사카의 부엌”에서 즉석 해산물 시식.', cost: 30000, tags: ['food'] },
      { title: '신세카이 쿠시카츠 골목', area: '신세카이', desc: '레트로 거리에서 즐기는 바삭한 튀김 꼬치.', cost: 25000, tags: ['food', 'culture'] },
      { title: '오사카성 천수각', area: '오사카성 공원', desc: '성 전망과 역사 전시를 함께 보는 대표 명소.', cost: 6000, tags: ['culture'] },
      { title: '우메다 공중정원 야경', area: '우메다', desc: '도시를 내려다보는 야경 전망 포인트.', cost: 14000, tags: ['culture', 'free'] },
      { title: '나카노시마 강변 산책 & 미술관', area: '나카노시마', desc: '강변 산책과 현대 미술 전시를 이어서 즐깁니다.', cost: 10000, tags: ['culture', 'free'] },
      { title: '신사이바시 쇼핑 아케이드', area: '신사이바시', desc: '드럭스토어와 패션 매장이 이어지는 아케이드.', cost: 50000, tags: ['free'] },
      { title: '호리에 & 아메리카무라 편집숍', area: '호리에', desc: '젊은 감성의 소품·의류 매장 탐방.', cost: 35000, tags: ['free'] },
      { title: '난바 쇼핑 & 길거리 간식', area: '난바', desc: '쇼핑하며 즐기는 간식 투어.', cost: 35000, tags: ['free', 'food'] },
      { title: '가이세키 전통 요리 체험', area: '기타', desc: '제철 식재료로 차려내는 일본 정식 코스.', cost: 70000, tags: ['food', 'culture'] }
    ],
    kyoto: [
      { title: '니시키 시장 먹거리 투어', area: '시조', desc: '“교토의 부엌”에서 즐기는 절임·두부·꼬치 시식.', cost: 25000, tags: ['food'] },
      { title: '우지 말차 디저트 카페', area: '우지', desc: '진한 말차 파르페와 전통 화과자.', cost: 15000, tags: ['food'] },
      { title: '기온 전통 가이세키 디너', area: '기온', desc: '전통 거리 분위기 속에서 즐기는 정갈한 코스 요리.', cost: 80000, tags: ['food', 'culture'] },
      { title: '후시미 이나리 신사 센본토리이', area: '후시미', desc: '붉은 도리이가 이어지는 터널, 혼잡 시간대를 피해 추천합니다.', cost: 0, tags: ['culture'] },
      { title: '기요미즈데라 & 산넨자카', area: '히가시야마', desc: '절 풍경과 골목 상점가를 잇는 대표 산책 코스.', cost: 8000, tags: ['culture', 'free'] },
      { title: '아라시야마 대나무숲 자전거 산책', area: '아라시야마', desc: '대나무숲과 도게쓰교를 자전거로 한 바퀴.', cost: 12000, tags: ['culture', 'free'] },
      { title: '기모노 대여 & 거리 산책', area: '기온', desc: '전통 의상을 입고 즐기는 사진 산책.', cost: 40000, tags: ['free'] },
      { title: '데라마치·신쿄고쿠 쇼핑', area: '가와라마치', desc: '전통 공예품과 기념품을 고르는 쇼핑 거리.', cost: 40000, tags: ['free'] },
      { title: '와가시 만들기 공방 체험', area: '히가시야마', desc: '장인에게 배우는 전통 과자 만들기.', cost: 45000, tags: ['free', 'food'] },
      { title: '다도 체험', area: '기온', desc: '차실에서 배우는 정식 다도와 말차 한 잔.', cost: 30000, tags: ['food', 'culture'] }
    ],
    hokkaido: [
      { title: '삿포로 니조 시장 해산물 덮밥', area: '삿포로', desc: '연어알과 성게를 올린 신선한 해산물 덮밥.', cost: 35000, tags: ['food'] },
      { title: '스스키노 수프카레', area: '스스키노', desc: '향신료 가득한 홋카이도식 수프카레.', cost: 15000, tags: ['food'] },
      { title: '오타루 운하 & 초밥 거리', area: '오타루', desc: '운하 산책 후 즐기는 현지 초밥.', cost: 50000, tags: ['food', 'culture'] },
      { title: '홋카이도 구 본청사 & 시계탑', area: '삿포로', desc: '개척 시대의 붉은 벽돌 건축 둘러보기.', cost: 3000, tags: ['culture'] },
      { title: '오타루 유리 공방 체험', area: '오타루', desc: '나만의 유리 공예품 만들기.', cost: 25000, tags: ['culture', 'free'] },
      { title: '삿포로 맥주 박물관 견학', area: '삿포로', desc: '맥주의 역사와 제조 과정을 알아보는 전시.', cost: 5000, tags: ['culture', 'free'] },
      { title: '오도리 공원 & 다누키코지 쇼핑', area: '삿포로', desc: '아케이드를 따라 이어지는 쇼핑 거리.', cost: 40000, tags: ['free'] },
      { title: '모에레누마 공원 자전거 산책', area: '삿포로 근교', desc: '조각 같은 공원 풍경을 즐기는 여유로운 산책.', cost: 8000, tags: ['free'] },
      { title: '홋카이도 유제품 디저트 & 기념품', area: '삿포로역', desc: '우유 소프트아이스크림과 한정 기념품 쇼핑.', cost: 25000, tags: ['free', 'food'] },
      { title: '아이누 전통 요리 & 문화 체험', area: '시라오이', desc: '아이누 문화를 배우고 향토 요리를 맛보는 체험.', cost: 20000, tags: ['food', 'culture'] }
    ]
  };

  /* ---------- 모바일 네비게이션 ---------- */
  function initNavigation() {
    const toggle = $('#navToggle');
    const nav = $('#siteNav');
    if (!toggle || !nav) return;

    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      document.body.classList.toggle('nav-locked', open);
    };

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
      }
    });

    window.matchMedia('(min-width: 861px)').addEventListener('change', (event) => {
      if (event.matches) setOpen(false);
    });

    // 다른 모듈(부드러운 스크롤)에서 메뉴를 닫을 수 있도록 노출
    initNavigation.close = () => setOpen(false);
  }

  /* ---------- 부드러운 스크롤 ---------- */
  function initSmoothScroll() {
    const header = $('#siteHeader');

    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const hash = link.getAttribute('href');
        if (!hash || hash.length < 2) return;

        const target = document.querySelector(hash);
        if (!target) return;

        event.preventDefault();

        const headerHeight = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight + 1;
        window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });

        try {
          history.pushState(null, '', hash);
        } catch (error) {
          /* file:// 환경 등에서는 주소 갱신을 건너뜁니다. */
        }

        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });

        if (typeof initNavigation.close === 'function') initNavigation.close();
      });
    });
  }

  /* ---------- 헤더 그림자 & 현재 섹션 표시 ---------- */
  function initScrollEffects() {
    const header = $('#siteHeader');

    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (!('IntersectionObserver' in window)) return;

    const links = $$('.site-nav a[href^="#"]:not(.btn)');
    const linkMap = new Map(links.map((link) => [link.getAttribute('href').slice(1), link]));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        links.forEach((link) => {
          link.classList.remove('is-active');
          link.removeAttribute('aria-current');
        });

        const activeLink = linkMap.get(entry.target.id);
        if (activeLink) {
          activeLink.classList.add('is-active');
          activeLink.setAttribute('aria-current', 'location');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    linkMap.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  /* ---------- 스크롤 등장 효과 ---------- */
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach((item) => observer.observe(item));
  }

  /* ---------- 데모: 계산/분배 로직 ---------- */
  function filterSpots(cityKey, styleKey) {
    return SPOTS[cityKey].filter((spot) => spot.tags.includes(styleKey));
  }

  function distributeByDay(spots, days) {
    const base = Math.floor(spots.length / days);
    const extra = spots.length % days;
    const groups = [];
    let cursor = 0;

    for (let day = 0; day < days; day += 1) {
      const size = base + (day < extra ? 1 : 0);
      groups.push(spots.slice(cursor, cursor + size));
      cursor += size;
    }
    return groups;
  }

  function calculateCost(state, spots) {
    const city = CITIES[state.city];
    const style = STYLES[state.style];
    const { days, people } = state;

    const nights = days - 1;
    const rooms = Math.ceil(people / 2);
    const spotsPerPerson = spots.reduce((sum, spot) => sum + spot.cost, 0);
    const foodPerDay = Math.round(city.food * style.foodMul);

    const items = [
      { key: 'flight',    label: '항공권(왕복)', amount: city.flight * people },
      { key: 'hotel',     label: `숙박 (${nights}박)`, amount: city.hotel * nights * rooms },
      { key: 'food',      label: '식비', amount: foodPerDay * days * people },
      { key: 'transport', label: '교통', amount: city.transport * days * people },
      { key: 'activity',  label: '액티비티·입장료', amount: spotsPerPerson * people }
    ];

    if (style.extra > 0) {
      items.push({ key: 'shopping', label: '쇼핑·자유 예산', amount: style.extra * days * people, accent: true });
    }

    const total = items.reduce((sum, item) => sum + item.amount, 0);
    return { items, total, perPerson: total / people };
  }

  /* ---------- 데모: 화면 렌더링 ---------- */
  function slotLabels(count) {
    if (count === 1) return ['하루 하이라이트'];
    if (count === 2) return ['오전', '오후'];
    if (count === 3) return ['오전', '오후', '저녁'];
    return ['오전', '점심', '오후', '저녁'];
  }

  function renderSpotCard(spot, slot, styleKey, order) {
    const tags = spot.tags
      .map((tag) => `<li class="mini-tag${tag === styleKey ? ' is-match' : ''}">${TAG_LABELS[tag]}</li>`)
      .join('');
    const costText = spot.cost === 0 ? '무료' : formatWon(spot.cost);

    return `
      <li class="spot" style="--i:${order}">
        <span class="spot-slot">${slot}</span>
        <div class="spot-body">
          <h5 class="spot-title">${spot.title}</h5>
          <p class="spot-area">${spot.area}</p>
          <p class="spot-desc">${spot.desc}</p>
          <ul class="spot-tags">${tags}</ul>
        </div>
        <p class="spot-cost">${costText}<small>1인</small></p>
      </li>`;
  }

  function renderItinerary(container, groups, styleKey) {
    let order = 0;

    container.innerHTML = groups.map((group, index) => {
      const daySum = group.reduce((sum, spot) => sum + spot.cost, 0);
      const labels = slotLabels(group.length);

      const body = group.length
        ? group.map((spot, i) => renderSpotCard(spot, labels[i], styleKey, order++)).join('')
        : `<li class="spot spot-free" style="--i:${order++}">
             <span class="spot-slot">자유 시간</span>
             <div class="spot-body">
               <h5 class="spot-title">여유로운 하루</h5>
               <p class="spot-desc">앱에서 실시간 추천 장소로 일정을 채워 보세요.</p>
             </div>
           </li>`;

      return `
        <section class="day" aria-label="${index + 1}일차 일정">
          <header class="day-head">
            <h4><span class="day-badge">Day ${index + 1}</span></h4>
            <p class="day-sum">${group.length}곳 · 활동비 1인 ${formatWon(daySum)}</p>
          </header>
          <ol class="spot-list">${body}</ol>
        </section>`;
    }).join('');
  }

  function renderBreakdown(container, cost) {
    container.innerHTML = cost.items.map((item) => {
      const percent = cost.total ? Math.round((item.amount / cost.total) * 100) : 0;
      return `
        <li class="breakdown-item${item.accent ? ' is-accent' : ''}">
          <div class="breakdown-row">
            <span>${item.label}<small>${percent}%</small></span>
            <span>${formatWon(item.amount)}</span>
          </div>
          <div class="bar" aria-hidden="true"><span style="--w:${percent}%"></span></div>
        </li>`;
    }).join('');
  }

  function animateNumber(element, target) {
    const from = Number(element.dataset.value || 0);
    element.dataset.value = String(target);

    if (prefersReducedMotion || from === target) {
      element.textContent = formatWon(target);
      return;
    }

    const duration = 600;
    const startTime = performance.now();
    cancelAnimationFrame(element._rafId);

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = formatWon(from + (target - from) * eased);
      if (progress < 1) element._rafId = requestAnimationFrame(tick);
    };

    element._rafId = requestAnimationFrame(tick);
  }

  /* ---------- 데모 초기화 ---------- */
  function initDemo() {
    const form = $('#demoForm');
    if (!form) return;

    const els = {
      title: $('#resultTitle'),
      meta: $('#resultMeta'),
      itinerary: $('#itinerary'),
      total: $('#totalCost'),
      perPerson: $('#perPerson'),
      people: $('#peopleLabel'),
      breakdown: $('#breakdown'),
      status: $('#liveStatus')
    };

    const readState = () => ({
      city: form.elements.city.value,
      style: form.elements.style.value,
      days: Number(form.elements.days.value),
      people: Number(form.elements.people.value)
    });

    const render = () => {
      const state = readState();
      const city = CITIES[state.city];
      const style = STYLES[state.style];

      const spots = filterSpots(state.city, state.style);
      const groups = distributeByDay(spots, state.days);
      const cost = calculateCost(state, spots);

      els.title.textContent = `${city.name} · ${style.name} ${state.days - 1}박 ${state.days}일`;
      els.meta.textContent = `맞춤 스팟 ${spots.length}곳 · ${state.people}명`;
      els.people.textContent = String(state.people);

      renderItinerary(els.itinerary, groups, state.style);
      renderBreakdown(els.breakdown, cost);
      animateNumber(els.total, cost.total);
      animateNumber(els.perPerson, cost.perPerson);

      els.status.textContent =
        `${city.name} ${style.name} 일정이 갱신되었습니다. 스팟 ${spots.length}곳, ` +
        `${state.people}명 기준 예상 총 경비는 ${formatWon(cost.total)}입니다.`;
    };

    form.addEventListener('change', render);
    form.addEventListener('submit', (event) => event.preventDefault());
    render();
  }

  /* ---------- 푸터 연도 ---------- */
  function setYear() {
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------- 실행 ---------- */
  initNavigation();
  initSmoothScroll();
  initScrollEffects();
  initReveal();
  initDemo();
  setYear();
})();
// 메인 앱 엔트리 포인트

import { Router } from './router.js';
import { renderHome } from './pages/home.js';
import { renderRules } from './pages/rules.js';
import { renderRuleDetail } from './pages/rule-detail.js';
import { renderSkills } from './pages/skills.js';
import { renderSkillDetail } from './pages/skill-detail.js';
import { renderPlay } from './pages/play.js';

// SPA 라우터 설정
const routes = [
    { path: '/', render: () => renderHome() },
    { path: '/rules', render: () => renderRules() },
    { path: '/rules/:id', render: (params) => renderRuleDetail(params) },
    { path: '/skills', render: () => renderSkills() },
    { path: '/skills/:id', render: (params) => renderSkillDetail(params) },
    { path: '/play', render: () => renderPlay() },
];

const router = new Router(routes);

// 모바일 네비게이션 토글
document.getElementById('nav-toggle')?.addEventListener('click', () => {
    document.querySelector('.nav-links')?.classList.toggle('open');
});

// 네비게이션 링크 클릭 시 모바일 메뉴 닫기
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links')?.classList.remove('open');
    });
});

// 라우터 시작
router.start();

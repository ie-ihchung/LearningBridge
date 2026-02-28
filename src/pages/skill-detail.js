// 기술 상세 학습 뷰
import { getSkillById, skillsData } from '../data/skills-data.js';
import { markSkillViewed } from '../utils/progress.js';

export function renderSkillDetail(params) {
    const skill = getSkillById(params.id);

    if (!skill) {
        const page = document.createElement('div');
        page.className = 'page';
        page.innerHTML = `<div class="container"><h1>기술을 찾을 수 없습니다</h1><a href="#/skills" class="btn btn-secondary">← 목록으로</a></div>`;
        return page;
    }

    // Mark as viewed
    markSkillViewed(skill.id);

    // Find prev/next skills
    const idx = skillsData.findIndex(s => s.id === skill.id);
    const prevSkill = idx > 0 ? skillsData[idx - 1] : null;
    const nextSkill = idx < skillsData.length - 1 ? skillsData[idx + 1] : null;

    const page = document.createElement('div');
    page.className = 'page';
    page.innerHTML = `
    <div class="container">
      <div class="detail-header">
        <a href="#/skills" class="back-link">← 기술 학습 목록</a>
        <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
          <span class="badge badge-purple">${skill.category}</span>
          <span class="badge badge-green">✓ 학습 완료</span>
        </div>
        <h1 style="margin-top:0.75rem;">${skill.icon} ${skill.title}</h1>
        <p style="color:var(--text-secondary)">${skill.description}</p>
      </div>

      <div class="detail-content">
        ${skill.content}
      </div>

      <div class="detail-nav">
        ${prevSkill ? `<a href="#/skills/${prevSkill.id}" class="btn btn-secondary">← ${prevSkill.title}</a>` : '<div></div>'}
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          ${nextSkill ? `<a href="#/skills/${nextSkill.id}" class="btn btn-primary">${nextSkill.title} →</a>` : `<a href="#/skills" class="btn btn-primary">목록으로 →</a>`}
        </div>
      </div>
    </div>
  `;

    return page;
}

// 기술 학습 목록 페이지
import { skillsData, getSkillCategories } from '../data/skills-data.js';
import { getProgress } from '../utils/progress.js';

export function renderSkills() {
    const categories = getSkillCategories();
    const progress = getProgress();

    const page = document.createElement('div');
    page.className = 'page';

    let categoriesHtml = '';
    Object.entries(categories).forEach(([catName, skills]) => {
        categoriesHtml += `
      <div style="margin-bottom: 2rem;">
        <h2 style="margin-bottom: 1rem;">${catName}</h2>
        <div class="card-grid">
          ${skills.map(skill => {
            const viewed = progress.skillsViewed.includes(skill.id);
            return `
              <a href="#/skills/${skill.id}" class="skill-card">
                <div style="display:flex; align-items:center; justify-content:space-between;">
                  <div class="skill-icon" style="background: ${skill.color}22;">${skill.icon}</div>
                  ${viewed ? '<span class="badge badge-green">✓ 학습 완료</span>' : ''}
                </div>
                <h3>${skill.title}</h3>
                <p>${skill.description}</p>
              </a>
            `;
        }).join('')}
        </div>
      </div>
    `;
    });

    page.innerHTML = `
    <div class="container">
      <div class="section-label">자유 선택</div>
      <h1>🎯 기술 학습</h1>
      <p style="color: var(--text-secondary); margin-bottom: 0.5rem;">원하는 기술을 자유롭게 선택하여 배우세요. 순서에 관계없이 언제든 접근할 수 있습니다.</p>
      
      <div class="info-tip" style="margin-bottom: 2rem;">
        <span class="tip-icon">💡</span>
        <span class="tip-text">기술 학습은 규칙 학습과 달리 <strong>순서 제한이 없습니다</strong>. 관심 있는 주제를 먼저 배워도 됩니다!</span>
      </div>

      ${categoriesHtml}
    </div>
  `;

    return page;
}

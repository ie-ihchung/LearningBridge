// 규칙 학습 목록 페이지
import { rulesData, getRuleIds } from '../data/rules-data.js';
import { isRuleCompleted, isRuleUnlocked } from '../utils/progress.js';

export function renderRules() {
    const ruleIds = getRuleIds();

    const page = document.createElement('div');
    page.className = 'page';
    page.innerHTML = `
    <div class="container">
      <div class="section-label">순차 학습</div>
      <h1>📖 규칙 학습</h1>
      <p style="color: var(--text-secondary); margin-bottom: 0.5rem;">브릿지의 규칙을 단계별로 배웁니다. 이전 단계를 완료해야 다음 단계가 잠금 해제됩니다.</p>
      
      <div class="info-tip" style="margin-bottom: 2rem;">
        <span class="tip-icon">ℹ️</span>
        <span class="tip-text">아시안게임에서 사용되는 <strong>듀플리케이트 브릿지</strong> 규칙(WBF Laws of Duplicate Bridge 2017)을 기반으로 합니다.</span>
      </div>

      <div class="step-list" id="rules-list"></div>
    </div>
  `;

    // Build step list after DOM is in place
    setTimeout(() => {
        const listEl = document.getElementById('rules-list');
        if (!listEl) return;

        rulesData.forEach((rule) => {
            const completed = isRuleCompleted(rule.id);
            const unlocked = isRuleUnlocked(rule.id, ruleIds);

            // Determine current: first unlocked but not completed
            const isCurrent = unlocked && !completed &&
                rulesData.filter(r => {
                    const idx = ruleIds.indexOf(r.id);
                    const prevIdx = ruleIds.indexOf(rule.id);
                    return idx < prevIdx && !isRuleCompleted(r.id);
                }).length === 0;

            const statusClass = completed ? 'completed' : (isCurrent ? 'current' : (!unlocked ? 'locked' : ''));

            const stepEl = document.createElement('a');
            stepEl.className = `step-item ${statusClass}`;
            stepEl.href = unlocked ? `#/rules/${rule.id}` : 'javascript:void(0)';

            stepEl.innerHTML = `
        <div class="step-number">${completed ? '✓' : rule.step}</div>
        <div class="step-info">
          <h3>${rule.icon} ${rule.title}</h3>
          <p>${rule.description}${!unlocked ? ' 🔒 이전 단계를 먼저 완료하세요' : ''}</p>
        </div>
        <span class="step-arrow">${unlocked ? '→' : '🔒'}</span>
      `;

            if (!unlocked) {
                stepEl.addEventListener('click', (e) => {
                    e.preventDefault();
                });
            }

            listEl.appendChild(stepEl);
        });
    }, 0);

    return page;
}

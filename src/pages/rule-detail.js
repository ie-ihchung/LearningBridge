// 규칙 상세 학습 뷰
import { rulesData, getRuleById, getRuleIds } from '../data/rules-data.js';
import { completeRule, isRuleCompleted, isRuleUnlocked } from '../utils/progress.js';

export function renderRuleDetail(params) {
    const rule = getRuleById(params.id);
    const ruleIds = getRuleIds();

    if (!rule) {
        const page = document.createElement('div');
        page.className = 'page';
        page.innerHTML = `<div class="container"><h1>규칙을 찾을 수 없습니다</h1><a href="#/rules" class="btn btn-secondary">← 목록으로</a></div>`;
        return page;
    }

    const unlocked = isRuleUnlocked(rule.id, ruleIds);
    if (!unlocked) {
        const page = document.createElement('div');
        page.className = 'page';
        page.innerHTML = `<div class="container"><h1>🔒 잠긴 단계</h1><p style="color:var(--text-secondary)">이전 단계를 먼저 완료해주세요.</p><a href="#/rules" class="btn btn-secondary">← 목록으로</a></div>`;
        return page;
    }

    const completed = isRuleCompleted(rule.id);
    const currentIdx = ruleIds.indexOf(rule.id);
    const prevRule = currentIdx > 0 ? rulesData[currentIdx - 1] : null;
    const nextRule = currentIdx < rulesData.length - 1 ? rulesData[currentIdx + 1] : null;

    const page = document.createElement('div');
    page.className = 'page';
    page.innerHTML = `
    <div class="container">
      <div class="detail-header">
        <a href="#/rules" class="back-link">← 규칙 학습 목록</a>
        <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
          <span class="badge badge-blue">단계 ${rule.step} / ${rulesData.length}</span>
          ${completed ? '<span class="badge badge-green">✓ 완료</span>' : '<span class="badge badge-yellow">학습 중</span>'}
        </div>
        <h1 style="margin-top:0.75rem;">${rule.icon} ${rule.title}</h1>
        <p style="color:var(--text-secondary)">${rule.description}</p>
      </div>

      <div class="detail-content">
        ${rule.content}

        ${rule.quiz ? `
          <div class="quiz-box" id="quiz-section">
            <h4>📝 확인 퀴즈</h4>
            <p style="color:var(--text-primary); margin-bottom:1rem;">${rule.quiz.question}</p>
            <div class="quiz-options" id="quiz-options">
              ${rule.quiz.options.map((opt, i) => `
                <button class="quiz-option" data-index="${i}">${opt}</button>
              `).join('')}
            </div>
            <div class="quiz-result" id="quiz-result"></div>
          </div>
        ` : ''}
      </div>

      <div class="detail-nav">
        ${prevRule ? `<a href="#/rules/${prevRule.id}" class="btn btn-secondary">← ${prevRule.title}</a>` : '<div></div>'}
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          ${!completed ? `<button class="btn btn-success" id="complete-btn">✓ 이 단계 완료</button>` : ''}
          ${nextRule && (completed || isRuleUnlocked(nextRule.id, ruleIds)) ? `<a href="#/rules/${nextRule.id}" class="btn btn-primary">다음: ${nextRule.title} →</a>` : ''}
          ${!nextRule && completed ? `<a href="#/skills" class="btn btn-primary">기술 학습으로 →</a>` : ''}
        </div>
      </div>
    </div>
  `;

    // Event handlers after render
    setTimeout(() => {
        // Complete button
        const completeBtn = document.getElementById('complete-btn');
        if (completeBtn) {
            completeBtn.addEventListener('click', () => {
                completeRule(rule.id);
                // Re-render
                window.location.hash = `/rules/${rule.id}`;
                location.reload();
            });
        }

        // Quiz
        if (rule.quiz) {
            const options = document.querySelectorAll('#quiz-options .quiz-option');
            const resultEl = document.getElementById('quiz-result');
            let answered = false;

            options.forEach(btn => {
                btn.addEventListener('click', () => {
                    if (answered) return;
                    answered = true;
                    const idx = parseInt(btn.dataset.index);
                    const correct = idx === rule.quiz.answer;

                    btn.classList.add(correct ? 'correct' : 'wrong');
                    if (!correct) {
                        options[rule.quiz.answer].classList.add('correct');
                    }

                    resultEl.textContent = correct
                        ? `✅ 정답! ${rule.quiz.explanation}`
                        : `❌ 오답. ${rule.quiz.explanation}`;
                    resultEl.className = `quiz-result show ${correct ? 'correct' : 'wrong'}`;

                    // Disable all options
                    options.forEach(o => o.style.pointerEvents = 'none');
                });
            });
        }
    }, 0);

    return page;
}

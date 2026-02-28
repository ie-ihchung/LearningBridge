// 홈 페이지
import { getProgress, getRulesProgress, getSkillsProgress } from '../utils/progress.js';
import { rulesData } from '../data/rules-data.js';
import { skillsData } from '../data/skills-data.js';

export function renderHome() {
    const progress = getProgress();
    const rulesPercent = getRulesProgress(rulesData.length);
    const skillsPercent = getSkillsProgress(skillsData.length);

    const page = document.createElement('div');
    page.className = 'page';
    page.innerHTML = `
    <section class="hero">
      <div class="hero-suits">♠ ♥ ♦ ♣</div>
      <h1><span class="gradient-text">브릿지 마스터</span></h1>
      <p class="subtitle">아시안게임 공식 규칙으로 배우는 브릿지 카드 게임.<br>단계별 규칙 학습부터 실전 게임까지, 브릿지의 모든 것을 마스터하세요.</p>
      <div class="hero-actions">
        <a href="#/rules" class="btn btn-primary btn-lg">📖 규칙 학습 시작</a>
        <a href="#/play" class="btn btn-secondary btn-lg">🎮 게임 플레이</a>
      </div>
    </section>

    <div class="container">
      <div class="stats-bar">
        <div class="stat">
          <div class="stat-value">${rulesPercent}%</div>
          <div class="stat-label">규칙 학습</div>
        </div>
        <div class="stat">
          <div class="stat-value">${skillsPercent}%</div>
          <div class="stat-label">기술 학습</div>
        </div>
        <div class="stat">
          <div class="stat-value">${progress.gamesPlayed}</div>
          <div class="stat-label">게임 플레이</div>
        </div>
        <div class="stat">
          <div class="stat-value">${progress.rulesCompleted.length}/${rulesData.length}</div>
          <div class="stat-label">완료 단계</div>
        </div>
      </div>

      <section>
        <div class="section-label">학습 경로</div>
        <h2>브릿지를 처음 배우시나요?</h2>
        <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">규칙을 순서대로 배우고, 기술을 자유롭게 선택하여 학습하세요.</p>

        <div class="feature-grid">
          <a href="#/rules" class="glass-card feature-card" style="text-decoration: none; color: inherit;">
            <div class="feature-icon">📖</div>
            <h3>규칙 학습 <span class="badge badge-blue">${rulesPercent === 100 ? '완료' : '진행 중'}</span></h3>
            <p>브릿지의 기본 규칙을 5단계로 순서대로 배웁니다. 이전 단계를 완료해야 다음 단계가 열립니다.</p>
            <div class="progress-bar" style="margin-top: 0.5rem;">
              <div class="progress-fill" style="width: ${rulesPercent}%"></div>
            </div>
          </a>

          <a href="#/skills" class="glass-card feature-card" style="text-decoration: none; color: inherit;">
            <div class="feature-icon">🎯</div>
            <h3>기술 학습 <span class="badge badge-purple">자유 선택</span></h3>
            <p>핸드 평가, 비딩 컨벤션, 디클레어러 플레이, 디펜스 등 다양한 기술을 원하는 순서대로 배웁니다.</p>
            <div class="progress-bar" style="margin-top: 0.5rem;">
              <div class="progress-fill" style="width: ${skillsPercent}%"></div>
            </div>
          </a>

          <a href="#/play" class="glass-card feature-card" style="text-decoration: none; color: inherit;">
            <div class="feature-icon">🎮</div>
            <h3>게임 플레이 <span class="badge badge-green">실전</span></h3>
            <p>AI 상대와 브릿지를 플레이하면서 배운 규칙과 기술을 실전에 적용하세요. 실시간 튜토리얼이 함께합니다.</p>
          </a>
        </div>
      </section>

      <section style="margin-top: 3rem;">
        <div class="section-label">아시안게임 브릿지</div>
        <h2>왜 듀플리케이트 브릿지인가?</h2>
        
        <div class="feature-grid" style="margin-top: 1.5rem;">
          <div class="card">
            <h3>🏅 마인드 스포츠</h3>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">브릿지는 체스와 함께 대표적인 마인드 스포츠입니다. 2018, 2023 아시안게임 정식 종목으로 채택되었습니다.</p>
          </div>
          <div class="card">
            <h3>🤝 팀워크</h3>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">파트너와의 커뮤니케이션과 팀워크가 핵심입니다. 개인 실력뿐 아니라 파트너십의 조화가 승패를 좌우합니다.</p>
          </div>
          <div class="card">
            <h3>📊 실력 중심</h3>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">듀플리케이트 형식은 같은 카드 배분으로 경쟁하므로 운이 아닌 순수 실력으로 승부합니다.</p>
          </div>
        </div>
      </section>
    </div>
  `;
    return page;
}

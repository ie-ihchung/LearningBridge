// 기술 학습 데이터 (자유 선택 학습)

export const skillsData = [
    {
        id: 'hcp',
        title: '핸드 평가 (HCP)',
        description: 'High Card Points로 핸드의 강도를 평가하는 방법',
        icon: '🎯',
        category: '기초 기술',
        color: '#38bdf8',
        content: `
      <h2>High Card Points (HCP)</h2>
      <p>핸드의 강도는 <strong>High Card Points(HCP)</strong>로 평가합니다. 이것은 비딩 결정의 가장 기본적인 도구입니다.</p>

      <h3>기본 HCP 계산</h3>
      <table class="data-table">
        <thead><tr><th>카드</th><th>점수</th></tr></thead>
        <tbody>
          <tr><td>에이스 (A)</td><td>4점</td></tr>
          <tr><td>킹 (K)</td><td>3점</td></tr>
          <tr><td>퀸 (Q)</td><td>2점</td></tr>
          <tr><td>잭 (J)</td><td>1점</td></tr>
        </tbody>
      </table>
      <p>덱 전체에는 총 <strong>40 HCP</strong>가 있습니다. 평균적으로 각 플레이어는 <strong>10 HCP</strong>를 가집니다.</p>

      <h3>분포 점수 (Distribution Points)</h3>
      <p>HCP 외에 핸드의 모양도 중요합니다. 트럼프 계약을 고려할 때:</p>
      <table class="data-table">
        <thead><tr><th>수트 분포</th><th>추가 점수</th></tr></thead>
        <tbody>
          <tr><td>보이드 (Void, 0장)</td><td>+3점</td></tr>
          <tr><td>싱글턴 (Singleton, 1장)</td><td>+2점</td></tr>
          <tr><td>더블턴 (Doubleton, 2장)</td><td>+1점</td></tr>
        </tbody>
      </table>

      <h3>핸드 강도 기준</h3>
      <table class="data-table">
        <thead><tr><th>HCP 범위</th><th>핸드 강도</th><th>비딩</th></tr></thead>
        <tbody>
          <tr><td>0-5</td><td>매우 약함</td><td>패스</td></tr>
          <tr><td>6-9</td><td>약함</td><td>파트너 비드에 최소한의 응답</td></tr>
          <tr><td>10-12</td><td>보통</td><td>적극적 응답</td></tr>
          <tr><td>13-15</td><td>오프닝 강도 (약)</td><td>오프닝 비드 가능</td></tr>
          <tr><td>16-18</td><td>오프닝 강도 (강)</td><td>적극적 오프닝</td></tr>
          <tr><td>19-21</td><td>강함</td><td>점프 비드 또는 강한 오프닝</td></tr>
          <tr><td>22+</td><td>매우 강함</td><td>강제 오프닝 (2♣)</td></tr>
        </tbody>
      </table>

      <div class="info-tip">
        <span class="tip-icon">💡</span>
        <span class="tip-text">파트너십 합산 <strong>25+ HCP</strong>면 게임을, <strong>33+ HCP</strong>면 스몰 슬램을, <strong>37+ HCP</strong>면 그랜드 슬램을 목표로 합니다.</span>
      </div>
    `
    },
    {
        id: 'opening-bids',
        title: '오프닝 비드',
        description: '첫 번째 비드를 결정하는 전략과 기준',
        icon: '🚀',
        category: '비딩 기술',
        color: '#818cf8',
        content: `
      <h2>오프닝 비드의 기준</h2>
      <p>일반적으로 <strong>13+ HCP</strong> (또는 12 HCP + 좋은 분포)가 있으면 오프닝 비드를 합니다.</p>

      <h3>1레벨 수트 오프닝</h3>
      <table class="data-table">
        <thead><tr><th>비드</th><th>조건</th></tr></thead>
        <tbody>
          <tr><td>1♣</td><td>13-21 HCP, 클럽 3장 이상 (다른 수트가 맞지 않을 때)</td></tr>
          <tr><td>1♦</td><td>13-21 HCP, 다이아몬드 4장 이상</td></tr>
          <tr><td>1♥</td><td>13-21 HCP, 하트 <strong>5장 이상</strong></td></tr>
          <tr><td>1♠</td><td>13-21 HCP, 스페이드 <strong>5장 이상</strong></td></tr>
        </tbody>
      </table>

      <div class="highlight-box">
        <h4>💡 메이저 우선 원칙</h4>
        <p>하트 5장 이상과 스페이드 5장 이상이 동시에 있으면, <strong>더 긴 수트</strong>를 먼저 비딩합니다. 길이가 같으면 <strong>스페이드</strong>를 먼저 비딩합니다.</p>
      </div>

      <h3>1NT 오프닝</h3>
      <p><strong>15-17 HCP</strong>에 <strong>밸런스드 핸드</strong>(4-3-3-3, 4-4-3-2, 5-3-3-2 분포)일 때 사용합니다.</p>

      <h3>프리엠프티브 오프닝 (방해 비드)</h3>
      <table class="data-table">
        <thead><tr><th>비드</th><th>조건</th></tr></thead>
        <tbody>
          <tr><td>2♦/2♥/2♠</td><td>5-10 HCP, 해당 수트 <strong>6장 이상</strong></td></tr>
          <tr><td>3레벨 수트</td><td>약한 핸드, 해당 수트 <strong>7장 이상</strong></td></tr>
        </tbody>
      </table>

      <h3>강한 인위적 오프닝</h3>
      <p><strong>2♣ 오프닝</strong>: 22+ HCP 또는 매우 강한 핸드. 파트너에게 반드시 응답하도록 하는 <strong>강제 비드(Forcing)</strong>입니다.</p>

      <h3>오프닝 비드 우선순위</h3>
      <ol>
        <li>22+ HCP → <strong>2♣</strong></li>
        <li>15-17 HCP + 밸런스드 → <strong>1NT</strong></li>
        <li>5장 이상 메이저 수트 → <strong>1♥ / 1♠</strong></li>
        <li>4장 이상 마이너 수트 → <strong>1♦</strong></li>
        <li>그 외 → <strong>1♣</strong></li>
      </ol>
    `
    },
    {
        id: 'responding',
        title: '응답 비드',
        description: '파트너의 오프닝에 효과적으로 응답하는 방법',
        icon: '🤝',
        category: '비딩 기술',
        color: '#34d399',
        content: `
      <h2>파트너의 1레벨 수트 오프닝에 대한 응답</h2>
      <p>파트너가 오프닝 비드를 했을 때, <strong>6+ HCP</strong>면 응답해야 합니다.</p>

      <h3>메이저 수트 오프닝에 대한 응답 (1♥ / 1♠)</h3>
      <table class="data-table">
        <thead><tr><th>내 핸드</th><th>응답</th></tr></thead>
        <tbody>
          <tr><td>3장+ 서포트, 6-9 HCP</td><td>2레벨 레이즈 (예: 1♥ → 2♥)</td></tr>
          <tr><td>4장+ 서포트, 10-12 HCP</td><td>3레벨 레이즈 (예: 1♥ → 3♥)</td></tr>
          <tr><td>4장+ 서포트, 13+ HCP</td><td>게임으로 직행 (예: 1♥ → 4♥)</td></tr>
          <tr><td>서포트 없음, 6-9 HCP</td><td>1NT</td></tr>
          <tr><td>서포트 없음, 10+ HCP, 4장+ 새 수트</td><td>새 수트 비드</td></tr>
        </tbody>
      </table>

      <h3>핵심: 8-카드 피트 찾기</h3>
      <p>메이저 수트에서 파트너십이 합쳐 <strong>8장 이상</strong>인 수트를 찾는 것이 가장 중요합니다. 이를 <strong>"피트(Fit)"</strong>라고 합니다.</p>

      <div class="highlight-box">
        <h4>💡 골든 피트</h4>
        <p>♥나 ♠에서 8장 이상의 피트를 찾으면, 그 수트를 트럼프로 사용하는 것이 일반적으로 가장 좋은 결과를 줍니다. 이를 "골든 피트"라고 합니다.</p>
      </div>

      <h3>1NT 오프닝에 대한 응답</h3>
      <table class="data-table">
        <thead><tr><th>조건</th><th>응답</th></tr></thead>
        <tbody>
          <tr><td>0-7 HCP, 밸런스드</td><td>패스</td></tr>
          <tr><td>8-9 HCP, 밸런스드</td><td>2NT (초대)</td></tr>
          <tr><td>10-15 HCP, 밸런스드</td><td>3NT</td></tr>
          <tr><td>4장 메이저 수트</td><td>2♣ (Stayman 컨벤션)</td></tr>
          <tr><td>5장+ 메이저 수트</td><td>트랜스퍼 비드</td></tr>
        </tbody>
      </table>
    `
    },
    {
        id: 'conventions',
        title: '비딩 컨벤션',
        description: 'Stayman, Jacoby Transfer 등 주요 비딩 컨벤션',
        icon: '📋',
        category: '비딩 기술',
        color: '#fbbf24',
        content: `
      <h2>비딩 컨벤션이란?</h2>
      <p>비딩 컨벤션은 파트너와 사전에 약속한 <strong>인위적 비드 체계</strong>입니다. 비드의 자연적 의미와 다른 특별한 메시지를 전달합니다.</p>

      <h3>1. Stayman 컨벤션</h3>
      <p>파트너의 <strong>1NT 오프닝</strong> 후 <strong>2♣</strong>로 응답하여 4장 메이저 수트를 찾습니다.</p>
      <ul>
        <li><strong>조건</strong>: 8+ HCP, 4장 ♥ 또는 4장 ♠ 보유</li>
        <li><strong>오프너 응답</strong>:
          <ul>
            <li>2♦ = 4장 메이저 없음</li>
            <li>2♥ = 4장 하트 보유</li>
            <li>2♠ = 4장 스페이드 보유</li>
          </ul>
        </li>
      </ul>

      <h3>2. Jacoby Transfer</h3>
      <p>파트너의 <strong>1NT 오프닝</strong> 후 메이저 수트를 효과적으로 전달합니다.</p>
      <ul>
        <li><strong>2♦</strong> = 하트 5장 이상 (오프너가 2♥를 비드해 줌)</li>
        <li><strong>2♥</strong> = 스페이드 5장 이상 (오프너가 2♠를 비드해 줌)</li>
      </ul>

      <div class="highlight-box">
        <h4>💡 트랜스퍼의 장점</h4>
        <p>디클레어러가 더 강한 핸드(NT 오프너)가 되어 약한 핸드(더미)가 공개됩니다. 이것은 전략적으로 유리합니다.</p>
      </div>

      <h3>3. Blackwood (블랙우드) 4NT</h3>
      <p>슬램을 고려할 때 파트너의 <strong>에이스 개수</strong>를 확인합니다.</p>
      <ul>
        <li>4NT 질문 후 파트너 응답:
          <ul>
            <li>5♣ = 에이스 0개 또는 4개</li>
            <li>5♦ = 에이스 1개</li>
            <li>5♥ = 에이스 2개</li>
            <li>5♠ = 에이스 3개</li>
          </ul>
        </li>
      </ul>

      <h3>4. Gerber (거버) 4♣</h3>
      <p>NT 계약에서 슬램을 고려할 때, 4NT 대신 <strong>4♣</strong>로 에이스를 물어봅니다 (4NT가 양적 레이즈와 혼동될 수 있으므로).</p>

      <div class="highlight-box warning">
        <h4>⚠️ 중요</h4>
        <p>아시안게임에서는 사용할 컨벤션을 미리 <strong>컨벤션 카드</strong>에 기재해야 합니다. 기재하지 않은 컨벤션을 사용하면 규정 위반이 됩니다.</p>
      </div>
    `
    },
    {
        id: 'declarer-play',
        title: '디클레어러 플레이',
        description: '계약을 달성하기 위한 디클레어러의 플레이 기술',
        icon: '👑',
        category: '플레이 기술',
        color: '#f87171',
        content: `
      <h2>디클레어러 플레이의 기본 전략</h2>
      <p>디클레어러는 오프닝 리드 후 더미의 카드를 보고 <strong>계획을 세운 다음</strong> 플레이를 시작해야 합니다.</p>

      <h3>계획 세우기</h3>
      <ol>
        <li><strong>트릭 세기</strong>: 확실한(sure) 트릭이 몇 개인지 세기</li>
        <li><strong>부족 트릭 확인</strong>: 계약 달성에 몇 개의 추가 트릭이 필요한지</li>
        <li><strong>추가 트릭 방법</strong>: 피네스, 수트 확립, 러프 등으로 추가 트릭 계획</li>
      </ol>

      <h3>1. 피네스 (Finesse)</h3>
      <p>상대의 높은 카드 위치를 이용하여 트릭을 따는 기술입니다.</p>
      <div class="highlight-box">
        <h4>💡 피네스 예시</h4>
        <p>더미에 A-Q가 있고 내 핸드에 작은 카드가 있을 때, 킹이 A의 오른쪽(더미의 왼쪽)에 있다면 Q를 내서 트릭을 딸 수 있습니다. 작은 카드를 리드하고, 오른쪽 플레이어가 K를 내지 않으면 Q를 냅니다.</p>
      </div>

      <h3>2. 수트 확립 (Establishing a Suit)</h3>
      <p>긴 수트에서 상대의 높은 카드를 소진시켜 나머지 카드를 승자(winner)로 만드는 기술입니다.</p>

      <h3>3. 크로스러프 (Cross-Ruff)</h3>
      <p>디클레어러와 더미가 서로 다른 수트의 부족분을 서로의 트럼프로 러프하여 트릭을 따는 기술입니다.</p>

      <h3>4. 엔드플레이 (Endplay)</h3>
      <p>상대에게 리드를 넘겨 불리한 선택을 하게 만드는 고급 기술입니다.</p>
      <ul>
        <li><strong>스로인(Throw-in)</strong>: 상대에게 트릭을 일부러 내주어 유리한 리드를 받기</li>
        <li><strong>스트립(Strip)</strong>: 상대의 안전한 출구 카드를 미리 제거</li>
      </ul>

      <h3>5. 스퀴즈 (Squeeze)</h3>
      <p>가장 고급 기술 중 하나. 상대가 여러 수트를 지켜야 할 때, 그 중 하나를 포기하도록 강제하는 기술입니다.</p>

      <div class="info-tip">
        <span class="tip-icon">🏅</span>
        <span class="tip-text">아시안게임 수준의 경기에서는 피네스와 엔드플레이가 매우 자주 사용됩니다. 특히 IMP 스코어링에서는 정확한 플레이가 큰 차이를 만듭니다.</span>
      </div>
    `
    },
    {
        id: 'defense',
        title: '디펜스 기술',
        description: '상대의 계약을 저지하기 위한 방어 기술',
        icon: '🛡️',
        category: '플레이 기술',
        color: '#a78bfa',
        content: `
      <h2>디펜스의 기본</h2>
      <p>디펜더의 목표는 디클레어러가 계약을 달성하지 못하도록 <strong>최대한 많은 트릭을 따는 것</strong>입니다.</p>

      <h3>오프닝 리드 (Opening Lead)</h3>
      <p>디클레어러의 왼쪽 플레이어가 하는 첫 리드입니다. 좋은 오프닝 리드는 디펜스의 핵심입니다.</p>

      <h4>수트 계약에서의 오프닝 리드</h4>
      <ul>
        <li><strong>파트너가 비딩한 수트</strong>를 우선 리드</li>
        <li>비딩하지 않은 수트에서 <strong>시퀀스</strong>(연속 높은 카드) 리드: KQJ, QJ10 등에서 가장 높은 카드</li>
        <li><strong>싱글턴</strong> 리드로 러프 기회 노리기</li>
        <li>트럼프 리드는 디클레어러의 러프를 방지할 때 사용</li>
      </ul>

      <h4>NT 계약에서의 오프닝 리드</h4>
      <ul>
        <li><strong>가장 긴 수트</strong>에서 4번째로 높은 카드를 리드 (4th best)</li>
        <li>시퀀스가 있으면 시퀀스의 맨 위 카드 리드</li>
      </ul>

      <h3>시그널링 (Signaling)</h3>
      <p>디펜더들은 카드 플레이를 통해 파트너에게 정보를 전달합니다.</p>

      <table class="data-table">
        <thead><tr><th>시그널</th><th>높은 카드</th><th>낮은 카드</th></tr></thead>
        <tbody>
          <tr><td>태도 신호 (Attitude)</td><td>그 수트를 원함</td><td>그 수트를 원하지 않음</td></tr>
          <tr><td>카운트 신호 (Count)</td><td>짝수 장 보유</td><td>홀수 장 보유</td></tr>
          <tr><td>수트 선호 (Suit Preference)</td><td>높은 랭킹 수트</td><td>낮은 랭킹 수트</td></tr>
        </tbody>
      </table>

      <h3>카운팅 (Counting)</h3>
      <p>좋은 디펜더는 다음을 추적합니다:</p>
      <ol>
        <li><strong>HCP 카운팅</strong>: 보이는 카드로 나머지 HCP 위치 추론</li>
        <li><strong>분포 카운팅</strong>: 각 수트의 남은 카드 수 추적</li>
        <li><strong>트릭 카운팅</strong>: 필요한 트릭 수와 가능한 트릭 소스 파악</li>
      </ol>

      <div class="highlight-box">
        <h4>💡 디펜스의 황금 규칙</h4>
        <p>"2nd hand low, 3rd hand high" - 두 번째로 카드를 낼 때는 낮은 카드를, 세 번째로 낼 때는 높은 카드를 내는 것이 일반적인 원칙입니다.</p>
      </div>
    `
    }
];

export function getSkillById(id) {
    return skillsData.find(s => s.id === id);
}

export function getSkillCategories() {
    const categories = {};
    skillsData.forEach(s => {
        if (!categories[s.category]) categories[s.category] = [];
        categories[s.category].push(s);
    });
    return categories;
}

// 규칙 학습 데이터 (5단계 순차 학습)
// 아시안게임 듀플리케이트 브릿지 규칙 기반

export const rulesData = [
  {
    id: 'basics',
    step: 1,
    title: '기본 용어 및 게임 개요',
    description: '브릿지의 기본 구조와 핵심 용어를 배웁니다.',
    icon: '📖',
    content: `
      <h2>브릿지란?</h2>
      <p>브릿지(Contract Bridge)는 <strong>4명의 플레이어</strong>가 <strong>2팀(파트너십)</strong>으로 나뉘어 경쟁하는 카드 게임입니다. 파트너끼리 마주 보고 앉습니다. 아시안게임에서는 <strong>듀플리케이트 브릿지</strong> 방식으로 진행됩니다.</p>

      <div class="highlight-box">
        <h4>💡 아시안게임에서의 브릿지</h4>
        <p>2018 자카르타 아시안게임과 2023 항저우 아시안게임에서 정식 종목으로 채택되었습니다. 남자 팀전, 여자 팀전, 혼합 팀전 카테고리로 진행됩니다.</p>
      </div>

      <h2>좌석 배치</h2>
      <p>플레이어는 <strong>North(북), South(남), East(동), West(서)</strong>로 자리를 지정합니다.</p>
      <ul>
        <li><strong>North-South 팀</strong>: 북쪽과 남쪽에 앉은 두 플레이어가 한 팀</li>
        <li><strong>East-West 팀</strong>: 동쪽과 서쪽에 앉은 두 플레이어가 한 팀</li>
      </ul>

      <h2>카드 덱</h2>
      <p>표준 <strong>52장 카드 덱</strong>을 사용합니다. 조커는 사용하지 않습니다.</p>

      <h3>수트(Suit) 랭킹</h3>
      <p>비딩에서 사용되는 수트의 순위입니다 (낮은 것부터 높은 순):</p>
      <table class="data-table">
        <thead><tr><th>순위</th><th>수트</th><th>기호</th></tr></thead>
        <tbody>
          <tr><td>1 (최하)</td><td>클럽 (Clubs)</td><td>♣</td></tr>
          <tr><td>2</td><td>다이아몬드 (Diamonds)</td><td>♦</td></tr>
          <tr><td>3</td><td>하트 (Hearts)</td><td>♥</td></tr>
          <tr><td>4</td><td>스페이드 (Spades)</td><td>♠</td></tr>
          <tr><td>5 (최상)</td><td>노트럼프 (No Trump)</td><td>NT</td></tr>
        </tbody>
      </table>

      <h3>트럼프 (Trump)란?</h3>
      <p>트럼프는 비딩 과정을 통해 결정되는 <strong>가장 강력한 수트</strong>입니다. 트럼프로 지정된 수트는 다른 모든 수트보다 강합니다.</p>
      <ul>
        <li>예를 들어 비딩에서 ♥(하트)가 선택되면 <strong>♥ 하트가 트럼프 수트</strong>가 됩니다</li>
        <li>트럼프 수트의 가장 낮은 카드(예: ♥2)도 다른 수트의 에이스(예: ♠A)보다 강합니다 (단, 같은 트릭에서 리드된 수트를 따를 수 없을 때에만 트럼프를 사용할 수 있습니다)</li>
        <li>트럼프를 사용하면 리드된 수트가 없을 때에도 트릭을 딸 수 있어 <strong>전략적 우위</strong>를 가집니다</li>
        <li>어떤 수트라도 트럼프가 될 수 있으며, 매 딜(핸드)마다 비딩으로 새로 결정됩니다</li>
      </ul>

      <h3>노트럼프 (No Trump, NT)란?</h3>
      <p>노트럼프는 말 그대로 <strong>트럼프 수트가 없는 상태</strong>로 플레이하는 것입니다.</p>
      <ul>
        <li>트럼프가 없으므로 모든 수트의 힘이 동등합니다</li>
        <li>항상 <strong>리드된 수트에서 가장 높은 카드</strong>만이 트릭을 따게 됩니다</li>
        <li>다른 수트로 트릭을 "빼앗을" 수 없기 때문에, <strong>높은 카드(에이스, 킹 등)의 가치</strong>가 더 커집니다</li>
        <li>비딩에서 NT는 모든 수트보다 <strong>높은 순위</strong>를 가집니다 (예: 1NT > 1♠)</li>
        <li>NT 계약에서는 첫 트릭 40점, 이후 트릭 30점으로 <strong>점수가 유리</strong>하여, 3NT(9트릭)만으로도 게임을 달성할 수 있습니다</li>
      </ul>

      <div class="highlight-box">
        <h4>💡 트럼프 vs 노트럼프 비교</h4>
        <table class="data-table">
          <thead><tr><th>항목</th><th>트럼프 계약</th><th>노트럼프 (NT) 계약</th></tr></thead>
          <tbody>
            <tr><td>특수 수트</td><td>비딩에서 정한 수트가 최강</td><td>특수 수트 없음</td></tr>
            <tr><td>트릭 따기</td><td>리드 수트 최고 또는 트럼프 최고</td><td>항상 리드 수트 최고만</td></tr>
            <tr><td>유리한 핸드</td><td>긴 수트 + 짧은 수트 (러프 가능)</td><td>여러 수트에 높은 카드 (밸런스드)</td></tr>
            <tr><td>게임 달성</td><td>메이저: 4레벨(10트릭), 마이너: 5레벨(11트릭)</td><td>3레벨 (9트릭)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="info-tip">
        <span class="tip-icon">ℹ️</span>
        <span class="tip-text"><strong>메이저 수트</strong>: ♥ 하트와 ♠ 스페이드 (점수가 높음)<br>
        <strong>마이너 수트</strong>: ♣ 클럽과 ♦ 다이아몬드 (점수가 낮음)</span>
      </div>

      <h3>카드 랭킹 (높은 것부터)</h3>
      <p>A(에이스) > K(킹) > Q(퀸) > J(잭) > 10 > 9 > 8 > 7 > 6 > 5 > 4 > 3 > 2</p>

      <h2>게임의 두 단계</h2>
      <p>브릿지의 각 핸드(딜)는 두 단계로 진행됩니다:</p>
      <ol>
        <li><strong>비딩 (경매/Auction)</strong>: 어느 팀이 얼마나 많은 트릭을 딸 것인지 약속하는 과정</li>
        <li><strong>플레이 (Play)</strong>: 실제로 카드를 내며 트릭을 따는 과정</li>
      </ol>

      <h2>트릭(Trick)이란?</h2>
      <p>4명의 플레이어가 각각 한 장의 카드를 내면 하나의 <strong>트릭</strong>이 됩니다. 13장씩 나눠 가지므로 한 핸드에 총 <strong>13트릭</strong>이 진행됩니다.</p>
    `,
    quiz: {
      question: '브릿지에서 한 핸드(딜)는 총 몇 트릭으로 이루어지나요?',
      options: ['10 트릭', '12 트릭', '13 트릭', '15 트릭'],
      answer: 2,
      explanation: '52장의 카드를 4명이 13장씩 나눠 가지므로, 총 13 트릭이 진행됩니다.'
    }
  },
  {
    id: 'card-play',
    step: 2,
    title: '카드 플레이 (트릭 따기)',
    description: '카드를 내고 트릭을 따는 방법을 배웁니다.',
    icon: '🃏',
    content: `
      <h2>카드 플레이의 기본 규칙</h2>

      <h3>1. 리드 (Lead)</h3>
      <p>매 트릭의 첫 번째 카드를 내는 것을 <strong>리드</strong>라고 합니다. 첫 번째 트릭의 리드는 <strong>디클레어러의 왼쪽 플레이어</strong>(Opening Lead)가 합니다. 이후의 트릭은 <strong>이전 트릭을 딴 플레이어</strong>가 리드합니다.</p>

      <h3>2. 수트 따르기 (Follow Suit)</h3>
      <p>리드된 카드와 <strong>같은 수트의 카드가 있으면 반드시 같은 수트를 내야</strong> 합니다. 이것이 브릿지의 가장 중요한 규칙 중 하나입니다.</p>

      <div class="highlight-box warning">
        <h4>⚠️ 중요!</h4>
        <p>같은 수트의 카드가 있는데 다른 수트를 내면 <strong>리보크(Revoke)</strong>라는 반칙이 됩니다. 듀플리케이트 브릿지에서는 페널티가 부과됩니다.</p>
      </div>

      <h3>3. 트릭 따기</h3>
      <p>4명이 모두 카드를 낸 후, 트릭을 따는 사람은 다음과 같이 결정됩니다:</p>
      <ul>
        <li><strong>트럼프가 없는 경우</strong>: 리드된 수트에서 가장 높은 카드를 낸 사람이 트릭을 땁니다</li>
        <li><strong>트럼프가 있는 경우</strong>: 트럼프 수트 카드가 나왔다면, 가장 높은 트럼프 카드가 트릭을 땁니다</li>
      </ul>

      <h3>4. 트럼프 (Trump)</h3>
      <p>비딩에서 결정된 <strong>트럼프 수트</strong>는 다른 모든 수트보다 강합니다. 리드된 수트가 없을 때 트럼프를 내면 이를 <strong>러프(Ruff)</strong>라고 합니다.</p>

      <h3>5. 디스카드 (Discard)</h3>
      <p>리드된 수트가 없고 트럼프도 내지 않으려면, 아무 카드나 낼 수 있습니다. 이를 <strong>디스카드</strong>라고 하며, 이 카드로는 트릭을 딸 수 없습니다.</p>

      <h2>디클레어러와 더미</h2>
      <p>비딩이 끝나면 세 가지 역할이 정해집니다:</p>
      <ul>
        <li><strong>디클레어러 (Declarer)</strong>: 최종 계약의 트럼프 수트(또는 NT)를 처음 비딩한 팀의 그 수트를 처음 부른 플레이어. 자기 핸드와 더미의 핸드 모두를 플레이합니다.</li>
        <li><strong>더미 (Dummy)</strong>: 디클레어러의 파트너. 오프닝 리드 후 카드를 모두 공개하며, 이후 디클레어러의 지시에 따라 카드를 냅니다.</li>
        <li><strong>디펜더 (Defenders)</strong>: 상대 팀의 두 플레이어. 디클레어러가 계약을 달성하지 못하도록 방어합니다.</li>
      </ul>

      <div class="highlight-box success">
        <h4>✅ 플레이 순서 정리</h4>
        <p>1. 디클레어러 왼쪽 디펜더가 오프닝 리드 → 2. 더미의 카드 공개 → 3. 시계 방향으로 카드 플레이 → 4. 트릭 완료 → 5. 트릭을 딴 사람이 다음 리드</p>
      </div>
    `,
    quiz: {
      question: '리드된 수트의 카드가 내 핸드에 있을 때 어떻게 해야 하나요?',
      options: [
        '아무 카드나 낼 수 있다',
        '반드시 같은 수트를 내야 한다',
        '트럼프를 내야 한다',
        '가장 높은 카드를 내야 한다'
      ],
      answer: 1,
      explanation: '브릿지에서 "수트 따르기(Follow Suit)" 규칙에 따라, 리드된 수트의 카드가 있으면 반드시 같은 수트의 카드를 내야 합니다.'
    }
  },
  {
    id: 'bidding',
    step: 3,
    title: '비딩 (경매)',
    description: '비딩의 기본 구조와 진행 방법을 배웁니다.',
    icon: '🔨',
    content: `
      <h2>비딩이란?</h2>
      <p>비딩(경매/Auction)은 어떤 팀이 <strong>어떤 트럼프 수트(또는 노트럼프)로 몇 트릭을 딸 것인지</strong> 약속하는 과정입니다. 이 약속을 <strong>계약(Contract)</strong>이라고 합니다.</p>

      <h2>비딩의 구조</h2>
      <p>비드는 <strong>숫자 + 수트/NT</strong>의 형태입니다. 숫자는 <strong>6을 초과하여 따겠다고 약속하는 트릭 수</strong>입니다.</p>

      <table class="data-table">
        <thead><tr><th>비드</th><th>의미</th><th>필요 트릭</th></tr></thead>
        <tbody>
          <tr><td>1♣</td><td>클럽을 트럼프로 7트릭 이상</td><td>6 + 1 = 7 트릭</td></tr>
          <tr><td>2♥</td><td>하트를 트럼프로 8트릭 이상</td><td>6 + 2 = 8 트릭</td></tr>
          <tr><td>3NT</td><td>노트럼프로 9트릭 이상</td><td>6 + 3 = 9 트릭</td></tr>
          <tr><td>7♠</td><td>스페이드를 트럼프로 13트릭 전부</td><td>6 + 7 = 13 트릭</td></tr>
        </tbody>
      </table>

      <h2>비딩 진행 규칙</h2>
      <ol>
        <li><strong>딜러</strong>가 첫 번째로 비딩합니다</li>
        <li><strong>시계 방향</strong>으로 차례가 돌아갑니다</li>
        <li>각 플레이어는 다음 중 하나를 선택합니다:
          <ul>
            <li><strong>비드 (Bid)</strong>: 이전 비드보다 높은 비드를 합니다</li>
            <li><strong>패스 (Pass)</strong>: 비딩에 참여하지 않습니다</li>
            <li><strong>더블 (Double)</strong>: 상대팀의 마지막 비드에 대해 "그 계약을 못 달성할 것이다"라고 도전합니다</li>
            <li><strong>리더블 (Redouble)</strong>: 더블에 대해 "아니, 반드시 달성하겠다"라고 응답합니다</li>
          </ul>
        </li>
        <li>마지막 비드 이후 <strong>연속으로 3명이 패스</strong>하면 비딩이 종료됩니다</li>
      </ol>

      <div class="highlight-box">
        <h4>💡 비드의 높낮이</h4>
        <p>새로운 비드는 이전 비드보다 높아야 합니다. 같은 레벨에서는 수트 순위(♣ < ♦ < ♥ < ♠ < NT)를 따릅니다.<br>
        예: 1♥ 다음에 1♠는 가능하지만, 1♥ 다음에 1♦는 불가능합니다. 1♦를 비딩하려면 최소 2♦를 불러야 합니다.</p>
      </div>

      <h2>계약의 결정</h2>
      <p>비딩이 끝나면:</p>
      <ul>
        <li>마지막 비드가 <strong>최종 계약(Final Contract)</strong>이 됩니다</li>
        <li>그 계약의 수트를 <strong>처음 비딩한 사람</strong>이 <strong>디클레어러</strong>가 됩니다</li>
        <li>디클레어러의 파트너가 <strong>더미</strong>가 됩니다</li>
      </ul>

      <h2>패스아웃</h2>
      <p>4명 모두 처음부터 패스하면 그 딜은 <strong>패스아웃(Pass Out)</strong>되어 점수 없이 다음 딜로 넘어갑니다.</p>

      <div class="highlight-box warning">
        <h4>⚠️ 아시안게임 특별 규정</h4>
        <p>아시안게임에서는 파트너 사이 부정 신호를 방지하기 위해 테이블 대각선으로 <strong>스크린</strong>이 설치됩니다. 비딩은 <strong>비딩 박스</strong>를 사용하여 조용히 진행됩니다.</p>
      </div>
    `,
    quiz: {
      question: '비딩에서 비드 "2♥"는 몇 트릭을 따겠다는 의미인가요?',
      options: ['2 트릭', '6 트릭', '8 트릭', '10 트릭'],
      answer: 2,
      explanation: '비드의 숫자는 6을 초과하는 트릭 수를 의미합니다. 따라서 2♥은 6 + 2 = 8 트릭을 따겠다는 약속입니다.'
    }
  },
  {
    id: 'scoring',
    step: 4,
    title: '스코어링 시스템',
    description: '점수 계산 방법과 보너스 체계를 배웁니다.',
    icon: '📊',
    content: `
      <h2>스코어링 개요</h2>
      <p>브릿지에서 점수는 <strong>계약을 달성했는지 여부</strong>와 <strong>얼마나 많은 트릭을 땄는지</strong>에 따라 결정됩니다. 점수를 이해하려면 먼저 몇 가지 핵심 개념을 알아야 합니다.</p>

      <h2>핵심 개념: 레벨(Level)과 Odd Trick</h2>
      <p>비딩에서 사용하는 숫자를 <strong>레벨(Level)</strong>이라고 합니다. 레벨은 1부터 7까지 있으며, 각 레벨은 <strong>"6 + 레벨 수"만큼의 트릭을 딸 것</strong>을 약속합니다.</p>
      <p>왜 6을 더할까요? 13트릭 중 처음 6트릭은 기본으로 간주되어 이를 <strong>"북(Book)"</strong>이라고 부릅니다. 점수는 이 6트릭을 <strong>초과한 트릭</strong>에 대해서만 부여되며, 이를 <strong>"Odd Trick"</strong>이라고 합니다.</p>

      <table class="data-table">
        <thead><tr><th>비드</th><th>레벨</th><th>필요 트릭</th><th>Odd Trick 수</th></tr></thead>
        <tbody>
          <tr><td>1♥</td><td>1</td><td>6 + 1 = <strong>7</strong> 트릭</td><td>1개</td></tr>
          <tr><td>2♠</td><td>2</td><td>6 + 2 = <strong>8</strong> 트릭</td><td>2개</td></tr>
          <tr><td>3NT</td><td>3</td><td>6 + 3 = <strong>9</strong> 트릭</td><td>3개</td></tr>
          <tr><td>4♥</td><td>4</td><td>6 + 4 = <strong>10</strong> 트릭</td><td>4개</td></tr>
          <tr><td>6♠</td><td>6</td><td>6 + 6 = <strong>12</strong> 트릭</td><td>6개</td></tr>
          <tr><td>7NT</td><td>7</td><td>6 + 7 = <strong>13</strong> 트릭 (전부!)</td><td>7개</td></tr>
        </tbody>
      </table>

      <h2>트릭 점수 (Contract Points)</h2>
      <p>계약을 달성하면 <strong>Odd Trick(레벨 수) × 수트별 점수</strong>로 트릭 점수를 받습니다. 수트에 따라 트릭당 점수가 다릅니다:</p>

      <table class="data-table">
        <thead><tr><th>수트</th><th>트릭당 점수</th><th>설명</th></tr></thead>
        <tbody>
          <tr><td>♣ 클럽 / ♦ 다이아몬드</td><td>20점</td><td>마이너 수트 (점수가 낮음)</td></tr>
          <tr><td>♥ 하트 / ♠ 스페이드</td><td>30점</td><td>메이저 수트 (점수가 높음)</td></tr>
          <tr><td>NT 노트럼프</td><td>첫 트릭 40점, 이후 30점</td><td>가장 점수가 유리</td></tr>
        </tbody>
      </table>

      <div class="highlight-box">
        <h4>📝 예시: 4♥ 계약의 트릭 점수 계산</h4>
        <p>4♥ 계약을 달성했다면:</p>
        <ul>
          <li>레벨 = <strong>4</strong>, 수트 = ♥ 하트 (메이저, 트릭당 <strong>30점</strong>)</li>
          <li>Odd Trick 수 = 4개</li>
          <li>트릭 점수 = <strong>30점 × 4 = 120점</strong></li>
        </ul>
        <p>즉, 6트릭(북)을 넘어 4트릭을 더 따겠다고 약속했고, 그 4트릭 각각에 30점씩 부여되는 것입니다.</p>
      </div>

      <div class="highlight-box">
        <h4>📝 예시: 다양한 계약의 트릭 점수</h4>
        <table class="data-table">
          <thead><tr><th>계약</th><th>계산</th><th>트릭 점수</th></tr></thead>
          <tbody>
            <tr><td>2♣</td><td>20점 × 2 = </td><td><strong>40점</strong></td></tr>
            <tr><td>3♦</td><td>20점 × 3 = </td><td><strong>60점</strong></td></tr>
            <tr><td>1♠</td><td>30점 × 1 = </td><td><strong>30점</strong></td></tr>
            <tr><td>4♥</td><td>30점 × 4 = </td><td><strong>120점</strong></td></tr>
            <tr><td>1NT</td><td>40점 = </td><td><strong>40점</strong></td></tr>
            <tr><td>3NT</td><td>40점 + 30점 + 30점 = </td><td><strong>100점</strong></td></tr>
          </tbody>
        </table>
      </div>

      <h2>게임(Game)과 파트스코어(Partscore)</h2>
      <p>한 딜에서 트릭 점수의 합이 <strong>100점 이상</strong>이면 <strong>게임(Game)</strong>이라고 하고, 큰 보너스를 받습니다. 100점 미만이면 <strong>파트스코어(Partscore)</strong>입니다.</p>
      <p>따라서 게임을 달성하기 위해 필요한 <strong>최소 계약</strong>은:</p>
      <ul>
        <li><strong>3NT</strong> = 40 + 30 + 30 = 100점 ✅ (9트릭만 따면 됨!)</li>
        <li><strong>4♥ / 4♠</strong> = 30 × 4 = 120점 ✅ (10트릭 필요)</li>
        <li><strong>5♣ / 5♦</strong> = 20 × 5 = 100점 ✅ (11트릭 필요)</li>
      </ul>

      <div class="info-tip">
        <span class="tip-icon">💡</span>
        <span class="tip-text">NT와 메이저 수트가 마이너 수트보다 적은 트릭으로 게임을 달성할 수 있어 <strong>선호</strong>됩니다. 이것이 비딩에서 메이저 수트 피트를 찾고, 그렇지 않으면 NT를 목표로 하는 이유입니다.</span>
      </div>

      <h2>더블(Double)과 리더블(Redouble)</h2>
      <p>3단계 비딩에서 배운 <strong>더블</strong>과 <strong>리더블</strong>은 점수에도 큰 영향을 줍니다:</p>
      <ul>
        <li><strong>더블(Double, X)</strong>: 상대팀의 계약에 대해 "그 계약을 못 달성할 것이다"라고 선언하는 것입니다. 계약이 더블되면:
          <ul>
            <li>달성 시: 트릭 점수가 <strong>2배</strong>가 되고, 추가 보너스 50점</li>
            <li>실패 시: 페널티가 <strong>크게 증가</strong></li>
          </ul>
        </li>
        <li><strong>리더블(Redouble, XX)</strong>: 더블에 대해 "반드시 달성하겠다"라고 재선언하는 것입니다. 리더블되면:
          <ul>
            <li>달성 시: 트릭 점수가 <strong>4배</strong>가 되고, 추가 보너스 100점</li>
            <li>실패 시: 페널티가 <strong>더욱 크게 증가</strong></li>
          </ul>
        </li>
      </ul>

      <div class="highlight-box warning">
        <h4>⚠️ 더블의 효과 예시</h4>
        <p><strong>2♠ 계약</strong> (기본 트릭 점수: 30 × 2 = 60점)</p>
        <ul>
          <li><strong>언더블드(기본)</strong>: 60점 → 파트스코어</li>
          <li><strong>더블드(X)</strong>: 60 × 2 = 120점 → <strong>게임으로 승격!</strong> + 보너스 50점</li>
          <li><strong>리더블드(XX)</strong>: 60 × 4 = 240점 → <strong>게임으로 승격!</strong> + 보너스 100점</li>
        </ul>
        <p>단, 실패하면 그만큼 페널티도 커지므로 위험과 보상이 공존합니다.</p>
      </div>

      <h2>취약성 (Vulnerability)</h2>
      <p><strong>취약성(Vulnerability)</strong>은 점수 배율을 결정하는 상태입니다. 각 팀은 <strong>"취약(Vulnerable)"</strong> 또는 <strong>"비취약(Non-Vulnerable)"</strong> 상태 중 하나입니다.</p>

      <h3>취약성의 의미</h3>
      <ul>
        <li><strong>취약(Vulnerable)</strong> 상태: 게임 보너스가 <strong>더 크지만</strong>, 실패 시 페널티도 <strong>더 무겁습니다</strong>. 즉, 고위험-고보상 상태입니다.</li>
        <li><strong>비취약(Non-Vulnerable)</strong> 상태: 게임 보너스는 상대적으로 <strong>적지만</strong>, 실패 시 페널티도 <strong>가볍습니다</strong>. 즉, 저위험-저보상 상태입니다.</li>
      </ul>

      <h3>취약성은 어떻게 결정되나요?</h3>
      <p>듀플리케이트 브릿지에서는 <strong>보드 번호</strong>에 따라 취약성이 미리 정해져 있습니다. 플레이어가 선택하는 것이 아닙니다!</p>
      <table class="data-table">
        <thead><tr><th>보드 번호</th><th>딜러</th><th>취약 팀</th></tr></thead>
        <tbody>
          <tr><td>1, 8, 11, 14</td><td>-</td><td><strong>없음</strong> (양 팀 모두 비취약)</td></tr>
          <tr><td>2, 5, 12, 15</td><td>-</td><td><strong>N-S</strong> 팀만 취약</td></tr>
          <tr><td>3, 6, 9, 16</td><td>-</td><td><strong>E-W</strong> 팀만 취약</td></tr>
          <tr><td>4, 7, 10, 13</td><td>-</td><td><strong>양 팀 모두</strong> 취약</td></tr>
        </tbody>
      </table>

      <div class="info-tip">
        <span class="tip-icon">💡</span>
        <span class="tip-text">취약성은 비딩 전략에 영향을 줍니다. 취약 상태에서는 실패 페널티가 크므로 <strong>더 신중하게</strong> 비딩해야 하고, 비취약 상태에서는 좀 더 <strong>공격적으로</strong> 비딩할 수 있습니다.</span>
      </div>

      <h2>보너스 점수</h2>

      <h3>게임 보너스</h3>
      <p>트릭 점수가 100점 이상(게임)이면 추가 보너스를 받습니다:</p>
      <table class="data-table">
        <thead><tr><th>상태</th><th>보너스</th></tr></thead>
        <tbody>
          <tr><td>비취약 게임 달성</td><td>+300점</td></tr>
          <tr><td>취약 게임 달성</td><td>+500점</td></tr>
          <tr><td>파트스코어 달성 (100점 미만)</td><td>+50점</td></tr>
        </tbody>
      </table>

      <h3>슬램 보너스</h3>
      <p><strong>슬램(Slam)</strong>은 매우 높은 레벨의 계약을 달성하는 것으로, 큰 보너스를 받습니다:</p>
      <ul>
        <li><strong>Small Slam (스몰 슬램)</strong>: <strong>6레벨</strong> 계약 달성 = 총 <strong>12트릭</strong>을 따야 함 (13트릭 중 1트릭만 내줄 수 있음)</li>
        <li><strong>Grand Slam (그랜드 슬램)</strong>: <strong>7레벨</strong> 계약 달성 = 총 <strong>13트릭 전부</strong>를 따야 함 (하나도 내주면 안 됨!)</li>
      </ul>
      <table class="data-table">
        <thead><tr><th>슬램 종류</th><th>레벨</th><th>필요 트릭</th><th>비취약 보너스</th><th>취약 보너스</th></tr></thead>
        <tbody>
          <tr><td>Small Slam</td><td>6</td><td>12트릭</td><td>+500점</td><td>+750점</td></tr>
          <tr><td>Grand Slam</td><td>7</td><td>13트릭</td><td>+1000점</td><td>+1500점</td></tr>
        </tbody>
      </table>

      <div class="highlight-box success">
        <h4>📝 예시: 6♠ 스몰 슬램 (취약)</h4>
        <p>6♠ 계약을 취약 상태에서 달성하면:</p>
        <ul>
          <li>트릭 점수: 30 × 6 = <strong>180점</strong></li>
          <li>게임 보너스 (100점 이상이므로): <strong>+500점</strong></li>
          <li>슬램 보너스: <strong>+750점</strong></li>
          <li><strong>총합: 180 + 500 + 750 = 1,430점!</strong></li>
        </ul>
      </div>

      <h2>언더트릭 페널티</h2>
      <p>계약을 달성하지 못하면 <strong>상대팀</strong>에게 페널티 점수가 부여됩니다. 부족한 트릭(<strong>언더트릭</strong>)마다 페널티가 쌓입니다.</p>

      <table class="data-table">
        <thead><tr><th>상태</th><th>언더트릭 1개당</th><th>설명</th></tr></thead>
        <tbody>
          <tr><td>비취약 (언더블드)</td><td>50점</td><td>기본 페널티</td></tr>
          <tr><td>취약 (언더블드)</td><td>100점</td><td>취약이므로 2배</td></tr>
          <tr><td>비취약 (더블드)</td><td>첫 100, 이후 200, 4번째부터 300점</td><td>더블로 인해 대폭 증가</td></tr>
          <tr><td>취약 (더블드)</td><td>첫 200, 이후 300점</td><td>취약 + 더블로 최대 페널티</td></tr>
        </tbody>
      </table>

      <div class="highlight-box warning">
        <h4>📝 예시: 4♥ 계약에서 2개 언더트릭</h4>
        <p>4♥ 계약(10트릭 필요)에서 8트릭만 따서 <strong>2개 언더트릭</strong>이 발생한 경우:</p>
        <ul>
          <li><strong>비취약, 언더블드</strong>: 50 × 2 = <strong>100점</strong> 페널티</li>
          <li><strong>취약, 언더블드</strong>: 100 × 2 = <strong>200점</strong> 페널티</li>
          <li><strong>비취약, 더블드</strong>: 100 + 200 = <strong>300점</strong> 페널티</li>
          <li><strong>취약, 더블드</strong>: 200 + 300 = <strong>500점</strong> 페널티</li>
        </ul>
        <p>이 점수는 디클레어러 팀이 아니라 <strong>상대(디펜더) 팀</strong>에게 주어집니다.</p>
      </div>

      <h2>오버트릭</h2>
      <p><strong>오버트릭(Overtrick)</strong>은 계약에서 약속한 것보다 <strong>더 많은 트릭을 딴 경우</strong>의 추가 트릭입니다. 오버트릭에 대해 추가 점수를 받습니다.</p>

      <table class="data-table">
        <thead><tr><th>상태</th><th>오버트릭 1개당</th><th>설명</th></tr></thead>
        <tbody>
          <tr><td>언더블드 (마이너)</td><td>20점</td><td>일반 트릭 점수와 동일</td></tr>
          <tr><td>언더블드 (메이저/NT)</td><td>30점</td><td>일반 트릭 점수와 동일</td></tr>
          <tr><td>더블드 + 비취약</td><td>100점</td><td>더블 상태에서 추가 달성 보상</td></tr>
          <tr><td>더블드 + 취약</td><td>200점</td><td>가장 높은 오버트릭 보상</td></tr>
          <tr><td>리더블드 + 비취약</td><td>200점</td><td>리더블 보상</td></tr>
          <tr><td>리더블드 + 취약</td><td>400점</td><td>최대 보상</td></tr>
        </tbody>
      </table>

      <div class="highlight-box success">
        <h4>📝 예시: 3NT 계약에서 1 오버트릭</h4>
        <p>3NT 계약(9트릭 필요)에서 10트릭을 딴 경우 (비취약, 언더블드):</p>
        <ul>
          <li>트릭 점수: 40 + 30 + 30 = <strong>100점</strong></li>
          <li>게임 보너스 (비취약): <strong>+300점</strong></li>
          <li>오버트릭 1개: <strong>+30점</strong> (NT 추가 트릭은 30점)</li>
          <li><strong>총합: 100 + 300 + 30 = 430점</strong></li>
        </ul>
      </div>

      <h2>전체 점수 계산 종합 예시</h2>
      <div class="highlight-box">
        <h4>📝 종합 예시: 4♠ 더블드, 취약, 11트릭 달성</h4>
        <p>4♠ 계약이 더블 상태에서, 취약 팀이 11트릭을 따서 1 오버트릭:</p>
        <ol>
          <li>트릭 점수: 30 × 4 = 120 → 더블이므로 × 2 = <strong>240점</strong></li>
          <li>게임 보너스 (취약, 트릭 점수 100 이상): <strong>+500점</strong></li>
          <li>더블 달성 보너스: <strong>+50점</strong></li>
          <li>오버트릭 1개 (더블드 + 취약): <strong>+200점</strong></li>
          <li><strong>총합: 240 + 500 + 50 + 200 = 990점!</strong></li>
        </ol>
      </div>
    `,
    quiz: {
      question: '4♠ 계약을 비취약 상태에서 달성하면 기본 트릭 점수는 얼마인가요?',
      options: ['80점', '100점', '120점', '150점'],
      answer: 2,
      explanation: '스페이드(메이저 수트)는 트릭당 30점이므로, 4개의 odd trick × 30 = 120점입니다.'
    }
  },
  {
    id: 'duplicate',
    step: 5,
    title: '브릿지 게임 방식',
    description: '러버 브릿지와 듀플리케이트 브릿지, 두 가지 게임 방식을 배웁니다.',
    icon: '🏆',
    content: `
      <h2>브릿지의 두 가지 게임 방식</h2>
      <p>브릿지는 크게 <strong>두 가지 방식</strong>으로 플레이됩니다:</p>
      <ul>
        <li><strong>러버 브릿지 (Rubber Bridge)</strong>: 가정이나 클럽에서 즐기는 전통적인 방식</li>
        <li><strong>듀플리케이트 브릿지 (Duplicate Bridge)</strong>: 아시안게임 등 공식 대회에서 사용하는 방식</li>
      </ul>
      <p>카드 플레이와 비딩 규칙은 동일하지만, <strong>점수 계산 방식과 게임 진행 구조</strong>가 다릅니다.</p>

      <h2>🃏 러버 브릿지 (Rubber Bridge)</h2>
      <p>러버 브릿지는 브릿지의 <strong>원래 형태</strong>로, 4명이 한 테이블에서 연속적으로 딜을 플레이합니다.</p>

      <h3>러버(Rubber)란?</h3>
      <p><strong>러버(Rubber)</strong>는 러버 브릿지의 한 세트를 의미합니다. 한 팀이 <strong>게임(Game)을 2번 먼저 이기면</strong> 러버가 종료됩니다.</p>

      <div class="highlight-box">
        <h4>💡 러버의 구조</h4>
        <ul>
          <li>한 딜에서 트릭 점수 합계가 <strong>100점 이상</strong>이면 → 게임 1승</li>
          <li><strong>게임 2승</strong>을 먼저 달성한 팀이 러버를 이깁니다</li>
          <li>러버는 최소 2딜(2-0), 최대 수십 딜이 걸릴 수 있습니다</li>
        </ul>
      </div>

      <h3>Above / Below the Line (선 위/아래 점수)</h3>
      <p>러버 브릿지의 가장 독특한 특징은 점수판이 <strong>가로 선으로 나뉜다</strong>는 것입니다:</p>

      <table class="data-table">
        <thead><tr><th>구분</th><th>기록되는 점수</th><th>역할</th></tr></thead>
        <tbody>
          <tr><td><strong>Below the Line (선 아래)</strong></td><td>계약 달성 시 트릭 점수만</td><td>100점에 도달하면 <strong>게임 1승</strong></td></tr>
          <tr><td><strong>Above the Line (선 위)</strong></td><td>오버트릭, 페널티, 보너스, 슬램 보너스, 아너 보너스 등</td><td>최종 총점에 합산</td></tr>
        </tbody>
      </table>

      <div class="highlight-box">
        <h4>📝 핵심 포인트</h4>
        <p>"선 아래" 점수만 게임 달성 여부를 결정합니다. 오버트릭이나 보너스는 총점에는 기여하지만 게임 진행에는 영향을 주지 않습니다.</p>
        <p>또한 선 아래 점수는 <strong>여러 딜에 걸쳐 누적</strong>됩니다. 예를 들어 2♠(60점)을 달성하고, 다음 딜에서 2♥(60점)를 달성하면 합계 120점으로 게임을 이깁니다!</p>
      </div>

      <h3>취약성(Vulnerability)의 변화</h3>
      <p>러버 브릿지에서는 취약성이 <strong>게임 진행에 따라 자동으로 변합니다</strong>:</p>
      <ul>
        <li>러버 시작 시: 양 팀 모두 <strong>비취약</strong></li>
        <li>게임 1승을 달성한 팀: <strong>취약</strong> 상태로 전환</li>
        <li>아직 0승인 팀: <strong>비취약</strong> 유지</li>
      </ul>

      <div class="info-tip">
        <span class="tip-icon">💡</span>
        <span class="tip-text">게임 1승을 가진 팀이 취약 상태가 되어 보너스와 페널티 모두 커집니다. 이것은 앞서가는 팀에게 더 큰 위험을 디자인한 것으로, 균형 잡힌 게임을 만듭니다.</span>
      </div>

      <h3>게임 승리 시 처리</h3>
      <p>한 팀이 게임(선 아래 100점 이상)을 달성하면:</p>
      <ol>
        <li>선 아래에 <strong>가로 선</strong>을 그어 새 게임 시작을 표시합니다</li>
        <li><strong>양 팀 모두</strong> 선 아래 점수가 0으로 리셋됩니다</li>
        <li>게임을 이긴 팀은 취약 상태가 됩니다</li>
        <li>다음 딜부터 새 게임이 시작됩니다</li>
      </ol>

      <h3>러버 보너스</h3>
      <p>한 팀이 게임 2승을 달성하여 러버를 이기면 보너스를 받습니다:</p>
      <table class="data-table">
        <thead><tr><th>러버 결과</th><th>보너스</th></tr></thead>
        <tbody>
          <tr><td>2-0으로 승리 (상대 0승)</td><td><strong>+700점</strong></td></tr>
          <tr><td>2-1로 승리 (상대 1승)</td><td><strong>+500점</strong></td></tr>
        </tbody>
      </table>

      <h3>아너 보너스 (Honors)</h3>
      <p>러버 브릿지에서만 적용되는 특별 보너스입니다. 한 플레이어의 핸드에 <strong>트럼프 수트의 높은 카드</strong>가 모여 있으면 보너스를 받습니다:</p>
      <table class="data-table">
        <thead><tr><th>조건</th><th>보너스</th></tr></thead>
        <tbody>
          <tr><td>트럼프 수트의 A, K, Q, J, 10 중 <strong>4장</strong> 보유</td><td><strong>+100점</strong></td></tr>
          <tr><td>트럼프 수트의 A, K, Q, J, 10 <strong>5장 모두</strong> 보유</td><td><strong>+150점</strong></td></tr>
          <tr><td>NT 계약에서 <strong>4 에이스</strong> 모두 보유</td><td><strong>+150점</strong></td></tr>
        </tbody>
      </table>

      <div class="highlight-box success">
        <h4>📝 예시: 러버 브릿지 진행 과정</h4>
        <p>N-S 팀 vs E-W 팀으로 러버를 시작합니다:</p>
        <ol>
          <li><strong>딜 1</strong>: N-S가 2♠ 달성 → 선 아래에 60점 기록 (양 팀 비취약)</li>
          <li><strong>딜 2</strong>: E-W가 3NT 달성 → 선 아래에 100점 기록 → <strong>E-W 게임 1승!</strong></li>
          <li>선을 긋고, 양 팀 선 아래 점수 0으로 리셋. E-W는 이제 <strong>취약</strong></li>
          <li><strong>딜 3</strong>: N-S가 4♥ 달성 → 선 아래에 120점 기록 → <strong>N-S 게임 1승!</strong></li>
          <li>선을 긋고, 다시 리셋. 이제 <strong>양 팀 모두 취약</strong> (각 1승)</li>
          <li><strong>딜 4</strong>: N-S가 3NT 달성 → 선 아래에 100점 기록 → <strong>N-S 게임 2승! 러버 승리!</strong></li>
          <li>N-S에게 러버 보너스 <strong>+500점</strong> (2-1 승리)</li>
          <li>최종: 선 위 + 선 아래 모든 점수를 합산하여 승자와 점수 차이 결정</li>
        </ol>
      </div>

      <h2>🏆 듀플리케이트 브릿지 (Duplicate Bridge)</h2>
      <p>러버 브릿지와 달리, <strong>듀플리케이트 브릿지</strong>는 같은 카드 배분을 여러 테이블에서 플레이하여 <strong>운이 아닌 실력</strong>으로 결과를 비교합니다. 이것이 아시안게임에서 사용되는 공식 형식입니다.</p>

      <h3>러버 브릿지와의 핵심 차이점</h3>
      <ul>
        <li>점수가 누적되지 않음 — 매 딜(보드)이 <strong>독립적으로</strong> 채점됩니다</li>
        <li>취약성이 게임 진행과 무관하게 <strong>보드 번호로 결정</strong>됩니다</li>
        <li>"선 위/아래" 구분이 없고, <strong>한 딜의 총점</strong>으로 비교합니다</li>
        <li>아너 보너스가 <strong>적용되지 않습니다</strong></li>
        <li>같은 카드 배분을 다른 테이블에서도 플레이하므로 <strong>운의 요소가 최소화</strong>됩니다</li>
      </ul>

      <h3>보드 (Board)</h3>
      <p>각 딜의 카드는 <strong>보드</strong>에 넣어 보관합니다. 보드에는 다음 정보가 표시됩니다:</p>
      <ul>
        <li><strong>보드 번호</strong></li>
        <li><strong>딜러</strong> (누가 첫 번째로 비딩하는지)</li>
        <li><strong>취약성</strong> (어느 팀이 취약한지)</li>
      </ul>

      <div class="highlight-box">
        <h4>💡 취약성 패턴</h4>
        <table class="data-table">
          <thead><tr><th>보드</th><th>딜러</th><th>취약</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>North</td><td>없음</td></tr>
            <tr><td>2</td><td>East</td><td>N-S</td></tr>
            <tr><td>3</td><td>South</td><td>E-W</td></tr>
            <tr><td>4</td><td>West</td><td>모두</td></tr>
          </tbody>
        </table>
        <p>이 패턴이 4보드마다 반복됩니다 (보드 5 = 보드 1과 동일한 패턴, 취약성은 순환).</p>
      </div>

      <h3>스코어링 방식</h3>

      <h4>IMP (International Match Points)</h4>
      <p>아시안게임 팀전에서 사용됩니다. 두 팀 각각의 같은 보드에서의 점수 차이를 <strong>IMP 변환표</strong>를 사용하여 변환합니다.</p>
      <table class="data-table">
        <thead><tr><th>점수 차이</th><th>IMP</th></tr></thead>
        <tbody>
          <tr><td>20-40</td><td>1</td></tr>
          <tr><td>50-80</td><td>2</td></tr>
          <tr><td>90-120</td><td>3</td></tr>
          <tr><td>130-160</td><td>4</td></tr>
          <tr><td>170-210</td><td>5</td></tr>
          <tr><td>220-260</td><td>6</td></tr>
          <tr><td>270-310</td><td>7</td></tr>
          <tr><td>320-360</td><td>8</td></tr>
          <tr><td>370-420</td><td>9</td></tr>
          <tr><td>430-490</td><td>10</td></tr>
          <tr><td>750-890</td><td>13</td></tr>
          <tr><td>1500-1740</td><td>17</td></tr>
          <tr><td>4000+</td><td>24</td></tr>
        </tbody>
      </table>

      <h4>매치포인트 (Matchpoint)</h4>
      <p>페어 이벤트에서 사용됩니다. 같은 보드를 플레이한 다른 모든 페어와 점수를 비교하여, 더 좋은 점수를 받을 때마다 1 매치포인트를 얻습니다.</p>

      <h2>두 방식 비교</h2>
      <table class="data-table">
        <thead><tr><th>항목</th><th>러버 브릿지</th><th>듀플리케이트 브릿지</th></tr></thead>
        <tbody>
          <tr><td>용도</td><td>가정, 클럽, 캐주얼</td><td>공식 대회, 아시안게임</td></tr>
          <tr><td>점수 누적</td><td>여러 딜에 걸쳐 누적</td><td>매 딜 독립 채점</td></tr>
          <tr><td>승리 조건</td><td>게임 2승 (러버 완료)</td><td>IMP/매치포인트 합산</td></tr>
          <tr><td>취약성 결정</td><td>게임 진행에 따라 자동 변경</td><td>보드 번호로 미리 결정</td></tr>
          <tr><td>운/실력 비율</td><td>운의 영향 큼</td><td>운 최소화, 실력 중심</td></tr>
          <tr><td>아너 보너스</td><td>있음 (100~150점)</td><td>없음</td></tr>
          <tr><td>러버 보너스</td><td>있음 (500~700점)</td><td>없음</td></tr>
          <tr><td>카드 배분</td><td>매번 새로 셔플</td><td>같은 배분을 여러 테이블에서 사용</td></tr>
        </tbody>
      </table>

      <h2>아시안게임 특별 규정</h2>
      <ul>
        <li><strong>스크린</strong>: 테이블을 대각선으로 가로지르는 스크린으로 파트너 간 시각적 신호를 차단합니다</li>
        <li><strong>비딩 박스</strong>: 음성 비딩 대신 카드형 비딩 박스를 사용합니다</li>
        <li><strong>공용 영어 용어</strong>: "No Trump", "Pass", "Double" 등 표준 영어 용어를 사용합니다</li>
        <li><strong>WBF 규정</strong>: World Bridge Federation의 2017년판 Laws of Duplicate Bridge를 따릅니다</li>
        <li><strong>시간 제한</strong>: 각 보드당 제한 시간이 있으며, 느린 플레이에 대한 페널티가 있습니다</li>
      </ul>

      <div class="highlight-box success">
        <h4>✅ 축하합니다!</h4>
        <p>기본 규칙 학습을 모두 완료했습니다! 러버 브릿지와 듀플리케이트 브릿지의 차이를 이해했으니, 이제 기술 학습 섹션에서 실력을 키우거나 게임 플레이에서 직접 브릿지를 즐겨보세요.</p>
      </div>
    `,
    quiz: {
      question: '아시안게임에서 파트너 간 부정 신호를 방지하기 위해 사용하는 것은?',
      options: ['블라인드폴드', '스크린', '헤드폰', '타이머'],
      answer: 1,
      explanation: '아시안게임에서는 테이블 대각선으로 스크린을 설치하여 파트너 간의 시각적 신호를 차단합니다.'
    }
  }
];

export function getRuleIds() {
  return rulesData.map(r => r.id);
}

export function getRuleById(id) {
  return rulesData.find(r => r.id === id);
}

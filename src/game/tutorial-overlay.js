// 게임 중 튜토리얼 오버레이

const tutorials = {
    dealing: {
        title: '🃏 카드 딜링',
        message: '52장의 카드가 4명에게 13장씩 나누어졌습니다. 당신은 South(남쪽) 플레이어입니다. 파트너는 North(북쪽)에 앉아 있습니다.'
    },
    bidding_start: {
        title: '🔨 비딩 시작',
        message: '이제 비딩(경매) 단계입니다. 비딩에서는 어떤 트럼프 수트로 몇 트릭을 따겠다고 약속합니다. 숫자는 6을 초과하는 트릭 수를 의미합니다. 예: "1♠" = 스페이드 트럼프로 7트릭 이상.'
    },
    bidding_your_turn: {
        title: '📢 당신의 비딩 차례',
        message: '당신의 핸드를 보고 비딩을 결정하세요. 13+ HCP면 오프닝 비드를, 그 미만이면 상황에 맞게 패스하거나 응답하세요. 아래 비딩 박스에서 선택하세요.'
    },
    bidding_pass: {
        title: '✋ Pass',
        message: '패스를 선택하면 이번 차례에 비딩에 참여하지 않습니다. 나중에 다시 비딩할 기회가 올 수 있습니다.'
    },
    bidding_done: {
        title: '📝 계약 확정',
        message: null // will be set dynamically
    },
    playing_start: {
        title: '🎮 플레이 시작',
        message: '디클레어러 왼쪽 플레이어가 첫 카드(오프닝 리드)를 냅니다. 그 후 더미의 카드가 공개됩니다.'
    },
    dummy_revealed: {
        title: '👐 더미 카드 공개',
        message: '더미(디클레어러의 파트너)의 카드가 공개되었습니다. 디클레어러는 자신의 핸드와 더미의 핸드 모두를 플레이합니다.'
    },
    your_play: {
        title: '🃏 카드를 내세요',
        message: null // dynamic
    },
    follow_suit: {
        title: '⚠️ 수트 따르기',
        message: '리드된 수트와 같은 수트의 카드가 있으면 반드시 같은 수트를 내야 합니다!'
    },
    trump_ruff: {
        title: '🎯 러프 (Ruff)',
        message: '리드된 수트가 없을 때 트럼프를 내면 "러프"라고 합니다. 트럼프는 다른 모든 수트보다 강합니다.'
    },
    trick_won: {
        title: '✅ 트릭 완료',
        message: null // dynamic
    },
    game_over: {
        title: '🏁 게임 종료',
        message: null // dynamic
    }
};

export class TutorialOverlay {
    constructor() {
        this.enabled = true;
        this.shownTutorials = new Set();
        this.overlayEl = null;
    }

    show(key, dynamicMessage) {
        if (!this.enabled) return Promise.resolve();

        const tutorial = tutorials[key];
        if (!tutorial) return Promise.resolve();

        // Don't show same tutorial twice in one game (except dynamic ones)
        if (!dynamicMessage && this.shownTutorials.has(key)) return Promise.resolve();
        this.shownTutorials.add(key);

        const message = dynamicMessage || tutorial.message;

        return new Promise(resolve => {
            this.remove();

            this.overlayEl = document.createElement('div');
            this.overlayEl.className = 'tutorial-overlay';
            this.overlayEl.innerHTML = `
        <div class="tutorial-bubble">
          <h3>${tutorial.title}</h3>
          <p>${message}</p>
          <button class="btn btn-primary" id="tutorial-ok">확인</button>
        </div>
      `;

            document.body.appendChild(this.overlayEl);

            // Close on button click
            const btn = document.getElementById('tutorial-ok');
            btn.addEventListener('click', () => {
                this.remove();
                resolve();
            });

            // Close on background click
            this.overlayEl.addEventListener('click', (e) => {
                if (e.target === this.overlayEl) {
                    this.remove();
                    resolve();
                }
            });
        });
    }

    remove() {
        if (this.overlayEl) {
            this.overlayEl.remove();
            this.overlayEl = null;
        }
    }

    reset() {
        this.shownTutorials.clear();
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

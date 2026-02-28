// 게임 플레이 페이지
import { BridgeEngine } from '../game/engine.js';
import { BridgeAI } from '../game/ai.js';
import { GameRenderer } from '../game/renderer.js';
import { TutorialOverlay } from '../game/tutorial-overlay.js';
import { incrementGamesPlayed } from '../utils/progress.js';

let engine = null;
let ai = null;
let renderer = null;
let tutorial = null;
let gameContainer = null;
let infoContainer = null;
let actionContainer = null;

export function renderPlay() {
    const page = document.createElement('div');
    page.className = 'page';
    page.innerHTML = `
    <div class="container">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;">
        <div>
          <div class="section-label">인터랙티브</div>
          <h1>🎮 게임 플레이</h1>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn btn-primary" id="new-game-btn">🃏 새 게임</button>
          <button class="btn btn-secondary" id="toggle-tutorial-btn">💡 튜토리얼 ON</button>
        </div>
      </div>

      <div class="info-tip" style="margin-bottom:1.5rem;">
        <span class="tip-icon">💡</span>
        <span class="tip-text">AI 상대와 브릿지를 플레이하면서 규칙과 기술을 실전에 적용해 보세요. 튜토리얼 모드에서는 각 단계마다 설명이 표시됩니다.</span>
      </div>

      <div id="game-container" class="game-container">
        <div class="game-table" id="game-table">
          <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); text-align:center; color:rgba(255,255,255,0.5);">
            <p style="font-size:2rem; margin-bottom:0.5rem;">♠ ♥ ♦ ♣</p>
            <p>"새 게임" 버튼을 눌러 시작하세요</p>
          </div>
        </div>
      </div>

      <div id="action-container" style="margin-top:1rem;"></div>
      <div id="info-container" style="margin-top:1rem;"></div>
    </div>
  `;

    setTimeout(() => {
        gameContainer = document.getElementById('game-table');
        infoContainer = document.getElementById('info-container');
        actionContainer = document.getElementById('action-container');

        document.getElementById('new-game-btn').addEventListener('click', startNewGame);

        const tutBtn = document.getElementById('toggle-tutorial-btn');
        tutBtn.addEventListener('click', () => {
            if (tutorial) {
                const enabled = tutorial.toggle();
                tutBtn.textContent = `💡 튜토리얼 ${enabled ? 'ON' : 'OFF'}`;
            }
        });
    }, 0);

    return page;
}

async function startNewGame() {
    engine = new BridgeEngine();
    ai = new BridgeAI(engine);
    renderer = new GameRenderer(gameContainer);
    tutorial = tutorial || new TutorialOverlay();
    tutorial.reset();

    engine.deal();
    incrementGamesPlayed();

    await tutorial.show('dealing');

    renderGameState();

    await tutorial.show('bidding_start');

    // Calculate HCP for player's hand
    const hcp = engine.getHCP(engine.hands.south);
    await tutorial.show('bidding_your_turn',
        `당신의 핸드를 보고 비딩을 결정하세요. 현재 HCP: <strong>${hcp}점</strong>. ${hcp >= 13 ? '오프닝 비드가 가능합니다!' : hcp >= 6 ? '파트너의 오프닝에 응답할 수 있습니다.' : '핸드가 약합니다. 패스를 고려하세요.'}`
    );

    runBiddingPhase();
}

function renderGameState() {
    if (!engine || !gameContainer) return;

    let tableHtml = '';

    // Determine what to show for each position
    const positions = ['south', 'west', 'north', 'east'];

    for (const pos of positions) {
        const cards = engine.hands[pos];
        const isSouth = pos === 'south';
        const isDummy = pos === engine.dummy && engine.dummyRevealed;
        const faceDown = !isSouth && !isDummy;

        let playable = [];
        if (engine.phase === 'playing' && engine.currentPlayer === pos) {
            if (isSouth || (isDummy && engine.declarer === 'south')) {
                playable = engine.getPlayableCards(pos);
            }
        }

        tableHtml += renderer.renderHand(cards, pos, faceDown, playable, isDummy);
    }

    // Trick area
    tableHtml += renderer.renderTrickArea(engine.currentTrick);

    gameContainer.innerHTML = tableHtml;

    // Add click handlers to playable cards
    if (engine.phase === 'playing') {
        gameContainer.querySelectorAll('.playing-card.playable').forEach(el => {
            el.style.cursor = 'pointer';
            el.addEventListener('click', () => {
                const cardId = el.dataset.cardId;
                const player = engine.currentPlayer;
                const card = engine.hands[player].find(c => c.id === cardId);
                if (card) {
                    handleCardPlay(player, card);
                }
            });
        });
    }

    // Info panel
    if (infoContainer) {
        let infoHtml = '';
        if (engine.phase !== 'dealing') {
            infoHtml += renderer.renderBidHistory(engine.bids, engine);
        }
        infoHtml += renderer.renderGameInfo(engine);
        infoContainer.innerHTML = infoHtml;
    }
}

function runBiddingPhase() {
    if (engine.phase !== 'bidding') return;

    if (engine.currentPlayer === 'south') {
        // Player's turn - show bidding box
        const validBids = engine.getValidBids();
        const biddingBox = renderer.renderBiddingBox(validBids, handleBid);
        actionContainer.innerHTML = '';
        actionContainer.appendChild(biddingBox);
    } else {
        // AI's turn
        actionContainer.innerHTML = `<div style="text-align:center; padding:1rem; color:var(--text-muted);">${engine.currentPlayer.toUpperCase()} 가 비딩 중...</div>`;

        setTimeout(() => {
            const bid = ai.decideBid(engine.currentPlayer);
            engine.makeBid(bid);
            renderGameState();

            if (engine.phase === 'bidding') {
                runBiddingPhase();
            } else if (engine.phase === 'playing') {
                startPlayPhase();
            } else if (engine.phase === 'passout') {
                actionContainer.innerHTML = `
          <div style="text-align:center; padding:2rem;">
            <h2>패스아웃</h2>
            <p style="color:var(--text-secondary);">4명 모두 패스하여 이 딜은 점수 없이 종료됩니다.</p>
            <button class="btn btn-primary" id="next-deal-btn" style="margin-top:1rem;">다음 딜</button>
          </div>
        `;
                document.getElementById('next-deal-btn')?.addEventListener('click', startNewGame);
            }
        }, 800);
    }
}

async function handleBid(bid) {
    engine.makeBid(bid);
    actionContainer.innerHTML = '';
    renderGameState();

    if (engine.phase === 'bidding') {
        runBiddingPhase();
    } else if (engine.phase === 'playing') {
        startPlayPhase();
    }
}

async function startPlayPhase() {
    const contract = engine.getContractString();
    const declarerName = engine.declarer === 'south' ? '나 (South)' : engine.declarer;

    await tutorial.show('bidding_done',
        `계약이 확정되었습니다: <strong>${contract}</strong><br>디클레어러: <strong>${declarerName}</strong><br>필요 트릭: <strong>${engine.contract.tricksNeeded}</strong>`
    );

    await tutorial.show('playing_start');

    actionContainer.innerHTML = '';
    renderGameState();
    runPlayPhase();
}

function runPlayPhase() {
    if (engine.phase !== 'playing') {
        if (engine.phase === 'scoring') {
            showGameResult();
        }
        return;
    }

    renderGameState();

    const currentPlayer = engine.currentPlayer;
    const isSouthTurn = currentPlayer === 'south';
    const isDummyTurn = currentPlayer === engine.dummy && engine.declarer === 'south';

    if (isSouthTurn || isDummyTurn) {
        // Player's turn - cards are clickable
        actionContainer.innerHTML = `
      <div style="text-align:center; padding:0.75rem; color:var(--accent-primary); font-size:0.95rem;">
        ${isDummyTurn ? '더미의 카드를 선택하세요' : '내 카드를 선택하세요'} 
        (트릭 ${engine.trickNumber}/13)
      </div>
    `;
    } else {
        // AI plays
        actionContainer.innerHTML = `<div style="text-align:center; padding:0.75rem; color:var(--text-muted);">${currentPlayer.toUpperCase()} 플레이 중...</div>`;

        setTimeout(() => {
            const card = ai.decidePlay(currentPlayer);
            if (card) {
                handleCardPlay(currentPlayer, card);
            }
        }, 600);
    }
}

async function handleCardPlay(player, card) {
    const trickBefore = engine.currentTrick.length;
    engine.playCard(player, card);

    // Show dummy after first lead
    if (engine.dummyRevealed && trickBefore === 0 && engine.trickNumber === 1) {
        renderGameState();
        await tutorial.show('dummy_revealed');
    }

    renderGameState();

    if (engine.currentTrick.length === 4) {
        // Wait 1 second to show the 4th card
        await new Promise(resolve => setTimeout(resolve, 1000));

        engine.resolveTrick();
        renderGameState();

        if (engine.phase === 'playing') {
            const lastTrick = engine.tricks[engine.tricks.length - 1];
            const winnerName = lastTrick.winner === 'south' ? '나 (South)' : lastTrick.winner;

            await tutorial.show('trick_won',
                `<strong>${winnerName}</strong>가 트릭 ${lastTrick.number}을 땄습니다! (N-S: ${engine.nsTricks} / E-W: ${engine.ewTricks})`
            );
        }
    }

    if (engine.phase === 'scoring') {
        showGameResult();
        return;
    }

    // Continue playing
    setTimeout(() => runPlayPhase(), 200);
}

async function showGameResult() {
    renderGameState();

    const declarerTeam = engine.getTeam(engine.declarer);
    const tricksMade = declarerTeam === 'ns' ? engine.nsTricks : engine.ewTricks;
    const made = tricksMade >= engine.contract.tricksNeeded;

    await tutorial.show('game_over',
        `게임이 종료되었습니다. ${made ? '계약을 달성했습니다! 🎉' : '계약을 달성하지 못했습니다. 😔'}<br>
    결과: ${tricksMade}트릭 / 필요 ${engine.contract.tricksNeeded}트릭<br>
    N-S 점수: ${engine.score.ns} | E-W 점수: ${engine.score.ew}`
    );

    actionContainer.innerHTML = renderer.renderScoreResult(engine) + `
    <div style="text-align:center; margin-top:1rem;">
      <button class="btn btn-primary btn-lg" id="play-again-btn">🃏 다시 플레이</button>
    </div>
  `;

    document.getElementById('play-again-btn')?.addEventListener('click', startNewGame);
}

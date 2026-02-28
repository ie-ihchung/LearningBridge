// 카드 테이블 렌더러

import { SUIT_SYMBOLS } from './engine.js';

const SUIT_CLASS = { clubs: 'club', diamonds: 'diamond', hearts: 'heart', spades: 'spade' };

export class GameRenderer {
    constructor(containerEl) {
        this.container = containerEl;
    }

    renderCard(card, faceDown = false) {
        if (faceDown) {
            return `<div class="playing-card face-down"></div>`;
        }
        const cls = SUIT_CLASS[card.suit];
        return `<div class="playing-card ${cls}" data-card-id="${card.id}">
      <span class="card-rank">${card.rank}</span>
      <span class="card-suit">${SUIT_SYMBOLS[card.suit]}</span>
    </div>`;
    }

    renderHand(cards, position, faceDown = false, playable = []) {
        const isHorizontal = position === 'south' || position === 'north';
        const orientation = isHorizontal ? 'horizontal' : 'vertical';
        const posLabels = { south: '나 (South)', north: 'North', west: 'West', east: 'East' };

        const cardsHtml = cards.map(card => {
            if (faceDown) return this.renderCard(card, true);
            const isPlayable = playable.find(c => c.id === card.id);
            const cls = SUIT_CLASS[card.suit];
            return `<div class="playing-card ${cls} ${isPlayable ? 'playable' : ''}" data-card-id="${card.id}" style="${!isPlayable && playable.length > 0 ? 'opacity:0.5;pointer-events:none;' : ''}">
        <span class="card-rank">${card.rank}</span>
        <span class="card-suit">${SUIT_SYMBOLS[card.suit]}</span>
      </div>`;
        }).join('');

        return `
      <div class="player-area ${position}">
        <div class="player-label">${posLabels[position]}</div>
        <div class="card-hand ${orientation}">${cardsHtml}</div>
      </div>
    `;
    }

    renderTrickArea(currentTrick) {
        let cardsHtml = '';
        for (const play of currentTrick) {
            const cls = SUIT_CLASS[play.card.suit];
            cardsHtml += `
        <div class="trick-card ${play.player}">
          <div class="playing-card ${cls}" style="cursor:default">
            <span class="card-rank">${play.card.rank}</span>
            <span class="card-suit">${SUIT_SYMBOLS[play.card.suit]}</span>
          </div>
        </div>
      `;
        }
        return `<div class="trick-area">${cardsHtml}</div>`;
    }

    renderBiddingBox(validBids, onBid) {
        const el = document.createElement('div');
        el.className = 'bidding-box';
        el.innerHTML = `<h3 style="text-align:center; margin-bottom:0.75rem; font-size:0.95rem; color:var(--accent-primary);">비딩 박스</h3>`;

        // Bid grid (levels x suits)
        const gridEl = document.createElement('div');
        gridEl.className = 'bid-grid';

        for (let level = 1; level <= 7; level++) {
            const suits = ['clubs', 'diamonds', 'hearts', 'spades', 'nt'];
            const symbols = { clubs: '♣', diamonds: '♦', hearts: '♥', spades: '♠', nt: 'NT' };
            const colors = { clubs: '#34d399', diamonds: '#fb923c', hearts: '#f87171', spades: '#e2e8f0', nt: '#38bdf8' };

            for (const suit of suits) {
                const btn = document.createElement('button');
                btn.className = 'bid-btn';
                btn.textContent = `${level}${symbols[suit]}`;
                btn.style.color = colors[suit];

                const bid = validBids.find(b => b.type === 'bid' && b.level === level && b.suit === suit);
                if (!bid) {
                    btn.disabled = true;
                } else {
                    btn.addEventListener('click', () => onBid(bid));
                }
                gridEl.appendChild(btn);
            }
        }

        el.appendChild(gridEl);

        // Action buttons
        const actionsEl = document.createElement('div');
        actionsEl.className = 'bid-actions';

        const passBid = validBids.find(b => b.type === 'pass');
        if (passBid) {
            const btn = document.createElement('button');
            btn.className = 'bid-btn pass';
            btn.textContent = 'Pass';
            btn.style.padding = '0.5rem 1.5rem';
            btn.addEventListener('click', () => onBid(passBid));
            actionsEl.appendChild(btn);
        }

        const dblBid = validBids.find(b => b.type === 'double');
        if (dblBid) {
            const btn = document.createElement('button');
            btn.className = 'bid-btn double';
            btn.textContent = 'Double (X)';
            btn.style.padding = '0.5rem 1.5rem';
            btn.addEventListener('click', () => onBid(dblBid));
            actionsEl.appendChild(btn);
        }

        const rdblBid = validBids.find(b => b.type === 'redouble');
        if (rdblBid) {
            const btn = document.createElement('button');
            btn.className = 'bid-btn redouble';
            btn.textContent = 'Redouble (XX)';
            btn.style.padding = '0.5rem 1.5rem';
            btn.addEventListener('click', () => onBid(rdblBid));
            actionsEl.appendChild(btn);
        }

        el.appendChild(actionsEl);

        return el;
    }

    renderBidHistory(bids, engine) {
        if (!bids || bids.length === 0) return '';

        const posLabels = { south: '나', north: 'N', west: 'W', east: 'E' };
        const rows = bids.map(b => {
            const bidStr = engine.getBidString(b);
            const color = b.type === 'pass' ? 'var(--text-muted)' :
                b.type === 'double' ? 'var(--accent-warning)' :
                    b.type === 'redouble' ? 'var(--accent-danger)' : 'var(--accent-primary)';
            return `<span style="color:${color}">${posLabels[b.player]}: ${bidStr}</span>`;
        }).join(' → ');

        return `<div style="font-size:0.85rem; padding:0.75rem; background:var(--bg-card); border-radius:var(--radius-sm); margin-bottom:0.75rem; line-height:1.8; word-wrap:break-word;">${rows}</div>`;
    }

    renderGameInfo(engine) {
        const html = `
      <div class="game-info-panel">
        ${engine.contract ? `
          <div class="info-row">
            <span class="info-label">계약</span>
            <span class="info-value">${engine.getContractString()}</span>
          </div>
          <div class="info-row">
            <span class="info-label">디클레어러</span>
            <span class="info-value">${engine.declarer === 'south' ? '나 (South)' : engine.declarer}</span>
          </div>
          <div class="info-row">
            <span class="info-label">트럼프</span>
            <span class="info-value">${engine.trumpSuit ? SUIT_SYMBOLS[engine.trumpSuit] + ' ' + engine.getSuitNameKR(engine.trumpSuit) : '노트럼프 (NT)'}</span>
          </div>
        ` : ''}
        <div class="info-row">
          <span class="info-label">트릭 (N-S / E-W)</span>
          <span class="info-value">${engine.nsTricks} / ${engine.ewTricks}</span>
        </div>
        ${engine.contract ? `
          <div class="info-row">
            <span class="info-label">필요 트릭</span>
            <span class="info-value">${engine.contract.tricksNeeded}</span>
          </div>
        ` : ''}
        <div class="info-row">
          <span class="info-label">현재 차례</span>
          <span class="info-value">${engine.currentPlayer === 'south' ? '나 (South)' : engine.currentPlayer}</span>
        </div>
      </div>
    `;
        return html;
    }

    renderScoreResult(engine) {
        const declarerTeam = engine.getTeam(engine.declarer);
        const tricksMade = declarerTeam === 'ns' ? engine.nsTricks : engine.ewTricks;
        const result = tricksMade >= engine.contract.tricksNeeded ? '계약 달성! 🎉' : '계약 실패 😔';
        const diff = tricksMade - engine.contract.tricksNeeded;
        const diffStr = diff >= 0 ? `+${diff} 오버트릭` : `${diff} 언더트릭`;

        return `
      <div style="text-align:center; padding:2rem;">
        <h2 style="margin-bottom:1rem;">${result}</h2>
        <p style="color:var(--text-secondary); margin-bottom:0.5rem;">계약: ${engine.getContractString()} | 딴 트릭: ${tricksMade}/${engine.contract.tricksNeeded} (${diffStr})</p>
        <div class="score-display">
          <div class="score-team">
            <div class="team-name">N-S (나 팀)</div>
            <div class="team-score">${engine.score.ns}</div>
          </div>
          <div class="score-team">
            <div class="team-name">E-W (상대 팀)</div>
            <div class="team-score">${engine.score.ew}</div>
          </div>
        </div>
      </div>
    `;
    }
}

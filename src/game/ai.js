// 간단한 AI 플레이어 (규칙 기반)

import { RANKS, BID_SUITS } from './engine.js';

export class BridgeAI {
    constructor(engine) {
        this.engine = engine;
    }

    // AI 비딩 결정
    decideBid(player) {
        const hand = this.engine.hands[player];
        const hcp = this.engine.getHCP(hand);
        const validBids = this.engine.getValidBids();

        // 간단한 규칙 기반 비딩
        if (hcp < 6) {
            return validBids.find(b => b.type === 'pass');
        }

        // 오프닝 비드 (첫 비드이거나 파트너쪽에서 아직 비드 안함)
        if (!this.engine.lastBid || this.engine.getTeam(this.engine.lastBidder) !== this.engine.getTeam(player)) {
            if (hcp >= 13) {
                // Count suits
                const suitCounts = this.getSuitCounts(hand);

                // 5장 이상 메이저 수트
                if (suitCounts.spades >= 5) {
                    const bid = validBids.find(b => b.type === 'bid' && b.suit === 'spades' && b.level === 1);
                    if (bid) return bid;
                }
                if (suitCounts.hearts >= 5) {
                    const bid = validBids.find(b => b.type === 'bid' && b.suit === 'hearts' && b.level === 1);
                    if (bid) return bid;
                }

                // 1NT (15-17 balanced)
                if (hcp >= 15 && hcp <= 17 && this.isBalanced(suitCounts)) {
                    const bid = validBids.find(b => b.type === 'bid' && b.suit === 'nt' && b.level === 1);
                    if (bid) return bid;
                }

                // 마이너 수트
                if (suitCounts.diamonds >= 4) {
                    const bid = validBids.find(b => b.type === 'bid' && b.suit === 'diamonds' && b.level === 1);
                    if (bid) return bid;
                }

                const bid = validBids.find(b => b.type === 'bid' && b.suit === 'clubs' && b.level === 1);
                if (bid) return bid;
            }

            // 6-12 HCP: 파트너가 오프닝했으면 응답
            if (hcp >= 6 && this.engine.lastBid) {
                const partnerTeam = this.engine.getTeam(player);
                const partnerBid = [...this.engine.bids].reverse().find(b =>
                    b.type === 'bid' && this.engine.getTeam(b.player) === partnerTeam
                );

                if (partnerBid) {
                    // 파트너 수트 서포트
                    const suitCounts = this.getSuitCounts(hand);
                    if (partnerBid.suit !== 'nt' && suitCounts[partnerBid.suit] >= 3) {
                        const raiseLevel = hcp >= 10 ? partnerBid.level + 2 : partnerBid.level + 1;
                        const bid = validBids.find(b => b.type === 'bid' && b.suit === partnerBid.suit && b.level === raiseLevel);
                        if (bid) return bid;
                    }

                    // 새 수트
                    const longest = this.getLongestSuit(hand);
                    if (suitCounts[longest] >= 4) {
                        const bid = validBids.find(b => b.type === 'bid' && b.suit === longest);
                        if (bid) return bid;
                    }

                    // NT 응답
                    if (hcp <= 9) {
                        const bid = validBids.find(b => b.type === 'bid' && b.suit === 'nt' && b.level <= 2);
                        if (bid) return bid;
                    }
                }
            }
        } else {
            // 파트너가 비딩함, 응답
            if (hcp >= 6) {
                const suitCounts = this.getSuitCounts(hand);
                const partnerSuit = this.engine.lastBid.suit;

                if (partnerSuit !== 'nt' && suitCounts[partnerSuit] >= 3) {
                    const raiseLevel = this.engine.lastBid.level + 1;
                    const bid = validBids.find(b => b.type === 'bid' && b.suit === partnerSuit && b.level === raiseLevel);
                    if (bid) return bid;
                }
            }
        }

        return validBids.find(b => b.type === 'pass');
    }

    // AI 카드 플레이 결정
    decidePlay(player) {
        const playable = this.engine.getPlayableCards(player);
        if (playable.length === 0) return null;
        if (playable.length === 1) return playable[0];

        // 리드일 때
        if (this.engine.currentTrick.length === 0) {
            return this.decideLeadCard(player, playable);
        }

        // Follow play
        return this.decideFollowCard(player, playable);
    }

    decideLeadCard(player, playable) {
        // 첫 리드: 가장 긴 수트에서 높은 카드
        const suitCounts = this.getSuitCounts(playable);
        let bestSuit = null;
        let maxCount = 0;

        for (const [suit, count] of Object.entries(suitCounts)) {
            if (count > maxCount) {
                maxCount = count;
                bestSuit = suit;
            }
        }

        if (bestSuit) {
            const suitCards = playable.filter(c => c.suit === bestSuit);
            // 시퀀스가 있으면 맨 위 카드
            if (suitCards.length >= 2) {
                const sorted = suitCards.sort((a, b) => RANKS.indexOf(b.rank) - RANKS.indexOf(a.rank));
                return sorted[0];
            }
            return suitCards[0];
        }

        return playable[0];
    }

    decideFollowCard(player, playable) {
        const leadSuit = this.engine.currentTrick[0].card.suit;
        const sameSuit = playable.filter(c => c.suit === leadSuit);

        if (sameSuit.length > 0) {
            // 같은 수트: 이길 수 있으면 이기고, 아니면 가장 낮은 카드
            const highestPlayed = this.getHighestInTrick(leadSuit);
            const winners = sameSuit.filter(c => RANKS.indexOf(c.rank) > RANKS.indexOf(highestPlayed.rank));

            if (winners.length > 0) {
                // 가장 낮은 승자 카드
                winners.sort((a, b) => RANKS.indexOf(a.rank) - RANKS.indexOf(b.rank));
                return winners[0];
            }

            // 이길 수 없으면 가장 낮은 카드
            sameSuit.sort((a, b) => RANKS.indexOf(a.rank) - RANKS.indexOf(b.rank));
            return sameSuit[0];
        }

        // 다른 수트: 트럼프가 있으면 러프, 없으면 가장 낮은 카드 디스카드
        if (this.engine.trumpSuit) {
            const trumpCards = playable.filter(c => c.suit === this.engine.trumpSuit);
            if (trumpCards.length > 0) {
                // 가장 낮은 트럼프로 러프
                trumpCards.sort((a, b) => RANKS.indexOf(a.rank) - RANKS.indexOf(b.rank));
                return trumpCards[0];
            }
        }

        // 디스카드: 가장 낮은 카드
        playable.sort((a, b) => RANKS.indexOf(a.rank) - RANKS.indexOf(b.rank));
        return playable[0];
    }

    getHighestInTrick(suit) {
        const suitCards = this.engine.currentTrick.filter(p => p.card.suit === suit);
        if (suitCards.length === 0) return { rank: '2' };
        suitCards.sort((a, b) => RANKS.indexOf(b.card.rank) - RANKS.indexOf(a.card.rank));
        return suitCards[0].card;
    }

    getSuitCounts(hand) {
        const counts = { clubs: 0, diamonds: 0, hearts: 0, spades: 0 };
        hand.forEach(c => counts[c.suit]++);
        return counts;
    }

    isBalanced(counts) {
        const vals = Object.values(counts).sort();
        return vals[0] >= 2 && vals[1] >= 3;
    }

    getLongestSuit(hand) {
        const counts = this.getSuitCounts(hand);
        let best = 'clubs';
        let max = 0;
        for (const [suit, count] of Object.entries(counts)) {
            if (count > max) {
                max = count;
                best = suit;
            }
        }
        return best;
    }
}

// 브릿지 게임 엔진 코어

const SUITS = ['clubs', 'diamonds', 'hearts', 'spades'];
const SUIT_SYMBOLS = { clubs: '♣', diamonds: '♦', hearts: '♥', spades: '♠' };
const SUIT_NAMES_KR = { clubs: '클럽', diamonds: '다이아몬드', hearts: '하트', spades: '스페이드' };
const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const POSITIONS = ['south', 'west', 'north', 'east'];
const BID_SUITS = ['clubs', 'diamonds', 'hearts', 'spades', 'nt'];
const BID_SUIT_SYMBOLS = { clubs: '♣', diamonds: '♦', hearts: '♥', spades: '♠', nt: 'NT' };

export class BridgeEngine {
    constructor() {
        this.reset();
    }

    reset() {
        this.phase = 'dealing'; // dealing, bidding, playing, scoring
        this.hands = { south: [], west: [], north: [], east: [] };
        this.dealer = 'south';
        this.currentPlayer = 'south';
        this.trumpSuit = null;
        this.contract = null;
        this.declarer = null;
        this.dummy = null;
        this.bids = [];
        this.tricks = [];
        this.currentTrick = [];
        this.trickNumber = 0;
        this.nsTricks = 0;
        this.ewTricks = 0;
        this.vulnerable = { ns: false, ew: false };
        this.dummyRevealed = false;
        this.passCount = 0;
        this.doubled = false;
        this.redoubled = false;
        this.lastBidder = null;
        this.lastBid = null;
        this.score = { ns: 0, ew: 0 };
    }

    createDeck() {
        const deck = [];
        for (const suit of SUITS) {
            for (const rank of RANKS) {
                deck.push({ suit, rank, id: `${rank}_${suit}` });
            }
        }
        return deck;
    }

    shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    deal() {
        const deck = this.shuffle(this.createDeck());
        POSITIONS.forEach((pos, i) => {
            this.hands[pos] = deck.slice(i * 13, (i + 1) * 13);
            this.sortHand(this.hands[pos]);
        });
        this.phase = 'bidding';
        this.currentPlayer = this.dealer;
    }

    sortHand(hand) {
        const suitOrder = { spades: 0, hearts: 1, diamonds: 2, clubs: 3 };
        hand.sort((a, b) => {
            if (suitOrder[a.suit] !== suitOrder[b.suit]) return suitOrder[a.suit] - suitOrder[b.suit];
            return RANKS.indexOf(b.rank) - RANKS.indexOf(a.rank);
        });
    }

    // Bidding
    getValidBids() {
        const bids = [];
        const minLevel = this.lastBid ? this.lastBid.level : 0;
        const minSuitIdx = this.lastBid ? BID_SUITS.indexOf(this.lastBid.suit) : -1;

        for (let level = 1; level <= 7; level++) {
            for (let si = 0; si < BID_SUITS.length; si++) {
                if (level > minLevel || (level === minLevel && si > minSuitIdx)) {
                    bids.push({ type: 'bid', level, suit: BID_SUITS[si] });
                }
            }
        }

        bids.unshift({ type: 'pass' });

        if (this.lastBid && !this.doubled && this.getTeam(this.currentPlayer) !== this.getTeam(this.lastBidder)) {
            bids.push({ type: 'double' });
        }

        if (this.doubled && this.getTeam(this.currentPlayer) === this.getTeam(this.lastBidder)) {
            bids.push({ type: 'redouble' });
        }

        return bids;
    }

    makeBid(bid) {
        if (this.phase !== 'bidding') return false;

        this.bids.push({ ...bid, player: this.currentPlayer });

        if (bid.type === 'pass') {
            this.passCount++;
            if (this.passCount >= 3 && this.lastBid) {
                this.finalizeBidding();
                return true;
            }
            if (this.passCount >= 4 && !this.lastBid) {
                // All pass - pass out
                this.phase = 'passout';
                return true;
            }
        } else if (bid.type === 'bid') {
            this.passCount = 0;
            this.lastBid = bid;
            this.lastBidder = this.currentPlayer;
            this.doubled = false;
            this.redoubled = false;
        } else if (bid.type === 'double') {
            this.passCount = 0;
            this.doubled = true;
        } else if (bid.type === 'redouble') {
            this.passCount = 0;
            this.redoubled = true;
            this.doubled = false;
        }

        this.advancePlayer();
        return true;
    }

    finalizeBidding() {
        const contractBid = this.lastBid;
        this.contract = {
            level: contractBid.level,
            suit: contractBid.suit,
            doubled: this.doubled,
            redoubled: this.redoubled,
            tricksNeeded: contractBid.level + 6
        };
        this.trumpSuit = contractBid.suit === 'nt' ? null : contractBid.suit;

        // Find declarer: first person on the winning side who bid the trump suit
        const winningTeam = this.getTeam(this.lastBidder);
        const teamPlayers = POSITIONS.filter(p => this.getTeam(p) === winningTeam);

        for (const bid of this.bids) {
            if (bid.type === 'bid' && bid.suit === contractBid.suit && teamPlayers.includes(bid.player)) {
                this.declarer = bid.player;
                break;
            }
        }

        this.dummy = this.getPartner(this.declarer);

        // Left of declarer leads
        const declarerIdx = POSITIONS.indexOf(this.declarer);
        this.currentPlayer = POSITIONS[(declarerIdx + 1) % 4];

        this.phase = 'playing';
        this.trickNumber = 1;
    }

    // Playing
    getPlayableCards(player) {
        if (this.currentTrick.length === 0) {
            return [...this.hands[player]];
        }
        const leadSuit = this.currentTrick[0].card.suit;
        const sameSuit = this.hands[player].filter(c => c.suit === leadSuit);
        return sameSuit.length > 0 ? sameSuit : [...this.hands[player]];
    }

    playCard(player, card) {
        if (this.phase !== 'playing') return false;
        if (player !== this.currentPlayer && player !== this.dummy) return false;

        const actualPlayer = player === this.dummy && this.currentPlayer === this.dummy ? this.dummy : this.currentPlayer;
        if (actualPlayer !== this.currentPlayer) return false;

        // Validate
        const playable = this.getPlayableCards(this.currentPlayer);
        if (!playable.find(c => c.id === card.id)) return false;

        // Remove from hand
        const idx = this.hands[this.currentPlayer].findIndex(c => c.id === card.id);
        this.hands[this.currentPlayer].splice(idx, 1);

        // Reveal dummy after first lead
        if (!this.dummyRevealed && this.currentTrick.length === 0 && this.trickNumber === 1) {
            this.dummyRevealed = true;
        }

        this.currentTrick.push({ player: this.currentPlayer, card });

        if (this.currentTrick.length === 4) {
            this.resolveTrick();
            return true;
        }

        this.advancePlayer();
        return true;
    }

    resolveTrick() {
        const leadSuit = this.currentTrick[0].card.suit;
        let winner = this.currentTrick[0];

        for (let i = 1; i < this.currentTrick.length; i++) {
            const play = this.currentTrick[i];
            if (this.trumpSuit && play.card.suit === this.trumpSuit) {
                if (winner.card.suit !== this.trumpSuit || this.cardValue(play.card) > this.cardValue(winner.card)) {
                    winner = play;
                }
            } else if (play.card.suit === leadSuit) {
                if (winner.card.suit !== this.trumpSuit && this.cardValue(play.card) > this.cardValue(winner.card)) {
                    winner = play;
                }
            }
        }

        const winnerTeam = this.getTeam(winner.player);
        if (winnerTeam === 'ns') this.nsTricks++;
        else this.ewTricks++;

        this.tricks.push({
            cards: [...this.currentTrick],
            winner: winner.player,
            winnerTeam,
            number: this.trickNumber
        });

        this.currentTrick = [];
        this.trickNumber++;
        this.currentPlayer = winner.player;

        if (this.trickNumber > 13) {
            this.phase = 'scoring';
            this.calculateScore();
        }
    }

    calculateScore() {
        const declarerTeam = this.getTeam(this.declarer);
        const tricksMade = declarerTeam === 'ns' ? this.nsTricks : this.ewTricks;
        const tricksNeeded = this.contract.tricksNeeded;
        const isVulnerable = declarerTeam === 'ns' ? this.vulnerable.ns : this.vulnerable.ew;

        let points = 0;

        if (tricksMade >= tricksNeeded) {
            // Contract made
            const oddTricks = this.contract.level;
            let trickScore = 0;

            if (this.contract.suit === 'nt') {
                trickScore = 40 + (oddTricks - 1) * 30;
            } else if (this.contract.suit === 'hearts' || this.contract.suit === 'spades') {
                trickScore = oddTricks * 30;
            } else {
                trickScore = oddTricks * 20;
            }

            if (this.contract.doubled) trickScore *= 2;
            if (this.contract.redoubled) trickScore *= 4;

            points += trickScore;

            // Game/partscore bonus
            if (trickScore >= 100) {
                points += isVulnerable ? 500 : 300;
            } else {
                points += 50;
            }

            // Slam bonus
            if (this.contract.level === 6) {
                points += isVulnerable ? 750 : 500;
            } else if (this.contract.level === 7) {
                points += isVulnerable ? 1500 : 1000;
            }

            // Overtricks
            const overtricks = tricksMade - tricksNeeded;
            if (overtricks > 0) {
                if (this.contract.doubled) {
                    points += overtricks * (isVulnerable ? 200 : 100);
                } else if (this.contract.redoubled) {
                    points += overtricks * (isVulnerable ? 400 : 200);
                } else {
                    if (this.contract.suit === 'nt' || this.contract.suit === 'hearts' || this.contract.suit === 'spades') {
                        points += overtricks * 30;
                    } else {
                        points += overtricks * 20;
                    }
                }
            }

            // Insult bonus for doubled/redoubled
            if (this.contract.doubled) points += 50;
            if (this.contract.redoubled) points += 100;

            if (declarerTeam === 'ns') this.score.ns += points;
            else this.score.ew += points;
        } else {
            // Contract failed - undertricks
            const undertricks = tricksNeeded - tricksMade;

            if (this.contract.doubled) {
                if (isVulnerable) {
                    points = 200 + (undertricks > 1 ? (undertricks - 1) * 300 : 0);
                } else {
                    points = 100 + (undertricks > 1 ? 200 : 0) + (undertricks > 2 ? 200 : 0) + (undertricks > 3 ? (undertricks - 3) * 300 : 0);
                }
            } else if (this.contract.redoubled) {
                points = (this.contract.doubled ? 2 : 1) * (isVulnerable ? 200 + (undertricks > 1 ? (undertricks - 1) * 300 : 0) : 100 + (undertricks > 1 ? 200 : 0) + (undertricks > 2 ? (undertricks - 2) * 300 : 0));
            } else {
                points = undertricks * (isVulnerable ? 100 : 50);
            }

            // Points go to defenders
            if (declarerTeam === 'ns') this.score.ew += points;
            else this.score.ns += points;
        }
    }

    // Helpers
    cardValue(card) {
        return RANKS.indexOf(card.rank);
    }

    getTeam(player) {
        return (player === 'north' || player === 'south') ? 'ns' : 'ew';
    }

    getPartner(player) {
        const partners = { north: 'south', south: 'north', east: 'west', west: 'east' };
        return partners[player];
    }

    advancePlayer() {
        const idx = POSITIONS.indexOf(this.currentPlayer);
        this.currentPlayer = POSITIONS[(idx + 1) % 4];
    }

    getContractString() {
        if (!this.contract) return '';
        const s = BID_SUIT_SYMBOLS[this.contract.suit];
        let str = `${this.contract.level}${s}`;
        if (this.contract.doubled) str += ' X';
        if (this.contract.redoubled) str += ' XX';
        return str;
    }

    getSuitSymbol(suit) {
        return SUIT_SYMBOLS[suit] || '';
    }

    getSuitNameKR(suit) {
        return SUIT_NAMES_KR[suit] || suit;
    }

    getBidString(bid) {
        if (bid.type === 'pass') return 'Pass';
        if (bid.type === 'double') return 'X';
        if (bid.type === 'redouble') return 'XX';
        return `${bid.level}${BID_SUIT_SYMBOLS[bid.suit]}`;
    }

    getHCP(hand) {
        const values = { 'A': 4, 'K': 3, 'Q': 2, 'J': 1 };
        return hand.reduce((sum, card) => sum + (values[card.rank] || 0), 0);
    }
}

export { SUITS, SUIT_SYMBOLS, RANKS, POSITIONS, BID_SUITS, BID_SUIT_SYMBOLS, SUIT_NAMES_KR };

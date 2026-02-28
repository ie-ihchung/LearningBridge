// 진행 상황 관리 유틸리티
// localStorage를 사용하여 학습 진행 상황을 저장/불러오기

const STORAGE_KEY = 'bridge-master-progress';

const defaultProgress = {
    rulesCompleted: [],   // 완료된 규칙 단계 ID 배열
    skillsViewed: [],     // 열람한 기술 ID 배열
    gamesPlayed: 0,
    totalScore: 0
};

export function getProgress() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? { ...defaultProgress, ...JSON.parse(data) } : { ...defaultProgress };
    } catch {
        return { ...defaultProgress };
    }
}

export function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function completeRule(ruleId) {
    const progress = getProgress();
    if (!progress.rulesCompleted.includes(ruleId)) {
        progress.rulesCompleted.push(ruleId);
        saveProgress(progress);
    }
    return progress;
}

export function isRuleCompleted(ruleId) {
    return getProgress().rulesCompleted.includes(ruleId);
}

export function isRuleUnlocked(ruleId, allRuleIds) {
    if (ruleId === allRuleIds[0]) return true;
    const idx = allRuleIds.indexOf(ruleId);
    if (idx <= 0) return true;
    return isRuleCompleted(allRuleIds[idx - 1]);
}

export function markSkillViewed(skillId) {
    const progress = getProgress();
    if (!progress.skillsViewed.includes(skillId)) {
        progress.skillsViewed.push(skillId);
        saveProgress(progress);
    }
}

export function incrementGamesPlayed() {
    const progress = getProgress();
    progress.gamesPlayed++;
    saveProgress(progress);
    return progress;
}

export function getRulesProgress(totalRules) {
    const progress = getProgress();
    return Math.round((progress.rulesCompleted.length / totalRules) * 100);
}

export function getSkillsProgress(totalSkills) {
    const progress = getProgress();
    return Math.round((progress.skillsViewed.length / totalSkills) * 100);
}

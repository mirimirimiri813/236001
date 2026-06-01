export type OptionId = 'wrong_jacket' | 'correct_hat' | 'wrong_playground' | 'correct_home' | 'wrong_icecream' | 'wrong_ramen' | 'correct_water';

export interface Option {
    id: OptionId;
    emoji: string;
    images?: string[];
    isCorrect: boolean;
}

export interface Stage {
    id: number;
    situation: string;
    options: Option[];
}

export const STAGES: Stage[] = [
    {
        id: 1,
        situation: "햇볕이 쨍쨍한데 여름이가 밖으로 나가려고 해!",
        options: [
            { id: 'wrong_jacket', emoji: '', images: ['https://drmiri.uk/과제/패딩아이콘.png'], isCorrect: false },
            { id: 'correct_hat', emoji: '', images: ['https://drmiri.uk/과제/모자아이콘.png', 'https://drmiri.uk/과제/반팔아이콘.png'], isCorrect: true },
        ]
    },
    {
        id: 2,
        situation: "밖에서 걷던 여름이가 머리가 빙글빙글 어지럽대! 일사병에 걸리기 전에 얼른 시원한 곳으로 옮겨줘야 해!",
        options: [
            { id: 'wrong_playground', emoji: '', images: ['https://drmiri.uk/과제/놀이터아이콘.png', 'https://drmiri.uk/과제/해아이콘.png'], isCorrect: false },
            { id: 'correct_home', emoji: '', images: ['https://drmiri.uk/과제/선풍기아이콘.png'], isCorrect: true },
        ]
    },
    {
        id: 3,
        situation: "여름이가 땀을 너무 많이 흘려서 목이 마르대! 어서 무언갈 주자!",
        options: [
            { id: 'wrong_icecream', emoji: '🍦', isCorrect: false },
            { id: 'correct_water', emoji: '', images: ['https://drmiri.uk/과제/물아이콘.png'], isCorrect: true },
            { id: 'wrong_ramen', emoji: '🍜', isCorrect: false },
        ]
    }
];

export const getReaction = (id: OptionId) => {
    switch(id) {
        case 'wrong_jacket': return { msg: "앗! 이건 체온이 40도 넘게 올라가서 픽 쓰러지는 '열사병'에 걸리는 행동이야! 안 돼!", charStatus: 'heat_stroke' };
        case 'correct_hat': return { msg: "딩동댕! 얇은 옷과 모자로 뜨거운 햇볕을 가렸어!", charStatus: 'heat_stroke_recovered' };
        case 'wrong_playground': return { msg: "이러면 햇볕을 너무 많이 받아서 머리가 핑 도는 '일사병'이 더 심해져! 다른 곳을 골라줘!", charStatus: 'heat_exhaustion' };
        case 'correct_home': return { msg: "정답! 너무 더울 땐 시원한 방 안에서 놀아야 해!", charStatus: 'heat_exhaustion_recovered' };
        case 'wrong_icecream': return { msg: "아이스크림은 잠깐 시원하지만, 찬 음식을 너무 자주 먹으면 배가 아파서 '아야!' 해! 다시 골라볼까?", charStatus: 'stomachache' };
        case 'wrong_ramen': return { msg: "으앗! 더울 때 뜨거운 음식을 먹으면 몸이 더 더워져!", charStatus: 'hot_food' };
        case 'correct_water': return { msg: "완벽해! 여름에는 배탈이 나지 않게 물을 꼭 끓여서 마셔야 해!", charStatus: 'fully_recovered' };
    }
    return { msg: '', charStatus: 'default' };
}

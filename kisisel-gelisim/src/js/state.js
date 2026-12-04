// Modüller arası paylaşılan hafif durum
export const state = {
    openingDone: false,
    openingTl: null,
    replayOpening: null,            // opening.js doldurur
    velocity: 0,                    // ham px/sn
    speed: 0,                       // yumuşatılmış 0..1
    dir: 0,                         // -1 yukarı, 1 aşağı
    sound: { on: false, ready: false },
};

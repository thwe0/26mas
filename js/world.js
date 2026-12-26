/* 탐색 배경과 클릭 구역. 구글 문서 '게임조건' 탭의 색칠된 그림을 옮긴 것입니다.
   좌표는 배경 원본 px (거실·2층 3225 x 1080, 나머지 1920 x 1080) 이고 순서는 [x, y, 너비, 높이] 입니다. */
const WORLD = {
  // 시점별 너비와 배경 파일 (images/bg/). off = 처음(트리 구석과 벽난로는 트리 세우기 전),
  // box = 모닥불 + 소파 옆 상자, fire = 모닥불, light = 모닥불 + 주방불
  views: {
    r1:        { w: 3225, off: 'r1_off.webp', box: 'r1_fire_box.webp', fire: 'r1_fire.webp', light: 'r1_light.webp' },
    r2:        { w: 3225, min: 90, off: 'r2_off.webp', fire: 'r2_fire.webp', light: 'r2_light.webp', socks: 'r2_light_socks.webp' },   // min = 왼쪽을 이만큼 잘라 냅니다
    floor2:    { w: 3225, off: 'floor2.webp' },
    kitchen:   { w: 1920, off: 'kitchen_dark.webp', light: 'kitchen_closed.webp', open: 'kitchen_open.webp' },
    tree:      { w: 1920, off: 'tree_none.webp', box: 'tree_fire_box.webp', fire: 'tree_fire.webp', light: 'tree_light.webp', socks: 'tree_light_socks.webp' },
    fireplace: { w: 1920, off: 'fireplace_none.webp', fire: 'fireplace_fire.webp', light: 'fireplace_light.webp', socks: 'fireplace_light_socks.webp' },   // socks = 사심 양말 셋을 건 뒤
    storage:   { w: 1920, off: 'storage.webp', got: 'storage_empty.webp' },   // got = 트리를 챙긴 뒤
  },
  // 처음 들어갔을 때 보이는 가로 위치
  cam: { r1: 700, r2: 90, floor2: 1200 },

  // 움직이는 효과. at = 불 [가운데 x, 바닥 y, 너비, 높이], glow = 벽난로 불빛 [x, y, 반지름]
  fx: {
    r1: [ { type: 'snow', box: [1555, 223, 1355, 278], mask: 'mask_r1.webp' } ],
    floor2: [ { type: 'snow', box: [277, 0, 1408, 468], mask: 'mask_floor2.webp' }, { type: 'snow', box: [2704, 118, 424, 591], mask: 'mask_floor2b.webp' } ],
    r2: [ { type: 'fire', box: [517, 578, 292, 241], mask: 'mask_fire_r2.webp', socks: 'mask_fire_r2_socks.webp', at: [690, 772, 190, 165], glow: [680, 740, 560] } ],
    tree: [ { type: 'snow', box: [0, 236, 324, 486], mask: 'mask_tree.webp' }, { type: 'fire', box: [1359, 811, 513, 269], mask: 'mask_fire_tree.webp', socks: 'mask_fire_tree_socks.webp', at: [1650, 1092, 390, 270], glow: [1650, 1000, 640] } ],
    fireplace: [ { type: 'fire', box: [592, 655, 662, 425], mask: 'mask_fire_close.webp', socks: 'mask_fire_close_socks.webp', at: [958, 1000, 420, 330], glow: [950, 930, 900] } ],
  },

  // near = 반짝이는 별이 뜰 자리들 (손잡이, 책, 단지처럼 뭔가 있을 만한 곳 바로 옆). 없으면 구역 가운데쯤
  zones: [
    /* 파랑·빨강: 이야기 순서가 됐을 때만 커서가 돋보기로 바뀝니다 (#explore 에 적힌 이름) */
    { id: '벽난로',   view: 'r2', box: [217, 400, 847, 504] },
    { id: '벽난로',   view: 'r1', box: [2800, 400, 425, 680] },
    { id: '창고트리', view: 'storage', box: [585, 398, 360, 395], near: [[700, 520], [800, 640]], orn: true },
    { id: '트리자리', view: 'tree', box: [512, 232, 552, 832] },
    { id: '상자',     view: 'r1', box: [2565, 690, 115, 110], orn: true },
    { id: '상자',     view: 'tree', box: [500, 980, 80, 100], orn: true },
    { id: '주방단지', view: 'kitchen', box: [1530, 480, 230, 290], near: [[1712, 545], [1575, 690]], orn: true, when: r => r.cup === 'open' },
    { id: '소파',     view: 'r1', box: [2095, 665, 260, 135], orn: true },
    { id: '큰양말',   view: 'fireplace', box: [1395, 495, 250, 400], near: [[1500, 800]], orn: true },
    { id: '쓰레기통', view: 'floor2', box: [2490, 725, 190, 215] },   // 히든: 트리를 세운 뒤엔 언제든

    /* 엔딩 3: 트리 뒤에서 반짝이는 별 찾기. 이때는 다른 곳으로 못 갑니다 (turn=star) */
    { id: '트리뒤별', view: 'tree', box: [904, 552, 144, 208], near: [[989, 652]], orn: true },

    /* 빨강: 찬장 문 열기 (주방 차례일 때만) */
    { id: '찬장', view: 'kitchen', box: [1000, 200, 880, 560], near: [[1296, 440], [1296, 500]], set: { cup: 'open' }, sfx: '상자', orn: true, needs: '주방단지', when: r => r.cup !== 'open' },

    /* 보라: 누르면 시점이 바뀝니다 */
    { id: 'r1주방', view: 'r1', box: [0, 130, 495, 950], to: 'kitchen' },
    { id: 'r2주방', view: 'r2', box: [2542, 171, 683, 836], to: 'kitchen' },
    { id: '창고문', view: 'r2', box: [1050, 276, 230, 449], to: 'storage' },
    { id: '계단',   view: 'r2', box: [1426, 109, 724, 690], to: 'floor2' },
    { id: 'r2구석', view: 'r2', box: [90, 130, 127, 680], to: 'tree', when: r => r.fire },
    { id: 'r2구석위', view: 'r2', box: [217, 130, 240, 270], to: 'tree', when: r => r.fire },
    { id: 'r1구석', view: 'r1', box: [2684, 530, 112, 270], to: 'tree', when: r => r.fire },
    { id: 'r2벽난로보기', view: 'r2', box: [217, 400, 847, 504], to: 'fireplace', hint: '큰양말', when: r => r.fire },
    { id: 'r1벽난로보기', view: 'r1', box: [2800, 400, 425, 680], to: 'fireplace', hint: '큰양말', when: r => r.fire },
    { id: '구석벽난로보기', view: 'tree', box: [1050, 592, 870, 488], to: 'fireplace', hint: '큰양말', when: r => r.fire },

    /* 연두: 오너먼트가 있을 법하지만 없는 곳. none = 어느 차례에만 반짝이고 눌리는지 (script.js 의 turn=)
       box 상자 차례, kitchen 주방 차례, search 소파·벽난로 차례. 누르면 "없다"는 글이 나옵니다 */
    { id: '냉장고', view: 'r1', box: [502, 331, 278, 463], none: 'kitchen' },
    { id: '수납장', view: 'r1', box: [1044, 453, 428, 251], none: 'box' },
    { id: '소파왼쪽', view: 'r1', box: [1746, 672, 345, 125], none: 'search' },
    { id: '소파오른쪽', view: 'r1', box: [2360, 672, 213, 125], none: 'search' },
    { id: '책상서랍1', view: 'floor2', box: [1265, 607, 99, 203], near: [[1318, 660], [1320, 708]], none: 'box' },
    { id: '책상서랍2', view: 'floor2', box: [1757, 555, 128, 160], near: [[1826, 620], [1826, 664]], none: 'kitchen' },
    { id: '책장', view: 'floor2', box: [1964, 253, 520, 470], near: [[2110, 318], [2215, 408], [2070, 498], [2228, 590], [2398, 628]], none: 'box' },
    { id: '왼쪽찬장', view: 'kitchen', box: [0, 193, 923, 512], near: [[652, 440], [652, 505]], none: 'kitchen' },
    { id: '싱크대', view: 'kitchen', box: [0, 860, 468, 215], near: [[204, 938], [330, 1038]], none: 'kitchen' },
    { id: '선반1', view: 'storage', box: [130, 646, 153, 73], none: 'search' },
    { id: '선반2', view: 'storage', box: [372, 545, 118, 62], none: 'box' },
    { id: '선반3', view: 'storage', box: [251, 784, 170, 86], none: 'search' },
    { id: '선반6', view: 'storage', box: [35, 834, 158, 107], none: 'search' },
    { id: '선반4', view: 'storage', box: [1090, 758, 136, 66], none: 'kitchen' },
    { id: '선반5', view: 'storage', box: [1431, 630, 110, 70], none: 'box' },
  ],

  // 트리에 걸리는 오너먼트: [파일이름, x, y, 몇 번째 단계부터]. 단계 = script.js 의 #room tree=
  star: [775, 188],   // 꼭대기 별 [가운데 x, 가운데 y]
  hang: [
    // 피그마 배치를 바탕으로, 바깥쪽 오너먼트가 벽에 떠 보이지 않게 나무 안쪽으로 당겼습니다
    ['onmt_8', 700, 355, 5], ['onmt_1', 831, 345, 5],
    ['onmt_7', 665, 460, 1], ['onmt_6', 773, 470, 1], ['onmt_9', 878, 460, 1],
    ['onmt_2', 654, 590, 2], ['onmt_10', 773, 610, 1], ['onmt_4', 893, 590, 2],
    ['onmt_5', 585, 717, 3], ['onmt_12', 700, 745, 2], ['onmt_3', 827, 743, 3], ['onmt_11', 940, 713, 3],
    ['onmt_13', 570, 862, 4], ['onmt_14-1', 701, 894, 4], ['onmt_14-2', 848, 891, 4], ['onmt_14-3', 974, 858, 4],
  ],
};

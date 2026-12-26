/* 화면 글자(버튼, 이름, 안내). 대사는 script.js / script_en.js 에 있습니다. */
const LANG = {
  ko: {
    title: CONFIG.title, titleLines: CONFIG.title, devNote: CONFIG.devNote, authorNote: CONFIG.authorNote, creditNote: CONFIG.creditNote,
    names: { 미: '미대감', 자: '자대감', 나: '나', 말대가리: '말대가리' },
    ui: { loading: '불러오는 중', start: '시작하기', cont: '이어하기', settings: '설정', auto: '자동넘김', fast: '2배속', sound: '소리 켜고 끄기',
      turn: '뒤돌아보기', back: '돌아가기', keys: 'Space: 뒤돌아보기, 들어간 곳에서 나오기   ·   휠/드래그: 좌우 보기   ·   Enter/클릭: 다음 대사', guide: '게임 조작법 안내',
      g1: '주변을 둘러봐요!', g1t: '마우스 휠이나 드래그로 좌우를 둘러볼 수 있어요.', g2: '무언가 있을 것 같아요!', g2t: '커서가 돋보기로 바뀌는 곳을 클릭해 보세요.',
      g3: '뒤를 돌아봐요!', g3t: 'Space 키로 뒤를 돌아보고, 주방이나 창고처럼 들어간 곳에서도 나올 수 있어요.', ok: '알겠어요', lang: '언어', vol: '소리 크기', txt: '글자 속도',
      full: '전체 화면', home: '처음 화면으로', close: '닫기', note: '개발자의 말', author: '작가의 말', credit: '크레딧', again: 'Enter를 눌러 메인으로 가기', skip: '엔딩 바로가기', cmd: '명령어', cmdHint: '건너뛰기: 스토리 고르기   ·   건너뛰기 4: 바로 이동   ·   일러: 일러스트 고르기   ·   크레딧: 크레딧 보기   ·   엔딩스킵: 엔딩 고르기   ·   Esc: 닫기', cmdStory: '어디로 건너뛸까요?', story: ['1. 시작', '2. 벽난로', '트리 세우기', '3. 사오신유 (상자)', '4. 축묘해 (주방)', '5. 인진술 (소파)', '하회탈 (히든)', '6. 용진, 동자 (양말)', '엔딩'], cmdIllust: '어느 일러스트로 갈까요?', cmdPick: '어느 엔딩으로 갈까요?', cmdBad: '모르는 명령어예요. 건너뛰기, 일러, 크레딧, 엔딩스킵 중에 하나를 입력해 보세요.', portrait: '휴대폰을 가로로 돌리면 크게 볼 수 있어요.' },
    none: '여기에는 없는 것 같다.',
    goals: { fireplace: '벽난로를 살펴보자', findtree: '창고에서 트리를 찾아보자', install: '소파와 벽난로 사이 구석에 트리를 세우자' },
    inspectAny: '살펴보기', items: {}, expr: {}, cg: {}, open: '입 벌림', closed: '입 다묾',
  },
  en: {
    title: "Let's Be Friends This Christmas!", titleLines: "Let's Be Friends This Christmas!",
    authorNote: `Hello! Merry, belated Christmas~~!
I'm Fullmoon, in charge of the story for "Hope We Become Close This Christmas!"

We are truly honored to have the opportunity to present this Christmas game to you.

As we talked, I suddenly found myself wanting to try so many things that I even hurriedly reached out to illustrators..
Despite that, I am truly grateful to everyone who listened to my unreasonable requests and drew for me.

Receiving and saving the ornaments was part of the job, and each time I got one, I was so happy with the quality of the artwork
I wondered a lot whether a story like this, which feels like a fairy tale, would be okay..

Even so, Ttun supported me while beating up this kind of mental block, and despite Claude causing a fuss, you never gave up and completed the game brilliantly, thwe0_0!

I would like to take this opportunity to express my heartfelt gratitude.

I had a lot of concerns about the English version too, but rather than using Papago, I wanted to add a more human touch, so I ended up doing some rough mistranslations and paraphrasing myself.
For this, I looked at a legal sword in English for the first time, and I found myself wondering a lot about how to express it.

I hope that everyone who loves Jakdu, including Yummyyy03, who gladly took on the project, will enjoy playing it!

For Christmas, I tried to include all the characters while thinking about the WonjinSal members who would become a little closer,
I hope the game story lives up to your expectations!

I think I was able to find this courage thanks to those who liked and supported my writing.

I hope you had a warm Christmas in 2026, and Happy New Year 2027!
I sincerely wish you a wonderful end of the year. Grandfather Dangun would hope that you would do the same!

May 2027 be the year for everyone who plays this game!

Thank you~!!

And if you enjoyed playing, could you please draw Ja and MI. And you need to tag me.`,

creditNote: `Development - 퉤 (thwe0_0)
Story - 정월 (@firstfullmoon_0)

Ja, Mi standing illustrations and happy ending illustration - @eungeee_728

Ja Ornament - @mozzi_hq
Chuk Ornament - @DANOyang_0505
In Ornament - @backup_500
Myo Ornament - @DoDam_HE
Jin Ornament - @j_ackgae
Sa Ornament - @firstfullmoon_0
Oh Ornament - @sksiih_p
Mi Ornament - @sheep_Maaaa
Shin Ornament - @firstfullmoon_0
Yu Ornament - @yohwagwa
Sul Ornament - @zizonddqe
Hae Ornament - @0_zibsa
Yongjin Ornament - @killdongcz
Three ChildrenOrnament - @Yummyyy03
Hahoe Mask Ornament - @yu_sla726
Star Decoration - @moru_rr

Oh Stocking - @sksiih_p
Shin Stocking - @K1_Ol
Yu Stocking - @yohwagwa

Music - Silent Night, Kevin MacLeod`,

devNote: `Hello, to those who are enjoying this game, even if it's a bit late
Hello, I’m Thwe, the developer of the game 'I Hope We Become Close This Christmas!'
I hope this brings even a little joy to those who like Jakdu
I hope it was a Christmas gift that brought you joy.

Because of that game, I also... during my school days
I was so happy to create a wonderful memory to keep.

And to the team that worked hard on the illustrations for this game

@mozzi_hq, @DANOyang_0505, @backup_500, @DoDam_HE, @j_ackgae
@sksiih_p, @sheep_Maaaa, @yohwagwa, @zizonddqe
@0_zibsa, @killdongcz, @Yummyyy03, @yu_sla726
@moru_rr, @K1_Ol, @eungeee_72

Lastly, to everyone who has been with us through every moment of this project
Thank you, @firstfullmoon_0, for all your help
Thank you all, and that concludes the developer's message.

Thank you for playing :)

+) This game was developed using Claude AI
To prevent support for illustration learning, it is not directly input into Claude AI,
I added it myself after receiving the code.`,
    names: { 미: 'Mi', 자: 'Ja', 나: 'Mi', 말대가리: 'Hay-brained freak' },
    ui: { loading: 'Loading', start: 'Start', cont: 'Continue', settings: 'Settings', auto: 'Auto', fast: '2x speed', sound: 'Sound on or off',
      turn: 'Turn around', back: 'Go back', keys: 'Space: turn around or leave a room   ·   Scroll/drag: look left and right   ·   Enter/click: next line', guide: 'How to play',
      g1: 'Look around!', g1t: 'Scroll or drag to look left and right.', g2: 'Something is there!', g2t: 'Click where the cursor turns into a magnifier.',
      g3: 'Turn around!', g3t: 'Press Space to look behind you, or to leave a room like the kitchen.', ok: 'Got it', lang: 'Language', vol: 'Volume', txt: 'Text speed',
      full: 'Full screen', home: 'Title screen', close: 'Close', note: 'Developer note', author: 'Writer’s note', credit: 'Credits', again: 'Press Enter for the title screen', skip: 'Go to ending', cmd: 'Command', cmdHint: 'skip: pick a story   ·   skip 4: jump there   ·   illust: pick an illustration   ·   credit: open credits   ·   endingskip: pick an ending   ·   Esc: close', cmdStory: 'Where to?', story: ['1. Start', '2. Fireplace', 'Tree', '3. The box', '4. Kitchen', '5. Sofa', 'Hahoe mask (hidden)', '6. Stocking', 'Endings'], cmdIllust: 'Which illustration?', cmdPick: 'Which ending?', cmdBad: 'Unknown command. Try skip, illust, credit or endingskip.', portrait: 'Turn your phone sideways for a bigger view.' },
    none: 'There doesn’t seem to be anything here.',
    goals: { fireplace: 'Check the fireplace', findtree: 'Find the tree in the storage room', install: 'Put the tree in the corner between the sofa and the fireplace' },
    inspectAny: 'Look here',
    items: { onmt_1: 'Mouse', onmt_2: 'Ox', onmt_3: 'Tiger', onmt_4: 'Rabbit', onmt_5: 'Dragon', onmt_6: 'Snake', onmt_7: 'Horse', onmt_8: 'Sheep', onmt_9: 'Monkey',
      onmt_10: 'Chicken', onmt_11: 'Dog', onmt_12: 'Pig', onmt_13: 'Black cat', 'onmt_14-1': 'Baby mouse 1', 'onmt_14-2': 'Baby mouse 2', 'onmt_14-3': 'Baby mouse 3', onmt_15: 'Hahoe mask', sock_1: 'Lord Oh stocking', sock_2: 'Lord Shin stocking', sock_3: 'Lord Yu stocking', cup: 'Teacup', star: 'Star', wine: 'Wine' },
    expr: { ja_01: 'neutral', ja_02: 'looking away', ja_03: 'frown', ja_04: 'smirk', ja_05: 'teasing', ja_06: 'relaxed',
      mi_01: 'neutral', mi_02: 'looking away', mi_03: 'frown', mi_04: 'angry (joking)', mi_05: 'relaxed', mi_06: 'smirk' },
    cg: { cg_hahoe: 'Hahoe mask illustration', cg_tree: 'Finished tree', cg_true: 'True ending illustration', cg_saosinyu: 'Sa, Oh, Shin, Yu illustration', cg_chukmyohae: 'Chuk, Myo, Hae illustration', cg_injinsul: 'In, Jin, Sul illustration', cg_yongjindongja: 'Yongjin and the children illustration' },
    open: 'mouth open', closed: 'mouth closed',
  },
};

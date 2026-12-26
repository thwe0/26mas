/* =====================================================================
   영문 대본 — 구글 문서 '프롬포트 (영문)' 탭의 글입니다.

   표정, 오너먼트, 효과음, 호감도는 script.js(한국어) 것을 그대로 쓰고 글자만 바꿉니다.
   그래서 장면마다 한국어 컷과 "같은 순서, 같은 개수"여야 합니다. (# 명령과 글이 없는 컷은 빼고 셉니다)

   /          다음 컷
   -          영문에는 없는 컷 (영어에서는 건너뜀)
   _          글 없이 그림만 보여주는 컷
   Mi: / Ja:  한국어와 화자가 다를 때만 맨 앞에 적습니다
   ? 질문 | 대답 | 대답      선택지 (대답 순서는 한국어와 같게)
   ! 엔딩종류 | 제목          엔딩
   개수가 안 맞으면 개발자 콘솔(F12)에 경고가 나옵니다.
   ===================================================================== */
const SCRIPT_EN = {

scene1: `
The day we were waiting for.
Today is the day before Christmas.
/
Because Lord Oh has never stopped bragging about how it is important to spend Christmas together,
/
We finalized our plan to gather around and spend Christmas at the communal villa.
/
I got sick and tired of how Lord Oh talked about the same s*** every year. So, we ended up purchasing a Christmas tree to decorate with everyone.
/
But since we never actually got a chance to do it, most of us agreed that this would be a great chance to use them properly.
/
That was the ultimate plan.
/
Then how,
/
How the f*** did I end up with you?
/
…
/
(How did we, the worst duo, left in this room)
/
(The God of Mouse and the God of Sheep. We are known as the star of resentment. So, we never get along. If we spent a second together, we started the argument and never stopped until one of us left the room.)
/
(I don’t like him. And he doesn’t like me.)
/
(I mean, just being in this room with Ja makes me uncomfortable, and I can’t stop thinking why just the two of us ended up in this small room in this freakin villa.)
/
(Of course, I tried to get out of here.. But this freaking weather made me have nowhere to go.)
/
When will these motherf****** show up, anyway?
/
…
/
D*** it..
/
Who’s in the villa right now?
/
(finally)
/
It’s just me and Ja. D*** it.
/
Where the f*** are you right now?
/
Oh d*** LOL How did you two end up in a room together?
/
I want to ask myself about that.. whats your eta, btw
/
So about thatttt..
/
Don’t tell me
/
So, I am with other lords right now.
/
so?
/
My bad!! There was a strong blizzard and we really can’t be there for like another hours..
/
F*** it.
/
(Well, I expected that)
/
(who would imagine to get through this crisis of snow today)
/
(Does that mean I am left with Ja for another hour? Jeez, my head starting to hurt)
/
Hey. This is on you. Who said you must be on time?
/
(what the f***?)
/
well, I believe you two don’t have anything to do. Why don’t you decorate the Christmas tree in the meanwhile?
/
I think we kinda hide every ornaments.. somewhere
/
Honestly, I don’t know LOL. Good luck with that!
/
Well, why don’t you two try to be friends this time? I think this is a good opportunity - Lord Shin
/
that’s what he said
/
(When will these motherf***** stop talking nonsense?)
/
Do y’ll wanna die, or something?
/
(pretty pony~)
/
well, see ya later, alligator!
/
Hey
/
Hey!!!!!!
/
(D*** it..)
/
I almost threw away my phone.
Just then, I felt someone, other than me, also felt very uncomfortable.
/
….
/
(It was Ja. He was looking at the chatroom with an icy-cold face.
I guess he received the news, too.)
/
… …
/
..(sigh)
/
..Well, what are you gonna do?
/
What an odd question. Obviously, we shall do the request from other lords.
/
D*** it. Are we really gonna decorate the f***in Christmas tree? What are we, five years old?
/
Then what. Are you planning to ignore them? So, I guess you are, again, sure as hell not helping us.
/
F*** you. Fine!
/
I appreciate your honesty.
/
D*** it..
/
(Alright. This shall be easy.)
/
(It's just decorating the Christmas tree. What could possibly go wrong?)
/
So, where should we search first?
`,

/* ───────────── Scene 2: Fireplace ───────────── */
scene2: `
Mi: (This is a fireplace. Its covered in dust as we never used it after we properly cleaned it last time)
/
(I was feeling a little cold. I wonder why. The radiator is completely out in this place.)
/
(I guess I have to light a fire in this fireplace..)
/
Thankfully, there were few woods next to the fireplace. After placing them inside, I looked around to find any tool to light a fire.
/
Until, I found Ja doing nothing.
/
? should I say something? | Help me, bastard. | Do you have anything with you?
`,
scene2_1: `
Hey. Don’t just look at me. Help me, you bastard.
/
.. ..
/
Seriously?
/
.. ..
/
F*** you.
`,
scene2_2: `
Do you have anything with you? Like, a tool to light a fire.
/
I hope that was a joke. Me? a fire?
/
How would I know? There's always a possibility.
/
What an unpleasant thing to say.
/
Unpleasant? Don’t you think this situation is the most unpleasant moment compared to yours?
/
…
`,
scene2_after: `
(whatever)
/
(I kept looking around. And finally, I was able to spot one match from the matchbox.)
/
One small match did the work. The wood catched the fire pretty quick.
/
I could feel the room warm instantly. The sound of cracking fire was comfort enough to loose the existing tension in this room.
/
(Was there a wind? I think it helped starting the fire)
/
(well, at least the fire is helping with the awkwardness in this room. I can feel my body getting warm as well.)
/
(This also helps seeing the surroundings a lot better. That’s a good thing.)
/
-
/
(The warmth gets me to loosen a bit. I kinda feel cozy even when Ja is around me)
`,

/* ───────────── Scene 3 ───────────── */
put_tree: `
The tree is all set up. Now I need to find the ornaments to hang on it.
`,
scene3_ask: `
? Open the box? | Yes | No
`,
scene3_no: `
(I mean, are there any other places to search?)
`,
scene3_yes: `
The box included other decorations that can hang around the tree.
Beautiful light bulbs, cute ribbons.. Including different kinds of ornaments.
/
And among those, I was able to spot a few animal ornaments that look..quite familiar to me.
/
Don’t they think it is a little..childish?
/
Snake, horse, monkey, and chicken.. Just a glance was enough to understand that they are portraying Lord Sa, Oh, Shin, and Yu.
/
(How could they be so serious about this? Gosh, the amount of glitter they used is insane. They are so sparkly.)
/
You found them.
/
!
/
Huh, so now you are talking.
/
Yeah, I found them. Faster than you, for sure.
/
..This is
/
Well, they are quite intentional. Don’t they?
/
I can’t believe how they are treating this like a game for children. I hope they are not serious about using these ornaments as decorations.
/
You sure about that? I bet there is a mouse ornament.
/
Don’t.
/
After looking thoroughly, I ended up finding 4 ornaments in total.
/
Geez, I bet they matched these with their personalities. Even their ornaments are so loud. I am already tired from just looking at them.
/
..I think I found a few more.
/
?
/
(By listening to Ja, I looked inside the box again. And there was a very luxurious looking bottle of wine hidden in the very bottom of the box.)
/
F***, what is that?
/
Does this mean Lord Oh brought this and hid it in this box intentionally?
/
Seriously. He must check if he is not an alcoholic.
/
Personally, I will not be surprised if he ended up being. It is unbearable to imagine how he could possibly choose to rely on alcohol.
/
...
/
(I already know he is saying nonsense. Because we all know the reason.)
/
(It’s quite obvious. They can’t bear it without any alcohol.)
/
(The amount of stress they are going through would be unimaginable. So they are using alcohol as a method to relieve themselves.)
/
(How long do you think every Lord spent in this human world?)
/
(During those long times, we laughed, joyed, regretted, and hurted.)
/
(The repeated natural order has been both ups and downs on Gods,)
/
(and especially these four of them looked a little afraid of showing their truthful self.)
/
(..which leads them to find various ways to resolve the stress in their mind)
/
(Lord Yu dances, Lord Oh drinks, Lord Shin gambles, and Lord Sa reads tarot)
/
(Each of them have different approaches, but in the end, every single one of them are overworking. That’s undeniable.)
/
(..overworking, huh)
/
(the definition of overworking is actually standing next to me, isn’t he?)
/
? I never thought about how Ja relieves his stress in this human world. Does he even know what stress means? I feel like he handles everything so quickly and stays calm.. | I guess the biggest sticker for the rules doesn’t rely on anything. | How about you?
`,
scene3_1: `
I guess the biggest sticker for the rules doesn’t rely on anything.
/
I do enjoy cheongju

*Korean rice wine
/
Oh yeah? By reading the book upside down?
/
Then I must comment that I believe reading is better than crying like a just born.
/
D*** it, I told you I never cried that day!!
/
ㅋ
/
(That f***ing bastard, someday I will make you regret laughing at this. Why did I even worry about him, anyway? That was just a waste of time.)
/
..I shall ask about your condition.
/
what?
/
I must know if you are taking care of yourself, too.
/
Are you.. worrying about me?
/
Do you have a problem with that?
/
…
/
(honestly, I don’t know if I am doing a good job with this..stress thing.)
/
(Taking care of others comes first to me. That has been my priority over a few centuries. Maybe that means I have pushed myself a little bit..)
/
(but..)
/
..I know you all have been taking care of me.
/
..
/
I guess that does the job. ..I think.
/
..Great.
/
Ja reached out and handled the ornaments like precious glasses. I can see him smiling.
/
..And I shall say, that is very good to hear from you.
/
(..What a jerk. He doesn’t have to be pressured every single second.)
`,
scene3_2: `
How about you?
/
May I ask when did you start worrying about me, again?
/
Ja frowned and looked at me uncomfortably. I guess just the idea of me worrying him made it worse.
/
The f*** is wrong with you?
/
I wish to ask the same thing to you.
/
What, so worrying about you is the problem now?
/
I am just suggesting, you must take care of yourself before taking care of others.
/
Ha, say by who.
/
(D*** it. Why did I even care? Those last few words weighed heavier than usual.)
`,

/* ───────────── Scene 4: Way of life ───────────── */
scene4_light: `
I can feel my cold hands are creating a bit of trouble.
Just holding ornaments causes pain.
/
(Why the f*** Ja ignoring all of these? Am I doing him a favour now?)
/
(When the anger slowly got worse, the light suddenly turned on from the room.)
/
What? Does the light works?
/
I suppose.
/
The electricity never worked a few minutes ago! That’s just ridiculous.
/
Well, we shall be grateful that the room got brighter.
`,
scene4_kitchen: `
Since this villa was meant to be used by every Lord, there were many household appliances.
/
Rice cooker, toaster, stovetop, etc.. Especially the appliances for refreshments catched my eyes. Teapots, teacups, coffee machines.. There were so many different appliances.
/
(Maybe it's because every Lord has different tastes.)
/
so what.
/
I was wondering if every ornament is inspired by every Lord, they may stored in relevant locations.
/
..Maybe. That sounds about right.
/
(I opened up the breadcase, and took the three ornaments stored in it)
/
(Lord Sa, Lord Shin, Lord Yu have different jobs and hobbies. They are focused on the things they can do to distract themselves.)
/
(Others work at the places they can enjoy.. and do the job that entertains them.)
/
(That's Lord Chuk, Lord Myo, and Lord Hae.)
/
(They do their favourites. I can see them having others help with their jobs.)
/
(Lord Chuk creates her favourite drinks at her cafe, and thinks about the new menus that can be created.)
/
(Lord Myo helps Lord Chuk. Just looking at them, I pity how hard hospitality could be.)
/
(So there must be a way to mentally help them to rest. And that’s the job of Lord Hae.)
/
(Occasionally, he brought a few food supplies from Jeju. They are favourites of Lord Chuk and Lord Myo.)
/
(If supplies can be used in food, Lord Myo appreciates them a lot. If supplies can be used in desserts, Lord Chuk sparkles her eyes just looking at them.)
/
(I thought it was just a daily life event.)
/
(Now looking back, maybe that's because they got too used to the human world.)
/
(At the same time, because we are trapped in this world for long periods of time, there is not much of a place we can lean on.)
/
(Lords are the only support they can rely on each other.)
/
Have you been to Lord Chuk’s cafe before?
/
I believe I saw her Stargram post about it.
/
Visit her sometimes. She would appreciate it.
/
Lord Mi.
/
Ja placed something on a table.
It was tea. A cup of warm tea.
/
What the h*** is this?
/
I believe your sense of knowledge has faded. This is a cup of tea.
/
The f***? Do you think I’m stupid? I am asking why are you giving this to me.
/
It caught my attention that you were shivering a few minutes ago. I thought I did you a favour.
/
? what should I do? | “I don’t want it.” | “Okay, I guess.”
`,
scene4_1: `
why do I have to drink freakin tea?
/
Are you suggesting my tea is useless?
/
Obviously. I don’t want it. Just drain them at the sink or something.
/
…
/
His glance got instantly colder.
/
So what? This is all because of Ja. Why did he recommend the freakin tea at this moment?
If he has spare time to make tea, we would have already found every ornament by now!
`,
scene4_2: `
When did you even boil the water..? What kind of tea is this?
/
It is a camomile.
/
camomile?
/
Previously, I remember that you recommended this tea to secretary Lee.
/
What the, how did you..
/
ㅋ
/
(that bastard..)
/
I guess a cup of tea might help with my cold fingers.. Slowly, I took a sip.
/
The tea was very warm. It did hit the spot. I can feel my body getting warm.
/
there are different ways to live a life. Everyone has different methods.
/
!
/
Even for us, we rely, lean, respect, and understand. Of course, that may be another way of moving forward.
/
…
/
(It sounded like Ja and I had something to agree on. Well, that felt strange.)
/
(I feel like I can understand Lord Ja a little better.)
`,

/* ───────────── Scene 5: circumstances ───────────── */
scene5: `
Thanks to the fireplace, the room quickly catches the warmth and loosen the tension.
/
We can’t dawdle anymore. They might show up in a second now.
/
D***, that was the blink of an eye.
/
The clock is ticking. We shall begin the search, again.
/
Where should we search this time?
`,
scene5_hidden: `
(Why do I even search the trash can? Am I dumb? There is no way any Lord could be trashed away..)
/
(wait, what is that?)
/
-
/
Surprisingly, there was a single ornament placed next to the trash can.
/
Yes, I found it.
/
F***.
/
Why the f*** do we have an ornament of Hahoe mask??
/
…
/
(What makes this mask so important to exist as an ornament?)
/
(Every Lords has been stressed because of this god d*** mask, f*** it!)
/
With a temper, I grabbed the Hahoe mask inspired ornament.
/
(opens)
/
(whoosh!)
/
And now it is gone.
/
F***. Nice one.
/
We cannot risk shattered pieces on the floor. Lords will be arriving soon.
/
Come to think of it, I would rather like to see that shattered into pieces. Wish I can do the same to that annoying smiley f*** face.
/
Language.
/
Whatever, f*** you.
/
(That somehow relieved my stress)
/
(..so does Ja)
`,
scene5_sofa: `
! I found them!
/
I was kinda hoping that they will be hidden in much better places. But, I guess I was wrong.
/
These ornaments are based on a tiger, a dragon, and a dog. They are Lord In, Lord Jin, and Lord Sul.
/
(Lords that have no exact information about where they live or what they do.)
/
Among them, I grabbed Lord Jin’s ornament.
/
…
/
I must ask if you, still, have faith in Jin.
/
..I can’t lie.
/
Does that mean you still stand next to Jin, after everything happened?
/
…
/
(Of course, not. Dumb***)
/
(Murdering thousands of humans and impacting others, including every Lord. Maybe Lord Jin is the reason why we are continuously reborn in the human world.)
/
(but..)
/
Maybe you think I’m crazy. But I still believe in him.
/
…
/
I strongly believe he has other reasons and we just need some explanation.
/
Perhaps you are just convincing yourself. Do not be a fool.
/
(Although I cannot admit it, Ja was right.)
/
(I “want” to believe in Lord Jin. I want to convince myself that there must be another reason for his action.)
/
(I still remember the days I spent with him. All those laughs and joys were not my fantasy. He still has his heartwarming personality in him. That is my statement.)
/
..What do you think about Lord Jin?
/
…
/
Do you really despise Lord Jin?
/
Pardon?
/
You heard me.
/
Lord Ja kept his silence. Without any words, he picked up the found ornaments so he could hang them on the tree.
/
(Why did I even try)
/
From my investigation, Lord Sul chose not to have a proper home because she wants to find a way to use her strength in every possible way.
/
What?
/
Even though I was not able to find any information, personally, I believe Lord In also has a reason to hide himself. However, I do have a belief that they are doing their best performances.
/
…
/
Therefore, I strongly advise that each Lord is giving their best forms in their positions. Possibly, this can also apply to Jin. Yet, I strongly cannot support his decision.
/
To answer your question, I shall not forgive him.
/
Lord Ja then turned around to head to the christmas tree.
/
It was my first time ever hearing his proper opinion about Jin.
`,

/* ───────────── Scene 6: Protect ───────────── */
scene6: `
Finally, we were able to spot every ornament of the 12 earthly branches.
/
I hate to believe it, but there were a few spots that looked empty. Looks like there are four ornaments placed on the Christmas tree.
/
Are there any other places to look?
/
Have you ever looked at that one, Lord Mi?
/
Where?
/
That biggest stocking next to the fireplace. It possibly hides ornaments inside.
/
(After hearing about it, the biggest stocking looked a little bulky.)
`,
scene6_ask: `
? Should I open it? | Yes | No
`,
scene6_no: `
Do you have any other places to search?
`,
scene6_yes: `
I approached the fireplace. And carefully opened it.
/
huh?
/
As the fire is still ongoing, the top of the fireplace was very warm. There were a few stockings hanging around the fireplace which looked like they aimed to be decorations for Christmas. ..Wait a minute,
/
the f***?
/
..self-interest, indeed.
/
-
/
There were few stocking inspired ornaments of Lord Oh, Lord Shin, and Lord Yu.
/
And of course, there were three hangers for the following ornaments.
/
When will they stop hanging around all the time? Do they think they are in middle school or something?
/
We never know about that. Sometimes they behave like one.
/
lol.
/
The troublemaker trio have been hanged around the warm fireplace.
Maybe I am hallucinating, but I can hear their laughs from far away.
/
(They were a black cat inspired ornament and three little mice inspired ornaments.)
/
Is this..
/
Kwon Yongjin?
/
Is this about that black cat ornament?
/
Look at this face. Who could that be?
/
If that is the case, who could possibly be this three mice ornament?
/
Who? You serious? Can’t you think of the Three Children at your home?
/
..I must say, I am surprised that someone truly remembered Three Children.
/
Lord Ja carefully held Yongjin and Three Children’ ornaments with a comfort in his face.
/
How did I forget about it? For Lord Ja, the Three Children and Yongjin mean a lot to him.
/
It was kind of obvious. Just looking at Lord Ja allowed Three Children to call him as “dad”,
/
..and Yongjin to learn his human name shows how much he cares about them.
/
Even Lord Ja, who spent the majority of his life alone, allowed them to stay with him.
/
I guess he appreciated how someone remembered about those adored by Lord Ja.
/
..and even made them to be this adorable as an ornament.
/
You can hang them by yourself.
/
Are you sure about it?
/
Just do it, anyway. You know them the best.
/
..Is this possibly some kind of a trick to make me do the whole job?
/
F*** you!!
/
I shall do it by myself, then.
/
Lord Ja approached the Christmas tree and carefully selected a place to hang those two ornaments.
/
By looking at Lord Ja’s behaviour, I had a few different thoughts about him. I feel like I can understand why Lord Ja cannot forgive Lord Jin, and rather despise him.
/
The amount of love and responsibility that Lord Ja is holding..
/
..Lord Jin eventually cutted Lord Ja’s power in half. Maybe his feelings about Lord Jin are obvious.
/
(..I kinda understand a little bit.)
`,

/* ───────────── Scene 7: Ending ───────────── */
ending_bad: `
Well, it is finished.
/
It surely did.
/
Don’t get any closer, anymore. It's disgusting.
/
ㅋ you mad?
/
Until other Lords arrived at the villa, we ignored each other.
/
If I made any other choices, would we arrive at a different scenario..?
/
It is too late to regret, anyway.
/
Now, we just have to wait for other Lords to arrive to loose this tension in this room
/
! Bad Ending | Even at Christmas, resentment means resentment
`,
ending_good: `
After decorating the tree, we noticed that there are two missing ornaments for it. We still need two of them: ornaments inspired by a mouse, and by a sheep. Suddenly, we felt something heavy in our pockets. It was an ornament.
/
I had an ornament inspired by a mouse. And Lord Ja had an ornament inspired by a mouse. We awkwardly grabbed it and stood next to each other. A few seconds later, we silently agreed on exchanging each other’s ornaments.
/
We..are not that close to hanging ornaments for each other. I'd rather do it myself. So does Lord Ja.
/
Well, everything looks good now.
/
I surely agree.
/
..it is, pretty.
/
Yes. Yes, it is.
/
Maybe it does not shine like a diamond, but still there it was. A beautiful Christmas tree.
/
It felt like it had been forever since we spent some quality time together. And the fact that we genuinely enjoyed it, made me feel like we had a moment to share and understand each other a little bit better than before.
/
! Good Ending | Maybe we are a little bit closer, now..?
`,
ending_true: `
Now the only ornaments we need are ornaments inspired by a mouse and a sheep.
/
We were entirely not sure about where they could possibly be..
..until we feel something heavy in our pockets.
/
It was an ornament inspired by a mouse.
/
For Lord Ja, he had an ornament inspired by a sheep.
/
..I don’t remember putting any ornaments in my pocket.
/
..I agree. I surely do not recognise this ornament.
/
I don’t care anymore. Let’s be glad that we found every ornament by now.
/
When I reached my hand to give Lord Ja his ornament, Lord Ja just looked at the sheep inspired ornament.
/
May I possibly hang this one for you?
/
huh? You sure?
/
Of course, I will certainly hang it on the appropriate spot.
/
The f***? Does that mean you tried to hang at the weird place?
/
Perhaps at the back of the tree.
/
Motherf*****.
/
ㅋ
/
I can’t believe we are joking with each other. Finally, bursted sound of laughter filled the room.
/
It is very warm.
/
..Just do it. But, I will hang yours.
/
Sure do. I will appreciate it.
/
-
/
And finally, the Christmas tree has been finished.
/
..It’s pretty.
/
..I agree.
/
..Am I the only one who feels a little empty?
/
…
`,
ending_star: `
Something sparkled from behind us.
/
When we turned around, there was an ornament of a white star, sparkling.
/
what is this..?
/
..huh
/
There was nothing behind us, right?
/
I can assure that there was nothing.
/
The f***? Who the f*** is it??
/
..I suppose, it doesn’t matter anymore.
/
Huh?
/
Since we can finalise the Christmas tree, I believe it doesn’t matter anymore.
/
…
/
Lord Ja carefully approached the star and held it gently.
/
Each point of the star shines with the colour of five elements.
/
The star itself was white, but strangely felt very warm and welcoming.
/
It reminded me of him, the one who showed us the beauty of humans, the world of humans.
/
…
/
…
/
..Do you think he did this on purpose, so we can get along again?
/
Are you possibly talking about Dangun?
/
I suppose so. It’s just.. I can feel the same glow from this star.
/
Although I truly do not want to agree, somehow, I can feel that.
/
It’s Christmas anyway. He wants us to be..like a friend.
/
Ha, it does sound like him.
/
We put the star on the top of the tree.
And finally, the tree started to glow.
/
Finally.
/
It was, indeed, an adventure.
/
Gosh, I am so tired now. I will head to the sofa.
/
Do you possibly know when others will arrive?
/
How would I know? Just wait patiently.
/
I suppose.
/
We sat together on the sofa, looking at the tree we decorated together.
Christmas, a day to celebrate the sacred birth. Maybe it has a strong religious meaning..
/
As it is the end of the year season, people are meeting their families and spending time with loved ones. Each of them has a different way to celebrate this day.
/
So do us. We are going to celebrate this day in our way.
/
Just as we open our hearts to one another, we reveal our true thoughts we already had for each other.
/
Just like how we used to do it before. We lean on each other and feel the warmth.
/
And I really think this ending is a perfect one for us.
/
We can’t just suddenly laugh and hug each other. We came too far for that by spending too much time together.
/
Just feeling comfortable around must be a great conclusion to have.
/
As birthdays, anniversaries, and end of the year moments repeat in our repetitive days, instead of focusing on speciality, spending it peacefully is enough.
/
..You would agree with this idea, right?
/
Wishing you a cozy, glowy, and happy Christmas day.
/
Merry Christmas. And Happy New Year.
/
! True Ending | Heartwarming Christmas, Together
`,
};

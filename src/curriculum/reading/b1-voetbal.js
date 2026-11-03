// Lesson 87 · B1 · b1-voetbal — De finale in het stadion
// Reading part: the newspaper's match report of the final Tom and Bram watched in Gent. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Gent wint de finale',
    instruction: 'On Sunday the newspaper prints its report of the final that Tom and Bram watched in the stadium in Gent. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English opens once its questions are answered. Watch the score at every moment and who says what.',
    paragraphs: [
      {
        nl: 'Gent wint de finale: 2-1. Gisteren, zaterdag, heeft Gent de finale van de competitie gewonnen. In het stadion zaten 20.000 toeschouwers, en zij hebben een lange avond gezien: een doelpunt dat geen doelpunt was, een penalty, een blessure en een kopbal in de laatste minuut. De uitslag is 2-1. Het was de eerste finale voor Gent in twaalf jaar, en de supporters hebben de hele nacht in de stad gezongen.',
        en: 'Gent wins the final: 2-1. Yesterday, Saturday, Gent won the final of the league. There were 20,000 spectators in the stadium, and they saw a long evening: a goal that was no goal, a penalty, an injury and a header in the last minute. The result is 2-1. It was Gent’s first final in twelve years, and the fans sang in the city all night.',
      },
      {
        nl: 'De eerste helft. Na tien minuten scoorde de aanvaller van Gent al, maar de scheidsrechter zag buitenspel, en het doelpunt was geen doelpunt. De supporters waren boos, maar op de televisie zag je het goed: de scheidsrechter had het goed gezien. Tien minuten later maakte een verdediger van Gent een overtreding: penalty voor Antwerpen. De doelman van Gent ging naar de goede hoek en pakte de bal. Alle toeschouwers stonden. Na de eerste helft was het nog 0-0.',
        en: 'The first half. After ten minutes Gent’s striker already scored, but the referee saw offside, and the goal was no goal. The fans were angry, but on television you could see it clearly: the referee had seen it right. Ten minutes later a Gent defender committed a foul: penalty for Antwerpen. Gent’s goalkeeper went to the right corner and caught the ball. All the spectators were on their feet. After the first half it was still 0-0.',
      },
      {
        nl: 'De tweede helft. In de tweede helft kreeg de beste speler van Gent een blessure aan zijn knie, en de trainer deed een wissel: een jonge speler van negentien kwam op het veld. Hij speelde maar twintig minuten, maar hij was de man van de avond. Na vijf minuten kreeg Gent een hoekschop, en de nieuwe speler scoorde met een kopbal: 1-0. Antwerpen scoorde vijf minuten later: 1-1, en veel mensen dachten aan een gelijkspel. Maar in de laatste minuut was er weer een hoekschop voor Gent, en weer een kopbal van de jonge speler: 2-1. Dan kwam het fluitje van de scheidsrechter, en het was klaar.',
        en: 'The second half. In the second half Gent’s best player got a knee injury, and the coach made a substitution: a young player of nineteen came onto the pitch. He played only twenty minutes, but he was the man of the evening. After five minutes Gent got a corner, and the new player scored with a header: 1-0. Antwerpen scored five minutes later: 1-1, and many people were thinking of a draw. But in the last minute there was another corner for Gent, and another header from the young player: 2-1. Then came the referee’s whistle, and it was over.',
      },
      {
        nl: 'Na de wedstrijd. In de kleedkamer zongen de spelers een half uur, en de trainer kwam met een glas in zijn hand naar de tribune. Hij zei: ik ben trots op mijn team, en zeker op onze jonge speler. Hij was bang voor de wedstrijd, en nu is hij de winnaar. De doelman, die de penalty pakte, zei: ik heb naar de ogen van de aanvaller gekeken, en ik wist waar de bal kwam. De scheidsrechter gaf in de hele wedstrijd drie gele kaarten, twee voor Gent en één voor Antwerpen.',
        en: 'After the match. In the changing room the players sang for half an hour, and the coach came to the stand with a glass in his hand. He said: I am proud of my team, and certainly of our young player. He was afraid of the match, and now he is the winner. The goalkeeper, who saved the penalty, said: I looked at the striker’s eyes, and I knew where the ball was coming. In the whole match the referee gave three yellow cards, two for Gent and one for Antwerpen.',
      },
      {
        nl: 'Op de tribune. Tussen de 20.000 toeschouwers zat ook Tom, een verpleegkundige uit Leuven, met zijn vriend Bram. Tom zei na de wedstrijd: ik heb de hele nacht gewerkt, en ik ben nu meer dan 24 uur wakker, maar ik ga nog niet slapen. Dit was de mooiste wedstrijd die ik heb gezien. Bram, die niet voor Gent is, zei: ik vond 1-1 een goede uitslag. Hij lachte erbij.',
        en: 'In the stand. Among the 20,000 spectators was Tom, a nurse from Leuven, with his friend Bram. Tom said after the match: I worked all night, and I have now been awake for more than 24 hours, but I am not going to sleep yet. This was the most beautiful match I have seen. Bram, who is not a Gent fan, said: I thought 1-1 was a good result. He laughed as he said it.',
      },
      {
        nl: 'De competitie. Gent is nu de kampioen van de competitie. Antwerpen is tweede, en Brussel is derde. Volgend seizoen begint op 2 augustus; Gent speelt dan thuis tegen Brussel. Kaartjes voor die wedstrijd zijn er na 1 juli op de website van het stadion. Het stadion heeft dan een nieuwe tribune met 3000 zitplaatsen meer.',
        en: 'The league. Gent is now the champion of the league. Antwerpen is second, and Brussel is third. Next season begins on 2 August; Gent then plays at home against Brussel. Tickets for that match are available after 1 July on the stadium’s website. The stadium will then have a new stand with 3,000 more seats.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een stuk in de krant', 'een brief van het stadion', 'een bericht van Tom'], answer: 'een stuk in de krant' },
      { paragraph: 0, nl: 'Hoeveel toeschouwers zaten er in het stadion?', answer: '20.000 toeschouwers.', accept: ['20.000.', 'Er zaten 20.000 toeschouwers in het stadion.', 'In het stadion zaten 20.000 toeschouwers.', '20000.'] },
      { paragraph: 1, nl: 'Waarom was het doelpunt na tien minuten geen doelpunt?', answer: 'Omdat het buitenspel was.', accept: ['Het was buitenspel.', 'Buitenspel.', 'Omdat de scheidsrechter buitenspel zag.', 'De scheidsrechter zag buitenspel.', 'Want het was buitenspel.', 'Omdat de aanvaller buitenspel stond.'] },
      { paragraph: 1, nl: 'Wie pakte de penalty?', choices: ['de aanvaller van Gent', 'de doelman van Gent', 'de doelman van Antwerpen'], answer: 'de doelman van Gent' },
      { paragraph: 2, nl: 'Hoe scoorde de jonge speler?', answer: 'Met een kopbal, na een hoekschop.', accept: ['Met een kopbal.', 'Met een kopbal na een hoekschop.', 'Hij scoorde met een kopbal.', 'Met twee kopballen.', 'Hij scoorde twee keer met een kopbal.', 'Na een hoekschop, met een kopbal.'] },
      { paragraph: 2, nl: 'Na de eerste helft was het 1-1.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Hoeveel gele kaarten gaf de scheidsrechter?', answer: 'Drie gele kaarten.', accept: ['Drie.', '3.', 'Hij gaf drie gele kaarten.', 'De scheidsrechter gaf drie gele kaarten.', '3 gele kaarten.', 'Drie: twee voor Gent en één voor Antwerpen.'] },
      { paragraph: 3, nl: '“Ik ben trots op mijn team, en zeker op onze jonge speler.” Wie zegt dit?', choices: ['de doelman', 'de trainer', 'Tom'], answer: 'de trainer' },
      { paragraph: 4, nl: 'Waarom vond Bram 1-1 een goede uitslag?', choices: ['omdat hij niet voor Gent is', 'omdat hij moe is', 'omdat Gent slecht speelde'], answer: 'omdat hij niet voor Gent is' },
      { paragraph: 4, nl: 'Hoe lang is Tom al wakker?', answer: 'Meer dan 24 uur.', accept: ['Meer dan vierentwintig uur.', 'Hij is meer dan 24 uur wakker.', 'Tom is al meer dan 24 uur wakker.', 'Al meer dan 24 uur.', '24 uur.'] },
      { paragraph: 5, nl: 'Wanneer begint het volgende seizoen?', answer: 'Op 2 augustus.', accept: ['2 augustus.', 'Op twee augustus.', 'Twee augustus.', 'Het volgende seizoen begint op 2 augustus.', 'In augustus.', 'Volgend seizoen begint op 2 augustus.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de speler die voor het doelpunt staat en de bal met zijn handen mag pakken?', answer: 'de doelman', accept: ['doelman', 'een doelman'] },
        { nl: 'Hoe heet de bal die een speler uit de hoek van het veld naar de spelers voor het doelpunt geeft?', answer: 'de hoekschop', accept: ['hoekschop', 'een hoekschop'] },
        { nl: 'Hoe heet de uitslag als de twee teams even veel doelpunten hebben: 1-1 of 0-0?', answer: 'het gelijkspel', accept: ['gelijkspel', 'een gelijkspel'] },
        { nl: 'Een speler heeft een blessure, en een nieuwe speler komt op het veld. Hoe heet dat?', answer: 'de wissel', accept: ['wissel', 'een wissel'] },
        { nl: 'Waar zitten de toeschouwers in het stadion? Op de …', answer: 'de tribune', accept: ['tribune', 'een tribune'] },
        { nl: 'Hoe heet wat je na de wedstrijd in de krant leest: 2-1, 0-0 of 3-1?', answer: 'de uitslag', accept: ['uitslag', 'een uitslag'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'De supporters wachten op het fluitje.', task: 'Maak de vraag, met waar … op', answer: 'Waar wachten de supporters op?', accept: ['Waarop wachten de supporters?', 'Waar wachten zij op?'] },
        { nl: 'De doelman pakt de bal.', task: 'Zeg het anders, met hem', answer: 'De doelman pakt hem.', accept: ['Hij pakt hem.'] },
        { nl: 'De aanvaller scoort na tien minuten.', task: 'Zeg het in de verleden tijd, met heeft', answer: 'De aanvaller heeft na tien minuten gescoord.', accept: ['Na tien minuten heeft de aanvaller gescoord.', 'Hij heeft na tien minuten gescoord.'] },
        { nl: 'Tom gaat met Bram naar het stadion.', task: 'Zeg het in de verleden tijd, met ging', answer: 'Tom ging met Bram naar het stadion.', accept: ['Hij ging met Bram naar het stadion.'] },
        { nl: 'Bram is boos. Zijn team heeft niet gewonnen.', task: 'Zeg het in één zin, met omdat', answer: 'Bram is boos omdat zijn team niet gewonnen heeft.', accept: ['Bram is boos omdat zijn team niet heeft gewonnen.', 'Omdat zijn team niet gewonnen heeft, is Bram boos.', 'Omdat zijn team niet heeft gewonnen, is Bram boos.'] },
        { nl: 'Er zit een toeschouwer op de tribune.', task: 'Zeg het in het meervoud, met duizenden', answer: 'Er zitten duizenden toeschouwers op de tribune.', accept: ['Op de tribune zitten duizenden toeschouwers.', 'Op de tribune zitten er duizenden toeschouwers.'] },
      ],
    },
  ],
};

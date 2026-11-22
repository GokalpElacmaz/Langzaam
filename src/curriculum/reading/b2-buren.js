// Lesson 221 · B2 · b2-buren — De nieuwe buurman
// Reading part: a news article with figures from a Dutch newspaper about neighbour nuisance in Nederland, which Lotte
// reads while she and Bram have trouble with their new neighbour; it ends with how Belgium handles it (Dutch setting).
const reading = {
  type: 'reading', title: 'Steeds meer klachten over lawaaierige buren',
  instruction: 'While Bram and Lotte have trouble with their noisy new neighbour, Emma sends Lotte this article from a Dutch newspaper. Read it one section at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the figures, who can help at each step, and what the researchers advise.',
  paragraphs: [
    {
      nl: 'Steeds meer mensen in Nederland ergeren zich aan hun buren. Dat staat in een onderzoek onder 2000 inwoners, dat deze week werd gepubliceerd. Bijna een derde van de mensen heeft vorig jaar overlast van de buren gehad. Vijf jaar geleden was dat nog een kwart. In de stad is de overlast groter dan in een dorp: 36 procent tegen 22 procent. Huurders klagen ook meer dan eigenaars. De meeste klachten gaan over geluidsoverlast.',
      en: 'More and more people in the Netherlands are annoyed by their neighbours. That is what a survey of 2,000 inhabitants says, which was published this week. Almost a third of people had nuisance from their neighbours last year. Five years ago that was still a quarter. In the city the nuisance is greater than in a village: 36 per cent against 22 per cent. Tenants also complain more than owners. Most complaints are about noise nuisance.',
    },
    {
      nl: 'Van de mensen met overlast klaagt 64 procent over geluid: harde muziek, feesten in het weekend, een hond die de hele dag blaft, of een buurman die op zondag boort. Op de tweede plaats komen geuren, bijvoorbeeld de rook van een barbecue: 11 procent. Daarna komen hagen, bomen en tuinmuren die te hoog zijn en te veel schaduw geven, met 9 procent, en ruzies over parkeren, met 7 procent.',
      en: 'Of the people with nuisance, 64 per cent complain about noise: loud music, parties at the weekend, a dog that barks all day, or a neighbour who drills on Sunday. In second place come smells, for example the smoke from a barbecue: 11 per cent. After that come hedges, trees and garden walls that are too high and give too much shade, with 9 per cent, and quarrels about parking, with 7 per cent.',
    },
    {
      nl: 'Volgens de onderzoekers stijgt de overlast vooral doordat meer mensen thuis werken. Wie vroeger om acht uur naar kantoor ging, hoorde de verbouwing van de buren niet. Nu zit hij de hele dag thuis, en elk geluid stoort. Ook de huizen zelf zijn een oorzaak: in veel nieuwe appartementen zijn de muren en de vloeren dun, zodat je de buren hoort praten. In de zomer is er nog meer overlast, omdat de mensen dan meer buiten zitten en met open ramen slapen.',
      en: 'According to the researchers the nuisance is rising mainly because more people work at home. Someone who used to go to the office at eight o’clock did not hear the neighbours’ building work. Now he sits at home all day, and every sound disturbs him. The houses themselves are also a cause: in many new flats the walls and the floors are thin, so that you hear the neighbours talking. In summer there is even more nuisance, because people then sit outside more and sleep with the windows open.',
    },
    {
      nl: 'Wat doen mensen als hun buren lawaaierig zijn? Bijna de helft zegt niets. Zij willen geen burenruzie en hopen dat het na een tijd stopt. Dat is volgens de onderzoekers een fout. Wie te lang wacht, ergert zich steeds meer, en als hij dan eindelijk bij de buren aan de deur staat, is hij vaak onvriendelijk. “Ga meteen praten, en doe het beleefd,” zegt een van de onderzoekers. “Veel buren weten niet dat zij storen. Een vriendelijk gesprek helpt meer dan een boze brief.”',
      en: 'What do people do when their neighbours are noisy? Almost half say nothing. They do not want a quarrel with the neighbours and hope that it will stop after a while. According to the researchers that is a mistake. Anyone who waits too long gets more and more annoyed, and when he finally stands at the neighbours’ door, he is often rude. “Go and talk straight away, and do it politely,” says one of the researchers. “Many neighbours do not know that they are disturbing anyone. A friendly conversation helps more than an angry letter.”',
    },
    {
      nl: 'Lukt een gesprek niet, dan kan bemiddeling helpen. In veel gemeenten in Nederland zijn er mensen uit de buurt die een cursus hebben gedaan om tussen buren te bemiddelen. Eerst praten zij met elke buurman of buurvrouw alleen, daarna zitten alle buren samen aan tafel. De mensen die bemiddelen, helpen beide buren even veel, en zij zoeken samen met hen een oplossing. De bemiddeling is gratis. In zeven van de tien gevallen worden er afspraken gemaakt, bijvoorbeeld dat er na tien uur ’s avonds geen muziek meer is, of dat de haag twee keer per jaar wordt gesnoeid.',
      en: 'If a conversation does not work, mediation can help. In many municipalities in the Netherlands there are people from the neighbourhood who have done a course to mediate between neighbours. First they talk to each neighbour alone, then all the neighbours sit together at the table. The people who mediate help both neighbours equally, and they look for a solution together with them. The mediation is free. In seven cases out of ten agreements are made, for example that there is no more music after ten o’clock in the evening, or that the hedge is trimmed twice a year.',
    },
    {
      nl: 'Ook de wijkagent kan helpen. Een wijkagent kent de buurt en de mensen die er wonen. “Wij worden vaak gebeld over geluidsoverlast,” vertelt een wijkagent. “Meestal gaan wij eerst praten met de buren die het lawaai maken. Dat helpt bijna altijd. Pas als iemand echt niet wil luisteren, kan hij een boete krijgen.” Bij geluidsoverlast ’s nachts mag je de politie bellen op 0900 8844. Het nummer 112 is alleen voor als er gevaar is.',
      en: 'The neighbourhood police officer can help too. A neighbourhood officer knows the area and the people who live there. “We are often called about noise nuisance,” says a neighbourhood officer. “Usually we first go and talk to the neighbours who are making the noise. That almost always helps. Only if someone really will not listen can he get a fine.” For noise nuisance at night you may call the police on 0900 8844. The number 112 is only for when there is danger.',
    },
    {
      nl: 'Lukt ook dat niet, dan kunnen de buren naar de rechter. In Nederland is dat duur en duurt het lang: naar de rechter gaan kost al snel 2000 tot 5000 euro, en het kan een jaar duren voor er een oplossing is. In België is het anders. Daar gaan buren met een burenruzie naar de vredesrechter, een rechter voor kleine ruzies tussen buren, huurders en eigenaars. Die probeert eerst zelf te bemiddelen, en dat kost veel minder.',
      en: 'If that does not work either, the neighbours can go to court. In the Netherlands that is expensive and it takes a long time: going to court easily costs 2,000 to 5,000 euros, and it can take a year before there is a solution. In Belgium it is different. There, neighbours with a quarrel go to the justice of the peace, a judge for small disputes between neighbours, tenants and owners. He first tries to mediate himself, and that costs much less.',
    },
    {
      nl: 'De onderzoekers geven nog één raad: probeer verdraagzaam te zijn. Een feest voor een verjaardag of een barbecue op een warme avond in de zomer hoort bij het leven in een buurt. “Wie in een stad woont, moet niet denken dat het er altijd stil is,” zegt de onderzoeker. “Maar wie zelf een feest geeft, zou zijn buren twee of drie dagen eerder iets kunnen laten weten. Dan is de hinder voor iedereen kleiner.”',
      en: 'The researchers give one more piece of advice: try to be tolerant. A birthday party or a barbecue on a warm summer evening is part of life in a neighbourhood. “Anyone who lives in a city should not think that it is always quiet there,” says the researcher. “But anyone who throws a party himself could let his neighbours know two or three days in advance. Then the inconvenience is smaller for everyone.”',
    },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een artikel uit de krant', 'een brief van de gemeente', 'een brief van een buurman'], answer: 'een artikel uit de krant' },
    { paragraph: 0, nl: 'Hoeveel mensen hadden vijf jaar geleden overlast van de buren?', answer: 'Een kwart.', accept: ['Een kwart van de mensen.', 'Vijf jaar geleden had een kwart van de mensen overlast.', 'Vijf jaar geleden was dat een kwart.', '25 procent.', 'Een kwart van de mensen had overlast van de buren.'] },
    { paragraph: 0, nl: 'In een dorp is er meer overlast dan in de stad.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 1, nl: 'Waarover klagen de meeste mensen met overlast?', answer: 'Over geluid.', accept: ['Geluid.', 'Over geluidsoverlast.', 'De meeste mensen klagen over geluid.', 'Over geluid: harde muziek, feesten, een hond die blaft of een buurman die boort.', '64 procent klaagt over geluid.', 'Zij klagen over geluid.', 'Ze klagen over geluid.'] },
    { paragraph: 1, nl: 'Wat staat er op de tweede plaats?', answer: 'Geuren.', accept: ['De geuren.', 'Geuren, bijvoorbeeld de rook van een barbecue.', 'Op de tweede plaats komen geuren.', 'Geuren, met 11 procent.', 'Op de tweede plaats staan geuren.'] },
    { paragraph: 2, nl: 'Waarom stijgt de overlast vooral, volgens de onderzoekers?', answer: 'Doordat meer mensen thuis werken.', accept: ['Omdat meer mensen thuis werken.', 'Meer mensen werken thuis.', 'Doordat er meer mensen thuis werken.', 'Omdat er meer mensen thuis werken.', 'De overlast stijgt vooral doordat meer mensen thuis werken.'] },
    { paragraph: 2, nl: 'Waarom hoor je in veel nieuwe appartementen de buren praten?', answer: 'Omdat de muren en de vloeren dun zijn.', accept: ['De muren en de vloeren zijn dun.', 'Omdat de muren en vloeren dun zijn.', 'Doordat de muren en de vloeren dun zijn.', 'Omdat de muren dun zijn.', 'De muren en vloeren zijn dun.'] },
    { paragraph: 3, nl: 'Wat vinden de onderzoekers van mensen die niets zeggen?', choices: ['zij wachten te lang', 'zij zijn heel verdraagzaam', 'zij doen het goed'], answer: 'zij wachten te lang' },
    { paragraph: 3, nl: 'Wat helpt meer dan een boze brief?', answer: 'Een vriendelijk gesprek.', accept: ['Een vriendelijk gesprek helpt meer dan een boze brief.', 'Een vriendelijk gesprek helpt meer.', 'Meteen en beleefd praten.', 'Een gesprek.'] },
    { paragraph: 4, nl: 'Wat kost de bemiddeling?', answer: 'Niets, de bemiddeling is gratis.', accept: ['Niets.', 'De bemiddeling is gratis.', 'Ze is gratis.', 'Zij is gratis.', 'Gratis.', 'Het is gratis.', 'De bemiddeling kost niets.', 'Niets, ze is gratis.'] },
    { paragraph: 4, nl: 'Wat doen de mensen die bemiddelen?', choices: ['zij helpen beide buren', 'zij helpen de buurman met de klacht', 'zij geven een boete'], answer: 'zij helpen beide buren' },
    { paragraph: 5, nl: 'Wanneer kan iemand van de wijkagent een boete krijgen?', answer: 'Als hij echt niet wil luisteren.', accept: ['Pas als hij echt niet wil luisteren.', 'Als iemand echt niet wil luisteren.', 'Pas als iemand echt niet wil luisteren.', 'Als hij niet wil luisteren.', 'Als iemand niet wil luisteren.'] },
    { paragraph: 6, nl: 'Naar de vredesrechter gaan kost meer dan naar de rechter in Nederland.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 7, nl: 'Wat zou je moeten doen als je zelf een feest geeft?', answer: 'Je zou je buren twee of drie dagen eerder iets moeten laten weten.', accept: ['Je buren twee of drie dagen eerder iets laten weten.', 'Je zou je buren twee of drie dagen eerder iets kunnen laten weten.', 'De buren twee of drie dagen eerder iets laten weten.', 'Je buren eerder iets laten weten.', 'Je zou je buren iets moeten laten weten.', 'Je buren iets laten weten.', 'Je zou je buren eerder iets moeten laten weten.'] },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
    items: [
      { nl: 'Hoe heet de agent die een buurt en de mensen die er wonen goed kent?', answer: 'de wijkagent', accept: ['wijkagent', 'een wijkagent'] },
      { nl: 'Hoe heet een ruzie tussen mensen die naast elkaar wonen?', answer: 'de burenruzie', accept: ['burenruzie', 'een burenruzie'] },
      { nl: 'Hoe heet het als er helemaal geen geluid is?', answer: 'de stilte', accept: ['stilte'] },
      { nl: 'Hoe heet de rij groene struiken tussen twee tuinen, die je elk jaar moet snoeien?', answer: 'de haag', accept: ['haag', 'een haag'] },
      { nl: 'Bij welke rechter gaan buren in België met een burenruzie?', answer: 'de vredesrechter', accept: ['vredesrechter', 'bij de vredesrechter', 'een vredesrechter'] },
      { nl: 'Hoe heet het als iemand twee buren helpt om samen een oplossing te vinden?', answer: 'de bemiddeling', accept: ['bemiddeling'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'De buurman snoeit de haag.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De haag wordt door de buurman gesnoeid.', accept: ['De haag wordt gesnoeid door de buurman.'] },
      { nl: 'De wijkagent heeft de buren gebeld.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De buren zijn door de wijkagent gebeld.', accept: ['De buren zijn gebeld door de wijkagent.', 'De buren werden door de wijkagent gebeld.', 'De buren werden gebeld door de wijkagent.'] },
      { nl: 'Dit is de buurman. Bram ergert zich aan hem.', task: 'Zeg het in één zin, met aan wie', answer: 'Dit is de buurman aan wie Bram zich ergert.', accept: ['Dit is de buurman waaraan Bram zich ergert.'] },
      { nl: 'De muren zijn dun. Je hoort de buren praten.', task: 'Zeg het in één zin, met zodat', answer: 'De muren zijn dun, zodat je de buren hoort praten.', accept: ['De muren zijn dun zodat je de buren hoort praten.'] },
      { nl: 'De buurman is lawaaierig. Toch blijft Lotte verdraagzaam.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel de buurman lawaaierig is, blijft Lotte verdraagzaam.', accept: ['Lotte blijft verdraagzaam, hoewel de buurman lawaaierig is.', 'Hoewel de buurman lawaaierig is, blijft Lotte toch verdraagzaam.', 'Lotte blijft verdraagzaam hoewel de buurman lawaaierig is.'] },
      { nl: 'Lotte zei: “Ik wil geen burenruzie.”', task: 'Zeg het in de indirecte rede, met zei dat', answer: 'Lotte zei dat zij geen burenruzie wilde.', accept: ['Lotte zei dat ze geen burenruzie wilde.', 'Lotte zei dat zij geen burenruzie wil.', 'Lotte zei dat ze geen burenruzie wil.'] },
    ],
  },
];

export default { reading, dutchOnly };

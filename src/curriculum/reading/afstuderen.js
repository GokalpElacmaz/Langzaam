// Lesson 268 · B2 · afstuderen — Lotte studeert af
// Reading part: the letter Lotte writes to everyone who came to her graduation party, a week later — the ceremony,
// the party, Bram's speech, five years looked back on, thanks, and her plans (Flemish setting, Leuven). The last
// text of the course.
const reading = {
  type: 'reading', title: 'Een brief van Lotte',
  instruction: 'A week after her graduation Lotte writes a letter to everyone who came to the party in the garden. Read it one section at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the tenses: what happened that day, what happened years ago, and what is still to come.',
  paragraphs: [
    {
      nl: 'Leuven, 30 juni. Lieve allemaal, het is nu een week geleden dat ik ben afgestudeerd, en ik kijk nog elke avond naar de foto’s van die dag. Op het feest heb ik bijna niets gezegd. Ik was te ontroerd, en er waren te veel mensen tegelijk aan het praten. Daarom schrijf ik jullie nu deze brief. Een kort bericht op mijn gsm was niet genoeg: jullie verdienen een echte brief.',
      en: 'Leuven, 30 June. Dear all, it is now a week since I graduated, and every evening I still look at the photos of that day. At the party I said almost nothing. I was too moved, and too many people were talking at the same time. That is why I am writing you this letter now. A short message on my phone was not enough: you deserve a real letter.',
    },
    {
      nl: 'Eerst de ceremonie. Ik was ’s ochtends zo zenuwachtig dat ik geen ontbijt kon eten, en Bram moest mijn jas twee keer zoeken. In de aula zaten meer dan driehonderd mensen. Toen professor Janssens mijn naam zei en ik mijn diploma ging halen, hoorde ik vooral één persoon klappen: Tom, natuurlijk. Dat ik met grote onderscheiding zou afstuderen, had ik niet verwacht. Ik dacht dat er iemand een fout had gemaakt. Professor Janssens lachte en zei: „Er is geen fout, Lotte. Je hebt het zelf bereikt.”',
      en: 'First the ceremony. In the morning I was so nervous that I could not eat any breakfast, and Bram had to look for my coat twice. More than three hundred people were sitting in the lecture hall. When professor Janssens said my name and I went to get my diploma, I mainly heard one person clapping: Tom, of course. I had not expected to graduate with great distinction. I thought someone had made a mistake. Professor Janssens laughed and said: “There is no mistake, Lotte. You achieved it yourself.”',
    },
    {
      nl: 'Dan het feest. Het was een prettige, warme avond, en we zaten allemaal samen in de tuin, onder onze boom. Jonas had de trein gemist en kwam pas om negen uur, maar hij had wel een fles wijn bij. Noor heeft me een klein schilderij van ons huis gegeven, met Max ervoor. Ze had het zelf gemaakt. Ik kan bijna niet geloven dat ze vroeger bang van hem was: die avond zat ze de hele tijd naast hem. Karim vertelde grappen over Bram op het werk, waarvan ik de helft niet mocht horen. En Mimi heeft het hele feest op de bank geslapen, zoals altijd.',
      en: 'Then the party. It was a pleasant, warm evening, and we all sat together in the garden, under our tree. Jonas had missed the train and only came at nine o’clock, but he did bring a bottle of wine. Noor gave me a small painting of our house, with Max in front of it. She had made it herself. I can hardly believe that she used to be afraid of him: that evening she sat next to him the whole time. Karim told jokes about Bram at work, half of which I was not allowed to hear. And Mimi slept on the bench through the whole party, as always.',
    },
    {
      nl: 'Toen hield Bram zijn toespraak. Ik wist niet dat hij er een zou houden, en ik wist zeker niet dat hij over onze eerste dag zou vertellen. Ik herinner me die dag nog heel goed. Het huis was nog leeg, en ik zei: „Dit is een huis.” Bram antwoordde: „Nee, dit is ons huis.” Ik had nooit gedacht dat Bram dat na al die jaren nog zou weten. Toen iedereen klapte, kon ik niets meer zeggen.',
      en: 'Then Bram gave his speech. I did not know he was going to give one, and I certainly did not know he would talk about our first day. I still remember that day very well. The house was still empty, and I said: “This is a house.” Bram answered: “No, this is our house.” I had never thought that Bram would still remember that after all those years. When everyone clapped, I could not say anything more.',
    },
    {
      nl: 'Vandaag kijk ik terug, en ik zie vooral hoeveel er gebeurd is. Vijf jaar geleden begon ik aan de universiteit, en de eerste examens waren voor mij een grote uitdaging. Voor het eerste examen had ik zoveel hoofdpijn dat ik bijna niet kon lezen. Later kwam mijn masterproef over de koten in Leuven, met de enquête bij 400 studenten, de presentatie, en dat artikel in de krant waarin een kot ineens 540 euro kostte in plaats van 450. Toen was ik kwaad; nu moet ik erom lachen.',
      en: 'Today I look back, and above all I see how much has happened. Five years ago I started at the university, and the first exams were a big challenge for me. Before the first exam I had such a headache that I could hardly read. Later came my master’s thesis on student rooms in Leuven, with the survey of 400 students, the presentation, and that newspaper article in which a student room suddenly cost 540 euros instead of 450. At the time I was angry; now I have to laugh about it.',
    },
    {
      nl: 'Ik heb dat niet alleen gedaan. Zonder jullie steun was het me nooit gelukt. Tom, jij kwam naar Leuven en je luisterde altijd, ook na een nachtdienst. Emma, jij las elk hoofdstuk van mijn masterproef, en je was eerlijk, ook als dat vervelend was. En jullie, de ouders van Bram, stonden altijd klaar met soep en goede raad. En Bram: jarenlang ben je bijna elke dag met de trein naar Brussel gependeld, en toch luisterde je ’s avonds naar alles wat ik over mijn onderzoek vertelde. Ik ben jullie allemaal heel dankbaar.',
      en: 'I did not do it alone. Without your support I would never have managed it. Tom, you came to Leuven and you always listened, even after a night shift. Emma, you read every chapter of my master’s thesis, and you were honest, even when that was unpleasant. And you, Bram’s parents, were always ready with soup and good advice. And Bram: for years you commuted to Brussel by train almost every day, and still in the evening you listened to everything I told you about my research. I am very grateful to all of you.',
    },
    {
      nl: 'En nu kijk ik vooruit. Een student ben ik niet meer, en dat is een vreemd gevoel. Mijn toekomstplan is eenvoudig: ik wil als onderzoeker werken, zelfstandig, aan vragen die voor de stad belangrijk zijn. Ik heb al twee keer gesolliciteerd, en volgende week heb ik mijn eerste sollicitatiegesprek. Bram zegt dat ik volgend jaar een baan gevonden zal hebben. Ik hoop dat hij gelijk heeft. Tom begint in september aan zijn opleiding, en ik ben heel trots op hem.',
      en: 'And now I look ahead. I am no longer a student, and that is a strange feeling. My plan for the future is simple: I want to work as a researcher, independently, on questions that matter to the city. I have already applied twice, and next week I have my first job interview. Bram says that by next year I will have found a job. I hope he is right. Tom starts his course in September, and I am very proud of him.',
    },
    {
      nl: 'Een nieuw hoofdstuk begint dus, voor ons allemaal. Ik stel voor dat we volgend jaar in juni weer samen in de tuin eten, onder dezelfde boom, met hetzelfde gezelschap. Dan kunnen we vertellen wat we in dat jaar bereikt hebben. Duizend keer bedankt, en tot gauw. Een dikke kus, Lotte. Nog iets: Max heeft het laatste stuk taart opgegeten. Niemand heeft het gezien, maar ik weet het zeker.',
      en: 'So a new chapter is beginning, for all of us. I suggest that next year in June we eat together in the garden again, under the same tree, with the same company. Then we can tell each other what we have achieved in that year. A thousand thanks, and see you soon. Lots of love, Lotte. One more thing: Max ate the last piece of cake. Nobody saw it, but I am sure of it.',
    },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van Lotte aan familie en vrienden', 'de toespraak van Bram', 'een artikel in de krant'], answer: 'een brief van Lotte aan familie en vrienden' },
    { paragraph: 0, nl: 'Waarom schrijft Lotte deze brief?', answer: 'Omdat ze op het feest bijna niets gezegd heeft.', accept: ['Omdat ze op het feest bijna niets heeft gezegd.', 'Op het feest heeft ze bijna niets gezegd.', 'Omdat ze te ontroerd was om iets te zeggen.', 'Omdat een kort bericht niet genoeg was.', 'Omdat ze op het feest te ontroerd was.', 'Omdat zij op het feest bijna niets gezegd heeft.'] },
    { paragraph: 1, nl: 'Lotte wist dat ze met grote onderscheiding zou afstuderen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 1, nl: 'Wie hoorde Lotte vooral klappen?', answer: 'Tom.', accept: ['Ze hoorde vooral Tom klappen.', 'Zij hoorde vooral Tom klappen.', 'Lotte hoorde vooral Tom klappen.', 'Haar broer Tom.', 'Tom, natuurlijk.'] },
    { paragraph: 2, nl: 'Wat heeft Noor aan Lotte gegeven?', answer: 'Een klein schilderij van hun huis, met Max ervoor.', accept: ['Een klein schilderij van hun huis.', 'Een schilderij van het huis.', 'Noor heeft haar een klein schilderij van hun huis gegeven.', 'Ze heeft haar een klein schilderij van het huis gegeven.', 'Een schilderij dat ze zelf gemaakt had.', 'Een klein schilderij van het huis, met Max ervoor.'] },
    { paragraph: 2, nl: 'Wat is er bij Noor veranderd?', choices: ['Ze is niet meer bang van Max.', 'Ze is bang van Mimi.', 'Ze woont niet meer in de straat.'], answer: 'Ze is niet meer bang van Max.' },
    { paragraph: 3, nl: 'Over welke dag vertelde Bram in zijn toespraak?', answer: 'Over hun eerste dag in het huis.', accept: ['Over hun eerste dag.', 'Over de eerste dag in het huis.', 'Hij vertelde over hun eerste dag in het huis.', 'Bram vertelde over hun eerste dag.', 'Over de eerste dag.', 'Over hun eerste dag in dit huis.'] },
    { paragraph: 4, nl: 'Wat stond er fout in het artikel in de krant?', answer: 'Dat een kot 540 euro kostte in plaats van 450.', accept: ['Er stond 540 euro in plaats van 450.', 'Een kot kostte 540 euro in plaats van 450.', 'Dat een kot 540 euro kostte.', '540 euro in plaats van 450.', 'Er stond dat een kot 540 euro kostte in plaats van 450.'] },
    { paragraph: 4, nl: 'Wat betekent „nu moet ik erom lachen” hier?', choices: ['Nu vindt ze het grappig.', 'Ze is nog altijd kwaad.', 'Ze moet het artikel opnieuw lezen.'], answer: 'Nu vindt ze het grappig.' },
    { paragraph: 5, nl: 'Wat deed Emma voor Lotte?', answer: 'Ze las elk hoofdstuk van haar masterproef.', accept: ['Zij las elk hoofdstuk van haar masterproef.', 'Emma las elk hoofdstuk van de masterproef.', 'Ze las elk hoofdstuk van de masterproef, en ze was eerlijk.', 'Elk hoofdstuk van haar masterproef lezen.', 'Ze las elk hoofdstuk.'] },
    { paragraph: 6, nl: 'Wat is het toekomstplan van Lotte?', answer: 'Ze wil als onderzoeker werken.', accept: ['Zij wil als onderzoeker werken.', 'Als onderzoeker werken.', 'Ze wil zelfstandig als onderzoeker werken.', 'Lotte wil als onderzoeker werken.', 'Ze wil als onderzoeker werken, aan vragen die voor de stad belangrijk zijn.', 'Ze wil onderzoeker worden.'] },
    { paragraph: 6, nl: 'Lotte heeft al een baan gevonden.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 7, nl: 'Wat stelt Lotte voor?', answer: 'Dat ze volgend jaar in juni weer samen in de tuin eten.', accept: ['Volgend jaar in juni weer samen in de tuin eten.', 'Ze stelt voor dat ze volgend jaar weer samen in de tuin eten.', 'Dat ze volgend jaar weer samen in de tuin eten.', 'Dat we volgend jaar in juni weer samen in de tuin eten.', 'Dat iedereen volgend jaar in juni weer samen in de tuin eet.'] },
    { paragraph: 7, nl: 'Hoe voelt Lotte zich in deze brief?', choices: ['dankbaar', 'boos', 'bang'], answer: 'dankbaar' },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description of something from the graduation and the years before it, and type the word, with de or het.',
    items: [
      { nl: 'Hoe heet de korte tekst die iemand op een feest voor alle gasten zegt?', answer: 'de toespraak', accept: ['toespraak', 'een toespraak'] },
      { nl: 'Hoe heet een deel van een boek, met een eigen titel en een nummer?', answer: 'het hoofdstuk', accept: ['hoofdstuk', 'een hoofdstuk'] },
      { nl: 'Hoe heet het moment in de aula waarop de studenten hun diploma krijgen, terwijl hun familie kijkt?', answer: 'de ceremonie', accept: ['ceremonie', 'een ceremonie'] },
      { nl: 'Hoe heet iets wat moeilijk is, maar wat je toch wilt proberen, zoals een examen of een baan in een ander land?', answer: 'de uitdaging', accept: ['uitdaging', 'een uitdaging'] },
      { nl: 'Hoe heet de hulp en de goede woorden die je van je familie en je vrienden krijgt als het moeilijk is?', answer: 'de steun', accept: ['steun'] },
      { nl: 'Hoe heet iets van vroeger dat je nog weet, zoals je eerste dag op school?', answer: 'de herinnering', accept: ['herinnering', 'een herinnering'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'Emma leest het hele boek. (tegen vrijdag)', task: 'Zeg het in de voltooid toekomende tijd, met zal … hebben', answer: 'Tegen vrijdag zal Emma het hele boek gelezen hebben.', accept: ['Emma zal tegen vrijdag het hele boek gelezen hebben.', 'Tegen vrijdag zal Emma het hele boek hebben gelezen.', 'Emma zal het hele boek tegen vrijdag gelezen hebben.'] },
      { nl: 'Professor Janssens ondertekende het diploma van Lotte.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het diploma van Lotte werd door professor Janssens ondertekend.', accept: ['Het diploma van Lotte werd ondertekend door professor Janssens.'] },
      { nl: 'Jonas kwam aan. Het feest was al begonnen.', task: 'Zeg het in één zin, met toen', answer: 'Toen Jonas aankwam, was het feest al begonnen.', accept: ['Het feest was al begonnen toen Jonas aankwam.'] },
      { nl: 'Jonas heeft de trein gemist. Daarom kwam hij te laat.', task: 'Zeg het anders: Als Jonas … niet …', answer: 'Als Jonas de trein niet had gemist, was hij niet te laat gekomen.', accept: ['Als Jonas de trein niet gemist had, was hij niet te laat gekomen.', 'Als Jonas de trein niet had gemist, zou hij niet te laat gekomen zijn.', 'Als Jonas de trein niet gemist had, zou hij niet te laat gekomen zijn.', 'Als Jonas de trein niet had gemist, was hij op tijd gekomen.'] },
      { nl: 'Bram zei tegen Lotte: „Ik ben je dankbaar voor elke dag.”', task: 'Zeg het in de indirecte rede: Bram zei dat …', answer: 'Bram zei dat hij Lotte dankbaar was voor elke dag.', accept: ['Bram zei dat hij haar dankbaar was voor elke dag.', 'Bram zei dat hij Lotte voor elke dag dankbaar was.', 'Bram zei dat hij haar voor elke dag dankbaar was.', 'Bram zei tegen Lotte dat hij haar dankbaar was voor elke dag.', 'Bram zei tegen Lotte dat hij haar voor elke dag dankbaar was.'] },
      { nl: 'Lotte werkte jarenlang hard. Ze heeft haar doel bereikt.', task: 'Zeg het in één zin, met daardoor', answer: 'Lotte werkte jarenlang hard, en daardoor heeft ze haar doel bereikt.', accept: ['Lotte werkte jarenlang hard, daardoor heeft ze haar doel bereikt.', 'Lotte werkte jarenlang hard en daardoor heeft ze haar doel bereikt.', 'Lotte werkte jarenlang hard; daardoor heeft ze haar doel bereikt.', 'Lotte heeft jarenlang hard gewerkt, en daardoor heeft ze haar doel bereikt.'] },
    ],
  },
];

export default { reading, dutchOnly };

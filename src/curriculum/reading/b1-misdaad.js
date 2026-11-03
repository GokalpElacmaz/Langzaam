// Lesson 127 · B1 · b1-misdaad — Er is ingebroken
// Reading part: the letter the police send Mr Claes after the burglary, with their prevention leaflet. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Brief van de politie',
    instruction: 'Three weeks after the break-in, Mr Claes receives a letter from the police, with their leaflet about preventing burglaries attached. Read it one paragraph at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the dates and what the letter asks Mr Claes to do.',
    paragraphs: [
      {
        nl: 'Geachte heer Claes, Op 3 maart hebt u op het politiekantoor aangifte gedaan van een inbraak in uw huis in Leuven. In deze brief leest u wat er sinds die dag gebeurd is, en wat u nu nog kan doen.',
        en: 'Dear Mr Claes, On 3 March you reported a burglary in your house in Leuven at the police station. In this letter you can read what has happened since that day, and what you can still do now.',
      },
      {
        nl: 'De inbraak gebeurde in de nacht van 2 op 3 maart, tussen één uur en vier uur. De inbreker is door een raam achter het huis naar binnen gekomen. Het raam was niet gesloten. Uw laptop en uw portemonnee zijn gestolen. Onze agenten hebben in het huis vingerafdrukken gezocht en gevonden: op het raam en op de tafel in de woonkamer. Daarna hebben wij gekeken of wij die vingerafdrukken al kenden.',
        en: 'The burglary happened in the night of 2 to 3 March, between one and four o’clock. The burglar came in through a window at the back of the house. The window was not closed. Your laptop and your wallet were stolen. Our officers looked for fingerprints in the house and found some: on the window and on the table in the living room. Then we checked whether we already knew those fingerprints.',
      },
      {
        nl: 'Op 17 maart werd een verdachte gearresteerd: een man van 34 jaar uit Brussel, die in februari al twee keer in uw wijk had ingebroken. Zijn vingerafdrukken zijn de vingerafdrukken die wij in uw huis gevonden hebben. Bij de verdachte thuis werden een laptop en drie portemonnees gevonden. Wij denken dat de laptop van u is. U kan hem in de week van 24 maart op het politiekantoor komen halen. Breng uw identiteitskaart mee, en ook iets dat toont dat de laptop van u is: de factuur of een foto.',
        en: 'On 17 March a suspect was arrested: a 34-year-old man from Brussels, who had already broken in twice in your neighbourhood in February. His fingerprints are the fingerprints we found in your house. At the suspect’s home a laptop and three wallets were found. We think the laptop is yours. You can come and collect it at the police station in the week of 24 March. Bring your identity card, and also something that shows the laptop is yours: the invoice or a photo.',
      },
      {
        nl: 'De verdachte zegt dat hij onschuldig is. De rechter zal in juni zeggen of hij schuldig is; dan komt de man voor de rechtbank. U bent het slachtoffer, en u mag naar de rechtbank komen. U kan ook aan de rechter vragen dat de man uw schade betaalt. Daarvoor moet u een formulier invullen; het formulier zit bij deze brief. Hebt u nog vragen? Bel ons dan op 016 12 34 56, van maandag tot vrijdag, tussen negen en vijf uur. Met vriendelijke groeten, de politie van Leuven.',
        en: 'The suspect says that he is innocent. The judge will say in June whether he is guilty; then the man appears in court. You are the victim, and you may come to court. You can also ask the judge that the man pays for your damage. For that you have to fill in a form; the form is enclosed with this letter. Do you have any questions? Then call us on 016 12 34 56, from Monday to Friday, between nine and five. Kind regards, the Leuven police.',
      },
      {
        nl: 'Bij deze brief: zo houdt u de inbreker buiten. Elk jaar wordt er in Vlaanderen meer dan 20.000 keer ingebroken. De meeste inbraken gebeuren ’s nachts of in de vakantie, als er niemand thuis is. Een inbreker wil snel en stil werken: als hij niet in twee minuten binnen is, gaat hij bijna altijd weg. Daarom kan u met weinig werk al veel doen.',
        en: 'Enclosed with this letter: this is how you keep the burglar out. Every year there are more than 20,000 break-ins in Flanders. Most burglaries happen at night or during the holidays, when nobody is at home. A burglar wants to work fast and quietly: if he is not inside within two minutes, he almost always leaves. So with little effort you can already do a lot.',
      },
      {
        nl: 'Doe altijd alle ramen en deuren op slot, ook als u maar tien minuten weg bent. Een raam dat open staat, is een open deur voor de inbreker. Laat geen ladder in de tuin liggen. Leg uw sleutel nooit onder een steen of in een bloempot bij de deur: daar kijkt de inbreker eerst. Een alarm met een lege batterij werkt niet: probeer uw alarm elke maand.',
        en: 'Always lock all windows and doors, even if you are only away for ten minutes. A window that is open is an open door for the burglar. Do not leave a ladder lying in the garden. Never put your key under a stone or in a flowerpot by the door: that is where the burglar looks first. An alarm with a flat battery does not work: test your alarm every month.',
      },
      {
        nl: 'Gaat u op vakantie? Vraag dan aan de buurman of de buurvrouw om de brievenbus leeg te maken en ’s avonds een lamp aan te doen. Een huis dat drie weken donker blijft, is een huis waar niemand is. Schrijf het nummer van uw laptop en uw telefoon op, en maak foto’s van dure spullen: zo kan de politie ze later teruggeven. Ziet u ’s nachts iemand in de straat die u niet kent? Bel dan meteen de politie. U hoeft niet te wachten tot er iets gestolen is.',
        en: 'Are you going on holiday? Then ask the neighbour to empty the letterbox and to switch on a lamp in the evening. A house that stays dark for three weeks is a house where nobody is. Write down the number of your laptop and your phone, and take photos of expensive things: that way the police can return them later. Do you see somebody in the street at night whom you do not know? Then call the police straight away. You do not have to wait until something has been stolen.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de politie', 'een brief van de rechtbank', 'een brief van de buurman'], answer: 'een brief van de politie' },
      { paragraph: 0, nl: 'Wat heeft meneer Claes op 3 maart gedaan?', answer: 'Hij heeft aangifte gedaan van een inbraak.', accept: ['Aangifte gedaan.', 'Hij heeft aangifte gedaan.', 'Hij heeft op het politiekantoor aangifte gedaan.', 'Hij heeft op het politiekantoor aangifte gedaan van een inbraak.', 'Hij deed aangifte van een inbraak.', 'Aangifte doen van een inbraak.'] },
      { paragraph: 1, nl: 'Het raam achter het huis was gesloten.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Waar hebben de agenten vingerafdrukken gevonden?', answer: 'Op het raam en op de tafel in de woonkamer.', accept: ['Op het raam en op de tafel.', 'Op het raam en de tafel.', 'Zij hebben ze op het raam en op de tafel gevonden.', 'Ze hebben ze op het raam en op de tafel gevonden.', 'Op de tafel en op het raam.'] },
      { paragraph: 2, nl: 'Wat moet meneer Claes meenemen als hij zijn laptop komt halen?', answer: 'Zijn identiteitskaart en de factuur of een foto.', accept: ['Zijn identiteitskaart en de factuur.', 'Zijn identiteitskaart en een foto.', 'Zijn identiteitskaart en iets dat toont dat de laptop van hem is.', 'De identiteitskaart en de factuur of een foto.', 'Hij moet zijn identiteitskaart meenemen en de factuur of een foto.', 'Zijn identiteitskaart, en de factuur of een foto.'] },
      { paragraph: 3, nl: 'De verdachte zegt dat hij schuldig is.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Wat moet meneer Claes doen als hij wil dat de man zijn schade betaalt?', answer: 'Hij moet een formulier invullen.', accept: ['Een formulier invullen.', 'Het formulier invullen.', 'Hij moet het formulier invullen.', 'Hij moet het formulier invullen dat bij de brief zit.', 'Dan moet hij een formulier invullen.', 'Een formulier invullen en het aan de rechter vragen.'] },
      { paragraph: 4, nl: 'Wat wil de politie met het tweede deel van de brief?', choices: ['helpen om de inbreker buiten te houden', 'vragen om naar de rechtbank te komen', 'zeggen hoeveel de laptop kost'], answer: 'helpen om de inbreker buiten te houden' },
      { paragraph: 4, nl: 'Wat doet een inbreker als hij niet in twee minuten binnen is?', answer: 'Dan gaat hij bijna altijd weg.', accept: ['Hij gaat weg.', 'Hij gaat bijna altijd weg.', 'Dan gaat hij weg.', 'Bijna altijd gaat hij weg.', 'Hij gaat bijna altijd weer weg.'] },
      { paragraph: 5, nl: 'Wat wil „een open deur voor de inbreker” hier zeggen?', choices: ['De inbreker komt makkelijk binnen.', 'De deur is kapot.', 'De inbreker heeft een sleutel.'], answer: 'De inbreker komt makkelijk binnen.' },
      { paragraph: 5, nl: 'Waar mag u uw sleutel nooit leggen?', answer: 'Onder een steen of in een bloempot bij de deur.', accept: ['Onder een steen.', 'In een bloempot.', 'Onder een steen of in een bloempot.', 'Niet onder een steen of in een bloempot bij de deur.', 'U mag hem nooit onder een steen of in een bloempot leggen.', 'Onder een steen of in een bloempot bij de deur, want daar kijkt de inbreker eerst.'] },
      { paragraph: 6, nl: 'Wat vraagt u aan de buurman als u op vakantie gaat?', answer: 'Om de brievenbus leeg te maken en ’s avonds een lamp aan te doen.', accept: ['De brievenbus leeg maken en ’s avonds een lamp aan doen.', 'Om de brievenbus leeg te maken.', 'Om ’s avonds een lamp aan te doen.', 'Dat hij de brievenbus leeg maakt en ’s avonds een lamp aan doet.', 'U vraagt om de brievenbus leeg te maken en ’s avonds een lamp aan te doen.'] },
      { paragraph: 6, nl: 'Waarom moet u foto’s van dure spullen maken?', answer: 'Zodat de politie ze later kan teruggeven.', accept: ['Zo kan de politie ze later teruggeven.', 'Omdat de politie ze dan later kan teruggeven.', 'Dan kan de politie ze later teruggeven.', 'Zodat de politie ze kan teruggeven.', 'Omdat de politie ze zo later kan teruggeven.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet iemand die ’s nachts door een raam in een huis komt en spullen steelt?', answer: 'de inbreker', accept: ['inbreker', 'een inbreker'] },
        { nl: 'Hoe heet de man of de vrouw die in de rechtbank zegt of iemand schuldig is?', answer: 'de rechter', accept: ['rechter', 'een rechter'] },
        { nl: 'Hoe heet het gebouw waar iemand twee jaar moet blijven als dat zijn straf is?', answer: 'de gevangenis', accept: ['gevangenis', 'een gevangenis'] },
        { nl: 'Hoe heet iemand die in de trein of op de markt uw portemonnee uit uw zak steelt?', answer: 'de zakkenroller', accept: ['zakkenroller', 'een zakkenroller'] },
        { nl: 'Hoe heet iemand van wie iets gestolen is?', answer: 'het slachtoffer', accept: ['slachtoffer', 'een slachtoffer'] },
        { nl: 'Hoe heet wat de politie na een inbraak op het raam en op de tafel zoekt? Het komt van uw vinger.', answer: 'de vingerafdruk', accept: ['vingerafdruk', 'een vingerafdruk', 'de vingerafdrukken', 'vingerafdrukken'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Iemand heeft de laptop van meneer Claes gestolen.', task: 'Zeg het in de lijdende vorm, met is', answer: 'De laptop van meneer Claes is gestolen.' },
        { nl: 'De politie arresteerde de verdachte op 17 maart.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De verdachte werd op 17 maart door de politie gearresteerd.', accept: ['De verdachte werd door de politie op 17 maart gearresteerd.', 'De verdachte werd op 17 maart gearresteerd door de politie.', 'Op 17 maart werd de verdachte door de politie gearresteerd.'] },
        { nl: 'Iemand heeft vorige nacht bij meneer Claes ingebroken.', task: 'Zeg het anders, met Er is …', answer: 'Er is vorige nacht bij meneer Claes ingebroken.', accept: ['Vorige nacht is er bij meneer Claes ingebroken.', 'Er is bij meneer Claes ingebroken vorige nacht.'] },
        { nl: 'U moet alle ramen sluiten.', task: 'Zeg het anders, met moeten … worden', answer: 'Alle ramen moeten gesloten worden.', accept: ['Alle ramen moeten worden gesloten.'] },
        { nl: 'Dit is de man. Hij had al drie keer ingebroken.', task: 'Zeg het in één zin, met die', answer: 'Dit is de man die al drie keer had ingebroken.', accept: ['Dit is de man die al drie keer ingebroken had.'] },
        { nl: 'Het alarm werkte niet. De batterij was leeg.', task: 'Zeg het in één zin, met omdat', answer: 'Het alarm werkte niet, omdat de batterij leeg was.', accept: ['Het alarm werkte niet omdat de batterij leeg was.', 'Omdat de batterij leeg was, werkte het alarm niet.'] },
      ],
    },
  ],
};

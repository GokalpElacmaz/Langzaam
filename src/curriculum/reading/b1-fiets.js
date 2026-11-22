// Lesson 122 · B1 · b1-fiets — Een nieuwe fiets voor Lotte
// Reading part: the letter from the insurer that confirms the insurance of Lotte's new bike against theft and damage, as in a B1 reading exam. Flemish setting (Leuven); the insurer writes u.
export default {
  reading: {
    type: 'reading', title: 'Een verzekering voor de fiets',
    instruction: 'Lotte does not want to lose a second bike, so she asks an insurer in Leuven to insure the new one. This is the letter she gets back. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English and glosses open once its questions are answered. Watch the amounts, the deadlines and what is not paid.',
    paragraphs: [
      {
        nl: 'Leuven, 14 mei. Geachte mevrouw, dank u voor uw vraag van 10 mei. Op 1 juni begint de verzekering van uw nieuwe fiets. U krijgt geld van ons als de fiets wordt gestolen of beschadigd. In deze brief leest u wat er wordt betaald, wat u moet doen en wat de verzekering kost. Lees de brief goed, onderteken het contract in de bijlage en stuur het ons voor 25 mei terug.',
        en: 'Leuven, 14 May. Dear madam, thank you for your question of 10 May. On 1 June the insurance of your new bike begins. You get money from us if the bike is stolen or damaged. In this letter you can read what is paid, what you have to do and what the insurance costs. Read the letter carefully, sign the contract in the attachment and send it back to us before 25 May.',
      },
      {
        nl: 'Uw fiets. De verzekering is voor de fiets die u op 8 mei in een winkel in Leuven hebt gekocht: een fiets met acht versnellingen, een dynamo en een bagagedrager, voor 640 euro. Het nummer van de fiets staat op uw factuur. Ook de delen van de fiets zijn verzekerd: het zadel, de trappers, de reflectoren en de bagagedrager. Een fietshelm, een fluohesje, een fietspomp of een tas op de bagagedrager zijn niet verzekerd.',
        en: 'Your bike. The insurance is for the bike that you bought on 8 May in a shop in Leuven: a bike with eight gears, a dynamo and a luggage rack, for 640 euros. The number of the bike is on your invoice. The parts of the bike are insured too: the saddle, the pedals, the reflectors and the luggage rack. A bicycle helmet, a high-visibility vest, a bicycle pump or a bag on the luggage rack are not insured.',
      },
      {
        nl: 'Als uw fiets gestolen wordt. In het eerste jaar krijgt u het hele bedrag van 640 euro terug. In het tweede jaar krijgt u 512 euro en in het derde jaar 384 euro. Er wordt enkel betaald als de fiets was afgesloten met een stevig kettingslot. Een slot van minder dan 30 euro vinden wij niet stevig genoeg. Staat de fiets ’s nachts buiten? Dan moet hij in een fietsenstalling staan. Thuis zet u hem beter in de gang, in de kelder of in de garage.',
        en: 'If your bike is stolen. In the first year you get the whole amount of 640 euros back. In the second year you get 512 euros and in the third year 384 euros. Payment is only made if the bike was locked with a sturdy chain lock. We do not consider a lock of less than 30 euros sturdy enough. Is the bike outside at night? Then it must be in a bike shed. At home you had better put it in the hallway, in the cellar or in the garage.',
      },
      {
        nl: 'Wat doet u als de fiets weg is? Doe binnen 24 uur aangifte bij de politie. Vul daarna ons formulier in en stuur het ons binnen een week, samen met het papier van de aangifte, de factuur van de fiets en de kassabon van het slot. Als wij alles hebben ontvangen, wordt het bedrag binnen 30 dagen op uw rekening gestort. Wordt uw fiets later door de politie teruggevonden? Dan kiest u: u houdt het geld, of u krijgt de fiets terug en u stort ons het bedrag terug.',
        en: 'What do you do if the bike is gone? Report it to the police within 24 hours. Then fill in our form and send it to us within a week, together with the paper of the police report, the invoice of the bike and the till receipt of the lock. When we have received everything, the amount is paid into your account within 30 days. Is your bike found again later by the police? Then you choose: you keep the money, or you get the bike back and you pay the amount back to us.',
      },
      {
        nl: 'Schade. Ook schade na een ongeluk wordt betaald: een gebroken spaak, een beschadigd zadel of een versnelling die niet meer werkt. Breng de fiets naar een winkel waar fietsen worden gerepareerd en stuur ons de factuur. Van elke factuur betaalt u de eerste 25 euro; wat meer kost, betalen wij. Wat wordt niet betaald? Een gat in de binnenband, een kapot ventiel en banden die oud zijn. Ook schade tijdens een wedstrijd met een koersfiets of een mountainbike is niet verzekerd.',
        en: 'Damage. Damage after an accident is paid too: a broken spoke, a damaged saddle or a gear that no longer works. Take the bike to a shop where bikes are repaired and send us the invoice. Of every invoice you pay the first 25 euros; what costs more, we pay. What is not paid? A hole in the inner tube, a broken valve and tyres that are old. Damage during a race with a racing bike or a mountain bike is not insured either.',
      },
      {
        nl: 'De prijs. De verzekering kost 5,50 euro per maand of 60 euro per jaar. Wie per jaar betaalt, krijgt dus een korting van 6 euro. Het contract begint op 1 juni en loopt één jaar. Daarna begint er elk jaar op 1 juni een nieuw jaar, totdat u het contract stopt. Dat doet u met een brief of een mail, een maand voor 1 juni of vroeger.',
        en: 'The price. The insurance costs 5.50 euros per month or 60 euros per year. Whoever pays per year therefore gets a discount of 6 euros. The contract begins on 1 June and runs for one year. After that a new year begins every year on 1 June, until you stop the contract. You do that with a letter or an e-mail, a month before 1 June or earlier.',
      },
      {
        nl: 'Nog dit. In Leuven worden elk jaar veel fietsen gestolen, zeker bij het station. Maak een foto van uw fiets en houd die bij de factuur. Naast het station wordt een grote fietsenstalling met een camera gebouwd; die is in augustus klaar. Hebt u nog vragen? Bel ons kantoor in Leuven, van maandag tot vrijdag tussen negen en vijf uur. Wij wensen u veel mooie fietstochten. Met vriendelijke groeten, uw verzekering',
        en: 'One more thing. In Leuven many bikes are stolen every year, certainly at the station. Take a photo of your bike and keep it with the invoice. Next to the station a big bike shed with a camera is being built; it will be finished in August. Do you have any more questions? Call our office in Leuven, from Monday to Friday between nine and five. We wish you many lovely bike rides. Kind regards, your insurance',
      },
    ],
    glossary: [
      { nl: 'verzekerd', en: 'insured: covered by the insurance (de verzekering)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de politie', 'een brief van een verzekering', 'een factuur van de winkel'], answer: 'een brief van een verzekering' },
      { paragraph: 0, nl: 'Wat moet Lotte voor 25 mei doen?', answer: 'Zij moet het contract ondertekenen en terugsturen.', accept: ['Het contract ondertekenen en terugsturen.', 'Zij moet het contract ondertekenen en het terugsturen.', 'Het contract ondertekenen en het terugsturen.', 'Zij moet het contract ondertekenen.', 'Het contract ondertekenen.', 'Zij moet het contract terugsturen.', 'Het contract terugsturen.', 'Zij moet het contract ondertekenen en sturen.', 'Het contract ondertekenen en sturen.', 'Lotte moet het contract ondertekenen en terugsturen.'] },
      { paragraph: 1, nl: 'Waar staat het nummer van de fiets?', answer: 'Het staat op de factuur.', accept: ['Op de factuur.', 'Op haar factuur.', 'Het nummer staat op de factuur.', 'Het nummer van de fiets staat op de factuur.', 'Het staat op haar factuur.', 'Op de factuur van de fiets.', 'Het nummer staat op haar factuur.'] },
      { paragraph: 1, nl: 'De fietshelm van Lotte is ook verzekerd.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoeveel krijgt Lotte terug als haar fiets in het tweede jaar gestolen wordt?', answer: 'Zij krijgt 512 euro terug.', accept: ['512 euro.', 'Zij krijgt 512 euro.', 'Lotte krijgt 512 euro terug.', 'Lotte krijgt 512 euro.', 'Dan krijgt zij 512 euro terug.', 'Dan krijgt zij 512 euro.', 'In het tweede jaar krijgt zij 512 euro.', 'In het tweede jaar krijgt zij 512 euro terug.'] },
      { paragraph: 2, nl: 'Lotte sluit haar fiets af met een slot van 20 euro, en de fiets wordt gestolen. Wat betaalt de verzekering?', choices: ['het hele bedrag', 'de helft', 'niets'], answer: 'niets' },
      { paragraph: 3, nl: 'Wat moet Lotte binnen 24 uur doen als haar fiets weg is?', answer: 'Zij moet aangifte doen bij de politie.', accept: ['Aangifte doen bij de politie.', 'Aangifte doen.', 'Zij moet aangifte doen.', 'Zij moet bij de politie aangifte doen.', 'Bij de politie aangifte doen.', 'Dan moet zij aangifte doen bij de politie.', 'Dan moet zij aangifte doen.', 'Lotte moet aangifte doen bij de politie.', 'Naar de politie gaan.', 'Zij moet naar de politie gaan.'] },
      { paragraph: 3, nl: 'De politie vindt de helft van de gestolen fietsen terug.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 4, nl: 'Na een ongeluk krijgt Lotte een factuur van 70 euro. Hoeveel betaalt zij?', answer: 'Zij betaalt 25 euro.', accept: ['25 euro.', 'De eerste 25 euro.', 'Zij betaalt de eerste 25 euro.', 'Lotte betaalt 25 euro.', 'Lotte betaalt de eerste 25 euro.', 'Vijfentwintig euro.', 'Zij betaalt vijfentwintig euro.'] },
      { paragraph: 4, nl: 'Wat is “schade” in deze brief?', choices: ['wat de verzekering kost', 'wat kapot is na een ongeluk', 'wat de dief steelt'], answer: 'wat kapot is na een ongeluk' },
      { paragraph: 5, nl: 'Waarom is het beter om per jaar te betalen?', answer: 'Omdat je dan een korting van 6 euro krijgt.', accept: ['Omdat je een korting van 6 euro krijgt.', 'Omdat je dan een korting krijgt.', 'Omdat je een korting krijgt.', 'Omdat u dan een korting van 6 euro krijgt.', 'Omdat u een korting van 6 euro krijgt.', 'Omdat zij dan een korting van 6 euro krijgt.', 'Omdat zij een korting van 6 euro krijgt.', 'Omdat Lotte dan een korting van 6 euro krijgt.', 'Je krijgt dan een korting van 6 euro.', 'Je krijgt een korting van 6 euro.', 'Dan krijg je een korting van 6 euro.', 'Omdat het 6 euro goedkoper is.', 'Het is 6 euro goedkoper.', 'Omdat het goedkoper is.', 'Het is goedkoper.'] },
      { paragraph: 6, nl: 'Wat wordt er naast het station gebouwd?', answer: 'Een grote fietsenstalling met een camera.', accept: ['Een fietsenstalling met een camera.', 'Een grote fietsenstalling.', 'Een fietsenstalling.', 'Er wordt een grote fietsenstalling met een camera gebouwd.', 'Er wordt een fietsenstalling met een camera gebouwd.', 'Er wordt een grote fietsenstalling gebouwd.', 'Er wordt een fietsenstalling gebouwd.', 'Naast het station wordt een grote fietsenstalling met een camera gebouwd.', 'Naast het station wordt een fietsenstalling gebouwd.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het deel van de fiets waar je op zit?', answer: 'het zadel', accept: ['zadel', 'een zadel'] },
        { nl: 'Hoe heet het deel van de fiets waar je je voet op zet?', answer: 'de trapper', accept: ['trapper', 'een trapper', 'de trappers', 'trappers'] },
        { nl: 'Hoe heet het stevige slot dat je rond je fiets en een hek legt?', answer: 'het kettingslot', accept: ['kettingslot', 'een kettingslot'] },
        { nl: 'Hoe heet het gebouw bij het station waar je je fiets kan zetten?', answer: 'de fietsenstalling', accept: ['fietsenstalling', 'een fietsenstalling'] },
        { nl: 'Hoe heet een fiets voor twee mensen, die achter elkaar zitten?', answer: 'de tandem', accept: ['tandem', 'een tandem'] },
        { nl: 'Hoe heet iemand die met een koersfiets wedstrijden rijdt?', answer: 'de wielrenner', accept: ['wielrenner', 'een wielrenner'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks: the passive with door (present and past), the passive without a doer, er wordt, a relative clause with die, and one sentence with zodra. Keep the meaning.',
      items: [
        { nl: 'De politie vindt de fiets terug.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De fiets wordt door de politie teruggevonden.', accept: ['De fiets wordt teruggevonden door de politie.'] },
        { nl: 'Een dief stal de koersfiets van Tom.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De koersfiets van Tom werd door een dief gestolen.', accept: ['De koersfiets van Tom werd gestolen door een dief.'] },
        { nl: 'In deze winkel repareren ze ook bakfietsen.', task: 'Zeg het anders, met worden', answer: 'In deze winkel worden ook bakfietsen gerepareerd.', accept: ['In deze winkel worden er ook bakfietsen gerepareerd.', 'Er worden in deze winkel ook bakfietsen gerepareerd.', 'Ook bakfietsen worden in deze winkel gerepareerd.', 'Bakfietsen worden ook in deze winkel gerepareerd.'] },
        { nl: 'Bij de fietsenstalling werken ze ook op zaterdag.', task: 'Zeg het anders, met er wordt', answer: 'Bij de fietsenstalling wordt er ook op zaterdag gewerkt.', accept: ['Bij de fietsenstalling wordt ook op zaterdag gewerkt.', 'Er wordt bij de fietsenstalling ook op zaterdag gewerkt.', 'Er wordt ook op zaterdag bij de fietsenstalling gewerkt.', 'Ook op zaterdag wordt er bij de fietsenstalling gewerkt.', 'Ook op zaterdag wordt bij de fietsenstalling gewerkt.'] },
        { nl: 'Lotte heeft een fietshelm gekocht. De fietshelm is geel.', task: 'Zeg het in één zin, met die', answer: 'De fietshelm die Lotte heeft gekocht, is geel.', accept: ['De fietshelm die Lotte gekocht heeft, is geel.', 'Lotte heeft een fietshelm gekocht die geel is.', 'Lotte heeft een fietshelm die geel is gekocht.'] },
        { nl: 'Het wordt donker. Dan draagt Lotte haar fluohesje.', task: 'Zeg het in één zin, met zodra', answer: 'Zodra het donker wordt, draagt Lotte haar fluohesje.', accept: ['Lotte draagt haar fluohesje zodra het donker wordt.', 'Lotte draagt haar fluohesje, zodra het donker wordt.'] },
      ],
    },
  ],
};

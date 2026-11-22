// Lesson 106 · B1 · b1-luchthaven — Op de luchthaven
// Reading part: the e-mail the airline's customer service sends Lotte three days before the flight from Brussel to Spanje (check-in, luggage, gate, delays), as in a B1 reading exam. Flemish setting (Brussel); the airline writes u.
export default {
  reading: {
    type: 'reading', title: 'Een mail voor de vlucht',
    instruction: 'Three days before Bram and Lotte fly to Spain, the airline’s customer service sends Lotte this e-mail. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English opens once its questions are answered. Watch the times, the kilos and what happens when something changes.',
    paragraphs: [
      {
        nl: 'Van: de klantendienst. Aan: Lotte. Datum: 9 juli. Beste mevrouw, over drie dagen vliegt u met ons van Brussel naar Spanje. In deze mail leest u wat u voor uw reis moet weten: wanneer u moet inchecken, wat u mag meenemen en wat u doet als er iets verandert. Lees alles goed en houd deze mail bij u tot u geland bent.',
        en: 'From: customer service. To: Lotte. Date: 9 July. Dear madam, in three days you are flying with us from Brussels to Spain. In this e-mail you can read what you need to know for your trip: when you have to check in, what you may take along and what you do if something changes. Read everything carefully and keep this e-mail with you until you have landed.',
      },
      {
        nl: 'Uw vlucht. U vertrekt op zaterdag 12 juli om 8 uur ’s ochtends van de luchthaven van Brussel en u landt om 10 uur in Spanje. U reist samen met één andere reiziger. U zit naast elkaar: één van u heeft een zitplaats aan het gangpad. Zou u liever aan het raam zitten? Dan kunt u tot 24 uur voor de vlucht een andere zitplaats kiezen. Dat kost 8 euro per reiziger.',
        en: 'Your flight. You leave on Saturday 12 July at 8 in the morning from Brussels airport and you land at 10 in Spain. You are travelling together with one other passenger. You sit next to each other: one of you has a seat on the aisle. Would you rather sit by the window? Then you can choose another seat up to 24 hours before the flight. That costs 8 euros per passenger.',
      },
      {
        nl: 'Inchecken. U kunt nu al thuis inchecken, op onze website. U krijgt dan uw boardingpas op uw telefoon. Hebt u liever papier? Druk de boardingpas dan thuis af. Wie thuis niet heeft ingecheckt, kan dat op de luchthaven doen tot 60 minuten voor de vlucht. Daarna is het te laat, en u krijgt uw geld niet terug. Kom daarom twee uur voor uw vlucht naar de vertrekhal: in de zomer is het daar ’s ochtends heel druk.',
        en: 'Checking in. You can already check in at home now, on our website. You then get your boarding pass on your phone. Do you prefer paper? Then print the boarding pass at home. Anyone who has not checked in at home can do so at the airport up to 60 minutes before the flight. After that it is too late, and you do not get your money back. So come to the departures hall two hours before your flight: in summer it is very busy there in the morning.',
      },
      {
        nl: 'Bagage. Elke reiziger mag één stuk handbagage meenemen, niet zwaarder dan 8 kilo. In uw handbagage mag geen mes zitten, en ook geen volle fles water. Voor één van u hebt u ook een koffer van 20 kilo gekocht. Die brengt u in de vertrekhal naar onze balie. Is de koffer zwaarder dan 20 kilo? Dan betaalt u aan de balie 12 euro voor elke kilo te veel. Als wij u waren, zouden wij thuis al kijken hoe zwaar de koffer is.',
        en: 'Luggage. Every passenger may take one piece of hand luggage, no heavier than 8 kilos. There may be no knife in your hand luggage, and no full bottle of water either. For one of you, you have also bought a suitcase of 20 kilos. You bring that to our desk in the departures hall. Is the suitcase heavier than 20 kilos? Then you pay 12 euros at the desk for every kilo too many. If we were you, we would already check at home how heavy the suitcase is.',
      },
      {
        nl: 'Naar de gate. Na het inchecken gaat u naar de paspoortcontrole. Houd daar uw paspoort of uw identiteitskaart en uw boardingpas in de hand. De gate van uw vlucht staat om 7 uur op de schermen in de vertrekhal. Het instappen begint 40 minuten voor de vlucht. De gate sluit 15 minuten voor de vlucht. Wie dan nog niet is ingestapt, mag niet meer mee, ook niet als het vliegtuig er nog staat.',
        en: 'To the gate. After checking in you go to passport control. Hold your passport or your identity card and your boarding pass in your hand there. The gate of your flight is on the screens in the departures hall at 7 o’clock. Boarding begins 40 minutes before the flight. The gate closes 15 minutes before the flight. Anyone who has not boarded by then may no longer come along, not even if the plane is still there.',
      },
      {
        nl: 'Vertraging. Soms kan een vliegtuig niet op tijd opstijgen, omdat er onweer of mist is. U krijgt dan een bericht op uw telefoon. Is de vertraging langer dan twee uur? Dan krijgt u van ons iets te eten en te drinken. Moeten wij uw vlucht annuleren? Dan kiest u: u neemt een andere vlucht naar uw bestemming en betaalt daarvoor niets, of u krijgt binnen zeven dagen uw geld terug. Wilt u de reis liever niet maken? U kunt tot 48 uur voor de vlucht annuleren. U krijgt dan de helft van de prijs terug.',
        en: 'Delay. Sometimes a plane cannot take off on time, because there is a thunderstorm or fog. You then get a message on your phone. Is the delay longer than two hours? Then you get something to eat and drink from us. Do we have to cancel your flight? Then you choose: you take another flight to your destination and pay nothing for it, or you get your money back within seven days. Would you rather not make the trip? You can cancel up to 48 hours before the flight. You then get half of the price back.',
      },
      {
        nl: 'Na de vlucht. In Spanje vindt u uw koffer op de bagageband. De douane mag altijd in uw koffer kijken. Is uw koffer er niet, of is hij kapot? Ga dan meteen naar onze balie naast de bagageband, voordat u naar de aankomsthal gaat. Hebt u nog een vraag? Bel de klantendienst op 02 555 01 23, elke dag van 7 uur ’s ochtends tot 10 uur ’s avonds. Wij wensen u een goede reis en een mooie vakantie. De klantendienst',
        en: 'After the flight. In Spain you will find your suitcase on the baggage carousel. Customs may always look in your suitcase. Is your suitcase not there, or is it broken? Then go at once to our desk next to the baggage carousel, before you go to the arrivals hall. Do you have another question? Call customer service on 02 555 01 23, every day from 7 in the morning until 10 in the evening. We wish you a good trip and a lovely holiday. Customer service',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een mail van een klantendienst', 'een brief van de douane', 'een stuk in de krant'], answer: 'een mail van een klantendienst' },
      { paragraph: 0, nl: 'Wanneer vliegt Lotte naar Spanje?', answer: 'Over drie dagen.', accept: ['Over 3 dagen.', 'Zij vliegt over drie dagen naar Spanje.', 'Zij vliegt over drie dagen.', 'Lotte vliegt over drie dagen naar Spanje.', 'Op 12 juli.', 'Op zaterdag 12 juli.', 'Zij vliegt op 12 juli naar Spanje.', 'Op zaterdag.'] },
      { paragraph: 1, nl: 'Hoe laat landt het vliegtuig in Spanje?', answer: 'Om 10 uur.', accept: ['Om tien uur.', 'Het vliegtuig landt om 10 uur.', 'Het vliegtuig landt om tien uur.', 'Het landt om 10 uur.', 'Het landt om tien uur.', 'Om 10 uur ’s ochtends.', 'Om tien uur ’s ochtends.', 'Het vliegtuig landt om 10 uur in Spanje.', 'Het vliegtuig landt om tien uur in Spanje.'] },
      { paragraph: 2, nl: 'Op de luchthaven kan je tot een uur voor de vlucht inchecken.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
      { paragraph: 2, nl: 'Waarom moet Lotte twee uur voor de vlucht in de vertrekhal zijn?', answer: 'Omdat het daar in de zomer ’s ochtends heel druk is.', accept: ['Omdat het daar heel druk is.', 'Omdat het daar druk is.', 'Omdat het in de vertrekhal heel druk is.', 'Omdat het in de vertrekhal druk is.', 'Omdat het in de zomer heel druk is.', 'Omdat het daar ’s ochtends heel druk is.', 'Omdat het in de zomer ’s ochtends heel druk is in de vertrekhal.', 'Het is daar heel druk.', 'Het is daar in de zomer ’s ochtends heel druk.', 'Want het is daar heel druk.', 'Want het is daar in de zomer ’s ochtends heel druk.'] },
      { paragraph: 3, nl: 'Hoe zwaar mag de handbagage zijn?', answer: 'Niet zwaarder dan 8 kilo.', accept: ['Niet zwaarder dan acht kilo.', '8 kilo.', 'Acht kilo.', 'De handbagage mag 8 kilo zijn.', 'De handbagage mag acht kilo zijn.', 'De handbagage mag niet zwaarder zijn dan 8 kilo.', 'De handbagage mag niet zwaarder zijn dan acht kilo.', 'De handbagage mag niet zwaarder dan 8 kilo zijn.', 'De handbagage mag niet zwaarder dan acht kilo zijn.'] },
      { paragraph: 3, nl: 'De koffer van Lotte is 23 kilo. Hoeveel betaalt zij aan de balie?', choices: ['12 euro', '36 euro', '60 euro'], answer: '36 euro' },
      { paragraph: 3, nl: 'Een tweede koffer kost 40 euro.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 4, nl: 'Wanneer begint het instappen?', answer: '40 minuten voor de vlucht.', accept: ['Veertig minuten voor de vlucht.', 'Het instappen begint 40 minuten voor de vlucht.', 'Het instappen begint veertig minuten voor de vlucht.', 'Het begint 40 minuten voor de vlucht.', 'Het begint veertig minuten voor de vlucht.', 'Om 7.20 uur.', 'Om twintig over zeven.', 'Om tien voor half acht.'] },
      { paragraph: 5, nl: 'Wat krijgt Lotte als de vertraging langer dan twee uur is?', answer: 'Zij krijgt iets te eten en te drinken.', accept: ['Iets te eten en te drinken.', 'Lotte krijgt iets te eten en te drinken.', 'Dan krijgt zij iets te eten en te drinken.', 'Eten en drinken.', 'Zij krijgt eten en drinken.', 'Iets te eten en iets te drinken.', 'Zij krijgt iets te eten en iets te drinken.'] },
      { paragraph: 5, nl: 'Wat is in deze mail de bestemming van Lotte?', choices: ['Brussel', 'Spanje', 'Leuven'], answer: 'Spanje' },
      { paragraph: 6, nl: 'Naar welke balie gaat Lotte als haar koffer er niet is?', answer: 'Naar de balie naast de bagageband.', accept: ['De balie naast de bagageband.', 'Zij gaat naar de balie naast de bagageband.', 'Lotte gaat naar de balie naast de bagageband.', 'Dan gaat zij naar de balie naast de bagageband.', 'Naar de balie bij de bagageband.', 'Zij gaat naar de balie bij de bagageband.', 'Naar de balie van de klantendienst naast de bagageband.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het deel van de luchthaven waar je moet inchecken voordat je vliegt?', answer: 'de vertrekhal', accept: ['vertrekhal', 'een vertrekhal'] },
        { nl: 'Hoe heet het papier dat je bij de gate toont voordat je mag instappen?', answer: 'de boardingpas', accept: ['boardingpas', 'een boardingpas'] },
        { nl: 'Hoe heet de kleine tas die je in het vliegtuig bij je houdt?', answer: 'de handbagage', accept: ['handbagage'] },
        { nl: 'Hoe heet de smalle weg tussen de zitplaatsen in een vliegtuig?', answer: 'het gangpad', accept: ['gangpad', 'een gangpad'] },
        { nl: 'Hoe heet het land of de stad waar je vlucht landt?', answer: 'de bestemming', accept: ['bestemming', 'een bestemming'] },
        { nl: 'Hoe heet een koffer die je niet draagt, maar die achter je rijdt?', answer: 'de rolkoffer', accept: ['rolkoffer', 'een rolkoffer'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks: an unreal condition with als and zou, the perfect, a wish with maar, one sentence with omdat, advice with zou moeten, and nadat with had or was. Keep the meaning.',
      items: [
        { nl: 'Ik heb geen tijd. Ik breng jou niet naar de luchthaven.', task: 'Zeg het anders: Als ik … had, zou ik …', answer: 'Als ik tijd had, zou ik jou naar de luchthaven brengen.', accept: ['Als ik tijd had, zou ik je naar de luchthaven brengen.', 'Als ik tijd had, zou ik jou naar de luchthaven brengen'] },
        { nl: 'Bram stapt bij gate vier in.', task: 'Zeg het in de voltooide tijd, met zijn', answer: 'Bram is bij gate vier ingestapt.', accept: ['Bij gate vier is Bram ingestapt.'] },
        { nl: 'Mijn handbagage is te zwaar.', task: 'Zeg het als wens, met maar', answer: 'Was mijn handbagage maar niet te zwaar!', accept: ['Was mijn handbagage maar niet zo zwaar!', 'Was mijn handbagage maar minder zwaar!'] },
        { nl: 'Bram mag niet instappen. Hij heeft zijn paspoort niet bij zich.', task: 'Zeg het in één zin, met omdat', answer: 'Bram mag niet instappen, omdat hij zijn paspoort niet bij zich heeft.', accept: ['Omdat hij zijn paspoort niet bij zich heeft, mag Bram niet instappen.', 'Omdat Bram zijn paspoort niet bij zich heeft, mag hij niet instappen.'] },
        { nl: 'Kom op tijd naar de gate.', task: 'Geef raad, met zou moeten', answer: 'Je zou op tijd naar de gate moeten komen.', accept: ['U zou op tijd naar de gate moeten komen.', 'Jullie zouden op tijd naar de gate moeten komen.'] },
        { nl: 'Wij landen. Daarna gaan wij naar de bagageband.', task: 'Zeg het in één zin, met nadat', answer: 'Nadat wij waren geland, gingen wij naar de bagageband.', accept: ['Nadat wij geland waren, gingen wij naar de bagageband.', 'Wij gingen naar de bagageband, nadat wij waren geland.', 'Wij gingen naar de bagageband, nadat wij geland waren.', 'Nadat wij zijn geland, gaan wij naar de bagageband.', 'Nadat wij geland zijn, gaan wij naar de bagageband.', 'Wij gaan naar de bagageband, nadat wij zijn geland.', 'Wij gaan naar de bagageband, nadat wij geland zijn.'] },
      ],
    },
  ],
};

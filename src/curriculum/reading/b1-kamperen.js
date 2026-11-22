// Lesson 79 · B1 · b1-kamperen — Een weekend op de camping
// Reading part: the booking confirmation with house rules that a campsite in Nederland sends Bram before the weekend. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Bevestiging van je reservering',
    instruction: 'Bram has booked a pitch for the weekend at a campsite in Nederland. A week before, the campsite sends him this confirmation with everything a camper needs to know. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English opens once its questions are answered. Watch the times, the prices and what is and is not allowed.',
    paragraphs: [
      {
        nl: 'Bevestiging van je reservering. Beste Bram, dank je wel voor je reservering. Jullie komen met drie mensen en één hond naar onze camping in Nederland. Aankomst: vrijdag 18 juli. Vertrek: zondag 20 juli. Jullie kampeerplaats is nummer 24: een grote kampeerplaats op het gras, onder de bomen, bij de rivier. Twee nachten kosten samen 58 euro: 50 euro voor de kampeerplaats en drie mensen, en 8 euro voor de hond. Je betaalt op de dag van aankomst bij de receptie, contant of met de kaart.',
        en: 'Confirmation of your booking. Dear Bram, thank you for your booking. You are coming with three people and one dog to our campsite in the Netherlands. Arrival: Friday 18 July. Departure: Sunday 20 July. Your pitch is number 24: a large pitch on the grass, under the trees, by the river. Two nights cost 58 euros together: 50 euros for the pitch and three people, and 8 euros for the dog. You pay on the day of arrival at reception, in cash or by card.',
      },
      {
        nl: 'Aankomst en vertrek. De receptie is open tussen negen uur ’s ochtends en zes uur ’s avonds. Komen jullie later aan? Bel ons dan even op het nummer 06 12 34 56 78. Dan ligt er een kaart van de camping met jullie naam in de brievenbus naast de ingang. De auto mag tien minuten op de kampeerplaats staan, om de tent en de bagage uit de auto te halen. Dan zet je hem bij de ingang, want tussen de tenten rijden geen auto’s. Op zondag gaan jullie voor twaalf uur weg. Willen jullie langer blijven? Vraag het zaterdag bij de receptie.',
        en: 'Arrival and departure. Reception is open between nine in the morning and six in the evening. Are you arriving later? Then just ring us on 06 12 34 56 78. Then there will be a map of the campsite with your name in the letterbox next to the entrance. The car may stand on the pitch for ten minutes, to get the tent and the luggage out of the car. Then you put it by the entrance, because no cars drive between the tents. On Sunday you leave before twelve o’clock. Do you want to stay longer? Ask at reception on Saturday.',
      },
      {
        nl: 'Wat mag, en wat mag niet? Koken op een gasvuurtje mag op elke kampeerplaats, maar zet het gasvuurtje nooit in de tent. Een kampvuur bij de tenten mag niet. Er is één groot kampvuur voor alle kampeerders, bij de rivier: elke avond om negen uur, als het niet te droog is. Neem je gitaar mee! Na elf uur ’s avonds is het stil op de camping: geen muziek, en praat zacht. Jullie hond is welkom, maar hij mag niet in het zwembad en niet in de winkel komen. Vuile borden en pannen was je bij de douches, niet in de rivier.',
        en: 'What is allowed, and what is not? Cooking on a camping stove is allowed on every pitch, but never put the camping stove in the tent. A campfire by the tents is not allowed. There is one big campfire for all campers, by the river: every evening at nine o’clock, if it is not too dry. Bring your guitar! After eleven in the evening it is quiet on the campsite: no music, and talk softly. Your dog is welcome, but it may not come into the swimming pool or into the shop. Dirty plates and pans you wash at the showers, not in the river.',
      },
      {
        nl: 'Wandelen. Achter de camping begint een groot bos met veel wandelpaden. Bij de receptie koop je voor twee euro een kaart met drie routes. Voor de gele route heb je twee uur nodig, voor de rode vier uur. De blauwe route is een echte trektocht van zeven uur, over smalle wandelpaden en twee heuvels, met een mooi uitzicht over de rivier. Draag goede wandelschoenen, want na regen zijn de paden nat, en neem een volle veldfles mee: in het bos vind je geen water. Neem ook een kompas mee, want je telefoon heeft daar vaak geen verbinding. Vorige zomer zijn twee kampeerders op de blauwe route verdwaald. Zij hadden geen kaart en geen kompas, en zij kwamen om elf uur ’s avonds weer op de camping aan.',
        en: 'Walking. Behind the campsite a large forest begins, with many footpaths. At reception you can buy a map with three routes for two euros. For the yellow route you need two hours, for the red one four hours. The blue route is a real hike of seven hours, over narrow footpaths and two hills, with a beautiful view over the river. Wear good hiking boots, because after rain the paths are wet, and take a full water bottle: you will find no water in the forest. Take a compass too, because your phone often has no connection there. Last summer two campers got lost on the blue route. They had no map and no compass, and they got back to the campsite at eleven o’clock at night.',
      },
      {
        nl: 'Muggen. In juli zijn er bij de rivier veel muggen, zeker ’s avonds. Sluit de tent vroeg in de avond, en hang de zaklamp niet bij de open deur, want insecten komen naar het licht. Draag ’s avonds een lange broek en lange mouwen. In onze winkel vind je zalf tegen muggen.',
        en: 'Mosquitoes. In July there are a lot of mosquitoes by the river, certainly in the evening. Close the tent early in the evening, and do not hang the torch by the open door, because insects come to the light. In the evening wear long trousers and long sleeves. In our shop you will find ointment against mosquitoes.',
      },
      {
        nl: 'Slecht weer? Regent het te hard voor een tent, of is jullie tent kapot? Naast de camping ligt een jeugdherberg. Kampeerders van onze camping betalen daar 22 euro voor een bed, met ontbijt. Zijn jullie een haring of een tentstok vergeten? Vraag het bij de receptie: wij hebben haringen en tentstokken liggen. Een slaapzak of een luchtbed kan je bij ons huren voor drie euro. Heb je nog vragen? Bel ons of stuur een bericht. Wij wensen jullie een goede reis en een fijn weekend. Het team van de camping',
        en: 'Bad weather? Is it raining too hard for a tent, or is your tent broken? Next to the campsite there is a youth hostel. Campers from our campsite pay 22 euros there for a bed, with breakfast. Have you forgotten a tent peg or a tent pole? Ask at reception: we keep tent pegs and tent poles. A sleeping bag or an air mattress you can hire from us for three euros. Any more questions? Ring us or send a message. We wish you a good journey and a nice weekend. The campsite team',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['de bevestiging van een reservering', 'een uitnodiging voor een feest', 'een bericht van Tom'], answer: 'de bevestiging van een reservering' },
      { paragraph: 0, nl: 'Wanneer komen Bram, Lotte en Tom op de camping aan?', answer: 'Op vrijdag 18 juli.', accept: ['Vrijdag 18 juli.', 'Op vrijdag.', 'Vrijdag.', 'Op 18 juli.', '18 juli.', 'Zij komen op vrijdag 18 juli aan.', 'Zij komen vrijdag 18 juli aan.', 'Zij komen op vrijdag aan.', 'Zij komen vrijdag aan.', 'Zij komen op 18 juli aan.'] },
      { paragraph: 1, nl: 'De auto mag twee dagen naast de tent staan.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wat doe je als je na zes uur ’s avonds aankomt?', answer: 'Je belt de camping.', accept: ['Dan bel je de camping.', 'Je belt de camping even.', 'Je belt even.', 'Dan bel je even.', 'De camping bellen.', 'Bellen.', 'Je belt de receptie.', 'Je belt het nummer van de camping.', 'Ik bel de camping.', 'Dan bel ik de camping.'] },
      { paragraph: 2, nl: 'De winkel van de camping is op zondag gesloten.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 2, nl: 'Waar mag de hond niet komen?', answer: 'In het zwembad en in de winkel.', accept: ['In het zwembad en de winkel.', 'Niet in het zwembad en niet in de winkel.', 'Hij mag niet in het zwembad en niet in de winkel komen.', 'Hij mag niet in het zwembad en in de winkel komen.', 'De hond mag niet in het zwembad en niet in de winkel komen.', 'In de winkel en in het zwembad.', 'In de winkel en het zwembad.'] },
      { paragraph: 3, nl: '“Een echte trektocht”: wat is dat hier?', choices: ['een lange, zware wandeling', 'een korte wandeling', 'een reis met de trein'], answer: 'een lange, zware wandeling' },
      { paragraph: 3, nl: 'Hoeveel uur heb je nodig voor de rode route?', answer: 'Vier uur.', accept: ['4 uur.', 'Vier.', 'Je hebt vier uur nodig.', 'Je hebt 4 uur nodig.', 'Voor de rode route heb je vier uur nodig.', 'Voor de rode route heb je 4 uur nodig.'] },
      { paragraph: 3, nl: 'Waarom neem je in het bos een kompas mee?', answer: 'Omdat je telefoon daar vaak geen verbinding heeft.', accept: ['Omdat je telefoon er vaak geen verbinding heeft.', 'Omdat je telefoon vaak geen verbinding heeft.', 'Omdat je telefoon geen verbinding heeft.', 'Omdat je telefoon daar geen verbinding heeft.', 'Je telefoon heeft daar vaak geen verbinding.', 'Je telefoon heeft daar geen verbinding.', 'Je telefoon heeft vaak geen verbinding.', 'Want je telefoon heeft daar vaak geen verbinding.', 'Omdat de telefoon daar vaak geen verbinding heeft.', 'Omdat je kan verdwalen.'] },
      { paragraph: 3, nl: 'Waarom vertelt de camping over de twee kampeerders van vorige zomer?', choices: ['Neem een kaart en een kompas mee.', 'De blauwe route is gesloten.', 'Het bos is niet mooi.'], answer: 'Neem een kaart en een kompas mee.' },
      { paragraph: 4, nl: 'Waarom hang je de zaklamp niet bij de open deur van de tent?', answer: 'Omdat insecten naar het licht komen.', accept: ['Insecten komen naar het licht.', 'Want insecten komen naar het licht.', 'Omdat de insecten naar het licht komen.', 'Omdat muggen naar het licht komen.', 'Omdat de muggen naar het licht komen.', 'Muggen komen naar het licht.', 'Omdat er dan insecten in de tent komen.', 'Omdat er dan muggen in de tent komen.'] },
      { paragraph: 5, nl: 'Waar kunnen kampeerders slapen als het te hard regent?', answer: 'In de jeugdherberg naast de camping.', accept: ['In de jeugdherberg.', 'In een jeugdherberg.', 'In de jeugdherberg, naast de camping.', 'Zij kunnen in de jeugdherberg slapen.', 'Zij kunnen in de jeugdherberg naast de camping slapen.', 'Zij slapen in de jeugdherberg.', 'Dan slapen zij in de jeugdherberg.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de warme zak waar je in een tent in slaapt?', answer: 'de slaapzak', accept: ['slaapzak', 'een slaapzak'] },
        { nl: 'Hoe heet de kleine lamp met batterijen die je in je hand draagt als het donker is?', answer: 'de zaklamp', accept: ['zaklamp', 'een zaklamp'] },
        { nl: 'Hoe heet de fles voor water die je op een wandeling meeneemt?', answer: 'de veldfles', accept: ['veldfles', 'een veldfles'] },
        { nl: 'Hoe heet het goedkope hotel voor jonge mensen, met veel bedden in één kamer?', answer: 'de jeugdherberg', accept: ['jeugdherberg', 'een jeugdherberg'] },
        { nl: 'Hoe heet een man of een vrouw die met een tent op een camping slaapt?', answer: 'de kampeerder', accept: ['kampeerder', 'een kampeerder'] },
        { nl: 'Hoe heet een smal pad in het bos waar je wandelt, maar niet met de auto rijdt?', answer: 'het wandelpad', accept: ['wandelpad', 'een wandelpad'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning. “Voltooide tijd” is the perfect tense (heeft … opgezet, is … verdwaald); “verleden tijd” is the simple past (zat, kwam); “meervoud” is the plural.',
      items: [
        { nl: 'Wij zetten de tent onder de bomen op.', task: 'Zeg het in de voltooide tijd, met hebben', answer: 'Wij hebben de tent onder de bomen opgezet.' },
        { nl: 'De twee kampeerders verdwalen in het donker.', task: 'Zeg het in de voltooide tijd, met zijn', answer: 'De twee kampeerders zijn in het donker verdwaald.', accept: ['De twee kampeerders zijn verdwaald in het donker.', 'Zij zijn in het donker verdwaald.', 'Zij zijn verdwaald in het donker.'] },
        { nl: 'Tom legt de tentstokken naast de auto.', task: 'Zeg waar de tentstokken nu zijn. Begin met De tentstokken', answer: 'De tentstokken liggen naast de auto.', accept: ['De tentstokken liggen nu naast de auto.'] },
        { nl: 'Lotte neemt de zaklamp mee naar de douches.', task: 'Zeg het anders, met hem', answer: 'Lotte neemt hem mee naar de douches.', accept: ['Zij neemt hem mee naar de douches.'] },
        { nl: 'Wij zitten elke avond bij het grote kampvuur.', task: 'Zeg het in de verleden tijd', answer: 'Wij zaten elke avond bij het grote kampvuur.' },
        { nl: 'Er ligt een slaapzak in de kleine tent.', task: 'Zeg het in het meervoud, met drie', answer: 'Er liggen drie slaapzakken in de kleine tent.' },
      ],
    },
  ],
};

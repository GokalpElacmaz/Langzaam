// Lesson 255 · B2 · b2-elektronica — Een schakeling bouwen
// Reading part: Bram's test report on a rear-light circuit for the children's bike at his company in Leuven, with Sarah's comments and one deliberate error to find (Flemish setting).
export default {
  reading: {
    type: 'reading', title: 'Verslag: licht voor een fiets voor kinderen',
    instruction: 'At the bike company in Leuven, Bram writes up the circuit he built and tested for the rear light of the new children’s bike, and Sarah adds her comments at the end. Read the report one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Check the physics as you go: one statement in it is wrong, and Bram’s own measurement shows it.',
    paragraphs: [
      {
        nl: 'Verslag van Bram, met opmerkingen van Sarah. Opdracht: bouw een schakeling voor het licht achter op een fiets voor kinderen. Het licht krijgt zijn spanning van een dynamo. Maar als de fiets stil staat, geeft de dynamo geen spanning meer, en dan is het kind in het donker niet goed te zien. Vraag: kan een condensator de leds nog een tijd laten branden als de fiets stil staat? Hypothese: ik denk dat de leds langer blijven branden als de condensator groter is.',
        en: 'Report by Bram, with comments by Sarah. Task: build a circuit for the rear light of a children’s bike. The light gets its voltage from a dynamo. But when the bike stands still, the dynamo no longer gives any voltage, and then the child cannot be seen well in the dark. Question: can a capacitor keep the LEDs burning for a while when the bike stands still? Hypothesis: I think the LEDs keep burning longer if the capacitor is bigger.',
      },
      {
        nl: 'Wat ik gebruik: een spanningsbron van 6 volt in plaats van de dynamo, twee rode leds, twee weerstanden, een kleine en een grote condensator, een diode en een zekering. Om te meten gebruik ik een multimeter en een oscilloscoop. Alle onderdelen worden met de soldeerbout op een printplaat gesoldeerd. Ik draag een veiligheidsbril, want bij het solderen kan er heet metaal springen. Voor ik de schakeling aanraak, zet ik de spanningsbron uit en laat ik de condensator ontladen. Omdat de spanning maar 6 volt is, is een aarding niet nodig.',
        en: 'What I use: a 6-volt power source instead of the dynamo, two red LEDs, two resistors, a small and a large capacitor, a diode and a fuse. To measure I use a multimeter and an oscilloscope. All the parts are soldered onto a circuit board with the soldering iron. I wear safety glasses, because hot metal can spit out when soldering. Before I touch the circuit, I switch off the power source and let the capacitor discharge. Because the voltage is only 6 volts, earthing is not needed.',
      },
      {
        nl: 'Het bouwen. Eerst teken ik het schema. De zekering komt direct na de spanningsbron: als er kortsluiting is, smelt zij, zodat de rest van de schakeling niet kapot gaat. Daarna komt de diode. Die laat de stroom maar in één richting door, zodat de condensator niet naar de dynamo kan ontladen. Bij de eerste test bleef één led donker. De spanning van de spanningsbron was normaal, dat heb ik met de multimeter gemeten. Mijn collega zag het probleem: de polariteit was verkeerd, want het lange been van de led zat aan de minpool. Een led brandt alleen als het lange been aan de pluspool zit. Ik heb de led opnieuw gesoldeerd, en nu branden de twee leds.',
        en: 'The building. First I draw the diagram. The fuse comes directly after the power source: if there is a short circuit, it melts, so that the rest of the circuit is not damaged. Then comes the diode. It lets the current through in one direction only, so that the capacitor cannot discharge towards the dynamo. In the first test one LED stayed dark. The voltage of the power source was normal; I measured that with the multimeter. My colleague saw the problem: the polarity was wrong, because the long leg of the LED was on the negative pole. An LED only lights up when the long leg is on the positive pole. I soldered the LED again, and now both LEDs light up.',
      },
      {
        nl: 'Metingen, deel één: serie en parallel. Eerst zet ik de twee leds in serie. Met de multimeter meet ik de stroomsterkte: 0,02 ampère, door de twee leds even groot. Als ik één led eruit haal, gaat de andere ook uit. Daarna zet ik de leds parallel, elk met een eigen weerstand. Door elke led gaat nu 0,02 ampère, en uit de spanningsbron komt 0,04 ampère. Als ik één led eruit haal, blijft de andere branden. Parallel geeft de spanningsbron dus minder stroom dan in serie.',
        en: 'Measurements, part one: series and parallel. First I put the two LEDs in series. With the multimeter I measure the current: 0.02 amperes, the same through both LEDs. If I take one LED out, the other goes out too. Then I put the LEDs in parallel, each with its own resistor. Now 0.02 amperes goes through each LED, and 0.04 amperes comes out of the power source. If I take one LED out, the other keeps burning. So in parallel the power source gives less current than in series.',
      },
      {
        nl: 'Metingen, deel twee: de condensator. Ik laat de condensator eerst opladen, terwijl de spanningsbron aan staat. Dan zet ik de spanningsbron uit, alsof de fiets stil staat. Op de oscilloscoop zie ik hoe de condensator ontlaadt: de spanning daalt niet in één keer, maar langzaam. Met de kleine condensator blijven de leds 30 seconden branden. Met de grote condensator branden ze bijna 4 minuten. Elke meting heb ik drie keer gedaan.',
        en: 'Measurements, part two: the capacitor. First I let the capacitor charge while the power source is on. Then I switch the power source off, as if the bike were standing still. On the oscilloscope I see how the capacitor discharges: the voltage does not drop all at once, but slowly. With the small capacitor the LEDs keep burning for 30 seconds. With the large capacitor they burn for almost 4 minutes. I did every measurement three times.',
      },
      {
        nl: 'Wat ik geleerd heb: mijn hypothese klopt. Hoe groter de condensator, hoe langer de leds blijven branden. Voor een fiets voor kinderen kies ik de grote condensator en de leds parallel. Als er dan één led kapot is, brandt de andere nog, en het kind blijft goed te zien. De polariteit is bij een led heel belangrijk: wie de led verkeerd soldeert, heeft geen licht.',
        en: 'What I have learned: my hypothesis is right. The bigger the capacitor, the longer the LEDs keep burning. For a children’s bike I choose the large capacitor and the LEDs in parallel. Then if one LED is broken, the other still burns, and the child can still be seen well. Polarity is very important with an LED: whoever solders the LED the wrong way round has no light.',
      },
      {
        nl: 'Opmerkingen van Sarah: een goed verslag, Bram, en je hebt veilig gewerkt. Maar in deel één staat een fout. Je schrijft dat de spanningsbron parallel minder stroom geeft dan in serie. Dat is niet juist, en je eigen meting zegt het ook: in serie 0,02 ampère, parallel 0,04 ampère. Parallel gaat er door elke led stroom, en uit de spanningsbron komt de stroom van de twee leds samen. Dat is belangrijk voor je condensator: hoe meer stroom, hoe sneller hij ontlaadt.',
        en: 'Comments by Sarah: a good report, Bram, and you worked safely. But in part one there is a mistake. You write that in parallel the power source gives less current than in series. That is not correct, and your own measurement says so too: 0.02 amperes in series, 0.04 amperes in parallel. In parallel current goes through each LED, and out of the power source comes the current of both LEDs together. That matters for your capacitor: the more current, the faster it discharges.',
      },
      {
        nl: 'Voor volgende week: meet hoe lang de leds parallel blijven branden met de grote condensator, en vergelijk het met de leds in serie. Daarna testen we de schakeling met een echte dynamo op een fiets. Als die test goed gaat, kan de schakeling in het nieuwe model komen.',
        en: 'For next week: measure how long the LEDs in parallel keep burning with the large capacitor, and compare it with the LEDs in series. After that we will test the circuit with a real dynamo on a bike. If that test goes well, the circuit can go into the new model.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een verslag van een proef', 'een brief aan een klant', 'een stuk uit de krant'], answer: 'een verslag van een proef' },
      { paragraph: 0, nl: 'Waarom wil Bram een condensator in de schakeling?', answer: 'Zodat de leds nog een tijd blijven branden als de fiets stil staat.', accept: ['Omdat de leds dan nog een tijd blijven branden als de fiets stil staat.', 'Zodat de leds blijven branden als de fiets stil staat.', 'Zodat het kind in het donker goed te zien is als de fiets stil staat.', 'Omdat de dynamo geen spanning geeft als de fiets stil staat.', 'De leds moeten blijven branden als de fiets stil staat.'] },
      { paragraph: 1, nl: 'Waarom draagt Bram een veiligheidsbril?', answer: 'Omdat er bij het solderen heet metaal kan springen.', accept: ['Bij het solderen kan er heet metaal springen.', 'Omdat bij het solderen heet metaal kan springen.', 'Omdat er heet metaal kan springen.', 'Er kan heet metaal springen.', 'Omdat er bij het solderen heet metaal kan springen, en dat is gevaarlijk.'] },
      { paragraph: 1, nl: 'Wat doet Bram voor hij de schakeling aanraakt?', choices: ['Hij zet de spanningsbron uit.', 'Hij meet de stroomsterkte.', 'Hij laat de condensator opladen.'], answer: 'Hij zet de spanningsbron uit.' },
      { paragraph: 2, nl: 'Wat doet de zekering als er kortsluiting is?', answer: 'Ze smelt, zodat de rest van de schakeling niet kapot gaat.', accept: ['Zij smelt, zodat de rest van de schakeling niet kapot gaat.', 'Ze smelt.', 'De zekering smelt.', 'De zekering smelt, zodat de rest van de schakeling niet kapot gaat.', 'Dan smelt ze.'] },
      { paragraph: 2, nl: 'Waarom bleef één led donker?', answer: 'Omdat de polariteit verkeerd was: het lange been zat aan de minpool.', accept: ['De polariteit was verkeerd.', 'Omdat de polariteit verkeerd was.', 'Het lange been zat aan de minpool.', 'Omdat het lange been van de led aan de minpool zat.', 'Omdat het lange been aan de minpool zat.', 'De polariteit was verkeerd: het lange been zat aan de minpool.'] },
      { paragraph: 3, nl: 'In serie: als Bram één led eruit haalt, blijft de andere branden.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Hoeveel stroom komt er uit de spanningsbron als de leds parallel staan?', answer: '0,04 ampère.', accept: ['Er komt 0,04 ampère uit de spanningsbron.', 'Uit de spanningsbron komt 0,04 ampère.', 'Parallel komt er 0,04 ampère uit de spanningsbron.', '0,04 ampère uit de spanningsbron.'] },
      { paragraph: 4, nl: 'Wat ziet Bram op de oscilloscoop?', choices: ['De spanning daalt langzaam.', 'De spanning daalt in één keer.', 'De spanning stijgt.'], answer: 'De spanning daalt langzaam.' },
      { paragraph: 4, nl: 'Hoe lang blijven de leds branden met de grote condensator?', answer: 'Bijna 4 minuten.', accept: ['4 minuten.', 'Bijna vier minuten.', 'Vier minuten.', 'Met de grote condensator branden ze bijna 4 minuten.', 'Ze branden bijna 4 minuten.', 'Ze blijven bijna 4 minuten branden.'] },
      { paragraph: 5, nl: 'Waarom kiest Bram voor de leds parallel?', answer: 'Omdat de andere led nog brandt als er één led kapot is.', accept: ['Als er één led kapot is, brandt de andere nog.', 'Omdat de andere nog brandt als er één kapot is.', 'Zodat de andere led nog brandt als er één kapot is.', 'Zodat het kind goed te zien blijft als er één led kapot is.', 'Omdat het kind dan goed te zien blijft als er één led kapot is.'] },
      { paragraph: 6, nl: 'Hoe vindt Sarah het verslag?', choices: ['goed, met één fout', 'slecht', 'te kort'], answer: 'goed, met één fout' },
      { paragraph: 6, nl: 'Welke fout maakt Bram?', answer: 'Hij schrijft dat de spanningsbron parallel minder stroom geeft dan in serie.', accept: ['Bram schrijft dat de spanningsbron parallel minder stroom geeft dan in serie.', 'De spanningsbron geeft parallel meer stroom dan in serie, niet minder.', 'Parallel geeft de spanningsbron meer stroom, niet minder.', 'Hij schrijft dat de spanningsbron parallel minder stroom geeft.', 'Parallel komt er 0,04 ampère uit de spanningsbron, en in serie maar 0,02 ampère.', 'Parallel is de stroom groter dan in serie, niet kleiner.'] },
      { paragraph: 7, nl: 'Wat moet Bram volgende week meten?', answer: 'Hoe lang de leds parallel blijven branden met de grote condensator.', accept: ['Hij moet meten hoe lang de leds parallel blijven branden met de grote condensator.', 'Hoe lang de leds parallel blijven branden.', 'Hoe lang de leds parallel met de grote condensator blijven branden.', 'Hij moet meten hoe lang de leds parallel blijven branden.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Met welk apparaat meet je de spanning en de stroomsterkte?', answer: 'de multimeter', accept: ['multimeter', 'een multimeter'] },
        { nl: 'Met welk apparaat soldeert Bram de onderdelen op de printplaat? Het is heel heet.', answer: 'de soldeerbout', accept: ['soldeerbout', 'een soldeerbout'] },
        { nl: 'Hoe heet het onderdeel dat smelt als er kortsluiting is?', answer: 'de zekering', accept: ['zekering', 'een zekering'] },
        { nl: 'Hoe heet het onderdeel dat de stroom maar in één richting door laat?', answer: 'de diode', accept: ['diode', 'een diode'] },
        { nl: 'Op welk apparaat zie je hoe de spanning daalt als een condensator ontlaadt?', answer: 'de oscilloscoop', accept: ['oscilloscoop', 'een oscilloscoop'] },
        { nl: 'Hoe heet het onderdeel dat je kunt opladen en dat daarna langzaam ontlaadt?', answer: 'de condensator', accept: ['condensator', 'een condensator'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Bram soldeert de leds op de printplaat.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De leds worden door Bram op de printplaat gesoldeerd.', accept: ['De leds worden op de printplaat gesoldeerd door Bram.', 'De leds worden door Bram gesoldeerd op de printplaat.'] },
        { nl: 'Bram mat de spanning met de multimeter.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De spanning werd door Bram met de multimeter gemeten.', accept: ['De spanning werd met de multimeter door Bram gemeten.', 'De spanning werd door Bram gemeten met de multimeter.'] },
        { nl: 'Dit is de printplaat. Bram heeft de onderdelen erop gesoldeerd.', task: 'Zeg het in één zin, met waarop', answer: 'Dit is de printplaat waarop Bram de onderdelen heeft gesoldeerd.', accept: ['Dit is de printplaat waarop Bram de onderdelen gesoldeerd heeft.', 'Dit is de printplaat waar Bram de onderdelen op heeft gesoldeerd.', 'Dit is de printplaat waar Bram de onderdelen op gesoldeerd heeft.'] },
        { nl: 'De zekering smelt. Zo gaat de rest van de schakeling niet kapot.', task: 'Zeg het in één zin, met zodat', answer: 'De zekering smelt, zodat de rest van de schakeling niet kapot gaat.', accept: ['De zekering smelt zodat de rest van de schakeling niet kapot gaat.'] },
        { nl: 'De spanning is normaal. Toch blijft één led donker.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel de spanning normaal is, blijft één led donker.', accept: ['Eén led blijft donker, hoewel de spanning normaal is.', 'Eén led blijft donker hoewel de spanning normaal is.'] },
        { nl: 'Draag een veiligheidsbril als je soldeert.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou een veiligheidsbril moeten dragen als je soldeert.', accept: ['Als je soldeert, zou je een veiligheidsbril moeten dragen.'] },
      ],
    },
  ],
};

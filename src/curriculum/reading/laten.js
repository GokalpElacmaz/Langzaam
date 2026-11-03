// Lesson 134 · B2 · laten — Ik laat mijn fiets repareren
// Reading part: the invoice Bram gets from the Leuven bike repairer, with its warranty, payment and general terms. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Factuur van de fietsenmaker',
    instruction: 'Bram had the battery of his electric bike repaired at the bike repairer’s in Leuven. This is the invoice he receives, with the shop’s warranty, payment rules and general terms. Read it one section at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the dates, the amounts, and every laten.',
    paragraphs: [
      {
        nl: 'Factuur nummer 2024-0871. Datum: 17 oktober. Klant: Bram, Leuven. Fiets: elektrische fiets, zwart, nummer 7718. Uw fiets werd op 14 oktober bij ons gebracht en op 17 oktober door u opgehaald. In deze factuur leest u wat wij gedaan hebben, wat het kost, en wat u verder moet weten over de garantie en de betaling. Bewaar deze factuur: zonder factuur is er geen garantie.',
        en: 'Invoice number 2024-0871. Date: 17 October. Customer: Bram, Leuven. Bike: electric bike, black, number 7718. Your bike was brought to us on 14 October and collected by you on 17 October. In this invoice you can read what we have done, what it costs, and what else you need to know about the warranty and the payment. Keep this invoice: without the invoice there is no warranty.',
      },
      {
        nl: 'Wat wij gedaan hebben. U hebt de fiets bij ons gebracht omdat de batterij niet meer opgeladen kon worden. Wij hebben de batterij eerst laten testen door onze eigen afdeling: de batterij was na drie uur nog niet vol, en na tien kilometer was ze weer leeg. De batterij was dus kapot, en wij hebben ze vervangen door een nieuwe. Omdat uw fiets minder dan twee jaar oud is, betaalt u voor de nieuwe batterij niets: ze valt onder de garantie. Tijdens het werk zagen wij ook dat de remmen bijna kapot waren. Wij hebben u op 15 oktober gebeld, en u hebt beslist om ze te laten vervangen. Daarna hebben wij de fiets twintig kilometer laten rijden door een van onze mensen, om alles te testen. De fiets rijdt weer goed.',
        en: 'What we have done. You brought the bike to us because the battery could no longer be charged. We first had the battery tested by our own department: after three hours the battery was still not full, and after ten kilometres it was empty again. So the battery was broken, and we replaced it with a new one. Because your bike is less than two years old, you pay nothing for the new battery: it is covered by the warranty. During the work we also saw that the brakes were almost worn out. We called you on 15 October, and you decided to have them replaced. After that we had one of our people ride the bike for twenty kilometres, to test everything. The bike rides well again.',
      },
      {
        nl: 'Wat het kost. Testen van de batterij: 25 euro. Nieuwe batterij: 0 euro (garantie). Twee nieuwe remmen: 38 euro. Werk aan de remmen, een half uur: 22,50 euro. Olie voor de ketting: 4 euro. Samen: 89,50 euro. Daar komt 21% btw bij: 18,80 euro. Te betalen: 108,30 euro.',
        en: 'What it costs. Testing the battery: 25 euros. New battery: 0 euros (warranty). Two new brakes: 38 euros. Work on the brakes, half an hour: 22.50 euros. Oil for the chain: 4 euros. Subtotal: 89.50 euros. Plus 21% VAT: 18.80 euros. To pay: 108.30 euros.',
      },
      {
        nl: 'Garantie. Op de nieuwe batterij krijgt u twee jaar garantie; die begint op 17 oktober. Op de nieuwe remmen krijgt u één jaar garantie. Er is geen garantie als de fiets gevallen is, als er water in de batterij gekomen is, of als iemand anders dan onze winkel de batterij heeft geopend. Wie zijn fiets door een vriend laat repareren, verliest dus de garantie. Als er iets niet goed is, brengt u de fiets naar de winkel; wij kijken dan binnen een week wat er aan de hand is.',
        en: 'Warranty. On the new battery you get a two-year warranty; it starts on 17 October. On the new brakes you get a one-year warranty. There is no warranty if the bike has fallen, if water has got into the battery, or if anyone other than our shop has opened the battery. So anyone who has their bike repaired by a friend loses the warranty. If something is not right, you bring the bike to the shop; we then look within a week at what is the matter.',
      },
      {
        nl: 'Betaling. U betaalt binnen dertig dagen na de datum van deze factuur, dus voor 16 november, op onze bankrekening, met het nummer van de factuur als bericht. U kan ook in de winkel betalen, met uw kaart. Wie te laat betaalt, krijgt eerst een brief. Als er twee weken na die brief nog niet betaald is, komt er 12 euro bij.',
        en: 'Payment. You pay within thirty days of the date of this invoice, so before 16 November, into our bank account, with the invoice number as the reference. You can also pay in the shop, by card. Anyone who pays late first gets a letter. If two weeks after that letter payment has still not been made, 12 euros are added.',
      },
      {
        nl: 'Onze voorwaarden. Wij laten elke fiets na het werk door een tweede collega testen. Wij zijn niet verantwoordelijk voor spullen die u op de fiets laat zitten: een tas, een lamp, een slot. Een fiets die drie maanden na het werk nog niet opgehaald is, wordt van ons: wij mogen hem dan aan een andere klant geven. Wij bellen u eerst drie keer. Als wij tijdens het werk iets anders vinden dat kapot is, bellen wij u altijd voor wij het repareren. Zonder uw ja doen wij geen ander werk.',
        en: 'Our terms. After the work we have every bike tested by a second colleague. We are not responsible for things you leave on the bike: a bag, a lamp, a lock. A bike that has still not been collected three months after the work becomes ours: we may then give it to another customer. We call you three times first. If during the work we find something else that is broken, we always call you before we repair it. Without your yes we do no other work.',
      },
      {
        nl: 'Zo gaat uw batterij langer mee. Een batterij gaat langer mee als u er goed voor zorgt. Laad ze op als ze bijna leeg is, en niet pas als ze helemaal leeg is. Laat de fiets in de winter niet buiten staan: als het koud is, wordt een batterij sneller leeg. Laad de batterij op met de oplader die bij de fiets zit, en met geen andere. Elke zes maanden kan u de batterij in de winkel laten testen; dat kost niets.',
        en: 'This is how your battery lasts longer. A battery lasts longer if you look after it well. Charge it when it is almost empty, and not only when it is completely empty. Do not leave the bike outside in winter: when it is cold, a battery runs down faster. Charge the battery with the charger that comes with the bike, and with no other. Every six months you can have the battery tested in the shop; that costs nothing.',
      },
      {
        nl: 'Hebt u vragen over deze factuur? Bel ons op 016 23 45 67, van dinsdag tot zaterdag, tussen negen en zes uur, of kom naar de winkel. Een laatste woord van de fietsenmaker: laat uw fiets één keer per jaar helemaal testen. Dat kost 35 euro, en dan moet er later minder gerepareerd worden. Bedankt voor uw vertrouwen, en tot binnenkort.',
        en: 'Do you have questions about this invoice? Call us on 016 23 45 67, from Tuesday to Saturday, between nine and six, or come to the shop. A last word from the bike repairer: have your bike fully checked once a year. That costs 35 euros, and then less needs repairing later. Thank you for your trust, and see you soon.',
      },
    ],
    glossary: [
      { nl: 'btw', en: 'VAT (de btw: belasting over de toegevoegde waarde)' },
      { nl: 'voorwaarden', en: 'terms, conditions (de voorwaarde)' },
      { nl: 'opgehaald', en: 'collected, picked up (ophalen)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een factuur van de fietsenmaker', 'een brief van de verzekering', 'een mail van Bram aan Karim'], answer: 'een factuur van de fietsenmaker' },
      { paragraph: 0, nl: 'Waarom moet Bram de factuur bewaren?', answer: 'Omdat er zonder factuur geen garantie is.', accept: ['Zonder factuur is er geen garantie.', 'Omdat hij zonder factuur geen garantie heeft.', 'Voor de garantie.', 'Omdat er geen garantie is zonder factuur.', 'Omdat hij de factuur nodig heeft voor de garantie.'] },
      { paragraph: 1, nl: 'Waarom betaalt Bram niets voor de nieuwe batterij?', answer: 'Omdat zijn fiets minder dan twee jaar oud is en de batterij onder de garantie valt.', accept: ['Omdat de batterij onder de garantie valt.', 'Omdat zijn fiets minder dan twee jaar oud is.', 'De batterij valt onder de garantie.', 'Omdat de fiets minder dan twee jaar oud is.', 'Door de garantie.', 'Omdat ze onder de garantie valt.'] },
      { paragraph: 1, nl: 'De fietsenmaker heeft de remmen vervangen zonder het aan Bram te vragen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wat heeft de winkel na het werk laten doen, om alles te testen?', answer: 'Zij heeft de fiets twintig kilometer laten rijden door een van haar mensen.', accept: ['De fiets twintig kilometer laten rijden.', 'Zij heeft de fiets twintig kilometer laten rijden.', 'Ze heeft de fiets twintig kilometer laten rijden.', 'Iemand heeft twintig kilometer met de fiets gereden.', 'De fiets twintig kilometer laten rijden door een van haar mensen.', 'Ze hebben de fiets twintig kilometer laten rijden.', 'Zij hebben de fiets twintig kilometer laten rijden.'] },
      { paragraph: 2, nl: 'Hoeveel moet Bram betalen?', answer: '108,30 euro.', accept: ['Hij moet 108,30 euro betalen.', '108,30 euro, met btw.', 'Bram moet 108,30 euro betalen.', '108,30.', 'Hij betaalt 108,30 euro.'] },
      { paragraph: 3, nl: 'Wanneer verliest u de garantie op de batterij?', choices: ['als een vriend de batterij opent', 'als u de fiets elke dag gebruikt', 'als u de factuur bewaart'], answer: 'als een vriend de batterij opent' },
      { paragraph: 3, nl: 'Hoe lang is de garantie op de nieuwe remmen?', answer: 'Eén jaar.', accept: ['1 jaar.', 'Een jaar.', 'Op de remmen is er één jaar garantie.', 'De garantie op de remmen is één jaar.', 'Op de nieuwe remmen krijgt hij één jaar garantie.'] },
      { paragraph: 4, nl: 'Voor welke datum moet Bram betalen?', answer: 'Voor 16 november.', accept: ['16 november.', 'Hij moet voor 16 november betalen.', 'Binnen dertig dagen, dus voor 16 november.', 'Voor zestien november.', 'Binnen dertig dagen.'] },
      { paragraph: 4, nl: 'Wat gebeurt er als Bram twee weken na de brief nog niet betaald heeft?', choices: ['Er komt 12 euro bij.', 'De winkel houdt de fiets.', 'Hij krijgt een tweede brief.'], answer: 'Er komt 12 euro bij.' },
      { paragraph: 5, nl: 'Wat wil de winkel zeggen met „Zonder uw ja doen wij geen ander werk”?', choices: ['Zij repareert niets zonder dat de klant het goed vindt.', 'Zij werkt niet voor klanten die nee zeggen.', 'Zij doet geen werk aan andere fietsen.'], answer: 'Zij repareert niets zonder dat de klant het goed vindt.' },
      { paragraph: 5, nl: 'Wat gebeurt er met een fiets die drie maanden na het werk nog niet opgehaald is?', answer: 'Die wordt van de winkel; de winkel mag hem aan een andere klant geven.', accept: ['Hij wordt van de winkel.', 'De winkel mag hem aan een andere klant geven.', 'Die wordt van de winkel.', 'De fiets wordt van de winkel.', 'Dan mag de winkel hem aan een andere klant geven.', 'Hij wordt van de winkel en mag aan een andere klant gegeven worden.'] },
      { paragraph: 6, nl: 'Waarom mag de fiets in de winter niet buiten staan?', answer: 'Omdat een batterij sneller leeg wordt als het koud is.', accept: ['Als het koud is, wordt een batterij sneller leeg.', 'Omdat de batterij dan sneller leeg wordt.', 'Omdat het koud is en de batterij dan sneller leeg wordt.', 'Omdat de batterij sneller leeg wordt als het koud is.', 'Omdat een batterij sneller leeg wordt in de winter.'] },
      { paragraph: 7, nl: 'Wat is het laatste woord van de fietsenmaker?', choices: ['Laat de fiets één keer per jaar helemaal testen.', 'Koop elk jaar een nieuwe batterij.', 'Kom elke maand naar de winkel.'], answer: 'Laat de fiets één keer per jaar helemaal testen.' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de man of de vrouw die fietsen repareert?', answer: 'de fietsenmaker', accept: ['fietsenmaker', 'een fietsenmaker'] },
        { nl: 'Hoe heet het als collega’s samen aan een tafel zitten om over het werk te praten en te beslissen?', answer: 'de vergadering', accept: ['vergadering', 'een vergadering'] },
        { nl: 'Hoe heet het werk dat iemand moet doen? In de vergadering krijgt iedereen er een.', answer: 'de taak', accept: ['taak', 'een taak'] },
        { nl: 'Hoe heet een deel van een bedrijf, met een eigen groep collega’s en een eigen werk?', answer: 'de afdeling', accept: ['afdeling', 'een afdeling'] },
        { nl: 'Hoe heet de eerste nieuwe fiets die een bedrijf maakt om te testen, voor de winkels hem krijgen?', answer: 'het prototype', accept: ['prototype', 'een prototype'] },
        { nl: 'Hoe heet een plan met de dag en het uur waarop elk werk gedaan wordt?', answer: 'de planning', accept: ['planning', 'een planning'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'De fietsenmaker repareert mijn fiets.', task: 'Zeg het anders, met laten: Ik laat …', answer: 'Ik laat mijn fiets door de fietsenmaker repareren.', accept: ['Ik laat mijn fiets repareren door de fietsenmaker.', 'Ik laat mijn fiets bij de fietsenmaker repareren.'] },
        { nl: 'Bram moest een uur wachten.', task: 'Zeg het in de voltooide tijd, met heeft', answer: 'Bram heeft een uur moeten wachten.' },
        { nl: 'Karim las de plannen.', task: 'Zeg het anders, met zat te', answer: 'Karim zat de plannen te lezen.' },
        { nl: 'Sarah zei: Bram, test het prototype.', task: 'Zeg het anders, met liet', answer: 'Sarah liet Bram het prototype testen.', accept: ['Sarah liet het prototype door Bram testen.'] },
        { nl: 'Bram mocht een uur met de fiets rijden.', task: 'Zeg het in de voltooide tijd, met heeft', answer: 'Bram heeft een uur met de fiets mogen rijden.', accept: ['Bram heeft een uur mogen rijden met de fiets.'] },
        { nl: 'Wij hebben de batterij getest.', task: 'Zeg het anders, met laten: Wij hebben … door onze afdeling …', answer: 'Wij hebben de batterij door onze afdeling laten testen.', accept: ['Wij hebben de batterij laten testen door onze afdeling.', 'We hebben de batterij door onze afdeling laten testen.', 'We hebben de batterij laten testen door onze afdeling.'] },
      ],
    },
  ],
};

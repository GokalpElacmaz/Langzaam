// Lesson 116 · B1 · b1-economie — Een goed jaar voor het bedrijf
// Reading part: the annual letter to staff of a battery company in Nederland (Dutch setting), the supplier of Bram's company; Jonas works there and shows Bram the letter.
export default {
  reading: {
    type: 'reading', title: 'Brief aan het personeel',
    instruction: 'Bram’s friend Jonas works for a company in Nederland that makes batteries, the very supplier that is asking Mrs Janssens for more money. In December its managing director writes a letter to all staff, and Jonas shows it to Bram. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English opens once its questions are answered. Watch the figures and compare them with last year.',
    paragraphs: [
      {
        nl: 'Beste collega’s, het is december, en elk jaar in december schrijf ik u een brief over hoe het met ons bedrijf gaat. Het was een goed jaar, maar ook een moeilijk jaar. In deze brief leest u de cijfers, de plannen voor volgend jaar en wat er met uw loon gebeurt. Lees de brief goed, en kom met uw vragen naar de kantine op vrijdag 19 december om vier uur.',
        en: 'Dear colleagues, it is December, and every year in December I write you a letter about how our company is doing. It was a good year, but also a difficult year. In this letter you can read the figures, the plans for next year and what happens to your pay. Read the letter carefully, and bring your questions to the canteen on Friday 19 December at four o’clock.',
      },
      {
        nl: 'De cijfers. Onze omzet is dit jaar gegroeid van 42 miljoen naar 47 miljoen euro. Wij hebben meer batterijen gemaakt dan vorig jaar: 310.000, de meeste voor bedrijven die elektrische fietsen maken. Onze export naar België en Duitsland is met een vijfde gegroeid; onze grootste klant in België is een bedrijf in Leuven dat elektrische fietsen maakt. De winst is wel kleiner dan vorig jaar: 2,1 miljoen euro; vorig jaar was dat 2,8 miljoen. De reden is de inflatie. Alles wat wij kopen, is duurder dan vorig jaar, en wij hebben die prijsstijging niet helemaal aan onze klanten kunnen vragen.',
        en: 'The figures. Our turnover has grown this year from 42 million to 47 million euros. We made more batteries than last year: 310,000, most of them for companies that make electric bikes. Our exports to Belgium and Germany have grown by a fifth; our biggest customer in Belgium is a company in Leuven that makes electric bikes. The profit, however, is smaller than last year: 2.1 million euros; last year it was 2.8 million. The reason is inflation. Everything we buy is more expensive than last year, and we have not been able to pass that price rise on to our customers completely.',
      },
      {
        nl: 'De concurrentie. Bedrijven uit andere delen van de wereld vragen minder geld voor hun batterijen dan wij. Wij kunnen niet goedkoper zijn, maar wij kunnen beter zijn: onze batterijen gaan langer mee en er gebeuren minder ongelukken mee. Daarom komt er volgend jaar een grote investering: 4 miljoen euro voor een nieuwe fabriek naast de oude. Daar komen apparaten waarmee wij de batterijen sneller en beter kunnen maken. Een groep beleggers wil aandelen van ons bedrijf kopen om die investering te betalen. Wij praten met hen, maar de bedrijfsleiders willen dat het bedrijf van ons blijft.',
        en: 'The competition. Companies from other parts of the world ask less money for their batteries than we do. We cannot be cheaper, but we can be better: our batteries last longer and fewer accidents happen with them. That is why next year there will be a big investment: 4 million euros for a new factory next to the old one. There will be machines there with which we can make the batteries faster and better. A group of investors wants to buy shares in our company to pay for that investment. We are talking with them, but the managers want the company to stay ours.',
      },
      {
        nl: 'Werkgelegenheid. Eerst het goede: niemand verliest zijn baan. De nieuwe fabriek heeft volgend jaar twintig nieuwe arbeiders nodig, en wij zoeken ook twee ingenieurs. Als u iemand kent die bij ons wil werken, stuur hem of haar dan naar onze website. De nachtploeg blijft, maar overuren willen wij volgend jaar niet meer vragen: wie te veel werkt, werkt slecht, en dat kost het bedrijf meer geld dan het verdient.',
        en: 'Employment. First the good part: nobody loses their job. The new factory needs twenty new workers next year, and we are also looking for two engineers. If you know someone who wants to work with us, send him or her to our website. The night shift stays, but we no longer want to ask for overtime next year: whoever works too much works badly, and that costs the company more money than it earns.',
      },
      {
        nl: 'Uw loon. Omdat de inflatie hoog is, is het leven voor iedereen duurder dan vorig jaar. Daarom krijgt al het personeel op 1 januari een loonsverhoging van 4%. Wie langer dan tien jaar bij ons werkt, krijgt daarbij nog 300 euro in december. Het budget daarvoor is er, hoewel de winst kleiner is, want zonder u is er geen bedrijf.',
        en: 'Your pay. Because inflation is high, life is more expensive for everyone than last year. That is why all staff get a pay rise of 4% on 1 January. Whoever has worked with us for more than ten years gets another 300 euros in December on top. The budget for that is there, although the profit is smaller, because without you there is no company.',
      },
      {
        nl: 'Nog dit. In de krant leest u elke week over een crisis of een faillissement. Dat zijn wij niet. Wij hebben geen schulden, onze klanten betalen op tijd en onze batterijen zijn de beste van Europa. Dat is uw werk. Ik dank u daarvoor, en ik wens u en uw familie een mooie vakantie en een gelukkig nieuw jaar. Met vriendelijke groeten, de zaakvoerder.',
        en: 'One more thing. In the paper you read every week about a crisis or a bankruptcy. That is not us. We have no debts, our customers pay on time and our batteries are the best in Europe. That is your work. I thank you for it, and I wish you and your family a lovely holiday and a happy new year. Kind regards, the managing director.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wie schrijft deze brief, en aan wie?', choices: ['de zaakvoerder aan het personeel', 'een belegger aan de bedrijfsleider', 'de vakbond aan de arbeiders'], answer: 'de zaakvoerder aan het personeel' },
      { paragraph: 0, nl: 'Wanneer moet het personeel met zijn vragen naar de kantine komen?', answer: 'Op vrijdag 19 december om vier uur in de kantine.', accept: ['Op vrijdag 19 december.', 'Vrijdag 19 december om vier uur.', 'Op 19 december om vier uur.', 'Op vrijdag in de kantine.', 'Vrijdag om vier uur in de kantine.', 'Op 19 december.'] },
      { paragraph: 1, nl: 'De winst is groter dan vorig jaar.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Hoeveel is de omzet dit jaar?', answer: '47 miljoen euro.', accept: ['47 miljoen.', 'De omzet is 47 miljoen euro.', 'De omzet is gegroeid naar 47 miljoen euro.'] },
      { paragraph: 1, nl: 'Waarom is de winst kleiner?', answer: 'Omdat de inflatie hoog is: alles wat het bedrijf koopt, is duurder.', accept: ['Omdat de inflatie hoog is.', 'De inflatie.', 'Omdat alles wat zij kopen duurder is.', 'Omdat alles duurder is.', 'De reden is de inflatie.', 'Omdat alles duurder is en zij die prijsstijging niet aan de klanten kunnen vragen.'] },
      { paragraph: 2, nl: 'Hoe wil het bedrijf beter zijn dan de concurrentie?', answer: 'Met batterijen die langer mee gaan en waarmee minder ongelukken gebeuren.', accept: ['De batterijen gaan langer mee.', 'Met betere batterijen.', 'Zij maken betere batterijen, niet goedkopere.', 'Hun batterijen gaan langer mee en er gebeuren minder ongelukken mee.', 'De batterijen gaan langer mee en er gebeuren minder ongelukken mee.'] },
      { paragraph: 2, nl: 'Wat bedoelt de zaakvoerder met “het bedrijf van ons blijft”?', choices: ['De beleggers mogen het bedrijf niet kopen.', 'Het bedrijf blijft in Nederland.', 'Het personeel krijgt aandelen.'], answer: 'De beleggers mogen het bedrijf niet kopen.' },
      { paragraph: 3, nl: 'Hoeveel nieuwe arbeiders heeft de nieuwe fabriek nodig?', answer: 'Twintig nieuwe arbeiders.', accept: ['Twintig.', '20.', 'Twintig arbeiders.', 'De fabriek heeft twintig nieuwe arbeiders nodig.', '20 arbeiders.'] },
      { paragraph: 3, nl: 'Volgend jaar wil het bedrijf meer overuren.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 4, nl: 'Hoeveel loonsverhoging krijgt het personeel op 1 januari?', answer: 'Een loonsverhoging van 4%.', accept: ['4%.', 'Het personeel krijgt 4% meer.', 'Het personeel krijgt een loonsverhoging van 4%.'] },
      { paragraph: 4, nl: 'Wie krijgt in december nog 300 euro?', answer: 'Wie langer dan tien jaar bij het bedrijf werkt.', accept: ['De mensen die langer dan tien jaar bij het bedrijf werken.', 'Wie langer dan tien jaar bij ons werkt.', 'Het personeel dat langer dan tien jaar bij het bedrijf werkt.', 'Wie meer dan tien jaar bij het bedrijf werkt.', 'Iedereen die langer dan tien jaar bij het bedrijf werkt.'] },
      { paragraph: 5, nl: 'Wat wil de zaakvoerder met het laatste deel zeggen?', choices: ['Het gaat goed met het bedrijf, omdat het personeel goed werkt.', 'Het bedrijf is bijna failliet.', 'De krant schrijft over ons bedrijf.'], answer: 'Het gaat goed met het bedrijf, omdat het personeel goed werkt.' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet al het geld dat een bedrijf in een jaar van zijn klanten krijgt?', answer: 'de omzet', accept: ['omzet', 'een omzet'] },
        { nl: 'Hoe heet het geld dat een bedrijf na een jaar over heeft, als alle kosten betaald zijn?', answer: 'de winst', accept: ['winst', 'een winst'] },
        { nl: 'Hoe heet het bedrijf waarvan een ander bedrijf zijn batterijen of zijn stenen koopt?', answer: 'de leverancier', accept: ['leverancier', 'een leverancier'] },
        { nl: 'Hoe heet het als alles elk jaar duurder is?', answer: 'de inflatie', accept: ['inflatie', 'een inflatie'] },
        { nl: 'Hoe heet iemand die aandelen van een bedrijf koopt om geld te verdienen?', answer: 'de belegger', accept: ['belegger', 'een belegger'] },
        { nl: 'Hoe heet het als een bedrijf geen geld meer heeft en moet sluiten?', answer: 'het faillissement', accept: ['faillissement', 'een faillissement'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Bram werkt bij een bedrijf. Mevrouw Janssens is de zaakvoerder van dat bedrijf.', task: 'Zeg het in één zin, met waar', answer: 'Mevrouw Janssens is de zaakvoerder van het bedrijf waar Bram werkt.', accept: ['Mevrouw Janssens is de zaakvoerder van het bedrijf waar Bram werkt'] },
        { nl: 'Zij kopen een nieuw apparaat. Met dat apparaat kunnen zij sneller fietsen maken.', task: 'Zeg het in één zin, met waarmee', answer: 'Zij kopen een nieuw apparaat waarmee zij sneller fietsen kunnen maken.', accept: ['Ze kopen een nieuw apparaat waarmee ze sneller fietsen kunnen maken.', 'Zij kopen een nieuw apparaat waarmee zij sneller fietsen maken.'] },
        { nl: 'Er is genoeg budget. Alles is nodig.', task: 'Zeg het in één zin, met alles wat', answer: 'Er is genoeg budget voor alles wat nodig is.', accept: ['Er is genoeg budget voor alles wat nodig is'] },
        { nl: 'De omzet is groot. Vorig jaar was de omzet minder groot.', task: 'Zeg het in één zin, met groter dan', answer: 'De omzet is groter dan vorig jaar.', accept: ['De omzet is groter dan vorig jaar'] },
        { nl: 'De concurrentie in België is groot. Daarom is er veel export.', task: 'Zeg het in één zin, met want', answer: 'Er is veel export, want de concurrentie in België is groot.', accept: ['Er is veel export want de concurrentie in België is groot.'] },
        { nl: 'De omzet groeit dit jaar.', task: 'Zeg het in de verleden tijd, met is', answer: 'De omzet is dit jaar gegroeid.', accept: ['Dit jaar is de omzet gegroeid.'] },
      ],
    },
  ],
};

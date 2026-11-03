// Lesson 109 · B1 · b1-dieren — Dieren van de wereld
// Reading part: the visitor information page of the zoo in Antwerpen (Flemish setting), read before Noor's school trip.
export default {
  reading: {
    type: 'reading', title: 'Welkom in de dierentuin',
    instruction: 'Noor’s class is going to the zoo in Antwerpen, and Lotte reads the zoo’s information page with her. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English opens once its questions are answered. Watch the times, prices and rules.',
    paragraphs: [
      {
        nl: 'Welkom! De dierentuin van Antwerpen ligt naast het station, midden in de stad. Hij is meer dan 150 jaar oud en is een van de oudste dierentuinen van de wereld. Hier wonen meer dan 5.000 dieren: olifanten, leeuwen, apen, tijgers, giraffen, krokodillen, slangen en honderden vogels. Hier leest u wat u moet weten voor uw bezoek.',
        en: 'Welcome! The zoo of Antwerpen lies next to the station, in the middle of the city. It is more than 150 years old and is one of the oldest zoos in the world. More than 5,000 animals live here: elephants, lions, monkeys, tigers, giraffes, crocodiles, snakes and hundreds of birds. Here you can read what you need to know for your visit.',
      },
      {
        nl: 'Wanneer zijn wij open? De dierentuin is elke dag open, ook op zondag en in de vakantie. In de zomer zijn wij open van tien uur tot zes uur, in de winter van tien uur tot half vijf. Een ticket kost 29 euro. Kinderen van drie tot zeventien jaar betalen 24 euro, en kinderen onder de drie jaar betalen niets. Wie zijn ticket op onze website koopt, betaalt drie euro minder en hoeft niet aan de kassa te wachten.',
        en: 'When are we open? The zoo is open every day, also on Sunday and in the holidays. In summer we are open from ten until six, in winter from ten until half past four. A ticket costs 29 euros. Children from three to seventeen pay 24 euros, and children under three pay nothing. Whoever buys their ticket on our website pays three euros less and does not have to wait at the till.',
      },
      {
        nl: 'De dieren. Onze olifanten wonen in een groot park met een vijver, waar zij elke dag om elf uur een bad nemen. De leeuwen en de tijgers slapen veel: u ziet hen het best vroeg in de ochtend of laat in de middag. In het grote huis voor de vogels vliegen honderden vogels vrij rond uw hoofd. Daar wonen ook een uil en twee zwanen. De slangen en de spinnen leven in een warm, donker huis. Dat huis is niet voor iedereen: wie bang is voor spinnen, kiest beter een ander pad. Bij de krokodillen is het water altijd dertig graden warm.',
        en: 'The animals. Our elephants live in a big park with a pond, where they take a bath every day at eleven. The lions and the tigers sleep a lot: you see them best early in the morning or late in the afternoon. In the big bird house hundreds of birds fly freely around your head. An owl and two swans live there too. The snakes and the spiders live in a warm, dark house. That house is not for everyone: anyone who is afraid of spiders had better choose another path. At the crocodiles the water is always thirty degrees warm.',
      },
      {
        nl: 'Wat mag niet? De dieren krijgen hun eten van onze dierenartsen, niet van u. Geef de dieren dus nooit brood of fruit: dat is slecht voor hen. Loop langzaam en praat niet te hard, want de dieren zijn snel bang. Honden mogen niet mee in de dierentuin. Blijft u alstublieft op de paden, en ga nooit over het hek.',
        en: 'What is not allowed? The animals get their food from our vets, not from you. So never give the animals bread or fruit: it is bad for them. Walk slowly and do not talk too loudly, because the animals are easily frightened. Dogs are not allowed into the zoo. Please stay on the paths, and never climb over the fence.',
      },
      {
        nl: 'Voor scholen. Elk jaar bezoeken honderden scholen onze dierentuin. Een groep betaalt tien euro per leerling, en de leerkrachten betalen niets. Wij hebben lessen voor kinderen van vier tot twaalf jaar: over de dieren van de zee, over de vogels en over het bos. Een les is een uur lang, en een leraar van de dierentuin vertelt alles over de dieren. Wilt u met uw leerlingen komen? Dan moet u twee weken voor uw bezoek reserveren op onze website.',
        en: 'For schools. Every year hundreds of schools visit our zoo. A group pays ten euros per pupil, and the teachers pay nothing. We have lessons for children from four to twelve: about the animals of the sea, about the birds and about the forest. A lesson lasts an hour, and a teacher from the zoo tells everything about the animals. Do you want to come with your pupils? Then you must book on our website two weeks before your visit.',
      },
      {
        nl: 'Eten en drinken. In het midden van de dierentuin is een restaurant met een groot terras. Daar kunt u soep, boterhammen en salades kopen. U mag ook uw eigen eten meenemen: bij de olifanten en bij de vogels staan tafels voor een picknick. In de zomer kunt u bij de ingang ijs kopen.',
        en: 'Food and drink. In the middle of the zoo there is a restaurant with a big terrace. There you can buy soup, sandwiches and salads. You may also bring your own food: at the elephants and at the birds there are tables for a picnic. In summer you can buy ice cream at the entrance.',
      },
      {
        nl: 'Hoe komt u hier? U komt makkelijk met de trein: het station ligt op twee minuten van de ingang. Komt u met de auto? In de stad zijn er weinig garages, en zij zijn duur. Neem liever de trein of de bus. In de dierentuin zijn er overal toiletten en banken om te rusten. Hebt u een vraag? Bel ons op 03 12 34 56 of stuur een mail. Wij zien u graag!',
        en: 'How do you get here? You come easily by train: the station is two minutes from the entrance. Are you coming by car? In the city there are few garages, and they are expensive. Better take the train or the bus. In the zoo there are toilets everywhere and benches to rest on. Do you have a question? Call us on 03 12 34 56 or send an e-mail. We look forward to seeing you!',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van een school', 'de website van een dierentuin', 'een stuk in de krant'], answer: 'de website van een dierentuin' },
      { paragraph: 0, nl: 'Waar ligt de dierentuin?', answer: 'Naast het station, midden in de stad.', accept: ['Naast het station.', 'Midden in de stad.', 'De dierentuin ligt naast het station.', 'Hij ligt naast het station, midden in de stad.', 'In Antwerpen, naast het station.', 'Naast het station in Antwerpen.'] },
      { paragraph: 1, nl: 'De dierentuin is op zondag gesloten.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Hoeveel betaalt een kind van tien jaar?', answer: '24 euro.', accept: ['Een kind van tien jaar betaalt 24 euro.', 'Het betaalt 24 euro.', 'Vierentwintig euro.', '24 euro', 'Een kind betaalt 24 euro.'] },
      { paragraph: 1, nl: 'Waarom koop je je ticket beter op de website?', answer: 'Omdat je dan drie euro minder betaalt en niet aan de kassa hoeft te wachten.', accept: ['Je betaalt drie euro minder.', 'Omdat je drie euro minder betaalt.', 'Dan betaal je drie euro minder.', 'Omdat het drie euro goedkoper is.', 'Je hoeft dan niet aan de kassa te wachten.', 'Omdat je dan niet aan de kassa hoeft te wachten.', 'Het is goedkoper en je hoeft niet te wachten.', 'Je betaalt minder en je hoeft niet te wachten.'] },
      { paragraph: 2, nl: 'Wanneer zie je de leeuwen en de tijgers het best?', answer: 'Vroeg in de ochtend of laat in de middag.', accept: ['Vroeg in de ochtend.', 'Laat in de middag.', 'Je ziet hen het best vroeg in de ochtend of laat in de middag.', 'In de ochtend of in de middag.', '’s Ochtends vroeg of ’s middags laat.'] },
      { paragraph: 2, nl: 'Wat bedoelt de dierentuin met “kiest beter een ander pad”?', choices: ['Die mensen gaan beter niet in dat huis.', 'Het pad naar dat huis is kapot.', 'Dat huis is altijd gesloten.'], answer: 'Die mensen gaan beter niet in dat huis.' },
      { paragraph: 3, nl: 'Wie geeft de dieren eten?', answer: 'De dierenartsen van de dierentuin.', accept: ['De dierenartsen.', 'Onze dierenartsen.', 'De dieren krijgen hun eten van de dierenartsen.', 'De dierenartsen geven de dieren eten.', 'Zij krijgen eten van de dierenartsen.'] },
      { paragraph: 3, nl: 'Een hond mag mee als hij klein is.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 4, nl: 'Hoe lang is een les voor een groep kinderen?', answer: 'Een uur.', accept: ['Een les is een uur lang.', 'Eén uur.', 'Een uur lang.', 'De les is een uur lang.', '1 uur.'] },
      { paragraph: 4, nl: 'Wat moet een leerkracht doen voor een bezoek met de leerlingen?', answer: 'Twee weken voor het bezoek reserveren op de website.', accept: ['Reserveren op de website.', 'Reserveren.', 'Hij moet twee weken voor het bezoek reserveren.', 'Zij moet twee weken voor het bezoek reserveren op de website.', 'Twee weken voor het bezoek reserveren.', 'Op de website reserveren, twee weken voor het bezoek.'] },
      { paragraph: 5, nl: 'Je mag je eigen eten meenemen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
      { paragraph: 6, nl: 'Hoe kom je het best naar de dierentuin, en waarom?', answer: 'Met de trein, want het station ligt op twee minuten van de ingang.', accept: ['Met de trein.', 'Met de trein of de bus.', 'Met de trein, omdat het station op twee minuten van de ingang ligt.', 'Met de trein, want het station is dichtbij.', 'Met de trein, omdat het station dichtbij is.', 'Met de trein, want garages in de stad zijn duur.', 'Je neemt de trein, want het station ligt naast de dierentuin.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het grootste dier van de wereld? Het zwemt in de zee.', answer: 'de walvis', accept: ['walvis', 'een walvis'] },
        { nl: 'Hoe heet de vogel die de hele dag slaapt en ’s nachts vliegt?', answer: 'de uil', accept: ['uil', 'een uil'] },
        { nl: 'Hoe heet het kleine dier met acht poten?', answer: 'de spin', accept: ['spin', 'een spin'] },
        { nl: 'Hoe heet het huis dat een vogel in een boom maakt?', answer: 'het nest', accept: ['nest', 'een nest'] },
        { nl: 'Een vogel heeft er twee. Hij vliegt ermee.', answer: 'de vleugel', accept: ['vleugel', 'een vleugel', 'de vleugels', 'vleugels'] },
        { nl: 'Hoe heet het grote witte dier dat in de vijver van het park zwemt? Lotte vindt het zo mooi.', answer: 'de zwaan', accept: ['zwaan', 'een zwaan'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'De walvis is groot. De olifant is minder groot.', task: 'Zeg het in één zin, met groter', answer: 'De walvis is groter dan de olifant.', accept: ['Een walvis is groter dan een olifant.', 'De walvis is groter dan een olifant.'] },
        { nl: 'Geen dier is zo groot als de walvis.', task: 'Zeg het anders, met het grootste', answer: 'De walvis is het grootste dier.', accept: ['De walvis is het grootste dier van de wereld.', 'De walvis is het grootste dier van allemaal.'] },
        { nl: 'Noor ziet een tijger. De tijger loopt in het hoge gras.', task: 'Zeg het in één zin, met die', answer: 'Noor ziet een tijger die in het hoge gras loopt.', accept: ['Noor ziet een tijger, die in het hoge gras loopt.'] },
        { nl: 'Ik ben geen vogel. Ik kan niet vliegen.', task: 'Zeg het anders: Als ik … was, zou …', answer: 'Als ik een vogel was, zou ik kunnen vliegen.', accept: ['Als ik een vogel was, kon ik vliegen.', 'Als ik een vogel was, zou ik vliegen.'] },
        { nl: 'Noor heeft geen vleugels. Zij wil ze graag hebben.', task: 'Zeg het anders: Had … maar …', answer: 'Had zij maar vleugels!', accept: ['Had ze maar vleugels!', 'Had Noor maar vleugels!', 'Had ik maar vleugels!'] },
        { nl: 'In het bos woont een hert, een egel en een wolf.', task: 'Zeg het in het meervoud: In het bos wonen …', answer: 'In het bos wonen herten, egels en wolven.', accept: ['In het bos wonen herten, egels en wolven'] },
      ],
    },
  ],
};

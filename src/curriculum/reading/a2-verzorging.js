// Lesson 68 · A2 · a2-verzorging — Bram scheert zich
// Reading part: a leaflet from a shop in Leuven and the messages Bram and Lotte exchange in the shop. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Goedkoop in de winkel',
    instruction: 'Exam style, A2: the toothpaste has run out, so Bram goes to a shop in Leuven that has sent its leaflet to every house in the street; in the shop he texts Lotte. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the prices. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Nu goedkoop in onze winkel in Leuven! Veel voor de badkamer: tandpasta, nu 1,50 euro. Een tandenborstel: twee voor de prijs van één. Deodorant: 2,95 euro. Een nieuw scheermes: 9,95 euro. Een washandje en een badjas: samen 25 euro. Een kam en een borstel: 6 euro.', en: 'Now cheap in our shop in Leuven! Lots for the bathroom: toothpaste, now 1.50 euros. A toothbrush: two for the price of one. Deodorant: 2.95 euros. A new razor: 9.95 euros. A washcloth and a bathrobe: 25 euros together. A comb and a brush: 6 euros.' },
      { nl: 'Ook voor de huid: zeep en parfum. De zeep is goed voor de winter, als de huid droog is. Het parfum kost nu 30 euro, niet 40 euro.', en: 'Also for the skin: soap and perfume. The soap is good for winter, when the skin is dry. The perfume now costs 30 euros, not 40 euros.' },
      { nl: 'De winkel is elke dag open van negen uur in de ochtend en sluit om zes uur in de avond. Op zondag zijn wij gesloten. Vraag in de winkel naar onze kaart: met de kaart betaal je minder.', en: 'The shop is open every day from nine in the morning and closes at six in the evening. On Sunday we are closed. Ask in the shop for our card: with the card you pay less.' },
      { nl: 'Bram: Lotte, ik sta in de winkel. De tandpasta is op. Wat heb jij nodig? Lotte: Een nieuwe borstel en deodorant. En een nieuwe badjas voor je: jouw badjas is oud! Bram: Goed. Ik koop ook een scheermes. Mijn oude scheermes is niet goed meer. Lotte: Goed. Koop geen parfum, dat is te duur. Dag!', en: 'Bram: Lotte, I am in the shop. The toothpaste has run out. What do you need? Lotte: A new brush and deodorant. And a new bathrobe for you: your bathrobe is old! Bram: Fine. I am also buying a razor. My old razor is no good any more. Lotte: Good. Don’t buy perfume, that is too expensive. Bye!' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een bericht van een winkel', 'een brief van de dokter', 'een recept'], answer: 'een bericht van een winkel' },
      { paragraph: 0, nl: 'Hoeveel kost de tandpasta nu?', answer: '1,50 euro.', accept: ['De tandpasta kost nu 1,50 euro.', '1,50 euro', 'De tandpasta kost 1,50 euro.', 'Nu 1,50 euro.'] },
      { paragraph: 0, nl: 'Een tandenborstel kost 6 euro.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wat is goed voor de huid in de winter?', answer: 'De zeep.', accept: ['Zeep.', 'De zeep is goed voor de winter.', 'De zeep is goed voor de huid in de winter.', 'De zeep is goed voor de winter, als de huid droog is.'] },
      { paragraph: 1, nl: 'Hoeveel kost het parfum nu?', answer: '30 euro.', accept: ['Het parfum kost nu 30 euro.', 'Dertig euro.', '30 euro', 'Het parfum kost 30 euro.', 'Nu 30 euro.'] },
      { paragraph: 2, nl: 'De winkel is op zondag open.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoe laat sluit de winkel?', answer: 'Om zes uur in de avond.', accept: ['Om zes uur.', 'De winkel sluit om zes uur.', 'Zes uur.', 'Om 6 uur.', 'De winkel sluit om zes uur in de avond.', 'Om zes uur ’s avonds.'] },
      { paragraph: 3, nl: 'Wat mag Bram niet kopen?', choices: ['parfum', 'deodorant', 'een borstel'], answer: 'parfum' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the leaflet and about Bram’s morning in the bathroom with a full Dutch sentence.',
      items: [
        { nl: 'Waar wast Bram zijn gezicht?', answer: 'Bram wast zijn gezicht aan de wastafel.', accept: ['Aan de wastafel.', 'Hij wast zijn gezicht aan de wastafel.', 'Aan de wastafel, met een washandje.', 'Hij wast zijn gezicht met een washandje aan de wastafel.'] },
        { nl: 'Is de tandpasta van Bram op?', answer: 'Ja, de tandpasta is op.', accept: ['Ja.', 'Ja, zij is op.', 'Ja, de tandpasta van Bram is op.', 'Ja, Lotte geeft Bram haar tandpasta.'] },
        { nl: 'Wat gebruikt Lotte voor haar haar?', answer: 'Zij gebruikt een borstel en een kam.', accept: ['Een borstel en een kam.', 'Een kam en een borstel.', 'Lotte gebruikt een borstel en een kam.', 'Zij gebruikt een kam en een borstel.'] },
        { nl: 'Hoeveel kost een scheermes in de winkel?', answer: 'Een scheermes kost 9,95 euro.', accept: ['9,95 euro.', 'Het kost 9,95 euro.', 'Een nieuw scheermes kost 9,95 euro.', '9,95 euro'] },
        { nl: 'Wat koopt Bram in de winkel voor Lotte?', answer: 'Hij koopt een nieuwe borstel en deodorant.', accept: ['Een nieuwe borstel en deodorant.', 'Een borstel en deodorant.', 'Bram koopt een nieuwe borstel en deodorant.', 'Hij koopt een borstel en deodorant voor Lotte.', 'Deodorant en een nieuwe borstel.'] },
        { nl: 'Hoe laat kleedt Bram zich aan?', answer: 'Bram kleedt zich om half acht aan.', accept: ['Om half acht.', 'Hij kleedt zich om half acht aan.', 'Half acht.', 'Om half acht kleedt hij zich aan.', 'Om half acht kleedt Bram zich aan.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vraag (make it a question), geen (make it negative), gisteren (say it in the perfect tense, starting with gisteren), wij (change the subject to wij), meervoud (make the subject plural), bevel (make it a command, without a subject), om zeven uur (start the sentence with the time, verb second).',
      items: [
        { nl: 'Bram scheert zich.', task: 'gisteren', answer: 'Gisteren heeft Bram zich geschoren.', accept: ['Bram heeft zich gisteren geschoren.'] },
        { nl: 'Ik was mijn gezicht.', task: 'wij', answer: 'Wij wassen ons gezicht.' },
        { nl: 'De tandenborstel is blauw.', task: 'meervoud', answer: 'De tandenborstels zijn blauw.' },
        { nl: 'Je poetst je tanden.', task: 'bevel', answer: 'Poets je tanden.', accept: ['Poets je tanden!'] },
        { nl: 'Bram kleedt zich aan.', task: 'vraag', answer: 'Kleedt Bram zich aan?' },
        { nl: 'Lotte heeft pijn in haar nek.', task: 'geen', answer: 'Lotte heeft geen pijn in haar nek.' },
        { nl: 'Bram staat op.', task: 'om zeven uur', answer: 'Om zeven uur staat Bram op.' },
      ],
    },
  ],
};

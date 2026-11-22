// Lesson 92 · B1 · om-te — Naar de markt om groenten te kopen
// Reading part: the city's information page about the Saturday market in Leuven. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'De markt op zaterdag',
    instruction: 'Before Bram and Lotte go shopping, Lotte looks up the Saturday market on the website of the city of Leuven. Read the page one part at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each part’s English and glosses open once its questions are answered. Watch every om … te, every hoeven with te, and welk, deze and zonder.',
    paragraphs: [
      {
        nl: 'Elke zaterdag is er markt op het grote plein in het midden van Leuven, van acht uur ’s ochtends tot één uur ’s middags. Er staan meer dan zestig kramen met verse groenten, fruit, vis, kaas, brood en bloemen. Veel mensen komen naar de markt om hun boodschappen voor de hele week te doen. Andere mensen komen om een koffie te drinken en met de buren te praten. Op deze website van de stad lees je wat je moet weten voordat je komt.',
        en: 'Every Saturday there is a market on the big square in the middle of Leuven, from eight in the morning until one in the afternoon. There are more than sixty stalls with fresh vegetables, fruit, fish, cheese, bread and flowers. Many people come to the market to do their shopping for the whole week. Other people come to drink a coffee and talk with the neighbours. On this website of the city you can read what you need to know before you come.',
      },
      {
        nl: 'Hoe kom je naar de markt? Kom te voet, met de fiets of met de bus. Op zaterdag mogen er tot twee uur geen auto’s rijden in de straten bij het plein. Kom je van ver? Dan hoef je niet zonder auto te komen: zet je auto bij het station en wandel daarna tien minuten naar het plein. Je fiets zet je naast de bibliotheek. Daar hoef je niet voor te betalen. De bus stopt voor het stadhuis.',
        en: 'How do you get to the market? Come on foot, by bike or by bus. On Saturday no cars may drive in the streets by the square until two o’clock. Are you coming from far away? Then you do not have to come without a car: put your car at the station and then walk ten minutes to the square. You put your bike next to the library. You do not have to pay for that. The bus stops in front of the town hall.',
      },
      {
        nl: 'Welk kraam staat waar? De kramen met groenten en fruit staan in het midden van het plein. De vis vind je aan de kant van de bibliotheek, de bloemen voor het stadhuis. Weet je niet welk kraam je zoekt? Bij de ingang van het plein hangt een groot papier waar alle kramen op staan. Veel verkopers zijn boeren die dichtbij Leuven wonen. Deze boeren brengen hun groenten ’s ochtends vroeg naar de stad, en daarom zijn ze heel vers. Vraag maar uit welk land het fruit komt: de verkoper moet dat weten.',
        en: 'Which stall is where? The stalls with vegetables and fruit are in the middle of the square. You will find the fish on the library side, the flowers in front of the town hall. Do you not know which stall you are looking for? At the entrance to the square hangs a big sheet of paper with all the stalls on it. Many stallholders are farmers who live close to Leuven. These farmers bring their vegetables to the city early in the morning, and that is why they are very fresh. Feel free to ask which country the fruit comes from: the seller has to know that.',
      },
      {
        nl: 'Hoe betaal je? Bij de meeste kramen kan je met de kaart betalen, maar niet bij alle. Neem dus ook wat geld mee. Elke verkoper moet bij zijn groenten en zijn fruit schrijven hoeveel een kilo of een stuk kost. Staat er geen prijs bij de prei of bij de tomaten? Vraag dan hoeveel ze kosten voordat je koopt. Na twaalf uur zijn veel groenten goedkoper, omdat de verkopers niet met volle dozen naar huis willen gaan.',
        en: 'How do you pay? At most stalls you can pay by card, but not at all of them. So take some money along too. Every seller has to write next to his vegetables and his fruit how much a kilo or a piece costs. Is there no price by the leeks or by the tomatoes? Then ask how much they cost before you buy. After twelve o’clock many vegetables are cheaper, because the sellers do not want to go home with full boxes.',
      },
      {
        nl: 'Goed om te weten. Neem een tas mee om je boodschappen te dragen: de verkopers mogen geen zakken meer geven. Je hond mag mee naar de markt. Wil je een stukje kaas of fruit proeven? Dat mag, maar vraag het eerst aan de verkoper. Hij snijdt dan een stukje voor je. Loop voorzichtig als het regent. De stenen op het plein zijn dan nat, en elk jaar vallen er mensen. Deze winter is er een oude man gevallen, en hij heeft twee weken in het ziekenhuis gelegen.',
        en: 'Good to know. Bring a bag to carry your shopping: the sellers are no longer allowed to give bags. Your dog may come along to the market. Would you like to taste a piece of cheese or fruit? You may, but ask the seller first. He will then cut a piece for you. Walk carefully when it rains. The stones on the square are wet then, and every year people fall. This winter an old man fell, and he was in hospital for two weeks.',
      },
      {
        nl: 'Wil je ook op de markt verkopen? Om een kraam te krijgen, heb je een toelating van de stad nodig. Die krijg je op het stadhuis. Je hoeft geen afspraak te maken, maar neem je identiteitskaart mee. Een kraam kost 15 euro voor één zaterdag. Zonder toelating mag je niet verkopen, ook niet als je maar drie oude boeken hebt.',
        en: 'Do you want to sell at the market too? To get a stall, you need a permit from the city. You get it at the town hall. You do not have to make an appointment, but bring your identity card. A stall costs 15 euros for one Saturday. Without a permit you may not sell, not even if you only have three old books.',
      },
      {
        nl: 'Heb je nog een vraag? Bel het stadhuis, van maandag tot vrijdag tussen negen en vier uur, of stuur een mail. Op zaterdag is het kleine kantoor van de stad naast de bibliotheek open tot één uur. Je hoeft dus niet tot maandag te wachten. Tot zaterdag!',
        en: 'Do you still have a question? Ring the town hall, from Monday to Friday between nine and four, or send an e-mail. On Saturday the city’s small office next to the library is open until one o’clock. So you do not have to wait until Monday. See you on Saturday!',
      },
    ],
    glossary: [
      { nl: 'verkopen', en: 'to sell (verkopen; de verkoper is the one who sells)' },
      { nl: 'toelating', en: 'permit, permission (de toelating)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een website van de stad', 'een brief van een verkoper', 'een recept voor soep'], answer: 'een website van de stad' },
      { paragraph: 0, nl: 'Tot hoe laat is er op zaterdag markt?', answer: 'Tot één uur ’s middags.', accept: ['Tot één uur.', 'Tot 1 uur.', 'Tot 1 uur ’s middags.', 'Er is markt tot één uur.', 'Er is markt tot één uur ’s middags.', 'Er is tot één uur markt.', 'Op zaterdag is er markt tot één uur.', 'Op zaterdag is er tot één uur markt.'] },
      { paragraph: 1, nl: 'Je moet betalen om je fiets naast de bibliotheek te zetten.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Waar zet je je auto als je van ver komt?', answer: 'Bij het station.', accept: ['Je zet je auto bij het station.', 'Ik zet mijn auto bij het station.', 'Je auto zet je bij het station.', 'Dan zet je je auto bij het station.', 'Aan het station.', 'Het station.'] },
      { paragraph: 2, nl: 'Waar vind je de vis?', answer: 'Aan de kant van de bibliotheek.', accept: ['De vis vind je aan de kant van de bibliotheek.', 'Je vindt de vis aan de kant van de bibliotheek.', 'Die vind je aan de kant van de bibliotheek.', 'Bij de bibliotheek.', 'Naast de bibliotheek.', 'Aan de kant van de bibliotheek vind je de vis.'] },
      { paragraph: 2, nl: 'Waarom zijn de groenten van de boeren heel vers?', answer: 'Omdat de boeren ze ’s ochtends vroeg naar de stad brengen.', accept: ['Omdat de boeren hun groenten ’s ochtends vroeg naar de stad brengen.', 'De boeren brengen ze ’s ochtends vroeg naar de stad.', 'De boeren brengen hun groenten ’s ochtends vroeg naar de stad.', 'Omdat de boeren ze ’s ochtends naar de stad brengen.', 'Omdat de boeren ze vroeg naar de stad brengen.', 'Want de boeren brengen ze ’s ochtends vroeg naar de stad.', 'Omdat de boeren dichtbij Leuven wonen.', 'Omdat de boeren dichtbij wonen.', 'Omdat zij ze ’s ochtends vroeg naar de stad brengen.'] },
      { paragraph: 3, nl: '“Neem dus ook wat geld mee.” Wat is “wat” hier?', choices: ['een beetje', 'heel veel', 'welk'], answer: 'een beetje' },
      { paragraph: 3, nl: 'Waarom zijn veel groenten na twaalf uur goedkoper?', answer: 'Omdat de verkopers niet met volle dozen naar huis willen gaan.', accept: ['De verkopers willen niet met volle dozen naar huis gaan.', 'Omdat de verkopers niet met volle dozen naar huis willen.', 'De verkopers willen niet met volle dozen naar huis.', 'Want de verkopers willen niet met volle dozen naar huis gaan.', 'Omdat zij niet met volle dozen naar huis willen gaan.', 'Omdat de verkopers niet met volle dozen naar huis gaan willen.', 'Omdat de verkopers geen volle dozen willen meenemen.'] },
      { paragraph: 4, nl: 'Wat neem je mee om je boodschappen te dragen?', answer: 'Een tas.', accept: ['Je neemt een tas mee.', 'Ik neem een tas mee.', 'Je neemt een tas mee om je boodschappen te dragen.', 'Ik neem een tas mee om mijn boodschappen te dragen.', 'De tas.', 'Mijn tas.'] },
      { paragraph: 4, nl: 'De oude man die gevallen is, woont in Leuven.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 5, nl: 'Wat neem je mee naar het stadhuis?', answer: 'Mijn identiteitskaart.', accept: ['Je identiteitskaart.', 'Ik neem mijn identiteitskaart mee.', 'Je neemt je identiteitskaart mee.', 'De identiteitskaart.', 'Een identiteitskaart.', 'Ik neem mijn identiteitskaart mee naar het stadhuis.', 'Je neemt je identiteitskaart mee naar het stadhuis.'] },
      { paragraph: 6, nl: 'Het is zaterdag, elf uur, en je hebt een vraag. Wat doe je?', choices: ['Je gaat naar het kleine kantoor.', 'Je belt het stadhuis.', 'Je wacht tot maandag.'], answer: 'Je gaat naar het kleine kantoor.' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de man die op de markt achter zijn groenten of zijn vis staat en geld van de klanten krijgt?', answer: 'de verkoper', accept: ['verkoper', 'een verkoper'] },
        { nl: 'Hoe heet de lange tafel op de markt waar de groenten of de bloemen op liggen?', answer: 'het kraam', accept: ['kraam', 'een kraam', 'de kraam'] },
        { nl: 'Appels, aardbeien en druiven: wat is dat allemaal?', answer: 'het fruit', accept: ['fruit'] },
        { nl: 'Uien, wortels, tomaten en aardappelen: wat is dat allemaal?', answer: 'de groenten', accept: ['groenten', 'de groente', 'groente', 'de groentes', 'groentes'] },
        { nl: 'Hoe heet de lange groente die wit en groen is en die Bram in de soep van zijn moeder doet?', answer: 'de prei', accept: ['prei', 'een prei'] },
        { nl: 'Duizend gram is één …', answer: 'de kilo', accept: ['kilo', 'een kilo'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Bram neemt een groot mes. Hij wil de prei snijden.', task: 'Zeg het in één zin, met om … te', answer: 'Bram neemt een groot mes om de prei te snijden.' },
        { nl: 'Het is niet nodig dat je een afspraak maakt.', task: 'Zeg het anders, met hoeft', answer: 'Je hoeft geen afspraak te maken.' },
        { nl: 'Max eet het stukje kaas. Hij proeft het niet.', task: 'Zeg het in één zin, met zonder … te', answer: 'Max eet het stukje kaas zonder het te proeven.', accept: ['Max eet het stukje kaas zonder te proeven.', 'Zonder het te proeven eet Max het stukje kaas.'] },
        { nl: 'De tomaten hier komen uit Spanje.', task: 'Zeg het anders, met deze', answer: 'Deze tomaten komen uit Spanje.', accept: ['Deze tomaten hier komen uit Spanje.'] },
        { nl: 'Welk kraam zoekt Lotte? Bram weet het niet.', task: 'Zeg het in één zin: Bram weet niet …', answer: 'Bram weet niet welk kraam Lotte zoekt.' },
        { nl: 'De verkoper hoeft de vis niet te snijden.', task: 'Zeg het in de verleden tijd', answer: 'De verkoper hoefde de vis niet te snijden.', accept: ['De verkoper heeft de vis niet hoeven te snijden.', 'De verkoper heeft de vis niet hoeven snijden.'] },
      ],
    },
  ],
};

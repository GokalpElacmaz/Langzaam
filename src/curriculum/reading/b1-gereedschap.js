// Lesson 120 · B1 · b1-gereedschap — Een gat in de muur
// Reading part: the leaflet of a tool-hire shop in Nederland (Dutch setting), which Jonas gives Bram after the day of drilling and painting.
export default {
  reading: {
    type: 'reading', title: 'Gereedschap huren',
    instruction: 'Jonas, Bram’s friend, lives in Nederland and painted his flat last month with hired tools. He gives Bram the leaflet of the hire shop. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English opens once its questions are answered. Watch the prices, the deposit and the safety rules.',
    paragraphs: [
      {
        nl: 'Gereedschap huren: goedkoop, makkelijk en dichtbij. Hebt u een boor nodig voor één gat in de muur? Een ladder voor het dak? Een zaag voor de oude boom in de tuin? Koop ze niet: huur ze bij ons. Gereedschap dat u maar één keer per jaar gebruikt, hoeft u niet te kopen. Bij ons huurt u alles wat u nodig hebt, per dag of per weekend, en u brengt het terug als u klaar bent. Onze winkel ligt naast het station, en wij zijn open van maandag tot zaterdag, van acht tot zes uur.',
        en: 'Tool hire: cheap, easy and nearby. Do you need a drill for one hole in the wall? A ladder for the roof? A saw for the old tree in the garden? Do not buy them: hire them from us. Tools you use only once a year you do not need to buy. From us you hire everything you need, per day or per weekend, and you bring it back when you are done. Our shop is next to the station, and we are open Monday to Saturday, from eight to six.',
      },
      {
        nl: 'Wat kunt u huren? Een boor: 12 euro per dag, 20 euro per weekend. Een grote ladder, tot aan het dak: 15 euro per dag. Een zaag voor bomen en planken: 18 euro per dag, met een helm en een bril erbij. Een apparaat om oude verf van de vloer te halen: 35 euro per dag. Een kleine kraan voor zware stenen: 90 euro per dag. Huurt u iets voor een hele week? Dan betaalt u maar vijf dagen. Hamers, tangen, schroevendraaiers en meetlinten huren wij niet: die kunt u bij ons kopen, en ze zijn goedkoop.',
        en: 'What can you hire? A drill: 12 euros a day, 20 euros a weekend. A big ladder, up to the roof: 15 euros a day. A saw for trees and planks: 18 euros a day, with a helmet and goggles included. A machine for taking old paint off the floor: 35 euros a day. A small crane for heavy stones: 90 euros a day. Are you hiring something for a whole week? Then you pay only five days. Hammers, pliers, screwdrivers and tape measures we do not hire out: you can buy those from us, and they are cheap.',
      },
      {
        nl: 'Hoe werkt het? Kom naar de winkel met uw identiteitskaart, of reserveer op onze website en haal het gereedschap af. U betaalt bij ons een waarborg: 50 euro voor klein gereedschap, 200 euro voor een kraan. Die krijgt u terug als u het gereedschap op tijd en zonder schade terug brengt. Brengt u het een dag te laat terug? Dan betaalt u die dag twee keer. Is het gereedschap kapot omdat u er slecht mee gewerkt hebt? Dan repareren wij het, en dat betaalt u met de waarborg.',
        en: 'How does it work? Come to the shop with your identity card, or book on our website and collect the tools. You pay us a deposit: 50 euros for small tools, 200 euros for a crane. You get it back when you bring the tools back on time and without damage. Do you bring it back a day late? Then you pay that day twice. Are the tools broken because you worked badly with them? Then we repair them, and you pay for that with the deposit.',
      },
      {
        nl: 'Werk zonder ongelukken. Al ons gereedschap wordt na elke klant door ons schoongemaakt en gerepareerd als dat nodig is. Toch gebeuren er elk jaar ongelukken, bijna altijd omdat mensen te snel werken. Lees daarom altijd de uitleg die bij het gereedschap zit. Draag een helm op een ladder en een bril als u boort of met de zaag werkt. Werk met een zaag of een kraan altijd met twee mensen. Hebt u iets nog nooit gebruikt? Vraag het ons: wij tonen u graag in de winkel hoe het werkt.',
        en: 'Work without accidents. All our tools are cleaned by us after every customer and repaired if necessary. Still, accidents happen every year, almost always because people work too fast. So always read the instructions that come with the tools. Wear a helmet on a ladder and goggles when you drill or work with the saw. With a saw or a crane always work with two people. Have you never used something before? Ask us: we are happy to show you in the shop how it works.',
      },
      {
        nl: 'Voor wie? Onze klanten zijn mensen die hun huis verbouwen, studenten die hun kamer schilderen en kleine bedrijven. Jonas, die vorige maand zijn appartement schilderde, huurde bij ons een ladder en een apparaat voor de muren: “Kopen was drie keer duurder geweest, en waar zet je een ladder in een appartement?”',
        en: 'For whom? Our customers are people renovating their house, students painting their room and small businesses. Jonas, who painted his flat last month, hired a ladder and a machine for the walls from us: “Buying would have been three times as expensive, and where do you put a ladder in a flat?”',
      },
      {
        nl: 'Hebt u een vraag, of wilt u weten of iets vrij is op de dag die u wilt? Bel ons op 030 123 45 67 of stuur een mail. Tot in de winkel!',
        en: 'Do you have a question, or do you want to know whether something is free on the day you want? Call us on 030 123 45 67 or send an e-mail. See you in the shop!',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat wil de winkel?', choices: ['gereedschap huren aan klanten', 'een huis verbouwen', 'gereedschap kopen van klanten'], answer: 'gereedschap huren aan klanten' },
      { paragraph: 0, nl: 'Waarom hoef je gereedschap niet te kopen, zegt de winkel?', answer: 'Omdat je gereedschap dat je maar één keer per jaar gebruikt, beter huurt.', accept: ['Omdat je het maar één keer per jaar gebruikt.', 'Je gebruikt het maar één keer per jaar.', 'Omdat je het kan huren.', 'Omdat huren goedkoper is.', 'Omdat je het maar één keer per jaar nodig hebt.', 'Je kan het huren.'] },
      { paragraph: 1, nl: 'Hoeveel kost een boor voor een weekend?', answer: '20 euro.', accept: ['Twintig euro.', 'Een boor kost 20 euro per weekend.', '20 euro per weekend.', 'Twintig euro per weekend.'] },
      { paragraph: 1, nl: 'Je kan bij de winkel een hamer huren.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Hoeveel dagen betaal je als je iets voor een hele week huurt?', answer: 'Vijf dagen.', accept: ['Maar vijf dagen.', 'Je betaalt vijf dagen.', '5 dagen.', 'Dan betaal je vijf dagen.'] },
      { paragraph: 2, nl: 'Hoeveel waarborg betaal je voor een kraan?', answer: '200 euro.', accept: ['Tweehonderd euro.', 'De waarborg voor een kraan is 200 euro.', '200 euro waarborg.', 'Je betaalt 200 euro waarborg.'] },
      { paragraph: 2, nl: 'Wanneer krijg je de waarborg terug?', answer: 'Als je het gereedschap op tijd en zonder schade terug brengt.', accept: ['Als je het op tijd en zonder schade terug brengt.', 'Als je het gereedschap op tijd terug brengt.', 'Als het gereedschap op tijd en zonder schade terug is.'] },
      { paragraph: 3, nl: 'Waarom gebeuren er ongelukken, zegt de winkel?', answer: 'Bijna altijd omdat mensen te snel werken.', accept: ['Omdat mensen te snel werken.', 'Mensen werken te snel.', 'Omdat de mensen te snel werken.'] },
      { paragraph: 3, nl: 'Met een kraan mag je werken zonder iemand anders erbij.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 4, nl: 'Wat bedoelt Jonas met “waar zet je een ladder in een appartement?”', choices: ['Een appartement is te klein voor een ladder.', 'Hij heeft een ladder gekocht.', 'Een ladder in een appartement valt vaak om.'], answer: 'Een appartement is te klein voor een ladder.' },
      { paragraph: 4, nl: 'Wat heeft Jonas bij de winkel gehuurd?', answer: 'Een ladder en een apparaat voor de muren.', accept: ['Een ladder en een apparaat.', 'Hij heeft een ladder en een apparaat voor de muren gehuurd.', 'Een ladder.', 'Een apparaat voor de muren en een ladder.', 'Jonas huurde een ladder en een apparaat voor de muren.'] },
      { paragraph: 5, nl: 'Hoe kan je de winkel iets vragen?', answer: 'Je kan bellen of een mail sturen.', accept: ['Bellen of een mail sturen.', 'Je belt of je stuurt een mail.', 'Met de telefoon of met een mail.', 'Bellen op 030 123 45 67 of een mail sturen.', 'Je kan bellen of mailen.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het apparaat waarmee je een gat in de muur maakt?', answer: 'de boor', accept: ['boor', 'een boor'] },
        { nl: 'Hoe heet het gereedschap waarmee je een spijker in de muur slaat?', answer: 'de hamer', accept: ['hamer', 'een hamer'] },
        { nl: 'Hoe heet het gereedschap waarmee je een plank in twee stukken maakt?', answer: 'de zaag', accept: ['zaag', 'een zaag'] },
        { nl: 'Waar sta je op als je het plafond schildert of op het dak moet?', answer: 'de ladder', accept: ['ladder', 'een ladder', 'op de ladder', 'op een ladder'] },
        { nl: 'Hoe heet het lange, dunne gereedschap waarmee je de muur meet?', answer: 'het meetlint', accept: ['meetlint', 'een meetlint'] },
        { nl: 'Hoe heet het gereedschap waarmee je verf op de muur doet?', answer: 'de kwast', accept: ['kwast', 'een kwast'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Je moet de muur met het meetlint meten.', task: 'Zeg het als een opdracht, zonder je moet', answer: 'Meet de muur met het meetlint.', accept: ['Meet de muur met het meetlint!'] },
        { nl: 'Bram boort twee gaten in de muur.', task: 'Zeg het in de verleden tijd, met heeft', answer: 'Bram heeft twee gaten in de muur geboord.', accept: ['Hij heeft twee gaten in de muur geboord.'] },
        { nl: 'Tom hangt de spiegel op.', task: 'Zeg het in de verleden tijd, met heeft', answer: 'Tom heeft de spiegel opgehangen.', accept: ['Hij heeft de spiegel opgehangen.'] },
        { nl: 'Bram geeft de boor aan Tom.', task: 'Zeg het anders, met hem en ze', answer: 'Bram geeft hem de boor.', accept: ['Hij geeft hem de boor.', 'Bram geeft ze aan hem.', 'Hij geeft ze aan hem.'] },
        { nl: 'Lotte staat op de ladder en schildert de muur.', task: 'Zeg het anders, met terwijl', answer: 'Lotte schildert de muur terwijl zij op de ladder staat.', accept: ['Lotte schildert de muur terwijl ze op de ladder staat.', 'Terwijl Lotte op de ladder staat, schildert zij de muur.', 'Terwijl zij op de ladder staat, schildert Lotte de muur.', 'Terwijl Lotte op de ladder staat, schildert ze de muur.'] },
        { nl: 'Tom heeft geen boor. Daarom kan hij de spiegel niet ophangen.', task: 'Zeg het in één zin, met omdat', answer: 'Tom kan de spiegel niet ophangen omdat hij geen boor heeft.', accept: ['Omdat Tom geen boor heeft, kan hij de spiegel niet ophangen.', 'Hij kan de spiegel niet ophangen omdat hij geen boor heeft.', 'Tom kan de spiegel niet ophangen, omdat hij geen boor heeft.'] },
      ],
    },
  ],
};

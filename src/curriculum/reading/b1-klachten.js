// Lesson 101 · B1 · b1-klachten — Het apparaat is kapot
// Reading part: Bram's complaint to the online shop and the customer service's reply, as in a B1 reading exam. Flemish setting (shop in Leuven); both sides write u.
export default {
  reading: {
    type: 'reading', title: 'Een klacht en het antwoord',
    instruction: 'Exam style, B1: after the call, Bram also writes to the online shop, and two days later customer service answers. Read the two mails one part at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch what Bram asks for, what the shop offers and what he has to do for each option. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      {
        nl: 'Van Bram aan de klantendienst van de webwinkel, 6 maart. Beste meneer, beste mevrouw, op 2 maart heb ik in uw webwinkel een apparaat voor koffie gekocht, in de aanbieding, voor 89 euro. Het nummer van mijn bestelling is 4471. De levering kwam op 5 maart. De verpakking was beschadigd: de doos was nat en aan één kant open. Ik heb het apparaat meteen geprobeerd, maar het is defect. Ik doe er water in en ik zet het aan, maar er komt geen koffie uit en de lamp blijft rood. Ik heb het drie keer geprobeerd, en ook mijn vrouw heeft het geprobeerd.',
        en: 'From Bram to the online shop’s customer service, 6 March. Dear Sir, dear Madam, on 2 March I bought a coffee machine in your online shop, on special offer, for 89 euros. My order number is 4471. The delivery came on 5 March. The packaging was damaged: the box was wet and open on one side. I tried the machine straight away, but it is faulty. I put water in it and switch it on, but no coffee comes out and the light stays red. I tried it three times, and my wife tried it too.',
      },
      {
        nl: 'Ik ben heel ontevreden. Ik had het apparaat gekocht voor de verjaardag van mijn vrouw, en nu had ik geen cadeau. Ik heb twee jaar garantie op dit apparaat. Daarom vraag ik u: vervang het apparaat, of geef mij mijn geld terug. Als bijlage stuur ik u de kassabon en drie foto’s van de verpakking en van het apparaat. Zou u mij binnen een week kunnen antwoorden? Met vriendelijke groeten, Bram.',
        en: 'I am very dissatisfied. I had bought the machine for my wife’s birthday, and now I had no present. I have a two-year guarantee on this machine. So I ask you: replace the machine, or give me my money back. As an attachment I send you the receipt and three photos of the packaging and of the machine. Could you answer me within a week? Kind regards, Bram.',
      },
      {
        nl: 'Van de klantendienst aan Bram, 8 maart. Beste meneer, dank voor uw mail van 6 maart en voor de foto’s. Wij vinden het niet fijn dat uw apparaat defect is, en wij begrijpen dat u ontevreden bent. Wij hebben goed naar de foto’s gekeken. Tijdens de levering op 5 maart regende het hard, en in de auto kwam er water in de doos. Daarom is het apparaat kapot. Dat is niet uw schuld, en u hoeft niets te betalen.',
        en: 'From customer service to Bram, 8 March. Dear Sir, thank you for your e-mail of 6 March and for the photos. We are sorry that your machine is faulty, and we understand that you are dissatisfied. We have looked at the photos carefully. During the delivery on 5 March it rained hard, and in the van water got into the box. That is why the machine is broken. That is not your fault, and you do not have to pay anything.',
      },
      {
        nl: 'Wat doen wij? U kiest: wij vervangen het apparaat, of wij geven u uw geld terug. Wilt u een nieuw apparaat? Druk dan het formulier in de bijlage af, vul het in en leg het in de doos, samen met het defecte apparaat. Breng de doos naar het postkantoor; u betaalt niets voor de levering terug naar ons. Binnen drie dagen nadat wij de doos ontvangen hebben, sturen wij u een nieuw apparaat van even goede kwaliteit, met weer twee jaar garantie. Wilt u liever uw geld terug? Stuur het apparaat dan ook terug, met het formulier in de doos, en wij storten 89 euro op uw rekening binnen tien dagen.',
        en: 'What do we do? You choose: we replace the machine, or we give you your money back. Do you want a new machine? Then print the form in the attachment, fill it in and put it in the box, together with the faulty machine. Take the box to the post office; you pay nothing for the delivery back to us. Within three days after we have received the box, we send you a new machine of equally good quality, with another two-year guarantee. Would you rather have your money back? Then send the machine back too, with the form in the box, and we pay 89 euros into your account within ten days.',
      },
      {
        nl: 'Hebt u haast? Dan kunt u het apparaat ook ruilen in onze winkel in Leuven, op het plein bij het station. De winkelier geeft u meteen een nieuw apparaat uit de etalage of uit de winkel. Neem het defecte apparaat, de verpakking en uw kassabon mee. De winkel is open van dinsdag tot zaterdag van tien tot zes. Tijdens de solden in juli is het er heel druk; kom dan liever ’s ochtends.',
        en: 'Are you in a hurry? Then you can also exchange the machine in our shop in Leuven, on the square by the station. The shopkeeper gives you a new machine straight away, from the shop window or from the shop. Bring the faulty machine, the packaging and your receipt. The shop is open from Tuesday to Saturday from ten to six. During the sales in July it is very busy there; come in the morning then, preferably.',
      },
      {
        nl: 'Nog dit. Houd uw kassabon goed: zonder kassabon is er geen garantie. En omdat u zo lang hebt moeten wachten op uw koffie, krijgt u bij uw volgende bestelling in onze webwinkel 10 euro korting. U vindt het nummer voor de korting in de bijlage. Wij hopen dat u met het nieuwe apparaat wel blij bent. Hebt u nog een vraag? Bel ons van maandag tot vrijdag tussen negen en vijf. Met vriendelijke groeten, Yasmine, klantendienst van de webwinkel.',
        en: 'One more thing. Keep your receipt safe: without a receipt there is no guarantee. And because you have had to wait so long for your coffee, you get 10 euros off your next order in our online shop. You find the number for the discount in the attachment. We hope you will be happy with the new machine. Do you have another question? Call us from Monday to Friday between nine and five. Kind regards, Yasmine, customer service of the online shop.',
      },
    ],
    glossary: [
      { nl: 'vriendelijke groeten', en: 'kind regards (met vriendelijke groeten: the usual closing of a letter)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een klacht en het antwoord van de webwinkel', 'een aanbieding van een webwinkel', 'een brief van de gemeente'], answer: 'een klacht en het antwoord van de webwinkel' },
      { paragraph: 0, nl: 'Wat gebeurt er als Bram het apparaat probeert?', answer: 'Er komt geen koffie uit en de lamp blijft rood.', accept: ['Er komt geen koffie uit.', 'De lamp blijft rood.', 'Er komt geen koffie uit, en de lamp blijft rood.', 'Het werkt niet: er komt geen koffie uit en de lamp blijft rood.', 'Het apparaat werkt niet.', 'Het is defect: er komt geen koffie uit.'] },
      { paragraph: 1, nl: 'Wat wil Bram?', choices: ['een nieuw apparaat of zijn geld terug', '10 euro korting', 'een nieuwe verpakking'], answer: 'een nieuw apparaat of zijn geld terug' },
      { paragraph: 1, nl: 'Waarom is Bram zo ontevreden?', answer: 'Omdat hij het apparaat voor de verjaardag van zijn vrouw had gekocht, en nu geen cadeau had.', accept: ['Omdat hij nu geen cadeau had voor de verjaardag van zijn vrouw.', 'Hij had het apparaat voor de verjaardag van zijn vrouw gekocht.', 'Omdat hij geen cadeau had.', 'Omdat hij het apparaat voor de verjaardag van zijn vrouw had gekocht.', 'Omdat het een cadeau voor zijn vrouw was.', 'Hij had geen cadeau voor zijn vrouw.', 'Omdat hij nu geen cadeau had.'] },
      { paragraph: 2, nl: 'Waarom is het apparaat kapot?', answer: 'Omdat er tijdens de levering water in de doos kwam.', accept: ['Er kwam water in de doos.', 'Omdat het tijdens de levering hard regende en er water in de doos kwam.', 'Omdat de doos nat was.', 'Omdat er water in de doos kwam.', 'Het regende hard en er kwam water in de doos.', 'Tijdens de levering kwam er water in de doos.', 'Omdat het regende tijdens de levering.'] },
      { paragraph: 2, nl: 'Bram moet de levering terug naar de webwinkel betalen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Hoe snel stuurt de webwinkel een nieuw apparaat?', answer: 'Binnen drie dagen nadat zij de doos ontvangen hebben.', accept: ['Binnen drie dagen.', 'Binnen 3 dagen.', 'Binnen drie dagen nadat ze de doos ontvangen hebben.', 'Drie dagen nadat zij de doos ontvangen hebben.', 'Binnen drie dagen na de doos.', 'Binnen drie dagen nadat zij de doos hebben ontvangen.', 'Binnen drie dagen nadat ze de doos hebben ontvangen.'] },
      { paragraph: 3, nl: 'Hoeveel garantie heeft het nieuwe apparaat?', answer: 'Het nieuwe apparaat heeft weer twee jaar garantie.', accept: ['Twee jaar.', 'Twee jaar garantie.', 'Weer twee jaar.', 'Het heeft twee jaar garantie.', '2 jaar.', 'Weer twee jaar garantie.'] },
      { paragraph: 4, nl: 'Wat moet Bram meenemen als hij het apparaat in de winkel ruilt?', choices: ['het defecte apparaat, de verpakking en de kassabon', 'enkel de kassabon', 'het formulier en 89 euro'], answer: 'het defecte apparaat, de verpakking en de kassabon' },
      { paragraph: 4, nl: 'Wanneer kom je beter ’s ochtends naar de winkel?', answer: 'Tijdens de solden in juli.', accept: ['In juli.', 'Tijdens de solden.', 'In juli, tijdens de solden.', 'Tijdens de solden in juli, want dan is het heel druk.', 'Als het solden zijn.', 'Tijdens de solden, omdat het dan heel druk is.'] },
      { paragraph: 5, nl: 'Wat krijgt Bram bij zijn volgende bestelling?', answer: 'Hij krijgt 10 euro korting.', accept: ['10 euro korting.', 'Tien euro korting.', 'Bram krijgt 10 euro korting.', 'Korting: 10 euro.', '10 euro korting bij zijn volgende bestelling.', 'Hij krijgt tien euro korting.'] },
      { paragraph: 5, nl: '“Houd uw kassabon goed”: wat moet Bram doen?', choices: ['de kassabon ergens leggen waar hij hem weer vindt', 'de kassabon naar de winkel sturen', 'de kassabon in de doos leggen'], answer: 'de kassabon ergens leggen waar hij hem weer vindt' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Het papier dat je aan de kassa krijgt als je betaald hebt.', answer: 'de kassabon', accept: ['kassabon', 'een kassabon', 'de bon', 'bon'] },
        { nl: 'Je koopt iets, maar het is defect en je bent ontevreden. Je schrijft of belt naar de winkel. Wat heb je?', answer: 'de klacht', accept: ['klacht', 'een klacht'] },
        { nl: 'Een winkel op het internet, zonder etalage.', answer: 'de webwinkel', accept: ['webwinkel', 'een webwinkel'] },
        { nl: 'Het grote raam van de winkel, waar je van buiten de spullen ziet.', answer: 'de etalage', accept: ['etalage', 'een etalage'] },
        { nl: 'In januari en in juli is alles in de winkels goedkoper. Hoe heten die weken in België?', answer: 'de solden', accept: ['solden'] },
        { nl: 'De doos of het papier om iets dat je in een winkel koopt.', answer: 'de verpakking', accept: ['verpakking', 'een verpakking'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Kan je het apparaat vervangen?', task: 'Zeg het beleefd, met u en zou', answer: 'Zou u het apparaat kunnen vervangen?', accept: ['Zou u het apparaat willen vervangen?', 'Zou u het apparaat even kunnen vervangen?'] },
        { nl: 'Bram is ontevreden. Het apparaat is defect.', task: 'Zeg het in één zin, met omdat', answer: 'Bram is ontevreden omdat het apparaat defect is.', accept: ['Bram is ontevreden, omdat het apparaat defect is.', 'Omdat het apparaat defect is, is Bram ontevreden.'] },
        { nl: 'Lotte zegt: koop het in de winkel. Maar Bram heeft het al in de webwinkel gekocht.', task: 'Zeg het anders: Toen Lotte dat zei, had Bram …', answer: 'Toen Lotte dat zei, had Bram het al in de webwinkel gekocht.', accept: ['Toen Lotte dat zei, had Bram het al gekocht.', 'Toen Lotte dat zei, had Bram het al gekocht in de webwinkel.'] },
        { nl: 'Geef mij mijn geld terug.', task: 'Zeg het beleefd, met u en zou', answer: 'Zou u mij mijn geld kunnen teruggeven?', accept: ['Zou u mij mijn geld willen teruggeven?', 'Zou u mij mijn geld terug kunnen geven?', 'Zou u mij mijn geld terug willen geven?', 'Zou u mij mijn geld kunnen teruggeven, alstublieft?'] },
        { nl: 'Bram heeft geen koffie, geen thee en geen water uit het apparaat gekregen.', task: 'Zeg het korter, met niets', answer: 'Bram heeft niets uit het apparaat gekregen.', accept: ['Bram heeft niets gekregen uit het apparaat.'] },
        { nl: 'Het apparaat werkt niet. Daarom stuurt Bram het terug.', task: 'Zeg het in één zin, met want', answer: 'Bram stuurt het apparaat terug, want het werkt niet.', accept: ['Bram stuurt het terug, want het apparaat werkt niet.', 'Bram stuurt het apparaat terug want het werkt niet.'] },
      ],
    },
  ],
};

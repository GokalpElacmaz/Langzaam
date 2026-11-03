// Lesson 110 · B1 · b1-mode — Iets moois voor het feest
// Reading part: the returns page of an online clothes shop in Nederland (Dutch setting), read after Emma orders the striped handbag for Lotte.
export default {
  reading: {
    type: 'reading', title: 'Ruilen en terugsturen',
    instruction: 'The striped handbag was sold out in the shop, so Emma orders it for Lotte from an online shop in Nederland. Before it arrives, Lotte reads the shop’s page about exchanges and returns. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English opens once its questions are answered. Watch the conditions and the costs.',
    paragraphs: [
      {
        nl: 'Hebt u iets gekocht in onze webwinkel en past het niet, of vindt u het toch niet mooi? Dat kan. In Nederland mag u alles wat u op internet koopt binnen veertien dagen terugsturen, zonder te zeggen waarom. Hier leest u hoe dat werkt, wat het kost en wanneer u uw geld terug krijgt.',
        en: 'Have you bought something in our online shop and does it not fit, or do you not like it after all? That happens. In the Netherlands you may send back everything you buy online within fourteen days, without saying why. Here you can read how that works, what it costs and when you get your money back.',
      },
      {
        nl: 'Wat mag u terugsturen? Kleren, schoenen, laarzen, handtassen en zonnebrillen mag u terugsturen als u ze niet gedragen hebt. Het etiket moet nog aan de kleren hangen, en de schoenen moeten in hun doos zitten. Sieraden, lippenstift en nagellak mag u terugsturen als de verpakking nog gesloten is; is de verpakking open, dan niet. Een armband of een halsketting die u al gedragen hebt, nemen wij niet terug. Kleren uit de solden mag u wel ruilen, maar daar krijgt u geen geld voor terug.',
        en: 'What may you send back? Clothes, shoes, boots, handbags and sunglasses may be sent back if you have not worn them. The label must still be on the clothes, and the shoes must be in their box. Jewellery, lipstick and nail polish may be sent back if the packaging is still closed; if the packaging is open, then not. A bracelet or a necklace that you have already worn we do not take back. Clothes from the sales you may exchange, but you do not get money back for them.',
      },
      {
        nl: 'Hoe werkt het? Log in op onze website en kies de bestelling. Kies “terugsturen” en zeg welk stuk u wilt terugsturen. U krijgt dan een mail met een etiket. Druk dat etiket af en doe het op het pakket. Doe het formulier uit de doos bij de kleren en sluit het pakket goed. Breng het pakket naar het postkantoor. Houd de bon van het postkantoor tot u uw geld hebt: zonder bon kunnen wij u niet helpen als het pakket kwijt is.',
        en: 'How does it work? Log in on our website and choose the order. Choose “send back” and say which item you want to send back. You then get an e-mail with a label. Print that label and put it on the parcel. Put the form from the box in with the clothes and close the parcel well. Take the parcel to the post office. Keep the receipt from the post office until you have your money: without a receipt we cannot help you if the parcel is lost.',
      },
      {
        nl: 'Wat kost het? Terugsturen kost 4,95 euro. Dat bedrag halen wij van het geld dat u terug krijgt. Ruilen kost niets: wilt u die jurk in een andere maat, of een andere jurk, dan betaalt u niets. Is het stuk kapot of beschadigd, of hebben wij iets anders gestuurd dan u besteld hebt? Dan betaalt u ook niets, en wij sturen u meteen een nieuw stuk.',
        en: 'What does it cost? Sending back costs 4.95 euros. We take that amount off the money you get back. Exchanging costs nothing: if you want that dress in another size, or another dress, you pay nothing. Is the item broken or damaged, or have we sent something other than what you ordered? Then you also pay nothing, and we send you a new item straight away.',
      },
      {
        nl: 'Wanneer krijgt u uw geld terug? Zodra uw pakket bij ons is, sturen wij u een mail. Binnen veertien dagen staat het geld weer op uw rekening of op uw kredietkaart. Hebt u contant betaald in een van onze winkels? Dan krijgt u het geld terug in de winkel, met de kassabon. Hebt u na veertien dagen nog niets ontvangen? Bel dan onze klantendienst.',
        en: 'When do you get your money back? As soon as your parcel is with us, we send you an e-mail. Within fourteen days the money is back in your account or on your credit card. Did you pay cash in one of our shops? Then you get the money back in the shop, with the till receipt. Have you still received nothing after fourteen days? Then call our customer service.',
      },
      {
        nl: 'Nog dit. Weet u niet welke maat u nodig hebt? Op onze website staat bij elk stuk welke maat bij welk lichaam past. Kijk daar goed naar voordat u bestelt. Zo hoeft u minder vaak terug te sturen, en dat is beter voor u en voor de natuur. Hebt u een vraag? Onze klantendienst is open van maandag tot vrijdag, van negen tot vijf uur, op 020 123 45 67 of met een mail.',
        en: 'One more thing. Do you not know which size you need? On our website it says for every item which size fits which body. Look at that carefully before you order. That way you have to send things back less often, and that is better for you and for nature. Do you have a question? Our customer service is open from Monday to Friday, from nine to five, on 020 123 45 67 or by e-mail.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Voor wie schrijft de winkel dit?', choices: ['voor klanten van een webwinkel', 'voor de ontwerpers van een merk', 'voor de verkopers van een winkel'], answer: 'voor klanten van een webwinkel' },
      { paragraph: 0, nl: 'Hoe lang mag je iets terugsturen zonder te zeggen waarom?', answer: 'Veertien dagen.', accept: ['14 dagen.', 'Binnen veertien dagen.', 'Binnen 14 dagen.', 'Je mag het binnen veertien dagen terugsturen.', 'Twee weken.'] },
      { paragraph: 1, nl: 'Je mag een jurk terugsturen als je ze één keer gedragen hebt.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wat gebeurt er met kleren uit de solden?', answer: 'Je mag ze ruilen, maar je krijgt er geen geld voor terug.', accept: ['Je mag ze ruilen.', 'Je mag ze wel ruilen, maar niet terugsturen.', 'Je krijgt er geen geld voor terug.', 'Ruilen mag, maar je krijgt geen geld terug.', 'Je mag ze ruilen maar je krijgt geen geld terug.', 'Die mag je ruilen, maar je krijgt er geen geld voor terug.'] },
      { paragraph: 2, nl: 'Waar moet je het pakket brengen?', answer: 'Naar het postkantoor.', accept: ['Het postkantoor.', 'Je brengt het naar het postkantoor.', 'Je brengt het pakket naar het postkantoor.', 'Naar het postkantoor'] },
      { paragraph: 2, nl: 'Waarom moet je de bon van het postkantoor houden?', answer: 'Omdat de winkel je zonder bon niet kan helpen als het pakket kwijt is.', accept: ['Omdat zij je zonder bon niet kunnen helpen als het pakket kwijt is.', 'Voor als het pakket kwijt is.', 'Als het pakket kwijt is, kunnen zij je zonder bon niet helpen.', 'Zonder bon kunnen zij je niet helpen als het pakket kwijt is.', 'Omdat het pakket kwijt kan zijn.', 'Omdat de winkel je anders niet kan helpen als het pakket kwijt is.'] },
      { paragraph: 3, nl: 'Hoeveel kost het om een jurk in een andere maat te krijgen?', answer: 'Niets, ruilen kost niets.', accept: ['Niets.', 'Ruilen kost niets.', 'Dat kost niets.', 'Nul euro.', 'Het kost niets.', '0 euro.'] },
      { paragraph: 3, nl: 'Een kapot stuk terugsturen kost 4,95 euro.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 4, nl: 'Hoe krijg je je geld terug als je contant betaald hebt in een winkel?', answer: 'Je krijgt het geld terug in de winkel, met de kassabon.', accept: ['In de winkel, met de kassabon.', 'In de winkel.', 'Met de kassabon in de winkel.', 'Dan krijg je het geld terug in de winkel.', 'Je gaat met de kassabon naar de winkel.'] },
      { paragraph: 4, nl: 'Wat moet je doen als je na veertien dagen nog geen geld hebt?', answer: 'De klantendienst bellen.', accept: ['Bellen.', 'Je moet de klantendienst bellen.', 'Dan bel je de klantendienst.', 'De klantendienst opbellen.', 'Je belt de klantendienst.'] },
      { paragraph: 5, nl: 'Wat wil de winkel met het laatste deel zeggen?', choices: ['Kijk goed naar de maten, dan stuur je minder terug.', 'Terugsturen is slecht, dus het mag niet meer.', 'Bel altijd eerst de klantendienst.'], answer: 'Kijk goed naar de maten, dan stuur je minder terug.' },
      { paragraph: 5, nl: 'Kan je de klantendienst op zaterdag bellen?', choices: ['Ja', 'Nee', 'Staat er niet'], answer: 'Nee' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de bril die je draagt als de zon schijnt?', answer: 'de zonnebril', accept: ['zonnebril', 'een zonnebril'] },
        { nl: 'Hoe heet de tas die een vrouw aan haar arm draagt, met haar portemonnee en haar sleutels erin?', answer: 'de handtas', accept: ['handtas', 'een handtas'] },
        { nl: 'Een man draagt het bij een hemd en een jas, om zijn nek. Wat is het?', answer: 'de stropdas', accept: ['stropdas', 'een stropdas'] },
        { nl: 'Hoe heet de naam van een bedrijf dat kleren of schoenen maakt? Je leest hem op het etiket.', answer: 'het merk', accept: ['merk', 'een merk'] },
        { nl: 'Hoe heet wat de kapper met je haar gedaan heeft?', answer: 'het kapsel', accept: ['kapsel', 'een kapsel'] },
        { nl: 'Hoe heet de man of de vrouw die nieuwe kleren tekent en maakt?', answer: 'de ontwerper', accept: ['ontwerper', 'een ontwerper'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Lotte is niet rijk. Zij koopt de jurk van zijde niet.', task: 'Zeg het anders: Als … was, zou …', answer: 'Als Lotte rijk was, zou zij de jurk van zijde kopen.', accept: ['Als zij rijk was, zou zij de jurk van zijde kopen.', 'Als ze rijk was, zou ze de jurk van zijde kopen.', 'Als Lotte rijk was, zou ze de jurk van zijde kopen.'] },
        { nl: 'Bram heeft geen stijl. Hij wil graag de stijl van Lotte hebben.', task: 'Zeg het anders: Had … maar …', answer: 'Had ik maar jouw stijl!', accept: ['Had hij maar haar stijl!', 'Had Bram maar de stijl van Lotte!', 'Had hij maar de stijl van Lotte!'] },
        { nl: 'Emma zegt tegen Lotte: koop die blauwe jurk.', task: 'Geef het advies met zou', answer: 'Je zou die blauwe jurk moeten kopen.', accept: ['Je zou die blauwe jurk kunnen kopen.', 'Jij zou die blauwe jurk moeten kopen.', 'Lotte zou die blauwe jurk moeten kopen.'] },
        { nl: 'De handtas is duur. De halsketting is minder duur.', task: 'Zeg het in één zin, met goedkoper', answer: 'De halsketting is goedkoper dan de handtas.', accept: ['De halsketting is goedkoper dan de handtas'] },
        { nl: 'Lotte gaat naar de stad. Zij wil een jurk kopen.', task: 'Zeg het in één zin, met om … te', answer: 'Lotte gaat naar de stad om een jurk te kopen.', accept: ['Zij gaat naar de stad om een jurk te kopen.', 'Ze gaat naar de stad om een jurk te kopen.'] },
        { nl: 'Emma past laarzen. De laarzen hebben een hoge hak.', task: 'Zeg het in één zin, met die', answer: 'Emma past laarzen die een hoge hak hebben.', accept: ['Emma past laarzen, die een hoge hak hebben.'] },
      ],
    },
  ],
};

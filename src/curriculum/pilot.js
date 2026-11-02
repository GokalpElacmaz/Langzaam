/**
 * The B1/B2 pilot (2026-10-29): in five lessons, a longer text with questions, and pages that work in Dutch only.
 *
 * reading: { type: 'reading', title, instruction, paragraphs: [{ nl, en }], glossary: [{ nl, en }], items: [{ nl, answer, accept?, paragraph }] }
 *   A text of 400–600 words at B1 and 600–1,000 at B2. At most 3% of its words may be new; each new word is in the
 *   glossary. Every paragraph has at least one question; its English and glosses appear once those are answered.
 * dutchOnly: drill pages whose prompts and answers are Dutch only: a definition to name, a question to answer in full,
 *   a sentence to say differently. No `en` on their items.
 *
 * { [lessonId]: { reading, dutchOnly: [page, …] } } — inserted before the lesson's Write part.
 */
export const pilotPages = {
  // ——— B1 · lesson 28: the reply to Bram's application ———
  sollicitatie: {
    reading: {
      type: 'reading', title: 'Een antwoord van mevrouw Janssens',
      instruction: 'Two weeks after his letter, Bram gets an e-mail from the company. Read it one paragraph at a time and answer the questions in Dutch; each paragraph’s English and glosses open once its questions are answered.',
      paragraphs: [
        {
          nl: 'Geachte heer Claes, hartelijk dank voor uw sollicitatie voor de functie van ingenieur. Wij hebben uw cv en uw motivatiebrief met veel interesse gelezen. Meer dan dertig mensen hebben voor deze functie gesolliciteerd, en het is niet makkelijk om te kiezen. Wij zouden u daarom graag beter leren kennen.',
          en: 'Dear Mr Claes, thank you very much for your application for the position of engineer. We read your CV and your motivation letter with great interest. More than thirty people have applied for this position, and it is not easy to choose. We would therefore like to get to know you better.',
        },
        {
          nl: 'Misschien wilt u eerst iets meer over ons bedrijf weten. Wij zijn een klein bedrijf met twaalf mensen. Zes jaar geleden zijn wij in een oude garage begonnen; nu hebben wij een kantoor dichtbij het station van Leuven. Wij ontwerpen elektrische fietsen voor mensen die elke dag naar hun werk gaan en niet met de auto in de file willen staan. Onze klanten wonen in België en Nederland, maar ook in Duitsland en Frankrijk. Op kantoor spreken wij Nederlands, maar met de klanten in Duitsland en Frankrijk schrijven wij veel mails in het Engels.',
          en: 'Perhaps you would first like to know a little more about our company. We are a small company of twelve people. Six years ago we started in an old garage; now we have an office close to Leuven station. We design electric bikes for people who go to work every day and do not want to sit in traffic jams in their car. Our customers live in Belgium and the Netherlands, but also in Germany and France. In the office we speak Dutch, but with the customers in Germany and France we write a lot of e-mails in English.',
        },
        {
          nl: 'In uw cv beschrijft u uw opleiding en uw ervaring heel duidelijk. U heeft een diploma van de universiteit van Leuven, en u werkt al vijf jaar bij een groot bedrijf in Brussel, waar u nieuwe treinen ontwerpt. Dat is de ervaring waarnaar wij zoeken. Een trein is veel groter dan een fiets, maar de vraag is altijd: hoe maak je iets wat sterk en licht is, en wat niet te duur is?',
          en: 'In your CV you describe your education and your experience very clearly. You have a degree from the University of Leuven, and you have been working for five years at a large company in Brussels, where you design new trains. That is the experience we are looking for. A train is much bigger than a bike, but the question is always: how do you make something that is strong and light, and not too expensive?',
        },
        {
          nl: 'In uw motivatiebrief schrijft u ook dat u geen fiets heeft. Daar hebben wij op kantoor hard om gelachen. Maar dat is geen probleem: iedereen die bij ons werkt, krijgt korting op onze fietsen. Het enige wat u dan nog moet doen, is er één kopen en elke dag met die fiets naar uw werk komen.',
          en: 'In your motivation letter you also write that you do not have a bike. We laughed a lot about that in the office. But that is not a problem: everyone who works for us gets a discount on our bikes. The only thing you then still have to do is buy one and come to work on that bike every day.',
        },
        {
          nl: 'Wij willen u graag uitnodigen voor een gesprek op ons kantoor, op vrijdag 20 mei om elf uur. Voor het gesprek hebben wij ongeveer een uur. Eerst praat u met mij over uw ervaring en uw motivatie. Daarna ontmoet u de drie ingenieurs met wie u zou samenwerken. Zij tonen u ook de fietsen waaraan zij nu werken.',
          en: 'We would like to invite you to an interview at our office, on Friday 20 May at eleven o’clock. We have about an hour for the interview. First you talk with me about your experience and your motivation. After that you meet the three engineers you would work with. They will also show you the bikes they are working on now.',
        },
        {
          nl: 'Tijdens het gesprek krijgt u ook een korte opdracht. Met een volle batterij rijdt onze fiets nu ongeveer vier uur. Wij geven u de plannen van de fiets, en wij vragen u om te beschrijven hoe hij langer kan rijden, zonder dat hij zwaarder of duurder wordt. Er is niet één goed antwoord: wij willen zien hoe u denkt.',
          en: 'During the interview you will also get a short assignment. With a full battery our bike now runs for about four hours. We give you the plans of the bike, and we ask you to describe how it could run longer without becoming heavier or more expensive. There is not one right answer: we want to see how you think.',
        },
        {
          nl: 'Wilt u een kopie van uw diploma meenemen? Ons kantoor ligt op de tweede verdieping, in de straat tegenover het station. Er is geen lift, maar de trap is niet lang. Kunt u mij voor woensdag een antwoord sturen? Als u op vrijdag niet kunt komen, zoeken wij samen een andere dag. Ik hoop van u te horen. Met vriendelijke groeten, Sarah Janssens',
          en: 'Could you bring a copy of your degree certificate? Our office is on the second floor, in the street opposite the station. There is no lift, but the stairs are not long. Could you send me an answer before Wednesday? If you cannot come on Friday, we will find another day together. I hope to hear from you. Kind regards, Sarah Janssens',
        },
      ],
      glossary: [
        { nl: 'hartelijk dank', en: 'many thanks (formal)' },
        { nl: 'interesse', en: 'interest (de interesse)' },
        { nl: 'duidelijk', en: 'clear, clearly' },
        { nl: 'het gesprek', en: 'conversation; here: the job interview (het sollicitatiegesprek)' },
        { nl: 'probleem', en: 'problem (het probleem)' },
        { nl: 'wordt', en: 'becomes (worden: to become)' },
      ],
      items: [
        { paragraph: 0, nl: 'Hoeveel mensen hebben voor de functie gesolliciteerd?', answer: 'Meer dan dertig mensen hebben voor de functie gesolliciteerd.', accept: ['Meer dan dertig.', 'Meer dan dertig mensen.', 'Er hebben meer dan dertig mensen gesolliciteerd.', 'Meer dan dertig mensen hebben gesolliciteerd.', 'Meer dan dertig mensen hebben voor deze functie gesolliciteerd.', 'Er hebben meer dan dertig mensen voor de functie gesolliciteerd.', 'Meer dan 30.', 'Meer dan 30 mensen.', 'Meer dan 30 mensen hebben voor de functie gesolliciteerd.', 'Meer dan 30 mensen hebben gesolliciteerd.'] },
        { paragraph: 0, nl: 'Wat heeft mevrouw Janssens gelezen?', answer: 'Zij heeft het cv en de motivatiebrief van Bram gelezen.', accept: ['Het cv en de motivatiebrief.', 'Het cv en de motivatiebrief van Bram.', 'Zijn cv en zijn motivatiebrief.', 'Zijn cv en motivatiebrief.', 'Zij heeft zijn cv en zijn motivatiebrief gelezen.', 'Zij heeft zijn cv en motivatiebrief gelezen.', 'Mevrouw Janssens heeft het cv en de motivatiebrief van Bram gelezen.', 'Mevrouw Janssens heeft zijn cv en zijn motivatiebrief gelezen.', 'Zij heeft het cv en de motivatiebrief gelezen.', 'Het cv en de motivatiebrief van meneer Claes.', 'Zij heeft het cv en de motivatiebrief van meneer Claes gelezen.'] },
        { paragraph: 1, nl: 'Waar is het bedrijf begonnen?', answer: 'Het bedrijf is in een oude garage begonnen.', accept: ['In een oude garage.', 'In een garage.', 'Het bedrijf is begonnen in een oude garage.', 'Het is in een oude garage begonnen.', 'Het is begonnen in een oude garage.', 'Het bedrijf is zes jaar geleden in een oude garage begonnen.', 'Zes jaar geleden, in een oude garage.', 'Zij zijn in een oude garage begonnen.', 'Zij zijn begonnen in een oude garage.'] },
        { paragraph: 1, nl: 'Met welke klanten schrijven zij veel mails in het Engels?', answer: 'Met de klanten in Duitsland en Frankrijk.', accept: ['Met klanten in Duitsland en Frankrijk.', 'Met hun klanten in Duitsland en Frankrijk.', 'De klanten in Duitsland en Frankrijk.', 'Klanten in Duitsland en Frankrijk.', 'Met de klanten in Frankrijk en Duitsland.', 'Met de klanten uit Duitsland en Frankrijk.', 'Met de klanten in Duitsland en in Frankrijk.', 'Zij schrijven veel mails in het Engels met de klanten in Duitsland en Frankrijk.', 'Met de klanten in Duitsland en Frankrijk schrijven zij veel mails in het Engels.'] },
        { paragraph: 2, nl: 'Wat ontwerpt Bram nu in Brussel?', answer: 'Bram ontwerpt nieuwe treinen.', accept: ['Hij ontwerpt nieuwe treinen.', 'Nieuwe treinen.', 'Treinen.', 'Hij ontwerpt treinen.', 'Bram ontwerpt treinen.', 'Hij ontwerpt nu nieuwe treinen.', 'Bram ontwerpt nu nieuwe treinen.', 'Bram ontwerpt nieuwe treinen in Brussel.', 'In Brussel ontwerpt hij nieuwe treinen.', 'In Brussel ontwerpt Bram nieuwe treinen.'] },
        { paragraph: 2, nl: 'Hoe moet een trein of een fiets zijn?', answer: 'Sterk, licht en niet te duur.', accept: ['Sterk en licht en niet te duur.', 'Hij moet sterk, licht en niet te duur zijn.', 'Sterk, licht en niet te duur zijn.', 'Sterk en licht, en niet te duur.', 'Hij moet sterk en licht zijn, en niet te duur.', 'Een trein of een fiets moet sterk, licht en niet te duur zijn.', 'Ze moeten sterk, licht en niet te duur zijn.', 'Het moet sterk, licht en niet te duur zijn.', 'Sterk, licht en ook niet te duur.'] },
        { paragraph: 3, nl: 'Wat krijgt iedereen die bij het bedrijf werkt?', answer: 'Iedereen krijgt korting op de fietsen van het bedrijf.', accept: ['Korting op de fietsen.', 'Korting op de fietsen van het bedrijf.', 'Korting op hun fietsen.', 'Korting op onze fietsen.', 'Korting.', 'Iedereen krijgt korting op de fietsen.', 'Iedereen krijgt korting op hun fietsen.', 'Iedereen krijgt korting op onze fietsen.', 'Iedereen die bij het bedrijf werkt, krijgt korting op de fietsen.', 'Iedereen die bij het bedrijf werkt, krijgt korting op de fietsen van het bedrijf.', 'Ze krijgen korting op de fietsen.', 'Ze krijgen korting op de fietsen van het bedrijf.'] },
        { paragraph: 3, nl: 'Wat moet Bram dan nog doen?', answer: 'Hij moet nog een fiets kopen.', accept: ['Een fiets kopen.', 'Bram moet nog een fiets kopen.', 'Hij moet een fiets kopen.', 'Bram moet een fiets kopen.', 'Hij moet een fiets kopen en elke dag met die fiets naar zijn werk komen.', 'Hij moet nog een fiets kopen en elke dag met die fiets naar zijn werk komen.', 'Hij moet een fiets kopen en elke dag met de fiets naar zijn werk komen.', 'Een fiets kopen en elke dag met die fiets naar zijn werk komen.', 'Een fiets kopen en elke dag met de fiets naar zijn werk komen.', 'Hij moet er nog één kopen.', 'Er één kopen.'] },
        { paragraph: 4, nl: 'Wanneer is het gesprek?', answer: 'Het gesprek is op vrijdag 20 mei om elf uur.', accept: ['Op vrijdag 20 mei om elf uur.', 'Op vrijdag twintig mei om elf uur.', 'Vrijdag 20 mei om elf uur.', 'Vrijdag twintig mei om elf uur.', 'Op vrijdag 20 mei om 11 uur.', 'Op vrijdag om elf uur.', 'Het gesprek is op vrijdag twintig mei om elf uur.', 'Het gesprek is op vrijdag 20 mei om 11 uur.', 'Op 20 mei om elf uur.', 'Op vrijdag 20 mei.', 'Vrijdag 20 mei.', 'Op vrijdag twintig mei.', 'Om elf uur op vrijdag 20 mei.'] },
        { paragraph: 4, nl: 'Wie ontmoet Bram na het gesprek met mevrouw Janssens?', answer: 'Hij ontmoet de drie ingenieurs met wie hij zou samenwerken.', accept: ['De drie ingenieurs.', 'Drie ingenieurs.', 'De ingenieurs.', 'Hij ontmoet de drie ingenieurs.', 'Hij ontmoet drie ingenieurs.', 'Bram ontmoet de drie ingenieurs.', 'Bram ontmoet drie ingenieurs.', 'De drie ingenieurs met wie hij zou samenwerken.', 'De drie ingenieurs met wie hij zal samenwerken.', 'Bram ontmoet de drie ingenieurs met wie hij zou samenwerken.'] },
        { paragraph: 5, nl: 'Hoe lang rijdt de fiets nu met een volle batterij?', answer: 'De fiets rijdt nu ongeveer vier uur.', accept: ['Ongeveer vier uur.', 'Vier uur.', 'Ongeveer 4 uur.', '4 uur.', 'Nu ongeveer vier uur.', 'Met een volle batterij rijdt de fiets ongeveer vier uur.', 'Met een volle batterij rijdt de fiets nu ongeveer vier uur.', 'De fiets rijdt ongeveer vier uur.', 'De fiets rijdt nu ongeveer 4 uur.', 'Hij rijdt ongeveer vier uur.', 'Hij rijdt nu ongeveer vier uur.'] },
        { paragraph: 5, nl: 'Wat moet Bram tijdens de opdracht beschrijven?', answer: 'Hij moet beschrijven hoe de fiets langer kan rijden.', accept: ['Hoe de fiets langer kan rijden.', 'Hoe hij langer kan rijden.', 'Hoe de fiets langer kan rijden, zonder dat hij zwaarder of duurder wordt.', 'Hoe de fiets langer kan rijden, zonder dat de fiets zwaarder of duurder wordt.', 'Bram moet beschrijven hoe de fiets langer kan rijden.', 'Hij moet beschrijven hoe de fiets langer kan rijden, zonder dat hij zwaarder of duurder wordt.', 'Bram moet beschrijven hoe de fiets langer kan rijden, zonder dat hij zwaarder of duurder wordt.'] },
        { paragraph: 6, nl: 'Wat moet Bram meenemen?', answer: 'Hij moet een kopie van zijn diploma meenemen.', accept: ['Een kopie van zijn diploma.', 'Een kopie van uw diploma.', 'Bram moet een kopie van zijn diploma meenemen.', 'Een kopie van het diploma.', 'Een kopie van zijn diploma meenemen.'] },
        { paragraph: 6, nl: 'Wanneer moet Bram een antwoord sturen?', answer: 'Hij moet voor woensdag een antwoord sturen.', accept: ['Voor woensdag.', 'Bram moet voor woensdag een antwoord sturen.', 'Hij moet een antwoord sturen voor woensdag.', 'Bram moet een antwoord sturen voor woensdag.', 'Voor woensdag moet hij een antwoord sturen.', 'Hij moet voor woensdag antwoorden.'] },
      ],
    },
    dutchOnly: [
      {
        type: 'drill', title: 'Hoe heet het?', task: 'Noem het woord, met de of het',
        instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
        items: [
          { nl: 'Hoe heet het bericht waarin een bedrijf beschrijft welke werknemer het zoekt?', answer: 'de vacature', accept: ['vacature', 'een vacature'] },
          { nl: 'Hoe heet het papier waarop staat wat je geleerd en gedaan hebt?', answer: 'het cv', accept: ['cv', 'een cv'] },
          { nl: 'Hoe heet de brief waarin je schrijft waarom je een baan wilt?', answer: 'de motivatiebrief', accept: ['motivatiebrief', 'een motivatiebrief'] },
          { nl: 'Wat krijg je van de universiteit, als je je examens gedaan hebt?', answer: 'het diploma', accept: ['diploma', 'een diploma'] },
          { nl: 'Bram is ingenieur bij een bedrijf. Hoe heet dat werk in een vacature?', answer: 'de functie', accept: ['functie', 'een functie', 'de functie van ingenieur'] },
          { nl: 'Wat heb je, als je al vijf jaar ingenieur bent en je werk daarom goed kent?', answer: 'de ervaring', accept: ['ervaring', 'veel ervaring', 'vijf jaar ervaring'] },
        ],
      },
      {
        type: 'drill', title: 'Zeg het anders',
        instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
        items: [
          { nl: 'Bram past goed bij de functie.', task: 'Zeg het anders, met geschikt', answer: 'Bram is geschikt voor de functie.', accept: ['Bram is goed geschikt voor de functie.', 'Bram is heel geschikt voor de functie.', 'Hij is geschikt voor de functie.'] },
          { nl: 'Bram vertelt in zijn brief over zijn opleiding.', task: 'Zeg het anders, met beschrijven', answer: 'Bram beschrijft zijn opleiding in zijn brief.', accept: ['In zijn brief beschrijft Bram zijn opleiding.', 'Bram beschrijft in zijn brief zijn opleiding.', 'In zijn brief beschrijft hij zijn opleiding.'] },
          { nl: 'Dit is het bedrijf. Bram wil voor het bedrijf werken.', task: 'Zeg het in één zin, met waarvoor', answer: 'Dit is het bedrijf waarvoor Bram wil werken.', accept: ['Dit is het bedrijf waar Bram voor wil werken.'] },
          { nl: 'Dit zijn de ingenieurs. Bram zal met de ingenieurs samenwerken.', task: 'Zeg het in één zin, met met wie', answer: 'Dit zijn de ingenieurs met wie Bram zal samenwerken.', accept: ['Dit zijn de ingenieurs met wie hij zal samenwerken.'] },
          { nl: 'Bram heeft alles wat hij nodig heeft, maar hij heeft geen fiets.', task: 'Zeg het in één zin: Het enige wat …', answer: 'Het enige wat Bram niet heeft, is een fiets.', accept: ['Het enige wat Bram niet heeft is een fiets.', 'Het enige wat hij niet heeft, is een fiets.', 'Het enige dat Bram niet heeft, is een fiets.', 'Het enige wat Bram nog niet heeft, is een fiets.'] },
          { nl: 'Kun je een kopie van je diploma meenemen?', task: 'Zeg het formeel, met u', answer: 'Kunt u een kopie van uw diploma meenemen?', accept: ['Kan u een kopie van uw diploma meenemen?', 'Wilt u een kopie van uw diploma meenemen?', 'Zou u een kopie van uw diploma kunnen meenemen?', 'Zou u een kopie van uw diploma willen meenemen?'] },
        ],
      },
    ],
  },
  // ——— B1 · practice after lesson 28: Bram writes it all down for meneer Claes ———
  'b1-technologie': {
    reading: {
      type: 'reading', title: 'Alles op papier',
      instruction: 'After the video call, meneer Claes asks Bram to write everything down, so that he can call his sister on his own. Read Bram’s letter one paragraph at a time and answer the questions in Dutch.',
      paragraphs: [
        {
          nl: 'Beste meneer Claes, u heeft mij gevraagd om alles op papier te zetten wat u moet doen om met uw zus in Spanje te bellen. Dat doe ik graag. Leg dit papier naast uw laptop en lees het langzaam, van boven naar beneden. U hoeft niets te onthouden: alles wat u moet weten, staat hier.',
          en: 'Dear Mr Claes, you asked me to put down on paper everything you have to do to call your sister in Spain. I am happy to do that. Put this sheet next to your laptop and read it slowly, from top to bottom. You don’t have to remember anything: everything you need to know is here.',
        },
        {
          nl: 'Eerst de laptop. Is de batterij bijna leeg? Doe dan de stekker in het stopcontact en laad de laptop op, voordat u begint. Als u met de webcam belt, is een volle batterij snel leeg. Kijk daarna of de laptop het netwerk bij u thuis gevonden heeft. Is er geen wifi? Klik dan op de naam van uw netwerk en typ het wachtwoord in. Het wachtwoord van de wifi staat onder aan dit papier.',
          en: 'First the laptop. Is the battery almost empty? Then put the plug in the socket and charge the laptop before you start. When you call with the webcam, a full battery runs down quickly. After that, check whether the laptop has found the network in your home. Is there no wifi? Then click on the name of your network and type in the password. The wifi password is at the bottom of this sheet.',
        },
        {
          nl: 'Dan de app. Klik op de blauwe app met de witte telefoon: dat is de app waarmee u kunt bellen en uw zus kunt zien. Als u de app opent, vraagt die om uw gebruikersnaam en uw wachtwoord. Uw gebruikersnaam is uw naam met het jaar waarin u geboren bent. Het wachtwoord hoeft u niet te typen: kopieer het uit de mail die ik u gisteren gestuurd heb, en plak het in de app. Klik daarna op “inloggen”.',
          en: 'Then the app. Click on the blue app with the white telephone: that is the app with which you can call and see your sister. When you open the app, it asks for your user name and your password. Your user name is your name with the year in which you were born. You don’t have to type the password: copy it from the e-mail I sent you yesterday, and paste it into the app. Then click on “log in”.',
        },
        {
          nl: 'Om te bellen, klikt u op de naam van uw zus en dan op de groene knop. Ziet zij u niet? Dan staat de webcam nog uit. Hoort zij u niet? Dan staat de microfoon uit. En hoort u haar niet? Dan staat de luidspreker uit, of te zacht. Weet u nog? Zo ging het vorige week ook.',
          en: 'To call, you click on your sister’s name and then on the green button. Can’t she see you? Then the webcam is still off. Can’t she hear you? Then the microphone is off. And can’t you hear her? Then the loudspeaker is off, or too quiet. Do you remember? That is how it went last week too.',
        },
        {
          nl: 'Soms ziet u op het scherm dat er een update is. Een update maakt de software beter, dus installeer hem altijd. Klik op “installeren” en wacht tot de laptop klaar is. Zet de laptop tijdens een update nooit uit, en haal de stekker niet uit het stopcontact. Een update is soms pas na een half uur klaar. Begin dus niet met een update, vijf minuten voordat uw zus belt!',
          en: 'Sometimes you will see on the screen that there is an update. An update makes the software better, so always install it. Click on “install” and wait until the laptop is ready. Never switch the laptop off during an update, and don’t pull the plug out of the socket. Sometimes an update is only finished after half an hour. So don’t start an update five minutes before your sister calls!',
        },
        {
          nl: 'Krijgt u een mail van iemand die u niet kent, met een link erin? Klik nooit op die link, want er kan een virus in zitten. Verwijder de mail meteen. Soms staat er ook op het scherm: “Uw laptop heeft een virus! Klik hier!” Ook dan klikt u niet: dat bericht is bijna nooit waar. Wilt u weten wat voor weer het in Spanje is? Gebruik dan de zoekmachine, en klik op een website die u kent.',
          en: 'Do you get an e-mail from someone you don’t know, with a link in it? Never click on that link, because there may be a virus in it. Delete the e-mail at once. Sometimes the screen also says: “Your laptop has a virus! Click here!” Then, too, you don’t click: that message is almost never true. Do you want to know what the weather is like in Spain? Then use the search engine, and click on a website you know.',
        },
        {
          nl: 'Als u klaar bent met bellen, klikt u op de rode knop. Wilt u de app sluiten? Log dan eerst uit. Zo kan niemand anders uw account gebruiken. Werkt er iets niet? Bel mij dan, of klop op mijn deur: ik woon maar twee huizen verder. Veel plezier met bellen! Groeten, Bram. Nog iets: uw zus heeft ook een nieuwe laptop gekocht, zegt u? Misschien moet ik haar ook een brief sturen.',
          en: 'When you have finished calling, click on the red button. Do you want to close the app? Then log out first. That way nobody else can use your account. Is something not working? Then call me, or knock on my door: I live only two houses further on. Enjoy your calls! Best wishes, Bram. One more thing: your sister has bought a new laptop too, you say? Perhaps I should send her a letter as well.',
        },
      ],
      glossary: [
        { nl: 'knop', en: 'button (de knop)' },
        { nl: 'klop', en: 'knock (kloppen: op de deur kloppen = to knock on the door)' },
        { nl: 'plezier', en: 'pleasure, fun (het plezier; veel plezier = enjoy)' },
      ],
      items: [
        { paragraph: 0, nl: 'Waarom schrijft Bram alles op papier?', answer: 'Omdat meneer Claes het gevraagd heeft.', accept: ['Omdat meneer Claes het heeft gevraagd.', 'Meneer Claes heeft het gevraagd.', 'Meneer Claes heeft het hem gevraagd.', 'Omdat hij het gevraagd heeft.', 'Omdat meneer Claes het hem gevraagd heeft.', 'Omdat meneer Claes hem dat gevraagd heeft.', 'Omdat meneer Claes erom gevraagd heeft.', 'Zodat meneer Claes met zijn zus in Spanje kan bellen.'] },
        { paragraph: 0, nl: 'Wat moet meneer Claes onthouden?', answer: 'Niets.', accept: ['Niks.', 'Hij hoeft niets te onthouden.', 'Meneer Claes hoeft niets te onthouden.', 'Hij moet niets onthouden.', 'Meneer Claes moet niets onthouden.'] },
        { paragraph: 1, nl: 'Wat doet meneer Claes, als de batterij bijna leeg is?', answer: 'Hij doet de stekker in het stopcontact en laadt de laptop op.', accept: ['Hij laadt de laptop op.', 'Hij laadt hem op.', 'Hij laadt de laptop op, voordat hij begint.', 'De laptop opladen.', 'Hij moet de laptop opladen.', 'De stekker in het stopcontact doen en de laptop opladen.', 'De stekker in het stopcontact doen.', 'Hij doet de stekker in het stopcontact.', 'Hij doet de stekker in het stopcontact en hij laadt de laptop op.', 'Hij doet de stekker in het stopcontact en laadt de laptop op, voordat hij begint.', 'Hij moet de stekker in het stopcontact doen en de laptop opladen.', 'Meneer Claes laadt de laptop op.', 'Meneer Claes doet de stekker in het stopcontact en laadt de laptop op.'] },
        { paragraph: 1, nl: 'Waar staat het wachtwoord van de wifi?', answer: 'Het staat onder aan het papier.', accept: ['Onder aan het papier.', 'Onder aan dit papier.', 'Het staat onder aan dit papier.', 'Het wachtwoord staat onder aan het papier.', 'Het wachtwoord van de wifi staat onder aan het papier.'] },
        { paragraph: 2, nl: 'Wat is de gebruikersnaam van meneer Claes?', answer: 'Zijn naam met het jaar waarin hij geboren is.', accept: ['Zijn gebruikersnaam is zijn naam met het jaar waarin hij geboren is.', 'Zijn naam met het jaar waarin hij is geboren.', 'Zijn naam en het jaar waarin hij geboren is.', 'Zijn naam en het jaar waarin hij is geboren.', 'Zijn gebruikersnaam is zijn naam en het jaar waarin hij geboren is.'] },
        { paragraph: 2, nl: 'Hoe komt het wachtwoord in de app?', answer: 'Hij kopieert het uit de mail en plakt het in de app.', accept: ['Kopiëren en plakken.', 'Hij kopieert het en plakt het in de app.', 'Hij kopieert het uit de mail en plakt het.', 'Hij kopieert het wachtwoord uit de mail en plakt het in de app.', 'Meneer Claes kopieert het uit de mail en plakt het in de app.', 'Meneer Claes kopieert het wachtwoord uit de mail en plakt het in de app.', 'Kopiëren uit de mail en plakken in de app.', 'Hij plakt het in de app.'] },
        { paragraph: 3, nl: 'Waar klikt meneer Claes op om te bellen?', answer: 'Op de naam van zijn zus en dan op de groene knop.', accept: ['Op de groene knop.', 'Hij klikt op de naam van zijn zus en dan op de groene knop.', 'Hij klikt op de naam van zijn zus en op de groene knop.', 'Op de naam van zijn zus en op de groene knop.', 'Eerst op de naam van zijn zus en dan op de groene knop.', 'Hij klikt op de groene knop.'] },
        { paragraph: 3, nl: 'Waarom hoort zijn zus hem soms niet?', answer: 'De microfoon staat uit.', accept: ['Omdat de microfoon uit staat.', 'Dan staat de microfoon uit.', 'Omdat de microfoon nog uit staat.', 'Omdat zijn microfoon uit staat.', 'De microfoon staat nog uit.', 'Zijn microfoon staat uit.'] },
        { paragraph: 4, nl: 'Waarom moet meneer Claes een update altijd installeren?', answer: 'Omdat een update de software beter maakt.', accept: ['Een update maakt de software beter.', 'Omdat de update de software beter maakt.', 'Omdat de software dan beter is.'] },
        { paragraph: 4, nl: 'Wat mag hij tijdens een update niet met de stekker doen?', answer: 'Hij mag de stekker niet uit het stopcontact halen.', accept: ['De stekker uit het stopcontact halen.', 'De stekker niet uit het stopcontact halen.', 'Uit het stopcontact halen.', 'Hij mag hem niet uit het stopcontact halen.', 'Meneer Claes mag de stekker niet uit het stopcontact halen.'] },
        { paragraph: 5, nl: 'Waarom klikt hij niet op een link van iemand die hij niet kent?', answer: 'Omdat er een virus in kan zitten.', accept: ['Er kan een virus in zitten.', 'Er kan een virus in de link zitten.', 'Omdat er misschien een virus in zit.', 'Omdat er een virus in de link kan zitten.', 'Omdat er een virus in zou kunnen zitten.', 'Omdat er misschien een virus in de link zit.'] },
        { paragraph: 5, nl: 'Waarmee zoekt hij het weer in Spanje?', answer: 'Met de zoekmachine.', accept: ['Met een zoekmachine.', 'De zoekmachine.', 'Hij zoekt het met de zoekmachine.', 'Hij gebruikt de zoekmachine.', 'Met de zoekmachine en een website die hij kent.'] },
        { paragraph: 6, nl: 'Wat moet hij doen, voordat hij de app sluit?', answer: 'Hij moet eerst uitloggen.', accept: ['Uitloggen.', 'Eerst uitloggen.', 'Hij moet uitloggen.', 'Hij logt eerst uit.', 'Meneer Claes moet eerst uitloggen.'] },
        { paragraph: 6, nl: 'Waarom moet hij uitloggen?', answer: 'Zodat niemand anders zijn account kan gebruiken.', accept: ['Zo kan niemand anders zijn account gebruiken.', 'Dan kan niemand anders zijn account gebruiken.', 'Omdat niemand anders zijn account mag gebruiken.', 'Zodat niemand anders zijn account gebruikt.', 'Zodat niemand zijn account kan gebruiken.', 'Omdat anders iemand anders zijn account kan gebruiken.'] },
      ],
    },
    dutchOnly: [
      {
        type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
        instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
        items: [
          { nl: 'Wat doe je in het stopcontact, als de batterij van je laptop leeg is?', answer: 'de stekker', accept: ['stekker', 'een stekker'] },
          { nl: 'Hoe heet de naam waarmee je in een app inlogt?', answer: 'de gebruikersnaam', accept: ['gebruikersnaam', 'een gebruikersnaam'] },
          { nl: 'Hoe heet de website waarmee je iets op het internet zoekt?', answer: 'de zoekmachine', accept: ['zoekmachine', 'een zoekmachine'] },
          { nl: 'Wat zit er boven je scherm, zodat je collega’s je kunnen zien?', answer: 'de webcam', accept: ['webcam', 'een webcam'] },
          { nl: 'Waarin spreek je, zodat iedereen in de zaal je kan horen?', answer: 'de microfoon', accept: ['microfoon', 'een microfoon', 'in de microfoon'] },
          { nl: 'Wat kan er in een link zitten en maakt je computer langzaam?', answer: 'het virus', accept: ['virus', 'een virus'] },
        ],
      },
      {
        type: 'drill', title: 'Zeg het anders',
        instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
        items: [
          { nl: 'Bram installeert de app.', task: 'Begin met: Gisteren heeft Bram …', answer: 'Gisteren heeft Bram de app geïnstalleerd.' },
          { nl: 'Dit is de link. Meneer Claes heeft op de link geklikt.', task: 'Zeg het in één zin, met waarop', answer: 'Dit is de link waarop meneer Claes geklikt heeft.', accept: ['Dit is de link waarop meneer Claes heeft geklikt.', 'Dit is de link waar meneer Claes op geklikt heeft.', 'Dit is de link waar meneer Claes op heeft geklikt.'] },
          { nl: 'De batterij van je telefoon is leeg. Doe de stekker in het stopcontact.', task: 'Zeg de tweede zin anders, met opladen', answer: 'Laad je telefoon op.', accept: ['Laad jouw telefoon op.', 'Laad de telefoon op.', 'Laad hem op.', 'Laad je telefoon dan op.', 'Laad de batterij op.', 'Laad de batterij van je telefoon op.'] },
          { nl: 'Haal die oude app van je laptop.', task: 'Zeg het anders, met verwijderen', answer: 'Verwijder die oude app.', accept: ['Verwijder die oude app van je laptop.', 'Verwijder die oude app van jouw laptop.', 'Verwijder die app.', 'Verwijder die oude app van de laptop.'] },
          { nl: 'Heb jij de update al geïnstalleerd?', task: 'Zeg het formeel, met u', answer: 'Heeft u de update al geïnstalleerd?', accept: ['Hebt u de update al geïnstalleerd?'] },
          { nl: 'Meneer Claes hoort zijn zus niet. De luidspreker staat uit.', task: 'Zeg het in één zin, met want', answer: 'Meneer Claes hoort zijn zus niet, want de luidspreker staat uit.', accept: ['Hij hoort zijn zus niet, want de luidspreker staat uit.', 'Meneer Claes hoort zijn zus niet, want zijn luidspreker staat uit.'] },
        ],
      },
    ],
  },
  // ——— B2 · lesson 32: the newspaper on the car-free centre ———
  mening: {
    reading: {
      type: 'reading', title: 'Leuven verdeeld over autovrij centrum',
      instruction: 'A week after the discussion in the café, the local paper writes about the plan. Read the article one paragraph at a time and answer the questions in Dutch. Watch how each side’s opinion is reported, and every linking word (bovendien, echter, immers, enerzijds … anderzijds).',
      paragraphs: [
        {
          nl: 'De stad Leuven wil het hele centrum autovrij maken. Volgens het plan mogen er over twee jaar in de straten rond de Grote Markt geen auto’s meer rijden. Bussen, fietsers en voetgangers zijn er wel welkom. Het plan wordt op 15 maart in de gemeenteraad besproken, maar in de stad is er nu al veel discussie over: in het café, in de winkels en op school. Wij vroegen mensen uit Leuven naar hun mening.',
          en: 'The city of Leuven wants to make the whole centre car-free. According to the plan, in two years’ time cars will no longer be allowed to drive in the streets around the Grote Markt. Buses, cyclists and pedestrians will still be welcome there. The plan will be discussed in the city council on 15 March, but there is already a lot of discussion about it in the city: in the café, in the shops and at school. We asked people from Leuven for their opinion.',
        },
        {
          nl: 'Eerst de cijfers. Volgens de stad rijden er elke dag ongeveer 20.000 auto’s door het centrum. In de spits, tussen acht en negen uur ’s ochtends, zijn het er ongeveer 2.000: meer dan dertig per minuut. Bijna de helft daarvan stopt er niet: voor die auto’s is de weg door het centrum gewoon korter dan de weg rond de stad. Die moeten in de toekomst over de ring rijden. Voor de andere helft, de mensen die echt in het centrum moeten zijn, komen er parkeerplaatsen buiten het centrum.',
          en: 'First the figures. According to the city, about 20,000 cars drive through the centre every day. In the rush hour, between eight and nine in the morning, there are about 2,000: more than thirty a minute. Almost half of them do not stop there: for those cars the road through the centre is simply shorter than the road around the city. In future they will have to use the ring road. For the other half, the people who really need to be in the centre, there will be car parks outside the centre.',
        },
        {
          nl: 'De mensen die voor het plan zijn, vinden het verkeer in het centrum nu te druk en te gevaarlijk. Vorig jaar waren er in de smalle straten rond de markt 46 ongelukken met fietsers en voetgangers. Bovendien is het er nooit rustig: er is lawaai van de vroege ochtend tot laat in de avond. “Ik fiets elke dag door het centrum, en ik ben al twee keer bijna onder een auto gekomen”, zegt Emma. “Een autovrij centrum is veiliger, en het is beter voor de kinderen. Die kunnen dan eindelijk rustig op straat spelen.”',
          en: 'The people who are for the plan find the traffic in the centre too busy and too dangerous today. Last year there were 46 accidents involving cyclists and pedestrians in the narrow streets around the market. Moreover, it is never quiet there: there is noise from early morning until late evening. “I cycle through the centre every day, and twice I have almost ended up under a car,” says Emma. “A car-free centre is safer, and it is better for the children. They can then finally play quietly in the street.”',
        },
        {
          nl: 'De handelaars zijn echter niet overtuigd. Volgens hen komt een op de drie klanten met de auto naar het centrum. “Als die klanten hier niet meer kunnen parkeren, rijden ze naar een winkelcentrum buiten de stad”, zegt de eigenaar van een kleine winkel aan de Grote Markt. “Daar kun je immers vlak bij de deur parkeren, en het kost niets. Natuurlijk wil ik ook rustige straten. Maar als er geen klanten meer komen, is mijn winkel over twee jaar gesloten.”',
          en: 'The shopkeepers, however, are not convinced. According to them, one in three customers comes to the centre by car. “If those customers can no longer park here, they will drive to a shopping centre outside the city,” says the owner of a small shop on the Grote Markt. “After all, there you can park right by the door, and it costs nothing. Of course I want quiet streets too. But if no customers come any more, my shop will be closed in two years.”',
        },
        {
          nl: 'Ook in het ziekenhuis wordt er over het plan gepraat. Tom, verpleegkundige, ziet enerzijds de voordelen: “Minder verkeer geeft minder ongelukken, en die zien wij elke week op de spoedgevallen.” Anderzijds ziet hij ook een groot nadeel: “Een ambulance moet altijd overal kunnen komen. En wat met oudere mensen die niet meer kunnen fietsen of ver kunnen lopen?” De stad zegt dat ambulances en de brandweer altijd in het centrum mogen rijden, en dat er voor oudere mensen kleine elektrische bussen komen.',
          en: 'In the hospital, too, people are talking about the plan. Tom, a nurse, sees the advantages on the one hand: “Less traffic means fewer accidents, and we see those every week in A&E.” On the other hand he also sees a big disadvantage: “An ambulance must always be able to get everywhere. And what about older people who can no longer cycle or walk far?” The city says that ambulances and the fire brigade will always be allowed to drive in the centre, and that there will be small electric buses for older people.',
        },
        {
          nl: 'De stad heeft ook een oplossing voor de klanten met een auto. Buiten het centrum komen drie grote parkeerplaatsen, met elke tien minuten een bus naar de Grote Markt. Een redelijke oplossing, vinden veel mensen. Toch gaan niet alle handelaars ermee akkoord. “Wie neemt er met vijf zakken boodschappen de bus?”, vraagt de eigenaar van de winkel aan de markt. Ook over de winkels zelf is er nog discussie: volgens het plan mogen zij enkel ’s ochtends tussen zes en tien uur leveringen krijgen.',
          en: 'The city also has a solution for customers with a car. Outside the centre there will be three large car parks, with a bus to the Grote Markt every ten minutes. A reasonable solution, many people think. Even so, not all shopkeepers agree to it. “Who takes the bus with five bags of shopping?” asks the owner of the shop on the market square. There is also still discussion about the shops themselves: according to the plan they may only receive deliveries in the morning, between six and ten o’clock.',
        },
        {
          nl: 'De krant vroeg zelf 600 mensen uit Leuven naar hun mening. Van hen is 52 procent het eens met het plan, 38 procent is het er niet mee eens, en 10 procent weet het nog niet. Maar er is een groot verschil tussen jong en oud: van de mensen onder de dertig is twee derde voor het plan, van de mensen boven de zestig maar een op de drie. En van de mensen die in het centrum wonen, is bijna 70 procent voor.',
          en: 'The paper itself asked 600 people from Leuven for their opinion. Of them, 52 per cent agree with the plan, 38 per cent disagree with it, and 10 per cent do not know yet. But there is a big difference between young and old: of the people under thirty, two thirds are for the plan; of the people over sixty, only one in three. And of the people who live in the centre, almost 70 per cent are for it.',
        },
        {
          nl: 'Er zijn ook mensen die van mening veranderd zijn. Bram, ingenieur bij een bedrijf dat elektrische fietsen ontwerpt, was een jaar geleden nog tegen. “Toen werkte ik nog in Brussel, en ik had nog geen fiets. Nu fiets ik naar mijn werk, en ik ben er in twintig minuten.” Hij lacht: “Mijn vrienden zeggen dat dat geen eerlijk argument is, want ik werk bij een bedrijf dat fietsen maakt.” In maart beslist de gemeenteraad. Zeker is dat er in Leuven nog lang over het plan gepraat zal worden.',
          en: 'There are also people who have changed their minds. Bram, an engineer at a company that designs electric bikes, was still against it a year ago. “Back then I was still working in Brussels, and I didn’t have a bike yet. Now I cycle to work, and I’m there in twenty minutes.” He laughs: “My friends say that is not a fair argument, because I work for a company that makes bikes.” In March the city council decides. What is certain is that people in Leuven will be talking about the plan for a long time yet.',
        },
      ],
      glossary: [
        { nl: 'de gemeenteraad', en: 'city council' },
        { nl: 'gewoon', en: 'simply; ordinary' },
        { nl: 'de toekomst', en: 'future (in de toekomst = in future)' },
        { nl: 'vlak bij', en: 'right next to, very close to' },
        { nl: 'verschil', en: 'difference (het verschil)' },
        { nl: 'zelf', en: 'itself, themselves (de krant zelf = the paper itself)' },
        { nl: 'procent', en: 'per cent (%)' },
      ],
      items: [
        { paragraph: 0, nl: 'Wat wil de stad Leuven met het centrum doen?', answer: 'De stad wil het hele centrum autovrij maken.', accept: ['Het centrum autovrij maken.', 'Het hele centrum autovrij maken.', 'Autovrij maken.', 'De stad wil het centrum autovrij maken.', 'Leuven wil het hele centrum autovrij maken.', 'Leuven wil het centrum autovrij maken.', 'De stad Leuven wil het hele centrum autovrij maken.', 'Ze wil het hele centrum autovrij maken.', 'Ze wil het centrum autovrij maken.'] },
        { paragraph: 0, nl: 'Wanneer wordt het plan besproken, en door wie?', answer: 'Het plan wordt op 15 maart in de gemeenteraad besproken.', accept: ['Op 15 maart, in de gemeenteraad.', 'Op 15 maart door de gemeenteraad.', 'Op vijftien maart door de gemeenteraad.', 'Het wordt op 15 maart in de gemeenteraad besproken.', 'Het wordt op 15 maart door de gemeenteraad besproken.', 'Op vijftien maart in de gemeenteraad.', 'Het plan wordt op vijftien maart in de gemeenteraad besproken.', 'Het plan wordt op 15 maart door de gemeenteraad besproken.', 'Het plan wordt op vijftien maart door de gemeenteraad besproken.', 'De gemeenteraad bespreekt het plan op 15 maart.', 'Op 15 maart bespreekt de gemeenteraad het plan.'] },
        { paragraph: 1, nl: 'Waarom rijdt bijna de helft van de auto’s door het centrum, zonder er te stoppen?', answer: 'Omdat de weg door het centrum korter is dan de weg rond de stad.', accept: ['De weg door het centrum is korter dan de weg rond de stad.', 'De weg door het centrum is korter.', 'Omdat de weg door het centrum korter is.', 'Omdat de weg door het centrum gewoon korter is.', 'Omdat die weg korter is.', 'Omdat het korter is.', 'Omdat de weg door het centrum gewoon korter is dan de weg rond de stad.', 'Omdat de weg rond de stad langer is.'] },
        { paragraph: 1, nl: 'Waar moeten die auto’s in de toekomst rijden?', answer: 'Zij moeten over de ring rijden.', accept: ['Over de ring.', 'Over de ring rijden.', 'Die moeten over de ring rijden.', 'Die moeten in de toekomst over de ring rijden.', 'In de toekomst moeten zij over de ring rijden.', 'Zij moeten in de toekomst over de ring rijden.', 'Ze moeten over de ring rond de stad rijden.', 'Over de ring rond de stad.', 'Rond de stad, over de ring.'] },
        { paragraph: 2, nl: 'Welke argumenten hebben de mensen die voor het plan zijn?', answer: 'Het verkeer is te druk en te gevaarlijk, en het is er nooit rustig.', accept: ['Het verkeer is te druk en te gevaarlijk.', 'Het verkeer is te gevaarlijk, en er is veel lawaai.', 'Het verkeer is gevaarlijk, en er is veel lawaai.', 'Het verkeer is te druk en te gevaarlijk, en er is veel lawaai.', 'Het verkeer is te druk en te gevaarlijk, en er is lawaai.', 'Het verkeer is gevaarlijk en het is er nooit rustig.', 'Het verkeer is te gevaarlijk en er zijn veel ongelukken.', 'Het verkeer is te druk en te gevaarlijk, en er zijn veel ongelukken.', 'Er zijn veel ongelukken en er is veel lawaai.', 'Een autovrij centrum is veiliger en beter voor de kinderen.', 'Een autovrij centrum is veiliger, en het is beter voor de kinderen.'] },
        { paragraph: 2, nl: 'Wat is Emma al twee keer bijna gebeurd?', answer: 'Zij is al twee keer bijna onder een auto gekomen.', accept: ['Zij is bijna onder een auto gekomen.', 'Zij is twee keer bijna onder een auto gekomen.', 'Bijna onder een auto komen.', 'Bijna onder een auto gekomen.', 'Emma is al twee keer bijna onder een auto gekomen.', 'Emma is twee keer bijna onder een auto gekomen.', 'Emma is bijna onder een auto gekomen.'] },
        { paragraph: 3, nl: 'Waarom zijn de handelaars niet overtuigd?', answer: 'Omdat hun klanten dan naar een winkelcentrum buiten de stad rijden.', accept: ['Omdat hun klanten naar een winkelcentrum buiten de stad zullen rijden.', 'Omdat hun klanten dan naar een winkelcentrum buiten de stad zullen rijden.', 'Omdat klanten dan naar een winkelcentrum buiten de stad rijden.', 'Omdat de klanten dan naar een winkelcentrum buiten de stad rijden.', 'Hun klanten rijden dan naar een winkelcentrum buiten de stad.', 'Zij zijn bang dat hun klanten naar een winkelcentrum buiten de stad rijden.', 'Ze zijn bang dat de klanten niet meer komen.', 'Zij zijn bang dat er geen klanten meer komen.', 'Omdat er dan geen klanten meer komen.', 'Omdat een op de drie klanten met de auto komt.', 'Omdat een op de drie klanten met de auto naar het centrum komt.', 'Een op de drie klanten komt met de auto.', 'Omdat de klanten niet meer kunnen parkeren.', 'Omdat de klanten hier niet meer kunnen parkeren.'] },
        { paragraph: 3, nl: 'Wat is volgens de eigenaar het voordeel van een winkelcentrum buiten de stad?', answer: 'Je kunt er vlak bij de deur parkeren, en het kost niets.', accept: ['Je kunt daar vlak bij de deur parkeren en het kost niets.', 'Je kunt vlak bij de deur parkeren, en het kost niets.', 'Je kunt er vlak bij de deur parkeren.', 'Je kunt vlak bij de deur parkeren.', 'Parkeren kost er niets.', 'Parkeren kost niets.', 'Daar kun je vlak bij de deur parkeren, en het kost niets.', 'Daar kun je vlak bij de deur parkeren.', 'Je kunt er parkeren, en het kost niets.'] },
        { paragraph: 4, nl: 'Welk groot nadeel ziet Tom?', answer: 'Een ambulance moet altijd overal kunnen komen.', accept: ['Een ambulance moet overal kunnen komen.', 'Ambulances moeten altijd overal kunnen komen.', 'Ambulances moeten overal kunnen komen.', 'Een ambulance kan misschien niet overal komen.', 'Ambulances kunnen misschien niet overal komen.', 'Een ambulance moet altijd overal kunnen komen, en oudere mensen kunnen niet altijd fietsen.', 'Een ambulance moet altijd overal kunnen komen, en oudere mensen kunnen niet meer fietsen of ver lopen.'] },
        { paragraph: 4, nl: 'Wat belooft de stad voor oudere mensen?', answer: 'Er komen kleine elektrische bussen voor oudere mensen.', accept: ['Kleine elektrische bussen.', 'Kleine elektrische bussen voor oudere mensen.', 'Elektrische bussen.', 'Er komen kleine elektrische bussen.', 'De stad belooft kleine elektrische bussen.', 'Voor oudere mensen komen er kleine elektrische bussen.', 'Er komen voor oudere mensen kleine elektrische bussen.'] },
        { paragraph: 5, nl: 'Welke oplossing heeft de stad voor de klanten met een auto?', answer: 'Er komen drie grote parkeerplaatsen buiten het centrum, met elke tien minuten een bus naar de Grote Markt.', accept: ['Drie grote parkeerplaatsen buiten het centrum, met een bus naar de Grote Markt.', 'Drie grote parkeerplaatsen buiten het centrum.', 'Drie grote parkeerplaatsen buiten het centrum, met elke tien minuten een bus.', 'Parkeerplaatsen buiten het centrum, met elke tien minuten een bus.', 'Parkeerplaatsen buiten het centrum.', 'Drie grote parkeerplaatsen buiten het centrum, met elke tien minuten een bus naar de Grote Markt.', 'Drie parkeerplaatsen buiten het centrum, met elke tien minuten een bus naar de Grote Markt.', 'Parkeerplaatsen buiten het centrum en een bus naar de Grote Markt.', 'Drie parkeerplaatsen buiten het centrum en een bus.', 'Er komen drie grote parkeerplaatsen buiten het centrum, met een bus naar de Grote Markt.', 'Er komen drie grote parkeerplaatsen buiten het centrum.'] },
        { paragraph: 5, nl: 'Wanneer mogen de winkels leveringen krijgen?', answer: 'Enkel ’s ochtends tussen zes en tien uur.', accept: ['’s Ochtends tussen zes en tien uur.', 'Tussen zes en tien uur ’s ochtends.', 'Enkel tussen zes en tien uur ’s ochtends.', 'Van zes tot tien uur ’s ochtends.', '’s Ochtends van zes tot tien uur.', 'Tussen 6 en 10 uur ’s ochtends.', '’s Ochtends tussen 6 en 10 uur.', 'Zij mogen enkel ’s ochtends tussen zes en tien uur leveringen krijgen.', 'Tussen zes en tien uur.'] },
        { paragraph: 6, nl: 'Hoeveel procent van de mensen is het niet met het plan eens?', answer: '38 procent.', accept: ['38%', '38 %', '38 procent van de mensen.', '38% van de mensen.', '38 procent is het er niet mee eens.', '38% is het er niet mee eens.', '38 procent is het niet met het plan eens.', '38% is het niet met het plan eens.', '38 procent is het niet eens met het plan.'] },
        { paragraph: 6, nl: 'Van welke groep is twee derde voor het plan?', answer: 'Van de mensen onder de dertig.', accept: ['De mensen onder de dertig.', 'Mensen onder de dertig.', 'Van mensen onder de dertig.', 'Van de mensen onder de 30.', 'De mensen onder de 30.', 'Van de jonge mensen.', 'De jonge mensen.', 'Jonge mensen.', 'Van de mensen onder de dertig is twee derde voor het plan.'] },
        { paragraph: 7, nl: 'Waarom is Bram van mening veranderd?', answer: 'Omdat hij nu naar zijn werk fietst.', accept: ['Hij fietst nu naar zijn werk.', 'Hij fietst nu.', 'Bram fietst nu naar zijn werk.', 'Omdat hij nu fietst.', 'Omdat hij nu een fiets heeft.', 'Omdat hij nu een fiets heeft en naar zijn werk fietst.', 'Omdat hij nu elke dag naar zijn werk fietst.', 'Omdat hij nu naar zijn werk fietst en er in twintig minuten is.', 'Omdat Bram nu naar zijn werk fietst.'] },
        { paragraph: 7, nl: 'Waarom vinden zijn vrienden zijn argument niet eerlijk?', answer: 'Omdat hij bij een bedrijf werkt dat fietsen maakt.', accept: ['Hij werkt bij een bedrijf dat fietsen maakt.', 'Omdat Bram bij een bedrijf werkt dat fietsen maakt.', 'Omdat hij bij een bedrijf werkt dat fietsen ontwerpt.', 'Omdat Bram bij een bedrijf werkt dat fietsen ontwerpt.', 'Omdat hij bij een bedrijf werkt dat elektrische fietsen ontwerpt.', 'Omdat hij bij een bedrijf werkt dat elektrische fietsen maakt.', 'Omdat hij voor een bedrijf werkt dat fietsen maakt.', 'Omdat hij voor een bedrijf werkt dat fietsen ontwerpt.'] },
      ],
    },
    dutchOnly: [
      {
        type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
        instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
        items: [
          { nl: 'Hoe heet een gesprek waarin mensen met andere meningen met elkaar praten?', answer: 'de discussie', accept: ['discussie', 'een discussie'] },
          { nl: 'Wat geef je om te tonen dat jouw mening goed is?', answer: 'het argument', accept: ['argument', 'een argument', 'argumenten', 'de argumenten'] },
          { nl: 'Hoe heet de goede kant van een plan?', answer: 'het voordeel', accept: ['voordeel', 'een voordeel'] },
          { nl: 'Hoe heet iemand die een winkel heeft? De krant gebruikt dit woord.', answer: 'de handelaar', accept: ['handelaar', 'een handelaar', 'de winkelier', 'winkelier', 'de eigenaar', 'eigenaar'] },
          { nl: 'In een centrum mogen geen auto’s rijden. Welk woord zegt dat over het centrum?', task: 'Noem het woord', answer: 'autovrij', accept: ['een autovrij centrum', 'het autovrije centrum', 'autovrij centrum', 'het centrum is autovrij'] },
        ],
      },
      {
        type: 'drill', title: 'Zeg het anders',
        instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
        items: [
          { nl: 'Ik denk dat het plan goed is.', task: 'Zeg het anders, met volgens mij', answer: 'Volgens mij is het plan goed.', accept: ['Het plan is volgens mij goed.'] },
          { nl: 'Jonas vindt het plan niet goed.', task: 'Zeg het anders, met het niet eens zijn', answer: 'Jonas is het niet eens met het plan.', accept: ['Jonas is het niet met het plan eens.', 'Jonas is het er niet mee eens.', 'Hij is het niet eens met het plan.'] },
          { nl: 'Het verkeer is gevaarlijk. Er is ook veel lawaai.', task: 'Zeg het in twee zinnen, met bovendien', answer: 'Het verkeer is gevaarlijk. Bovendien is er veel lawaai.', accept: ['Het verkeer is gevaarlijk, bovendien is er veel lawaai.', 'Het verkeer is gevaarlijk. Er is bovendien veel lawaai.'] },
          { nl: 'Het plan is goed voor de kinderen, maar de handelaars zijn bang.', task: 'Zeg het anders, met echter', answer: 'Het plan is goed voor de kinderen. De handelaars zijn echter bang.', accept: ['Het plan is goed voor de kinderen; de handelaars zijn echter bang.', 'Het plan is goed voor de kinderen, de handelaars zijn echter bang.', 'Het plan is goed voor de kinderen. Echter zijn de handelaars bang.', 'Het plan is goed voor de kinderen. De handelaars echter zijn bang.'] },
          { nl: 'Tom is akkoord met de oplossing van de stad.', task: 'Zeg het anders, met akkoord gaan', answer: 'Tom gaat akkoord met de oplossing van de stad.', accept: ['Tom gaat met de oplossing van de stad akkoord.'] },
          { nl: 'Emma zegt dat het centrum gevaarlijk is, en dat is waar.', task: 'Zeg het anders, met volgens en gelijk hebben', answer: 'Volgens Emma is het centrum gevaarlijk, en zij heeft gelijk.', accept: ['Volgens Emma is het centrum gevaarlijk, en daar heeft zij gelijk in.', 'Volgens Emma is het centrum gevaarlijk, en Emma heeft gelijk.'] },
          { nl: 'Bram had vroeger een andere mening dan nu.', task: 'Zeg het anders, met van mening veranderen', answer: 'Bram is van mening veranderd.', accept: ['Hij is van mening veranderd.'] },
        ],
      },
    ],
  },
  // ——— B2 · practice after lesson 40: Sanne's lab report, with Bram's comments ———
  'b2-krachten': {
    reading: {
      type: 'reading', title: 'Verslag: arbeid op een hellend vlak',
      instruction: 'Bram’s pupil Sanne writes up the experiment they did together, and Bram adds his comments at the end. Read the lab report one section at a time and answer the questions in Dutch. Check the physics as you go: one statement in it is wrong.',
      paragraphs: [
        {
          nl: 'Verslag van Sanne, met opmerkingen van Bram. Vraag: hoeveel arbeid kost het om een blok over een hellend vlak naar boven te trekken, en hoe groot is het rendement? Hypothese: op een hellend vlak heb je minder kracht nodig dan wanneer je het blok recht naar boven trekt, maar je moet over een langere afstand trekken. Zonder wrijving zou de arbeid even groot zijn, of je nu recht naar boven trekt of over de plank. Met wrijving verwachten wij dat het hellend vlak meer arbeid kost, en dat het rendement dus lager is dan 100%.',
          en: 'Report by Sanne, with comments by Bram. Question: how much work does it take to pull a block up an inclined plane, and how large is the efficiency? Hypothesis: on an inclined plane you need less force than when you pull the block straight up, but you have to pull over a longer distance. Without friction the work would be the same, whether you pull straight up or along the plank. With friction we expect the inclined plane to take more work, and the efficiency therefore to be lower than 100%.',
        },
        {
          nl: 'Methode: wij gebruiken een houten plank, drie dikke boeken, een blok, een karretje met kogellagers, een krachtmeter en een liniaal. Eén kant van de plank, die 1,20 meter lang is, wordt op de boeken gelegd, zodat die kant 0,30 meter hoger ligt dan de andere. Het blok heeft een massa van 2,0 kilo. Met een krachtmeter wordt het blok langzaam en met dezelfde snelheid naar boven getrokken; de krachtmeter wordt evenwijdig aan de plank gehouden. Vervolgens wordt dezelfde proef gedaan met een karretje van 2,0 kilo, dat op kogellagers rijdt. Elke meting wordt drie keer herhaald, en van de drie resultaten nemen wij het gemiddelde.',
          en: 'Method: we use a wooden plank, three thick books, a block, a cart with ball bearings, a spring balance and a ruler. One end of the plank, which is 1.20 metres long, is laid on the books, so that this end is 0.30 metres higher than the other. The block has a mass of 2.0 kilos. With a spring balance the block is pulled up slowly and at the same speed; the spring balance is held parallel to the plank. Then the same experiment is done with a 2.0-kilo cart that runs on ball bearings. Each measurement is repeated three times, and we take the average of the three results.',
        },
        {
          nl: 'Metingen: voor het blok meten wij 10,3, 10,6 en 10,6 newton, dus gemiddeld 10,5 newton; voor het karretje 5,0, 5,2 en 5,1 newton, dus gemiddeld 5,1 newton. Eerst berekenen wij de zwaartekracht: massa × valversnelling = 2,0 × 9,81 = 19,6 newton. Wie het blok recht naar boven trekt, heeft dus 19,6 newton nodig; op het hellend vlak is dat veel minder. Omdat het blok met dezelfde snelheid beweegt, is de resulterende kracht nul: de krachtmeter trekt even hard naar boven als het deel van de zwaartekracht evenwijdig aan de plank en de wrijving samen naar beneden trekken. De normaalkracht op het blok is even groot als de zwaartekracht: ook 19,6 newton.',
          en: 'Measurements: for the block we measure 10.3, 10.6 and 10.6 newtons, so 10.5 newtons on average; for the cart 5.0, 5.2 and 5.1 newtons, so 5.1 newtons on average. First we calculate the force of gravity: mass × acceleration of free fall = 2.0 × 9.81 = 19.6 newtons. Anyone who pulls the block straight up therefore needs 19.6 newtons; on the inclined plane that is much less. Because the block moves at the same speed, the resultant force is zero: the spring balance pulls up the slope just as hard as the part of gravity parallel to the plank and the friction together pull down it. The normal force on the block is as large as the force of gravity: 19.6 newtons as well.',
        },
        {
          nl: 'Berekeningen: vervolgens berekenen wij de arbeid, want arbeid = kracht × afstand. Recht naar boven: 19,6 × 0,30 = 5,88 joule. Dat is de nuttige arbeid: de energie van het blok wordt 5,88 joule groter, of het nu recht naar boven gaat of over de plank. Over de plank doen wij 10,5 × 1,20 = 12,6 joule arbeid. Het rendement is de nuttige arbeid gedeeld door de arbeid die wij echt gedaan hebben: 5,88 / 12,6 = 0,47, dus 47%. Voor het karretje vinden wij 5,1 × 1,20 = 6,12 joule, en een rendement van 5,88 / 6,12 = 0,96, dus 96%.',
          en: 'Calculations: next we calculate the work, because work = force × distance. Straight up: 19.6 × 0.30 = 5.88 joules. That is the useful work: the energy of the block increases by 5.88 joules, whether it goes straight up or along the plank. Along the plank we do 10.5 × 1.20 = 12.6 joules of work. The efficiency is the useful work divided by the work we really did: 5.88 / 12.6 = 0.47, so 47%. For the cart we find 5.1 × 1.20 = 6.12 joules, and an efficiency of 5.88 / 6.12 = 0.96, so 96%.',
        },
        {
          nl: 'Conclusie: onze hypothese klopt. Op het hellend vlak hebben wij minder kracht nodig, maar over een langere afstand: de afstand over de plank (1,20 meter) is vier keer zo groot als de afstand recht naar boven (0,30 meter). Zonder wrijving zou de kracht dus vier keer zo klein zijn: 19,6 / 4 = 4,9 newton. Met het karretje komen wij daar heel dichtbij. Het blok lijkt echter veel meer wrijving te hebben: de wrijving op het blok is ongeveer 10,5 − 4,9 = 5,6 newton, en meer dan de helft van de arbeid gaat verloren. Die energie is niet weg: zij wordt warmte, en het blok en de plank worden een beetje warmer.',
          en: 'Conclusion: our hypothesis is correct. On the inclined plane we need less force, but over a longer distance: the distance along the plank (1.20 metres) is four times as large as the distance straight up (0.30 metres). Without friction the force would therefore be four times as small: 19.6 / 4 = 4.9 newtons. With the cart we come very close to that. The block, however, seems to have much more friction: the friction on the block is about 10.5 − 4.9 = 5.6 newtons, and more than half of the work is lost. That energy has not disappeared: it becomes heat, and the block and the plank get a little warmer.',
        },
        {
          nl: 'Fouten: ons resultaat is niet helemaal nauwkeurig. Een krachtmeter lezen terwijl je trekt, is moeilijk, want de krachtmeter beweegt mee. Daarom werd elke meting drie keer herhaald. Misschien hebben wij ook niet altijd precies evenwijdig aan de plank getrokken; dan klopt de gemeten kracht niet helemaal. Het kleine verschil bij het karretje zou door de wrijving in de kogellagers kunnen komen: ook kogellagers hebben een beetje wrijving. De luchtweerstand hebben wij verwaarloosd, omdat het blok heel langzaam beweegt.',
          en: 'Errors: our result is not completely accurate. Reading a spring balance while you are pulling is difficult, because the spring balance moves too. That is why each measurement was repeated three times. Perhaps we also did not always pull exactly parallel to the plank; then the measured force is not quite right. The small difference with the cart could be caused by the friction in the ball bearings: ball bearings have a little friction too. We neglected air resistance, because the block moves very slowly.',
        },
        {
          nl: 'Opmerkingen van Bram: goed gedaan, Sanne! Je berekeningen kloppen, en je verklaring van de wrijving is heel duidelijk. Eén fout: op een hellend vlak staat de normaalkracht loodrecht op de plank, en daarom is ze kleiner dan de zwaartekracht: 19,6 × de cosinus van de hoek, hier ongeveer 19,0 newton. Nog iets om over na te denken: als je niet meer trekt, blijft het blok op de plank liggen, maar het karretje rijdt naar beneden. Kun je uitleggen waarom? En voor de volgende les: wat gebeurt er met het rendement van het blok, als de hoek van de plank groter wordt? Probeer het eerst te voorspellen, en meet het daarna.',
          en: 'Comments by Bram: well done, Sanne! Your calculations are correct, and your explanation of the friction is very clear. One mistake: on an inclined plane the normal force is perpendicular to the plank, and that is why it is smaller than the force of gravity: 19.6 × the cosine of the angle, here about 19.0 newtons. Something else to think about: when you stop pulling, the block stays on the plank, but the cart runs down. Can you explain why? And for the next lesson: what happens to the efficiency of the block if the angle of the plank gets larger? Try to predict it first, and then measure it.',
        },
      ],
      glossary: [
        { nl: 'krachtmeter', en: 'spring balance, newton meter (de krachtmeter)' },
        { nl: 'karretje', en: 'small cart, trolley (het karretje)' },
        { nl: 'beweegt mee', en: 'moves along with it (meebewegen; … omdat hij meebeweegt)' },
        { nl: 'meebeweegt', en: 'moves along with it, at the end of a clause (meebewegen)' },
      ],
      items: [
        { paragraph: 0, nl: 'Wat verwacht Sanne voor het rendement, als er wrijving is?', answer: 'Zij verwacht dat het rendement lager is dan 100%.', accept: ['Lager dan 100%.', 'Lager dan 100 %.', 'Lager dan 100 procent.', 'Lager dan honderd procent.', 'Het rendement is lager dan 100%.', 'Het rendement is lager dan 100 procent.', 'Dat het rendement lager is dan 100%.', 'Dat het rendement lager is dan 100 procent.', 'Zij verwacht dat het rendement lager dan 100% is.', 'Zij verwacht dat het rendement lager is dan 100 procent.', 'Zij verwacht dat het rendement lager is dan 100 %.', 'Ze verwacht een rendement lager dan 100%.', 'Zij verwacht dat het rendement lager is dan honderd procent.', 'Een rendement lager dan 100%.'] },
        { paragraph: 1, nl: 'Hoe wordt de krachtmeter gehouden?', answer: 'Evenwijdig aan de plank.', accept: ['Evenwijdig met de plank.', 'De krachtmeter wordt evenwijdig aan de plank gehouden.', 'De krachtmeter wordt evenwijdig met de plank gehouden.', 'Hij wordt evenwijdig aan de plank gehouden.', 'Hij wordt evenwijdig met de plank gehouden.'] },
        { paragraph: 1, nl: 'Hoe vaak wordt elke meting herhaald?', answer: 'Drie keer.', accept: ['3 keer.', 'Drie maal.', 'Elke meting wordt drie keer herhaald.', 'Elke meting wordt 3 keer herhaald.', 'Drie keer, en ze nemen het gemiddelde.', 'Drie keer, en dan nemen ze het gemiddelde.'] },
        { paragraph: 2, nl: 'Hoe groot is de zwaartekracht op het blok?', answer: '19,6 newton.', accept: ['19,62 newton.', 'Ongeveer 19,6 newton.', 'De zwaartekracht is 19,6 newton.', 'De zwaartekracht op het blok is 19,6 newton.', 'De zwaartekracht op het blok is ongeveer 19,6 newton.', 'Ze is 19,6 newton.', '2,0 × 9,81 = 19,6 newton.'] },
        { paragraph: 2, nl: 'Waarom is de resulterende kracht op het blok nul?', answer: 'Omdat het blok met dezelfde snelheid beweegt.', accept: ['Het blok beweegt met dezelfde snelheid.', 'Omdat het blok langzaam en met dezelfde snelheid beweegt.', 'Omdat de snelheid niet verandert.', 'Omdat de snelheid hetzelfde blijft.', 'Omdat het blok niet versnelt.', 'Omdat er geen versnelling is.', 'Omdat de versnelling nul is.', 'Omdat de krachtmeter even hard naar boven trekt als de zwaartekracht en de wrijving samen naar beneden trekken.'] },
        { paragraph: 3, nl: 'Hoe groot is de nuttige arbeid?', answer: '5,88 joule.', accept: ['De nuttige arbeid is 5,88 joule.', 'Ongeveer 5,88 joule.', 'Ongeveer 5,9 joule.', '5,9 joule.', 'De nuttige arbeid is ongeveer 5,9 joule.', 'De nuttige arbeid is 5,9 joule.', '19,6 × 0,30 = 5,88 joule.'] },
        { paragraph: 3, nl: 'Hoe groot is het rendement met het karretje?', answer: '96%', accept: ['96 procent.', '96 %', 'Ongeveer 96%.', '0,96', 'Het rendement is 96%.', 'Het rendement is 96 procent.', 'Het rendement met het karretje is 96%.', 'Het rendement met het karretje is 96 procent.', 'Het rendement is 0,96.', '0,96, dus 96%.'] },
        { paragraph: 4, nl: 'Hoe groot zou de kracht zonder wrijving zijn?', answer: '4,9 newton.', accept: ['Ongeveer 4,9 newton.', 'Zonder wrijving zou de kracht 4,9 newton zijn.', 'De kracht zou 4,9 newton zijn.', 'De kracht zou zonder wrijving 4,9 newton zijn.', 'Vier keer zo klein: 4,9 newton.', '19,6 / 4 = 4,9 newton.'] },
        { paragraph: 4, nl: 'Wat gebeurt er met de energie die door de wrijving verloren gaat?', answer: 'Zij wordt warmte.', accept: ['Ze wordt warmte.', 'Die wordt warmte.', 'Warmte.', 'De energie wordt warmte.', 'Het wordt warmte.', 'Ze wordt warmte, en het blok en de plank worden een beetje warmer.', 'Het blok en de plank worden warmer.', 'Het blok en de plank worden een beetje warmer.', 'Zij wordt warmte, en het blok en de plank worden warmer.'] },
        { paragraph: 5, nl: 'Waarom werd elke meting drie keer herhaald?', answer: 'Omdat het moeilijk is om de krachtmeter te lezen terwijl je trekt.', accept: ['Omdat het moeilijk is om een krachtmeter te lezen terwijl je trekt.', 'Omdat het moeilijk is om de krachtmeter te lezen.', 'Omdat de krachtmeter meebeweegt.', 'Omdat de krachtmeter mee beweegt.', 'Omdat de krachtmeter meebeweegt als je trekt.', 'Een krachtmeter lezen terwijl je trekt, is moeilijk.', 'Omdat een krachtmeter lezen terwijl je trekt moeilijk is.', 'Omdat het resultaat niet helemaal nauwkeurig is.'] },
        { paragraph: 5, nl: 'Waarom mag Sanne de luchtweerstand verwaarlozen?', answer: 'Omdat het blok heel langzaam beweegt.', accept: ['Het blok beweegt heel langzaam.', 'Omdat het blok langzaam beweegt.', 'Omdat het blok zo langzaam beweegt.', 'Omdat het blok heel langzaam gaat.'] },
        { paragraph: 6, nl: 'Welke fout maakt Sanne?', answer: 'Zij denkt dat de normaalkracht even groot is als de zwaartekracht.', accept: ['Ze schrijft dat de normaalkracht 19,6 newton is.', 'Zij schrijft dat de normaalkracht even groot is als de zwaartekracht.', 'De normaalkracht is kleiner dan de zwaartekracht.', 'De normaalkracht is niet even groot als de zwaartekracht.', 'De normaalkracht is niet 19,6 newton, maar ongeveer 19,0 newton.', 'De normaalkracht is ongeveer 19,0 newton.', 'De normaalkracht is ongeveer 19 newton.', 'Een fout met de normaalkracht.', 'Zij denkt dat de normaalkracht 19,6 newton is.', 'Een fout over de normaalkracht.'] },
        { paragraph: 6, nl: 'Wat moet Sanne voor de volgende les doen?', answer: 'Zij moet voorspellen wat er met het rendement gebeurt, als de hoek groter wordt, en het daarna meten.', accept: ['Voorspellen en meten.', 'Het rendement voorspellen en daarna meten.', 'Ze moet het eerst voorspellen en het daarna meten.', 'Ze moet het eerst voorspellen en daarna meten.', 'Voorspellen wat er met het rendement gebeurt als de hoek groter wordt, en het daarna meten.', 'Zij moet voorspellen wat er met het rendement van het blok gebeurt als de hoek van de plank groter wordt, en het daarna meten.', 'Zij moet het rendement bij een grotere hoek voorspellen en meten.'] },
      ],
    },
    dutchOnly: [
      {
        type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
        instruction: 'Dutch only. Read each definition and type the term it defines, with de or het.',
        items: [
          { nl: 'Hoe heet de kracht van een tafel op een boek, loodrecht op de tafel?', answer: 'de normaalkracht', accept: ['normaalkracht', 'een normaalkracht'] },
          { nl: 'Hoe heet het punt waar een hefboom om draait?', answer: 'het draaipunt', accept: ['draaipunt', 'een draaipunt'] },
          { nl: 'Hoe heet de nuttige arbeid gedeeld door alle arbeid die je doet?', answer: 'het rendement', accept: ['rendement', 'een rendement'] },
          { nl: 'Hoe heet de arbeid die een motor per seconde doet?', answer: 'het vermogen', accept: ['vermogen', 'een vermogen'] },
          { nl: 'Hoe heet de kracht die alle krachten op een blok samen geven?', answer: 'de resulterende kracht', accept: ['resulterende kracht', 'een resulterende kracht'] },
          { nl: 'Wat zit er in een fiets, zodat de delen met heel weinig wrijving draaien?', answer: 'het kogellager', accept: ['kogellager', 'een kogellager', 'kogellagers', 'de kogellagers'] },
        ],
      },
      {
        type: 'drill', title: 'Zeg het anders',
        instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
        items: [
          { nl: 'Het rendement is waarschijnlijk lager dan 100%.', task: 'Zeg het anders, met lijken … te', answer: 'Het rendement lijkt lager te zijn dan 100%.', accept: ['Het rendement lijkt lager dan 100% te zijn.', 'Het rendement lijkt lager te zijn dan 100 procent.', 'Het rendement lijkt lager dan 100 procent te zijn.', 'Het rendement lijkt lager te zijn dan 100 %.', 'Het rendement lijkt lager dan 100 % te zijn.'] },
          { nl: 'Misschien is de wrijving de oorzaak.', task: 'Zeg het anders, met zou … kunnen', answer: 'De wrijving zou de oorzaak kunnen zijn.', accept: ['De oorzaak zou de wrijving kunnen zijn.'] },
          { nl: 'Sanne meet de kracht op het blok.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De kracht op het blok wordt door Sanne gemeten.', accept: ['De kracht op het blok wordt gemeten door Sanne.'] },
          { nl: 'We gebruiken kogellagers. De wrijving wordt kleiner.', task: 'Zeg het in één zin, met zodat', answer: 'We gebruiken kogellagers, zodat de wrijving kleiner wordt.', accept: ['Wij gebruiken kogellagers, zodat de wrijving kleiner is.'] },
          { nl: 'We laten de luchtweerstand weg in de berekening.', task: 'Zeg het anders, met verwaarlozen', answer: 'We verwaarlozen de luchtweerstand in de berekening.', accept: ['In de berekening verwaarlozen we de luchtweerstand.', 'We verwaarlozen in de berekening de luchtweerstand.', 'We verwaarlozen de luchtweerstand.'] },
          { nl: 'Het blok is zwaar. Toch is de kracht op het hellend vlak klein.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel het blok zwaar is, is de kracht op het hellend vlak klein.', accept: ['De kracht op het hellend vlak is klein, hoewel het blok zwaar is.'] },
        ],
      },
    ],
  },
  // ——— B2 · practice after lesson 37: Lotte's report to Tom's parents ———
  'b2-lesgeven': {
    reading: {
      type: 'reading', title: 'Een maand bijles: een verslag',
      instruction: 'After a month of private lessons, Lotte writes to the parents of her pupil Tom. Read her e-mail one paragraph at a time and answer the questions in Dutch. Check her maths as you go.',
      paragraphs: [
        {
          nl: 'Beste ouders van Tom, het is nu een maand geleden dat Tom en ik met de privélessen begonnen zijn. Zoals afgesproken stuur ik u een kort verslag: wat wij gedaan hebben, welke vooruitgang ik zie, en hoe wij verder kunnen werken. Het goede nieuws eerst: Tom doet het veel beter dan in de eerste les.',
          en: 'Dear parents of Tom, it is now a month since Tom and I started the private lessons. As agreed, I am sending you a short report: what we have done, what progress I see, and how we can continue. The good news first: Tom is doing much better than in the first lesson.',
        },
        {
          nl: 'In de eerste les heb ik Tom vijf korte opgaven gegeven, om zijn niveau te leren kennen. Omdat hij drie weken ziek was, heeft hij een groot deel van de leerstof gemist, en die achterstand zag ik meteen. De grootste moeilijkheid waren de breuken. Als Tom 1/2 + 1/3 moest berekenen, schreef hij 2/5. Dat is een fout die veel leerlingen maken: zij tellen de tellers bij elkaar op, en de noemers ook. Tom kende de regel wel, maar hij snapte niet waarom je eerst dezelfde noemer moet zoeken.',
          en: 'In the first lesson I gave Tom five short problems, to find out his level. Because he was ill for three weeks, he missed a large part of the material, and I saw at once how far behind he was. The biggest difficulty was fractions. When Tom had to calculate 1/2 + 1/3, he wrote 2/5. That is a mistake many pupils make: they add the numerators together, and the denominators too. Tom did know the rule, but he did not understand why you first have to find a common denominator.',
        },
        {
          nl: 'Daarom werk ik in zijn tempo, en ik begin elke les met een korte herhaling van de leerstof van de vorige keer. Daarna leg ik iets nieuws uit, liefst met iets wat hij kan zien. Voor de breuken gebruikten wij een taart. Een halve taart en een derde van een taart: hoeveel is dat samen? Als je de taart in zes stukken snijdt, zie je het meteen. Een halve taart is drie stukken, een derde is twee stukken, en samen is dat vijf stukken: vijf zesde. Toen Tom dat zag, snapte hij ook waarom de noemers gelijk moeten zijn.',
          en: 'That is why I work at his pace, and I start every lesson with a short revision of the material from the time before. Then I explain something new, preferably with something he can see. For fractions we used a cake. Half a cake and a third of a cake: how much is that together? If you cut the cake into six pieces, you see it at once. Half a cake is three pieces, a third is two pieces, and together that makes five pieces: five sixths. When Tom saw that, he also understood why the denominators have to be the same.',
        },
        {
          nl: 'Als Tom zich vergist, verbeter ik zijn fout niet meteen. Ik vraag hem eerst om zijn werk nog eens rustig te lezen, zodat hij leert zijn eigen fouten te vinden. Een tip die goed werkt: denk eerst na over hoe groot het antwoord ongeveer moet zijn. 1/2 + 1/3 is groter dan 1/2. Het antwoord 2/5 is kleiner dan 1/2, dus het kan nooit kloppen. Tom vindt dat een goede tip, en hij gebruikt hem nu bij elke opgave.',
          en: 'When Tom makes a mistake, I do not correct it straight away. I first ask him to read his work again calmly, so that he learns to find his own mistakes. A tip that works well: think first about roughly how big the answer should be. 1/2 + 1/3 is bigger than 1/2. The answer 2/5 is smaller than 1/2, so it can never be right. Tom thinks that is a good tip, and he now uses it with every problem.',
        },
        {
          nl: 'Na vier lessen zie ik een grote verbetering. Vorige week had Tom op school een toets over breuken, en hij had 14 op 20; op zijn vorige toets, kort na zijn ziekte, had hij 9 op 20. Hij heeft meer inzicht, en hij kan de regels nu ook toepassen op opgaven die hij nog nooit gezien heeft. Ook zijn leerkracht heeft mij laten weten dat hij in de les weer iets durft te vragen. Belangrijker nog: hij heeft weer zin in wiskunde. In de eerste les wilde hij na tien minuten al stoppen; nu vraagt hij zelf om een moeilijkere opgave.',
          en: 'After four lessons I see a big improvement. Last week Tom had a test on fractions at school, and he got 14 out of 20; on his previous test, just after his illness, he got 9 out of 20. He has more insight, and he can now also apply the rules to problems he has never seen before. His teacher has also let me know that he dares to ask things in class again. More important still: he enjoys maths again. In the first lesson he already wanted to stop after ten minutes; now he asks for a harder problem himself.',
        },
        {
          nl: 'In de volgende lessen gaan wij van breuken naar procent. Als Tom goed snapt wat een breuk is, is dat maar een kleine stap: een kwart is 25%, de helft is 50%, en drie vierde is 75%. Ik geef hem ook elke dag twee korte opgaven als huiswerk: nooit meer dan tien minuten werk. Herhaling is immers belangrijker dan veel werk: tien minuten per dag helpt meer dan een heel uur op zondag.',
          en: 'In the next lessons we will move from fractions to percentages. If Tom understands well what a fraction is, that is only a small step: a quarter is 25%, a half is 50%, and three quarters is 75%. I also give him two short problems as homework every day: never more than ten minutes of work. After all, repetition is more important than a lot of work: ten minutes a day helps more than a whole hour on Sunday.',
        },
        {
          nl: 'Tom is slim, maar als een opgave moeilijk is, wil hij snel stoppen. Ik probeer hem te motiveren door met een makkelijke opgave te beginnen en het niveau daarna langzaam hoger te maken. Thuis kunt u hem ook helpen, want wiskunde zit overal. Als een recept voor vier mensen is en u kookt voor zes, laat Tom dan berekenen hoeveel bloem u nodig heeft. Met 300 gram voor vier mensen is dat 450 gram voor zes: anderhalve keer zoveel. Zo leert hij dat breuken niet alleen op papier staan, maar ook in het echte leven.',
          en: 'Tom is clever, but when a problem is difficult, he quickly wants to stop. I try to motivate him by starting with an easy problem and then slowly raising the level. You can also help him at home, because maths is everywhere. If a recipe is for four people and you are cooking for six, let Tom calculate how much flour you need. With 300 grams for four people, that is 450 grams for six: one and a half times as much. That way he learns that fractions are not only on paper, but in real life too.',
        },
        {
          nl: 'Ik zou Tom graag nog twee maanden lesgeven, op woensdag van twee tot drie uur. Daarna kunnen wij samen kijken of hij nog privéles nodig heeft; het doel is immers dat hij het zonder mij kan. Mijn tarief blijft 25 euro per uur. De factuur voor deze maand, vier lessen of 100 euro, zit in de bijlage. U kunt het bedrag met een overschrijving betalen. Heeft u nog vragen, of wilt u eens met Tom en mij samen praten? Dan hoor ik het graag. Met vriendelijke groeten, Lotte',
          en: 'I would like to go on teaching Tom for another two months, on Wednesdays from two to three o’clock. After that we can look together at whether he still needs private lessons; after all, the aim is that he can manage without me. My rate stays at 25 euros an hour. The invoice for this month, four lessons or 100 euros, is attached. You can pay the amount by bank transfer. Do you have any questions, or would you like to talk with Tom and me together some time? Then I would be glad to hear from you. Kind regards, Lotte',
        },
      ],
      glossary: [
        { nl: 'zoals afgesproken', en: 'as agreed' },
        { nl: 'zelf', en: 'himself, of his own accord' },
        { nl: 'het doel', en: 'aim, goal' },
        { nl: 'anderhalve keer zoveel', en: 'one and a half times as much' },
      ],
      items: [
        { paragraph: 0, nl: 'Waarom schrijft Lotte aan de ouders van Tom?', answer: 'Zij stuurt hun een kort verslag over de eerste maand privéles.', accept: ['Om een kort verslag te sturen.', 'Om hun een kort verslag te sturen.', 'Om een verslag te sturen.', 'Zij stuurt een kort verslag.', 'Zij stuurt hun een kort verslag.', 'Zij stuurt hun een verslag.', 'Ze stuurt hun een verslag over de eerste maand.', 'Zij stuurt hun een kort verslag over de privélessen.', 'Zij stuurt hun een verslag over de privélessen.', 'Omdat zij een verslag over de privélessen stuurt.', 'Omdat zij een kort verslag stuurt.', 'Zoals afgesproken stuurt zij hun een kort verslag.', 'Zoals afgesproken stuurt zij een kort verslag.', 'Omdat het zo afgesproken is.', 'Omdat het een maand geleden is dat ze met de privélessen begonnen zijn.'] },
        { paragraph: 1, nl: 'Waarom had Tom een achterstand?', answer: 'Omdat hij drie weken ziek was.', accept: ['Hij was drie weken ziek.', 'Tom was drie weken ziek.', 'Omdat hij drie weken ziek was en een groot deel van de leerstof gemist heeft.', 'Omdat hij drie weken ziek was en een groot deel van de leerstof gemist had.', 'Omdat hij een groot deel van de leerstof gemist heeft.', 'Omdat hij lang ziek was.', 'Omdat hij ziek was.', 'Omdat Tom drie weken ziek was.', 'Omdat hij drie weken ziek geweest is.'] },
        { paragraph: 1, nl: 'Welke fout maken veel leerlingen bij 1/2 + 1/3?', answer: 'Zij tellen de tellers bij elkaar op, en de noemers ook.', accept: ['Ze tellen de tellers en de noemers bij elkaar op.', 'Zij tellen de tellers en de noemers bij elkaar op.', 'Zij tellen de tellers en de noemers op.', 'Zij tellen de tellers op en de noemers ook.', 'Zij tellen de tellers bij elkaar op en ook de noemers.', 'De tellers en de noemers bij elkaar optellen.', 'Zij schrijven 2/5.', 'Ze zoeken niet eerst dezelfde noemer.'] },
        { paragraph: 2, nl: 'Hoe begint elke les?', answer: 'Elke les begint met een korte herhaling van de leerstof van de vorige keer.', accept: ['Met een korte herhaling.', 'Met een herhaling.', 'Met een korte herhaling van de leerstof.', 'Elke les begint met een korte herhaling.', 'Elke les begint met een korte herhaling van de leerstof.', 'Met een korte herhaling van de leerstof van de vorige keer.', 'Met een korte herhaling van de leerstof van de vorige les.', 'Elke les begint met een korte herhaling van de leerstof van de vorige les.'] },
        { paragraph: 2, nl: 'Hoeveel is een halve taart plus een derde van een taart?', answer: 'Vijf zesde.', accept: ['5/6', 'Vijf zesde van een taart.', 'Vijf zesde van de taart.', '5/6 van een taart.', 'Samen is dat vijf zesde.', 'Dat is vijf zesde.', 'Het is vijf zesde.', 'Vijf stukken van zes.', 'Vijf van de zes stukken.', 'Vijf stukken: vijf zesde.'] },
        { paragraph: 3, nl: 'Wat doet Lotte als Tom zich vergist?', answer: 'Zij vraagt hem eerst om zijn werk nog eens rustig te lezen.', accept: ['Ze verbetert zijn fout niet meteen.', 'Zij verbetert zijn fout niet meteen, maar vraagt hem om zijn werk nog eens te lezen.', 'Zij verbetert zijn fout niet meteen, maar vraagt hem om zijn werk nog eens rustig te lezen.', 'Ze vraagt hem om zijn werk nog eens rustig te lezen.', 'Zij vraagt hem om zijn werk nog eens te lezen.', 'Zij vraagt hem eerst om zijn werk nog eens te lezen.', 'Zij vraagt hem zijn werk nog eens rustig te lezen.', 'Hij moet zijn werk nog eens rustig lezen.', 'Zij laat hem zijn eigen fouten vinden.'] },
        { paragraph: 3, nl: 'Waarom kan 2/5 nooit het juiste antwoord zijn?', answer: 'Omdat 2/5 kleiner is dan 1/2, en het antwoord groter moet zijn dan 1/2.', accept: ['Omdat 2/5 kleiner is dan 1/2.', '2/5 is kleiner dan 1/2.', 'Omdat het antwoord groter moet zijn dan 1/2.', 'Omdat het antwoord groter dan 1/2 moet zijn.', 'Omdat 1/2 + 1/3 groter is dan 1/2.', 'Omdat 1/2 + 1/3 groter is dan 1/2, en 2/5 kleiner.', 'Omdat 1/2 + 1/3 groter is dan 1/2, en 2/5 kleiner is dan 1/2.', 'Omdat 2/5 kleiner is dan 1/2, en 1/2 + 1/3 groter is dan 1/2.'] },
        { paragraph: 4, nl: 'Hoeveel punten had Tom op zijn toets over breuken?', answer: '14 op 20.', accept: ['Hij had 14 op 20.', 'Veertien op twintig.', 'Tom had 14 op 20.', 'Hij had veertien op twintig.', 'Tom had veertien op twintig.', '14 punten op 20.', 'Hij had 14 punten op 20.', '14/20'] },
        { paragraph: 4, nl: 'Wat is volgens Lotte nog belangrijker dan zijn punten?', answer: 'Dat hij weer zin heeft in wiskunde.', accept: ['Hij heeft weer zin in wiskunde.', 'Tom heeft weer zin in wiskunde.', 'Dat Tom weer zin heeft in wiskunde.', 'Dat hij weer zin in wiskunde heeft.', 'Dat Tom weer zin in wiskunde heeft.', 'Hij heeft weer zin in wiskunde, en hij vraagt zelf om een moeilijkere opgave.'] },
        { paragraph: 5, nl: 'Hoeveel procent is drie vierde?', answer: '75%', accept: ['75 procent.', '75 %', 'Drie vierde is 75%.', 'Drie vierde is 75 %.', 'Drie vierde is 75 procent.'] },
        { paragraph: 5, nl: 'Waarom krijgt Tom elke dag maar een beetje huiswerk?', answer: 'Omdat herhaling belangrijker is dan veel werk.', accept: ['Herhaling is belangrijker dan veel werk.', 'Omdat herhaling immers belangrijker is dan veel werk.', 'Omdat tien minuten per dag meer helpt dan een heel uur op zondag.', 'Omdat tien minuten per dag meer helpt dan een uur op zondag.', 'Tien minuten per dag helpt meer dan een heel uur op zondag.', 'Omdat herhaling belangrijker is dan veel werk: tien minuten per dag helpt meer dan een heel uur op zondag.'] },
        { paragraph: 6, nl: 'Hoe motiveert Lotte Tom?', answer: 'Zij begint met een makkelijke opgave en maakt het niveau daarna langzaam hoger.', accept: ['Ze begint met een makkelijke opgave.', 'Door met een makkelijke opgave te beginnen.', 'Door met een makkelijke opgave te beginnen en het niveau daarna langzaam hoger te maken.', 'Door met een makkelijke opgave te beginnen en het niveau langzaam hoger te maken.', 'Zij begint met een makkelijke opgave en maakt het niveau langzaam hoger.', 'Zij begint met een makkelijke opgave, en daarna maakt zij het niveau langzaam hoger.', 'Met een makkelijke opgave beginnen en het niveau daarna langzaam hoger maken.'] },
        { paragraph: 6, nl: 'Hoeveel bloem heb je voor zes mensen nodig, als het recept 300 gram voor vier mensen geeft?', answer: '450 gram.', accept: ['450 gram bloem.', 'Je hebt 450 gram nodig.', 'Je hebt 450 gram bloem nodig.', 'Voor zes mensen heb je 450 gram nodig.', 'Voor zes mensen heb je 450 gram bloem nodig.', 'Anderhalve keer zoveel: 450 gram.', '450 gram: anderhalve keer zoveel.'] },
        { paragraph: 7, nl: 'Hoe lang wil Lotte Tom nog lesgeven?', answer: 'Nog twee maanden.', accept: ['Twee maanden.', 'Zij wil Tom nog twee maanden lesgeven.', 'Ze wil hem nog twee maanden lesgeven.', 'Zij wil hem nog twee maanden lesgeven.', 'Nog twee maanden, op woensdag.', 'Nog 2 maanden.'] },
        { paragraph: 7, nl: 'Hoeveel kost de bijles van deze maand?', answer: '100 euro.', accept: ['Honderd euro.', 'De bijles kost 100 euro.', 'De bijles van deze maand kost 100 euro.', 'De bijles kost honderd euro.', 'Vier lessen van 25 euro: 100 euro.', 'Het kost 100 euro.', 'Het kost honderd euro.', 'Deze maand kost de bijles 100 euro.', '€ 100.'] },
      ],
    },
    dutchOnly: [
      {
        type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
        instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
        items: [
          { nl: 'Hoe heet een les voor één leerling alleen?', answer: 'de privéles', accept: ['privéles', 'een privéles', 'de bijles', 'bijles', 'een bijles'] },
          { nl: 'Hoe heet het bedrag dat je per uur voor een les vraagt?', answer: 'het tarief', accept: ['tarief', 'een tarief', 'het uurloon', 'uurloon'] },
          { nl: 'Hoe heet alles wat een leerling voor een toets moet leren?', answer: 'de leerstof', accept: ['leerstof'] },
          { nl: 'Hoe heet het, als je de leerstof van de vorige les nog eens doet?', answer: 'de herhaling', accept: ['herhaling', 'een herhaling'] },
          { nl: 'Wat heb je, als je door een ziekte minder geleerd hebt dan je klasgenoten?', answer: 'een achterstand', accept: ['de achterstand', 'achterstand'] },
          { nl: 'Hoe heet het getal onder de streep van een breuk?', answer: 'de noemer', accept: ['noemer', 'een noemer'] },
        ],
      },
      {
        type: 'drill', title: 'Zeg het anders',
        instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
        items: [
          { nl: 'Tom begrijpt de breuken nu.', task: 'Zeg het anders, met snappen', answer: 'Tom snapt de breuken nu.', accept: ['Nu snapt Tom de breuken.', 'Tom snapt nu de breuken.'] },
          { nl: 'Tom maakte een fout.', task: 'Zeg het anders, met zich vergissen', answer: 'Tom vergiste zich.', accept: ['Tom heeft zich vergist.'] },
          { nl: 'Tom wordt elke week beter in wiskunde.', task: 'Zeg het anders, met vooruitgang maken', answer: 'Tom maakt elke week vooruitgang in wiskunde.', accept: ['Tom maakt elke week vooruitgang.', 'Elke week maakt Tom vooruitgang in wiskunde.', 'Tom maakt in wiskunde elke week vooruitgang.', 'Elke week maakt Tom vooruitgang.'] },
          { nl: 'Lotte verbetert het huiswerk van Tom.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het huiswerk van Tom wordt door Lotte verbeterd.', accept: ['Het huiswerk van Tom wordt verbeterd door Lotte.'] },
          { nl: 'Tom heeft een achterstand. Toch maakt hij vooruitgang.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel Tom een achterstand heeft, maakt hij vooruitgang.', accept: ['Tom maakt vooruitgang, hoewel hij een achterstand heeft.', 'Hoewel hij een achterstand heeft, maakt Tom vooruitgang.', 'Hoewel Tom een achterstand heeft, maakt hij toch vooruitgang.'] },
          { nl: 'Lotte zegt: “Je moet de regel op elke opgave toepassen.”', task: 'Zeg het met dat: Lotte zegt dat Tom …', answer: 'Lotte zegt dat Tom de regel op elke opgave moet toepassen.', accept: ['Lotte zegt dat Tom de regel bij elke opgave moet toepassen.'] },
        ],
      },
    ],
  },
};

export function addPilotPages(pages, lessonId) {
  const pilot = pilotPages[lessonId];
  if (!pilot) return pages;
  const at = pages.findIndex((page) => page.part === 'Write');
  if (at < 0) throw new Error('No Write part for the pilot pages: ' + lessonId);
  const reading = pilot.reading ? [{ ...pilot.reading, part: 'Read', id: `${lessonId}-reading` }] : [];
  const dutch = (pilot.dutchOnly || []).map((page, i) => ({ ...page, ...(i === 0 ? { part: 'Write' } : {}), id: `${lessonId}-dutch-${i}` }));
  return [...pages.slice(0, at), ...reading, ...dutch, ...pages.slice(at)];
}

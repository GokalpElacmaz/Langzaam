/**
 * The B1/B2 pilot (2026-10-29): in five lessons, a longer text with questions, and pages that work in Dutch only.
 * Second batch (2026-11-03): five more lessons — wordt-gebouwd, b1-milieu, hoe-meer, b2-elektriciteit, b2-vloeistoffen.
 *
 * reading: { type: 'reading', title, instruction, paragraphs: [{ nl, en }], glossary: [{ nl, en }], items: [{ nl, answer, accept?, paragraph }] }
 *   A text of 400–600 words at B1 and 600–1,000 at B2. At most 3% of its words may be new; each new word is in the
 *   glossary. Every paragraph has at least one question; its English and glosses appear once those are answered.
 * dutchOnly: drill pages whose prompts and answers are Dutch only: a definition to name, a question to answer in full,
 *   a sentence to say differently. No `en` on their items.
 *
 * { [lessonId]: { reading, dutchOnly: [page, …] } } — the Dutch-only pages open the Write part; the reading closes the lesson, just before its last page.
 */
import { readingParts } from './reading/index.js';

/** The first ten, written here; every later lesson's reading part lives in src/curriculum/reading/<lessonId>.js. */
const firstBatch = {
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
        { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een mail van het bedrijf aan Bram', 'een brief van Bram aan het bedrijf', 'een stuk in de krant'], answer: 'een mail van het bedrijf aan Bram' },
        { paragraph: 0, nl: 'Hoeveel mensen hebben voor de functie gesolliciteerd?', answer: 'Meer dan dertig mensen hebben voor de functie gesolliciteerd.', accept: ['Meer dan dertig.', 'Meer dan dertig mensen.', 'Er hebben meer dan dertig mensen gesolliciteerd.', 'Meer dan dertig mensen hebben gesolliciteerd.', 'Meer dan dertig mensen hebben voor deze functie gesolliciteerd.', 'Er hebben meer dan dertig mensen voor de functie gesolliciteerd.', 'Meer dan 30.', 'Meer dan 30 mensen.', 'Meer dan 30 mensen hebben voor de functie gesolliciteerd.', 'Meer dan 30 mensen hebben gesolliciteerd.'] },
        { paragraph: 0, nl: 'Wat heeft mevrouw Janssens gelezen?', answer: 'Zij heeft het cv en de motivatiebrief van Bram gelezen.', accept: ['Het cv en de motivatiebrief.', 'Het cv en de motivatiebrief van Bram.', 'Zijn cv en zijn motivatiebrief.', 'Zijn cv en motivatiebrief.', 'Zij heeft zijn cv en zijn motivatiebrief gelezen.', 'Zij heeft zijn cv en motivatiebrief gelezen.', 'Mevrouw Janssens heeft het cv en de motivatiebrief van Bram gelezen.', 'Mevrouw Janssens heeft zijn cv en zijn motivatiebrief gelezen.', 'Zij heeft het cv en de motivatiebrief gelezen.', 'Het cv en de motivatiebrief van meneer Claes.', 'Zij heeft het cv en de motivatiebrief van meneer Claes gelezen.'] },
        { paragraph: 1, nl: 'Waar is het bedrijf begonnen?', answer: 'Het bedrijf is in een oude garage begonnen.', accept: ['In een oude garage.', 'In een garage.', 'Het bedrijf is begonnen in een oude garage.', 'Het is in een oude garage begonnen.', 'Het is begonnen in een oude garage.', 'Het bedrijf is zes jaar geleden in een oude garage begonnen.', 'Zes jaar geleden, in een oude garage.', 'Zij zijn in een oude garage begonnen.', 'Zij zijn begonnen in een oude garage.'] },
        { paragraph: 1, nl: 'Met welke klanten schrijven zij veel mails in het Engels?', answer: 'Met de klanten in Duitsland en Frankrijk.', accept: ['Met klanten in Duitsland en Frankrijk.', 'Met hun klanten in Duitsland en Frankrijk.', 'De klanten in Duitsland en Frankrijk.', 'Klanten in Duitsland en Frankrijk.', 'Met de klanten in Frankrijk en Duitsland.', 'Met de klanten uit Duitsland en Frankrijk.', 'Met de klanten in Duitsland en in Frankrijk.', 'Zij schrijven veel mails in het Engels met de klanten in Duitsland en Frankrijk.', 'Met de klanten in Duitsland en Frankrijk schrijven zij veel mails in het Engels.'] },
        { paragraph: 2, nl: 'Bram werkt al vijf jaar in Brussel.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
        { paragraph: 2, nl: 'Wat ontwerpt Bram nu in Brussel?', answer: 'Bram ontwerpt nieuwe treinen.', accept: ['Hij ontwerpt nieuwe treinen.', 'Nieuwe treinen.', 'Treinen.', 'Hij ontwerpt treinen.', 'Bram ontwerpt treinen.', 'Hij ontwerpt nu nieuwe treinen.', 'Bram ontwerpt nu nieuwe treinen.', 'Bram ontwerpt nieuwe treinen in Brussel.', 'In Brussel ontwerpt hij nieuwe treinen.', 'In Brussel ontwerpt Bram nieuwe treinen.'] },
        { paragraph: 2, nl: 'Hoe moet een trein of een fiets zijn?', answer: 'Sterk, licht en niet te duur.', accept: ['Sterk en licht en niet te duur.', 'Hij moet sterk, licht en niet te duur zijn.', 'Sterk, licht en niet te duur zijn.', 'Sterk en licht, en niet te duur.', 'Hij moet sterk en licht zijn, en niet te duur.', 'Een trein of een fiets moet sterk, licht en niet te duur zijn.', 'Ze moeten sterk, licht en niet te duur zijn.', 'Het moet sterk, licht en niet te duur zijn.', 'Sterk, licht en ook niet te duur.'] },
        { paragraph: 3, nl: 'Wat krijgt iedereen die bij het bedrijf werkt?', answer: 'Iedereen krijgt korting op de fietsen van het bedrijf.', accept: ['Korting op de fietsen.', 'Korting op de fietsen van het bedrijf.', 'Korting op hun fietsen.', 'Korting op onze fietsen.', 'Korting.', 'Iedereen krijgt korting op de fietsen.', 'Iedereen krijgt korting op hun fietsen.', 'Iedereen krijgt korting op onze fietsen.', 'Iedereen die bij het bedrijf werkt, krijgt korting op de fietsen.', 'Iedereen die bij het bedrijf werkt, krijgt korting op de fietsen van het bedrijf.', 'Ze krijgen korting op de fietsen.', 'Ze krijgen korting op de fietsen van het bedrijf.'] },
        { paragraph: 3, nl: 'Wat moet Bram dan nog doen?', answer: 'Hij moet nog een fiets kopen.', accept: ['Een fiets kopen.', 'Bram moet nog een fiets kopen.', 'Hij moet een fiets kopen.', 'Bram moet een fiets kopen.', 'Hij moet een fiets kopen en elke dag met die fiets naar zijn werk komen.', 'Hij moet nog een fiets kopen en elke dag met die fiets naar zijn werk komen.', 'Hij moet een fiets kopen en elke dag met de fiets naar zijn werk komen.', 'Een fiets kopen en elke dag met die fiets naar zijn werk komen.', 'Een fiets kopen en elke dag met de fiets naar zijn werk komen.', 'Hij moet er nog één kopen.', 'Er één kopen.'] },
        { paragraph: 4, nl: 'Wat wil mevrouw Janssens?', choices: ['Bram uitnodigen voor een gesprek', 'Bram een fiets geven', 'Bram meteen de baan geven'], answer: 'Bram uitnodigen voor een gesprek' },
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
        { paragraph: 0, nl: 'Voor wie schrijft Bram dit?', choices: ['voor meneer Claes', 'voor de zus van meneer Claes', 'voor Lotte'], answer: 'voor meneer Claes' },
        { paragraph: 0, nl: 'Waarom schrijft Bram alles op papier?', answer: 'Omdat meneer Claes het gevraagd heeft.', accept: ['Omdat meneer Claes het heeft gevraagd.', 'Meneer Claes heeft het gevraagd.', 'Meneer Claes heeft het hem gevraagd.', 'Omdat hij het gevraagd heeft.', 'Omdat meneer Claes het hem gevraagd heeft.', 'Omdat meneer Claes hem dat gevraagd heeft.', 'Omdat meneer Claes erom gevraagd heeft.', 'Zodat meneer Claes met zijn zus in Spanje kan bellen.'] },
        { paragraph: 0, nl: 'Wat moet meneer Claes onthouden?', answer: 'Niets.', accept: ['Niks.', 'Hij hoeft niets te onthouden.', 'Meneer Claes hoeft niets te onthouden.', 'Hij moet niets onthouden.', 'Meneer Claes moet niets onthouden.'] },
        { paragraph: 1, nl: 'Wat doet meneer Claes, als de batterij bijna leeg is?', answer: 'Hij doet de stekker in het stopcontact en laadt de laptop op.', accept: ['Hij laadt de laptop op.', 'Hij laadt hem op.', 'Hij laadt de laptop op, voordat hij begint.', 'De laptop opladen.', 'Hij moet de laptop opladen.', 'De stekker in het stopcontact doen en de laptop opladen.', 'De stekker in het stopcontact doen.', 'Hij doet de stekker in het stopcontact.', 'Hij doet de stekker in het stopcontact en hij laadt de laptop op.', 'Hij doet de stekker in het stopcontact en laadt de laptop op, voordat hij begint.', 'Hij moet de stekker in het stopcontact doen en de laptop opladen.', 'Meneer Claes laadt de laptop op.', 'Meneer Claes doet de stekker in het stopcontact en laadt de laptop op.'] },
        { paragraph: 1, nl: 'Waar staat het wachtwoord van de wifi?', answer: 'Het staat onder aan het papier.', accept: ['Onder aan het papier.', 'Onder aan dit papier.', 'Het staat onder aan dit papier.', 'Het wachtwoord staat onder aan het papier.', 'Het wachtwoord van de wifi staat onder aan het papier.'] },
        { paragraph: 2, nl: 'Wat is de gebruikersnaam van meneer Claes?', answer: 'Zijn naam met het jaar waarin hij geboren is.', accept: ['Zijn gebruikersnaam is zijn naam met het jaar waarin hij geboren is.', 'Zijn naam met het jaar waarin hij is geboren.', 'Zijn naam en het jaar waarin hij geboren is.', 'Zijn naam en het jaar waarin hij is geboren.', 'Zijn gebruikersnaam is zijn naam en het jaar waarin hij geboren is.'] },
        { paragraph: 2, nl: 'Hoe komt het wachtwoord in de app?', answer: 'Hij kopieert het uit de mail en plakt het in de app.', accept: ['Kopiëren en plakken.', 'Hij kopieert het en plakt het in de app.', 'Hij kopieert het uit de mail en plakt het.', 'Hij kopieert het wachtwoord uit de mail en plakt het in de app.', 'Meneer Claes kopieert het uit de mail en plakt het in de app.', 'Meneer Claes kopieert het wachtwoord uit de mail en plakt het in de app.', 'Kopiëren uit de mail en plakken in de app.', 'Hij plakt het in de app.'] },
        { paragraph: 3, nl: 'Waar klikt meneer Claes op om te bellen?', answer: 'Op de naam van zijn zus en dan op de groene knop.', accept: ['Op de groene knop.', 'Hij klikt op de naam van zijn zus en dan op de groene knop.', 'Hij klikt op de naam van zijn zus en op de groene knop.', 'Op de naam van zijn zus en op de groene knop.', 'Eerst op de naam van zijn zus en dan op de groene knop.', 'Hij klikt op de groene knop.'] },
        { paragraph: 3, nl: 'Waarom hoort zijn zus hem soms niet?', answer: 'De microfoon staat uit.', accept: ['Omdat de microfoon uit staat.', 'Dan staat de microfoon uit.', 'Omdat de microfoon nog uit staat.', 'Omdat zijn microfoon uit staat.', 'De microfoon staat nog uit.', 'Zijn microfoon staat uit.'] },
        { paragraph: 4, nl: 'Een update is altijd na vijf minuten klaar.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
        { paragraph: 4, nl: 'Waarom moet meneer Claes een update altijd installeren?', answer: 'Omdat een update de software beter maakt.', accept: ['Een update maakt de software beter.', 'Omdat de update de software beter maakt.', 'Omdat de software dan beter is.'] },
        { paragraph: 4, nl: 'Wat mag hij tijdens een update niet met de stekker doen?', answer: 'Hij mag de stekker niet uit het stopcontact halen.', accept: ['De stekker uit het stopcontact halen.', 'De stekker niet uit het stopcontact halen.', 'Uit het stopcontact halen.', 'Hij mag hem niet uit het stopcontact halen.', 'Meneer Claes mag de stekker niet uit het stopcontact halen.'] },
        { paragraph: 5, nl: 'Wat moet meneer Claes doen met een mail van iemand die hij niet kent?', choices: ['de mail verwijderen', 'op de link klikken', 'Bram bellen'], answer: 'de mail verwijderen' },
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
        { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een stuk in de krant', 'een brief van de stad', 'een mail van Emma'], answer: 'een stuk in de krant' },
        { paragraph: 0, nl: 'Wat wil de stad Leuven met het centrum doen?', answer: 'De stad wil het hele centrum autovrij maken.', accept: ['Het centrum autovrij maken.', 'Het hele centrum autovrij maken.', 'Autovrij maken.', 'De stad wil het centrum autovrij maken.', 'Leuven wil het hele centrum autovrij maken.', 'Leuven wil het centrum autovrij maken.', 'De stad Leuven wil het hele centrum autovrij maken.', 'Ze wil het hele centrum autovrij maken.', 'Ze wil het centrum autovrij maken.'] },
        { paragraph: 0, nl: 'Wanneer wordt het plan besproken, en door wie?', answer: 'Het plan wordt op 15 maart in de gemeenteraad besproken.', accept: ['Op 15 maart, in de gemeenteraad.', 'Op 15 maart door de gemeenteraad.', 'Op vijftien maart door de gemeenteraad.', 'Het wordt op 15 maart in de gemeenteraad besproken.', 'Het wordt op 15 maart door de gemeenteraad besproken.', 'Op vijftien maart in de gemeenteraad.', 'Het plan wordt op vijftien maart in de gemeenteraad besproken.', 'Het plan wordt op 15 maart door de gemeenteraad besproken.', 'Het plan wordt op vijftien maart door de gemeenteraad besproken.', 'De gemeenteraad bespreekt het plan op 15 maart.', 'Op 15 maart bespreekt de gemeenteraad het plan.'] },
        { paragraph: 1, nl: 'Waarom rijdt bijna de helft van de auto’s door het centrum, zonder er te stoppen?', answer: 'Omdat de weg door het centrum korter is dan de weg rond de stad.', accept: ['De weg door het centrum is korter dan de weg rond de stad.', 'De weg door het centrum is korter.', 'Omdat de weg door het centrum korter is.', 'Omdat de weg door het centrum gewoon korter is.', 'Omdat die weg korter is.', 'Omdat het korter is.', 'Omdat de weg door het centrum gewoon korter is dan de weg rond de stad.', 'Omdat de weg rond de stad langer is.'] },
        { paragraph: 1, nl: 'Waar moeten die auto’s in de toekomst rijden?', answer: 'Zij moeten over de ring rijden.', accept: ['Over de ring.', 'Over de ring rijden.', 'Die moeten over de ring rijden.', 'Die moeten in de toekomst over de ring rijden.', 'In de toekomst moeten zij over de ring rijden.', 'Zij moeten in de toekomst over de ring rijden.', 'Ze moeten over de ring rond de stad rijden.', 'Over de ring rond de stad.', 'Rond de stad, over de ring.'] },
        { paragraph: 2, nl: 'Welke argumenten hebben de mensen die voor het plan zijn?', answer: 'Het verkeer is te druk en te gevaarlijk, en het is er nooit rustig.', accept: ['Het verkeer is te druk en te gevaarlijk.', 'Het verkeer is te gevaarlijk, en er is veel lawaai.', 'Het verkeer is gevaarlijk, en er is veel lawaai.', 'Het verkeer is te druk en te gevaarlijk, en er is veel lawaai.', 'Het verkeer is te druk en te gevaarlijk, en er is lawaai.', 'Het verkeer is gevaarlijk en het is er nooit rustig.', 'Het verkeer is te gevaarlijk en er zijn veel ongelukken.', 'Het verkeer is te druk en te gevaarlijk, en er zijn veel ongelukken.', 'Er zijn veel ongelukken en er is veel lawaai.', 'Een autovrij centrum is veiliger en beter voor de kinderen.', 'Een autovrij centrum is veiliger, en het is beter voor de kinderen.'] },
        { paragraph: 2, nl: 'Wat is Emma al twee keer bijna gebeurd?', answer: 'Zij is al twee keer bijna onder een auto gekomen.', accept: ['Zij is bijna onder een auto gekomen.', 'Zij is twee keer bijna onder een auto gekomen.', 'Bijna onder een auto komen.', 'Bijna onder een auto gekomen.', 'Emma is al twee keer bijna onder een auto gekomen.', 'Emma is twee keer bijna onder een auto gekomen.', 'Emma is bijna onder een auto gekomen.'] },
        { paragraph: 3, nl: 'Wat vindt de eigenaar van de winkel van het plan?', choices: ['Hij is er niet van overtuigd.', 'Hij is helemaal voor.', 'Hij heeft geen mening.'], answer: 'Hij is er niet van overtuigd.' },
        { paragraph: 3, nl: 'Waarom zijn de handelaars niet overtuigd?', answer: 'Omdat hun klanten dan naar een winkelcentrum buiten de stad rijden.', accept: ['Omdat hun klanten naar een winkelcentrum buiten de stad zullen rijden.', 'Omdat hun klanten dan naar een winkelcentrum buiten de stad zullen rijden.', 'Omdat klanten dan naar een winkelcentrum buiten de stad rijden.', 'Omdat de klanten dan naar een winkelcentrum buiten de stad rijden.', 'Hun klanten rijden dan naar een winkelcentrum buiten de stad.', 'Zij zijn bang dat hun klanten naar een winkelcentrum buiten de stad rijden.', 'Ze zijn bang dat de klanten niet meer komen.', 'Zij zijn bang dat er geen klanten meer komen.', 'Omdat er dan geen klanten meer komen.', 'Omdat een op de drie klanten met de auto komt.', 'Omdat een op de drie klanten met de auto naar het centrum komt.', 'Een op de drie klanten komt met de auto.', 'Omdat de klanten niet meer kunnen parkeren.', 'Omdat de klanten hier niet meer kunnen parkeren.'] },
        { paragraph: 3, nl: 'Wat is volgens de eigenaar het voordeel van een winkelcentrum buiten de stad?', answer: 'Je kunt er vlak bij de deur parkeren, en het kost niets.', accept: ['Je kunt daar vlak bij de deur parkeren en het kost niets.', 'Je kunt vlak bij de deur parkeren, en het kost niets.', 'Je kunt er vlak bij de deur parkeren.', 'Je kunt vlak bij de deur parkeren.', 'Parkeren kost er niets.', 'Parkeren kost niets.', 'Daar kun je vlak bij de deur parkeren, en het kost niets.', 'Daar kun je vlak bij de deur parkeren.', 'Je kunt er parkeren, en het kost niets.'] },
        { paragraph: 4, nl: 'Welk groot nadeel ziet Tom?', answer: 'Een ambulance moet altijd overal kunnen komen.', accept: ['Een ambulance moet overal kunnen komen.', 'Ambulances moeten altijd overal kunnen komen.', 'Ambulances moeten overal kunnen komen.', 'Een ambulance kan misschien niet overal komen.', 'Ambulances kunnen misschien niet overal komen.', 'Een ambulance moet altijd overal kunnen komen, en oudere mensen kunnen niet altijd fietsen.', 'Een ambulance moet altijd overal kunnen komen, en oudere mensen kunnen niet meer fietsen of ver lopen.'] },
        { paragraph: 4, nl: 'Wat belooft de stad voor oudere mensen?', answer: 'Er komen kleine elektrische bussen voor oudere mensen.', accept: ['Kleine elektrische bussen.', 'Kleine elektrische bussen voor oudere mensen.', 'Elektrische bussen.', 'Er komen kleine elektrische bussen.', 'De stad belooft kleine elektrische bussen.', 'Voor oudere mensen komen er kleine elektrische bussen.', 'Er komen voor oudere mensen kleine elektrische bussen.'] },
        { paragraph: 5, nl: 'Welke oplossing heeft de stad voor de klanten met een auto?', answer: 'Er komen drie grote parkeerplaatsen buiten het centrum, met elke tien minuten een bus naar de Grote Markt.', accept: ['Drie grote parkeerplaatsen buiten het centrum, met een bus naar de Grote Markt.', 'Drie grote parkeerplaatsen buiten het centrum.', 'Drie grote parkeerplaatsen buiten het centrum, met elke tien minuten een bus.', 'Parkeerplaatsen buiten het centrum, met elke tien minuten een bus.', 'Parkeerplaatsen buiten het centrum.', 'Drie grote parkeerplaatsen buiten het centrum, met elke tien minuten een bus naar de Grote Markt.', 'Drie parkeerplaatsen buiten het centrum, met elke tien minuten een bus naar de Grote Markt.', 'Parkeerplaatsen buiten het centrum en een bus naar de Grote Markt.', 'Drie parkeerplaatsen buiten het centrum en een bus.', 'Er komen drie grote parkeerplaatsen buiten het centrum, met een bus naar de Grote Markt.', 'Er komen drie grote parkeerplaatsen buiten het centrum.'] },
        { paragraph: 5, nl: 'Wanneer mogen de winkels leveringen krijgen?', answer: 'Enkel ’s ochtends tussen zes en tien uur.', accept: ['’s Ochtends tussen zes en tien uur.', 'Tussen zes en tien uur ’s ochtends.', 'Enkel tussen zes en tien uur ’s ochtends.', 'Van zes tot tien uur ’s ochtends.', '’s Ochtends van zes tot tien uur.', 'Tussen 6 en 10 uur ’s ochtends.', '’s Ochtends tussen 6 en 10 uur.', 'Zij mogen enkel ’s ochtends tussen zes en tien uur leveringen krijgen.', 'Tussen zes en tien uur.'] },
        { paragraph: 6, nl: 'Twee derde van de jonge mensen is tegen het plan.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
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
        { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een verslag van een proef', 'een les uit een boek', 'een brief van Bram'], answer: 'een verslag van een proef' },
        { paragraph: 0, nl: 'Wat verwacht Sanne voor het rendement, als er wrijving is?', answer: 'Zij verwacht dat het rendement lager is dan 100%.', accept: ['Lager dan 100%.', 'Lager dan 100 %.', 'Lager dan 100 procent.', 'Lager dan honderd procent.', 'Het rendement is lager dan 100%.', 'Het rendement is lager dan 100 procent.', 'Dat het rendement lager is dan 100%.', 'Dat het rendement lager is dan 100 procent.', 'Zij verwacht dat het rendement lager dan 100% is.', 'Zij verwacht dat het rendement lager is dan 100 procent.', 'Zij verwacht dat het rendement lager is dan 100 %.', 'Ze verwacht een rendement lager dan 100%.', 'Zij verwacht dat het rendement lager is dan honderd procent.', 'Een rendement lager dan 100%.'] },
        { paragraph: 1, nl: 'Hoe wordt de krachtmeter gehouden?', answer: 'Evenwijdig aan de plank.', accept: ['Evenwijdig met de plank.', 'De krachtmeter wordt evenwijdig aan de plank gehouden.', 'De krachtmeter wordt evenwijdig met de plank gehouden.', 'Hij wordt evenwijdig aan de plank gehouden.', 'Hij wordt evenwijdig met de plank gehouden.'] },
        { paragraph: 1, nl: 'Hoe vaak wordt elke meting herhaald?', answer: 'Drie keer.', accept: ['3 keer.', 'Drie maal.', 'Elke meting wordt drie keer herhaald.', 'Elke meting wordt 3 keer herhaald.', 'Drie keer, en ze nemen het gemiddelde.', 'Drie keer, en dan nemen ze het gemiddelde.'] },
        { paragraph: 2, nl: 'Hoe groot is de zwaartekracht op het blok?', answer: '19,6 newton.', accept: ['19,62 newton.', 'Ongeveer 19,6 newton.', 'De zwaartekracht is 19,6 newton.', 'De zwaartekracht op het blok is 19,6 newton.', 'De zwaartekracht op het blok is ongeveer 19,6 newton.', 'Ze is 19,6 newton.', '2,0 × 9,81 = 19,6 newton.'] },
        { paragraph: 2, nl: 'Waarom is de resulterende kracht op het blok nul?', answer: 'Omdat het blok met dezelfde snelheid beweegt.', accept: ['Het blok beweegt met dezelfde snelheid.', 'Omdat het blok langzaam en met dezelfde snelheid beweegt.', 'Omdat de snelheid niet verandert.', 'Omdat de snelheid hetzelfde blijft.', 'Omdat het blok niet versnelt.', 'Omdat er geen versnelling is.', 'Omdat de versnelling nul is.', 'Omdat de krachtmeter even hard naar boven trekt als de zwaartekracht en de wrijving samen naar beneden trekken.'] },
        { paragraph: 3, nl: 'Het rendement van het karretje is hoger dan dat van het blok.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
        { paragraph: 3, nl: 'Hoe groot is de nuttige arbeid?', answer: '5,88 joule.', accept: ['De nuttige arbeid is 5,88 joule.', 'Ongeveer 5,88 joule.', 'Ongeveer 5,9 joule.', '5,9 joule.', 'De nuttige arbeid is ongeveer 5,9 joule.', 'De nuttige arbeid is 5,9 joule.', '19,6 × 0,30 = 5,88 joule.'] },
        { paragraph: 3, nl: 'Hoe groot is het rendement met het karretje?', answer: '96%', accept: ['96 procent.', '96 %', 'Ongeveer 96%.', '0,96', 'Het rendement is 96%.', 'Het rendement is 96 procent.', 'Het rendement met het karretje is 96%.', 'Het rendement met het karretje is 96 procent.', 'Het rendement is 0,96.', '0,96, dus 96%.'] },
        { paragraph: 4, nl: 'Hoe groot zou de kracht zonder wrijving zijn?', answer: '4,9 newton.', accept: ['Ongeveer 4,9 newton.', 'Zonder wrijving zou de kracht 4,9 newton zijn.', 'De kracht zou 4,9 newton zijn.', 'De kracht zou zonder wrijving 4,9 newton zijn.', 'Vier keer zo klein: 4,9 newton.', '19,6 / 4 = 4,9 newton.'] },
        { paragraph: 4, nl: 'Wat gebeurt er met de energie die door de wrijving verloren gaat?', answer: 'Zij wordt warmte.', accept: ['Ze wordt warmte.', 'Die wordt warmte.', 'Warmte.', 'De energie wordt warmte.', 'Het wordt warmte.', 'Ze wordt warmte, en het blok en de plank worden een beetje warmer.', 'Het blok en de plank worden warmer.', 'Het blok en de plank worden een beetje warmer.', 'Zij wordt warmte, en het blok en de plank worden warmer.'] },
        { paragraph: 5, nl: 'Waarom werd elke meting drie keer herhaald?', answer: 'Omdat het moeilijk is om de krachtmeter te lezen terwijl je trekt.', accept: ['Omdat het moeilijk is om een krachtmeter te lezen terwijl je trekt.', 'Omdat het moeilijk is om de krachtmeter te lezen.', 'Omdat de krachtmeter meebeweegt.', 'Omdat de krachtmeter mee beweegt.', 'Omdat de krachtmeter meebeweegt als je trekt.', 'Een krachtmeter lezen terwijl je trekt, is moeilijk.', 'Omdat een krachtmeter lezen terwijl je trekt moeilijk is.', 'Omdat het resultaat niet helemaal nauwkeurig is.'] },
        { paragraph: 5, nl: 'Waarom mag Sanne de luchtweerstand verwaarlozen?', answer: 'Omdat het blok heel langzaam beweegt.', accept: ['Het blok beweegt heel langzaam.', 'Omdat het blok langzaam beweegt.', 'Omdat het blok zo langzaam beweegt.', 'Omdat het blok heel langzaam gaat.'] },
        { paragraph: 6, nl: 'Hoe vindt Bram het verslag?', choices: ['goed, met één fout', 'slecht', 'te kort'], answer: 'goed, met één fout' },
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
        { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een mail van Lotte aan de ouders van Tom', 'een brief van de school', 'een verslag van Tom'], answer: 'een mail van Lotte aan de ouders van Tom' },
        { paragraph: 0, nl: 'Waarom schrijft Lotte aan de ouders van Tom?', answer: 'Zij stuurt hun een kort verslag over de eerste maand privéles.', accept: ['Om een kort verslag te sturen.', 'Om hun een kort verslag te sturen.', 'Om een verslag te sturen.', 'Zij stuurt een kort verslag.', 'Zij stuurt hun een kort verslag.', 'Zij stuurt hun een verslag.', 'Ze stuurt hun een verslag over de eerste maand.', 'Zij stuurt hun een kort verslag over de privélessen.', 'Zij stuurt hun een verslag over de privélessen.', 'Omdat zij een verslag over de privélessen stuurt.', 'Omdat zij een kort verslag stuurt.', 'Zoals afgesproken stuurt zij hun een kort verslag.', 'Zoals afgesproken stuurt zij een kort verslag.', 'Omdat het zo afgesproken is.', 'Omdat het een maand geleden is dat ze met de privélessen begonnen zijn.'] },
        { paragraph: 1, nl: 'Waarom had Tom een achterstand?', answer: 'Omdat hij drie weken ziek was.', accept: ['Hij was drie weken ziek.', 'Tom was drie weken ziek.', 'Omdat hij drie weken ziek was en een groot deel van de leerstof gemist heeft.', 'Omdat hij drie weken ziek was en een groot deel van de leerstof gemist had.', 'Omdat hij een groot deel van de leerstof gemist heeft.', 'Omdat hij lang ziek was.', 'Omdat hij ziek was.', 'Omdat Tom drie weken ziek was.', 'Omdat hij drie weken ziek geweest is.'] },
        { paragraph: 1, nl: 'Tom kende de regel voor breuken niet.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
        { paragraph: 1, nl: 'Welke fout maken veel leerlingen bij 1/2 + 1/3?', answer: 'Zij tellen de tellers bij elkaar op, en de noemers ook.', accept: ['Ze tellen de tellers en de noemers bij elkaar op.', 'Zij tellen de tellers en de noemers bij elkaar op.', 'Zij tellen de tellers en de noemers op.', 'Zij tellen de tellers op en de noemers ook.', 'Zij tellen de tellers bij elkaar op en ook de noemers.', 'De tellers en de noemers bij elkaar optellen.', 'Zij schrijven 2/5.', 'Ze zoeken niet eerst dezelfde noemer.'] },
        { paragraph: 2, nl: 'Hoe begint elke les?', answer: 'Elke les begint met een korte herhaling van de leerstof van de vorige keer.', accept: ['Met een korte herhaling.', 'Met een herhaling.', 'Met een korte herhaling van de leerstof.', 'Elke les begint met een korte herhaling.', 'Elke les begint met een korte herhaling van de leerstof.', 'Met een korte herhaling van de leerstof van de vorige keer.', 'Met een korte herhaling van de leerstof van de vorige les.', 'Elke les begint met een korte herhaling van de leerstof van de vorige les.'] },
        { paragraph: 2, nl: 'Hoeveel is een halve taart plus een derde van een taart?', answer: 'Vijf zesde.', accept: ['5/6', 'Vijf zesde van een taart.', 'Vijf zesde van de taart.', '5/6 van een taart.', 'Samen is dat vijf zesde.', 'Dat is vijf zesde.', 'Het is vijf zesde.', 'Vijf stukken van zes.', 'Vijf van de zes stukken.', 'Vijf stukken: vijf zesde.'] },
        { paragraph: 3, nl: 'Wat doet Lotte als Tom zich vergist?', answer: 'Zij vraagt hem eerst om zijn werk nog eens rustig te lezen.', accept: ['Ze verbetert zijn fout niet meteen.', 'Zij verbetert zijn fout niet meteen, maar vraagt hem om zijn werk nog eens te lezen.', 'Zij verbetert zijn fout niet meteen, maar vraagt hem om zijn werk nog eens rustig te lezen.', 'Ze vraagt hem om zijn werk nog eens rustig te lezen.', 'Zij vraagt hem om zijn werk nog eens te lezen.', 'Zij vraagt hem eerst om zijn werk nog eens te lezen.', 'Zij vraagt hem zijn werk nog eens rustig te lezen.', 'Hij moet zijn werk nog eens rustig lezen.', 'Zij laat hem zijn eigen fouten vinden.'] },
        { paragraph: 3, nl: 'Waarom kan 2/5 nooit het juiste antwoord zijn?', answer: 'Omdat 2/5 kleiner is dan 1/2, en het antwoord groter moet zijn dan 1/2.', accept: ['Omdat 2/5 kleiner is dan 1/2.', '2/5 is kleiner dan 1/2.', 'Omdat het antwoord groter moet zijn dan 1/2.', 'Omdat het antwoord groter dan 1/2 moet zijn.', 'Omdat 1/2 + 1/3 groter is dan 1/2.', 'Omdat 1/2 + 1/3 groter is dan 1/2, en 2/5 kleiner.', 'Omdat 1/2 + 1/3 groter is dan 1/2, en 2/5 kleiner is dan 1/2.', 'Omdat 2/5 kleiner is dan 1/2, en 1/2 + 1/3 groter is dan 1/2.'] },
        { paragraph: 4, nl: 'Hoe is Tom veranderd, volgens Lotte?', choices: ['Hij heeft weer zin in wiskunde.', 'Hij wil sneller stoppen.', 'Hij vraagt niets meer in de les.'], answer: 'Hij heeft weer zin in wiskunde.' },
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
  // ——— B1 · lesson 29: the city writes to everyone near the station ———
  'wordt-gebouwd': {
    reading: {
      type: 'reading', title: 'Een brief van de stad',
      instruction: 'A week after Lotte’s bike is stolen, a letter from the city lands in every letterbox near the station. Read it one paragraph at a time and answer the questions in Dutch; each paragraph’s English and glosses open once its questions are answered. Count the passives as you go.',
      paragraphs: [
        {
          nl: 'Beste bewoner, de stad Leuven vernieuwt dit jaar het plein voor het station. Over het spoor wordt ook een nieuwe brug voor fietsers gebouwd. In deze brief leest u wat er wordt gedaan, wanneer er wordt gewerkt en wat u moet weten. De werken zijn op 3 maart begonnen en zijn in augustus klaar.',
          en: 'Dear resident, this year the city of Leuven is renewing the square in front of the station. A new bridge for cyclists is also being built over the railway. In this letter you can read what is being done, when work is going on and what you need to know. The works started on 3 March and will be finished in August.',
        },
        {
          nl: 'Op het plein worden eerst de oude stenen opgeruimd. Daarna komen er nieuwe bomen en wordt er een breed fietspad gemaakt. Voor de bussen komt er een nieuwe halte aan de kant van de bibliotheek. Op de werf wordt elke dag gewerkt van zeven uur ’s ochtends tot vijf uur ’s avonds. Op zaterdag wordt er tot twaalf uur gewerkt, en op zondag wordt er niet gewerkt.',
          en: 'On the square the old stones are being cleared away first. Then new trees are coming and a wide cycle path is being made. For the buses there will be a new stop on the library side. On the site work goes on every day from seven in the morning until five in the evening. On Saturday work goes on until twelve, and on Sunday there is no work.',
        },
        {
          nl: 'Wij weten dat de werken veel lawaai maken. De grote kraan op het plein wordt in mei verwijderd. Tot dan vragen wij uw geduld. Hebt u een vraag of een klacht? U kunt ons elke dag van maandag tot vrijdag bellen tussen negen en vier uur, of een mail sturen. Wij antwoorden binnen twee dagen.',
          en: 'We know that the works make a lot of noise. The big crane on the square will be removed in May. Until then we ask for your patience. Do you have a question or a complaint? You can call us every day from Monday to Friday between nine and four, or send an e-mail. We answer within two days.',
        },
        {
          nl: 'Kinderen mogen niet op de werf spelen, ook niet in het weekend. ’s Nachts is de werf gesloten en wordt hij door een camera gefilmd. Vorige week werd er ’s nachts een fiets van een arbeider gestolen; de dief werd gefilmd en de politie heeft hem gevonden.',
          en: 'Children may not play on the site, not even at the weekend. At night the site is closed and is filmed by a camera. Last week a worker’s bike was stolen at night; the thief was filmed and the police have found him.',
        },
        {
          nl: 'Het fietspad naast het station is tot juni afgesloten. Fietsers nemen de omleiding door het park; de borden van de omleiding zijn geel. Auto’s kunnen het plein niet gebruiken; zij rijden rond de stad. De bussen stoppen tot juni aan de halte bij het stadhuis, iets verder.',
          en: 'The cycle path next to the station is closed off until June. Cyclists take the diversion through the park; the diversion signs are yellow. Cars cannot use the square; they drive around the city. Until June the buses stop at the stop by the town hall, a little further on.',
        },
        {
          nl: 'De nieuwe brug is 120 meter lang en vier meter breed, en zij is voor fietsers, niet voor auto’s. Als de brug klaar is, moet u niet meer wachten voor het spoor: u fietst er in één minuut over. De stad hoopt dat de brug in augustus wordt geopend. Dan is er een feest voor iedereen die hier woont, met muziek en eten.',
          en: 'The new bridge is 120 metres long and four metres wide, and it is for cyclists, not for cars. Once the bridge is finished, you no longer have to wait at the railway: you cycle over it in one minute. The city hopes that the bridge will be opened in August. Then there will be a party for everyone who lives here, with music and food.',
        },
        {
          nl: 'En nog dit: bij het station worden elk jaar veel fietsen gestolen. Daarom wordt er naast het nieuwe plein een fietsenstalling met een camera gebouwd. Sluit uw fiets altijd af met een goed slot, ook als u maar vijf minuten weg bent. Werd uw fiets toch gestolen? Doe dan aangifte bij de politie. Dieven worden vaak gefilmd, en elk jaar worden veel fietsen gevonden en aan hun eigenaar teruggegeven. Met vriendelijke groeten, de stad Leuven.',
          en: 'And one more thing: every year many bikes are stolen at the station. That is why a bicycle shed with a camera is being built next to the new square. Always lock your bike with a good lock, even if you are only away for five minutes. Was your bike stolen anyway? Then report it to the police. Thieves are often filmed, and every year many bikes are found and given back to their owner. Kind regards, the city of Leuven.',
        },
      ],
      glossary: [
        { nl: 'bewoner', en: 'resident (de bewoner)' },
        { nl: 'meter', en: 'metre (de meter)' },
        { nl: 'fietsenstalling', en: 'bicycle shed, bike parking (de fietsenstalling)' },
      ],
      items: [
        { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de stad', 'een brief van de politie', 'een stuk in de krant'], answer: 'een brief van de stad' },
        { paragraph: 0, nl: 'Wat wordt er over het spoor gebouwd?', answer: 'Een nieuwe brug voor fietsers.', accept: ['Een brug voor fietsers.', 'Een nieuwe brug.', 'Een brug.', 'Er wordt een nieuwe brug voor fietsers gebouwd.', 'Over het spoor wordt een nieuwe brug voor fietsers gebouwd.', 'Een nieuwe brug voor fietsers wordt over het spoor gebouwd.'] },
        { paragraph: 0, nl: 'Wanneer zijn de werken begonnen?', answer: 'Op 3 maart.', accept: ['Op drie maart.', '3 maart.', 'Drie maart.', 'De werken zijn op 3 maart begonnen.', 'De werken zijn op drie maart begonnen.', 'In maart.'] },
        { paragraph: 1, nl: 'Op zondag wordt er gewerkt.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
        { paragraph: 1, nl: 'Tot hoe laat wordt er op zaterdag gewerkt?', answer: 'Tot twaalf uur.', accept: ['Tot 12 uur.', 'Op zaterdag wordt er tot twaalf uur gewerkt.', 'Op zaterdag wordt er tot 12 uur gewerkt.', 'Er wordt tot twaalf uur gewerkt.'] },
        { paragraph: 1, nl: 'Waar komt de nieuwe halte voor de bussen?', answer: 'Aan de kant van de bibliotheek.', accept: ['Bij de bibliotheek.', 'Aan de kant van de bibliotheek komt de nieuwe halte.', 'De nieuwe halte komt aan de kant van de bibliotheek.', 'De halte komt aan de kant van de bibliotheek.'] },
        { paragraph: 2, nl: 'Wanneer wordt de grote kraan verwijderd?', answer: 'In mei.', accept: ['De kraan wordt in mei verwijderd.', 'De grote kraan wordt in mei verwijderd.', 'In mei wordt de kraan verwijderd.'] },
        { paragraph: 2, nl: 'Hoe snel geeft de stad een antwoord op een mail?', answer: 'Binnen twee dagen.', accept: ['Binnen 2 dagen.', 'De stad geeft binnen twee dagen een antwoord.', 'Zij antwoorden binnen twee dagen.', 'Ze antwoorden binnen twee dagen.', 'In twee dagen.'] },
        { paragraph: 3, nl: 'Wat werd er vorige week op de werf gestolen?', answer: 'Een fiets van een arbeider.', accept: ['De fiets van een arbeider.', 'Een fiets.', 'Er werd een fiets van een arbeider gestolen.', 'Vorige week werd er een fiets van een arbeider gestolen.', 'De fiets van een arbeider werd gestolen.'] },
        { paragraph: 3, nl: 'Hoe heeft de politie de dief gevonden?', answer: 'De dief werd door de camera gefilmd.', accept: ['Hij werd gefilmd.', 'De dief werd gefilmd.', 'Hij werd door de camera gefilmd.', 'Door de camera.', 'Met de camera.', 'De camera heeft hem gefilmd.', 'De camera heeft de dief gefilmd.', 'Omdat hij door de camera werd gefilmd.', 'Omdat de dief door de camera werd gefilmd.', 'Omdat hij gefilmd werd.'] },
        { paragraph: 4, nl: 'Welke omleiding nemen de fietsers?', answer: 'De omleiding door het park.', accept: ['Door het park.', 'Zij nemen de omleiding door het park.', 'Ze nemen de omleiding door het park.', 'De fietsers nemen de omleiding door het park.', 'Een omleiding door het park.'] },
        { paragraph: 4, nl: 'Waar stoppen de bussen tot juni?', answer: 'Aan de halte bij het stadhuis.', accept: ['Bij het stadhuis.', 'De bussen stoppen aan de halte bij het stadhuis.', 'Tot juni stoppen de bussen aan de halte bij het stadhuis.', 'Aan de halte bij het stadhuis, iets verder.'] },
        { paragraph: 5, nl: 'De brug is ook voor auto’s.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
        { paragraph: 5, nl: 'Hoe lang en hoe breed is de nieuwe brug?', answer: '120 meter lang en vier meter breed.', accept: ['120 meter lang en 4 meter breed.', 'De brug is 120 meter lang en vier meter breed.', 'De brug is 120 meter lang en 4 meter breed.', 'De nieuwe brug is 120 meter lang en vier meter breed.', 'De nieuwe brug is 120 meter lang en 4 meter breed.', 'Zij is 120 meter lang en vier meter breed.', 'Ze is 120 meter lang en vier meter breed.'] },
        { paragraph: 5, nl: 'Wat gebeurt er als de brug wordt geopend?', answer: 'Dan is er een feest voor iedereen die hier woont.', accept: ['Er is een feest.', 'Dan is er een feest.', 'Er is een feest voor iedereen die hier woont.', 'Er is een feest met muziek en eten.', 'Dan is er een feest met muziek en eten.', 'Een feest.', 'Een feest voor iedereen die hier woont.', 'Een feest met muziek en eten.'] },
        { paragraph: 6, nl: 'Wat moet u doen als uw fiets gestolen werd?', answer: 'Aangifte doen bij de politie.', accept: ['Aangifte doen.', 'U moet aangifte doen bij de politie.', 'Dan moet u aangifte doen bij de politie.', 'Naar de politie gaan.', 'Naar de politie gaan en aangifte doen.', 'U moet naar de politie gaan.', 'Je moet aangifte doen bij de politie.'] },
        { paragraph: 6, nl: 'Waarom wordt er een fietsenstalling met een camera gebouwd?', answer: 'Omdat er bij het station elk jaar veel fietsen worden gestolen.', accept: ['Omdat er elk jaar veel fietsen worden gestolen.', 'Omdat er bij het station veel fietsen worden gestolen.', 'Omdat er veel fietsen worden gestolen.', 'Omdat er bij het station elk jaar veel fietsen gestolen worden.', 'Omdat er elk jaar veel fietsen gestolen worden.', 'Omdat er veel fietsen gestolen worden.', 'Bij het station worden elk jaar veel fietsen gestolen.', 'Er worden veel fietsen gestolen.'] },
      ],
    },
    dutchOnly: [
      {
        type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
        instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
        items: [
          { nl: 'Waar werken de arbeiders als er een brug of een gebouw wordt gebouwd?', answer: 'de werf', accept: ['werf', 'een werf', 'op de werf', 'op een werf'] },
          { nl: 'Hoe heet iemand die een fiets of een auto steelt?', answer: 'de dief', accept: ['dief', 'een dief'] },
          { nl: 'Hoe heet de andere weg die je neemt als jouw weg afgesloten is?', answer: 'de omleiding', accept: ['omleiding', 'een omleiding'] },
          { nl: 'Hoe heet het bericht dat je bij de politie doet als je fiets gestolen werd?', answer: 'de aangifte', accept: ['aangifte', 'een aangifte', 'aangifte doen'] },
          { nl: 'Hoe heet het grote apparaat op de werf dat zware stenen naar boven brengt?', answer: 'de kraan', accept: ['kraan', 'een kraan'] },
          { nl: 'Hoe heet het apparaat dat de dief bij de bibliotheek filmde?', answer: 'de camera', accept: ['camera', 'een camera'] },
        ],
      },
      {
        type: 'drill', title: 'Zeg het anders',
        instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
        items: [
          { nl: 'De stad vernieuwt het plein.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het plein wordt door de stad vernieuwd.', accept: ['Het plein wordt vernieuwd door de stad.'] },
          { nl: 'Iemand heeft mijn fiets gestolen.', task: 'Zeg het anders, met werd', answer: 'Mijn fiets werd gestolen.', accept: ['Mijn fiets werd door iemand gestolen.'] },
          { nl: 'Op de werf werken ze al om zeven uur.', task: 'Zeg het anders, met er wordt', answer: 'Op de werf wordt er al om zeven uur gewerkt.', accept: ['Er wordt op de werf al om zeven uur gewerkt.', 'Op de werf wordt al om zeven uur gewerkt.'] },
          { nl: 'De camera filmde de dief.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De dief werd door de camera gefilmd.', accept: ['De dief werd gefilmd door de camera.'] },
          { nl: 'Ze openen de brug in augustus.', task: 'Zeg het anders, met wordt', answer: 'De brug wordt in augustus geopend.', accept: ['In augustus wordt de brug geopend.'] },
          { nl: 'De arbeiders maken een nieuw fietspad.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Een nieuw fietspad wordt door de arbeiders gemaakt.', accept: ['Er wordt door de arbeiders een nieuw fietspad gemaakt.', 'Een nieuw fietspad wordt gemaakt door de arbeiders.', 'Er wordt een nieuw fietspad door de arbeiders gemaakt.'] },
        ],
      },
    ],
  },
  // ——— B1 · practice after lesson 30: Lotte's piece for the neighbourhood paper ———
  'b1-milieu': {
    reading: {
      type: 'reading', title: 'Acht tips van Lotte',
      instruction: 'Lotte turns what she read in the paper into a piece for the neighbourhood newspaper. Read it one paragraph at a time and answer the questions in Dutch; each paragraph’s English and glosses open once its questions are answered.',
      paragraphs: [
        {
          nl: 'Vorige maand heeft Lotte in de krant over de opwarming gelezen. De ijsbergen worden kleiner en de zeespiegel wordt hoger. Sinds die dag wil zij zuiniger leven. Een maand later schrijft zij voor de krant van de wijk een stuk met acht tips. Iedereen kan iets doen, schrijft zij, en het kost vaak geen geld. Je rekening wordt er wel lager van.',
          en: 'Last month Lotte read about global warming in the paper. The icebergs are getting smaller and the sea level is getting higher. Since that day she has wanted to live more economically. A month later she writes a piece with eight tips for the neighbourhood newspaper. Everyone can do something, she writes, and it often costs no money. Your bill does get lower, though.',
        },
        {
          nl: 'Idee 1: zet de thermostaat lager. Bram en Lotte hadden de thermostaat altijd op tweeëntwintig graden staan. Nu staat hij op negentien graden, en ’s nachts op zestien. Als het koud is, draagt Lotte een dikke trui. Zo wordt de verwarming minder gebruikt, en de rekening is lager. Idee 2: douche korter. Een douche van vijf minuten is genoeg. Warm water kost veel elektriciteit. Bram vond dat moeilijk, want hij doucht graag lang.',
          en: 'Idea 1: turn the thermostat down. Bram and Lotte always had the thermostat set at twenty-two degrees. Now it is at nineteen degrees, and at night at sixteen. When it is cold, Lotte wears a thick sweater. That way the heating is used less, and the bill is lower. Idea 2: shower for a shorter time. A five-minute shower is enough. Hot water costs a lot of electricity. Bram found that hard, because he likes a long shower.',
        },
        {
          nl: 'Idee 3: isoleer het dak. Het dak van hun oude huis was niet geïsoleerd. In de winter was het huis koud en de rekening hoog. In oktober werd het dak geïsoleerd door een bedrijf uit Leuven. Het werk was in twee dagen klaar en de stad betaalde een deel. Nu blijft het binnen warm, schrijft Lotte, en in de zomer is het huis minder warm.',
          en: 'Idea 3: insulate the roof. The roof of their old house was not insulated. In winter the house was cold and the bill high. In October the roof was insulated by a company from Leuven. The work was finished in two days and the city paid a part. Now it stays warm inside, Lotte writes, and in summer the house is less hot.',
        },
        {
          nl: 'Idee 4: drink kraantjeswater. Water uit de kraan is goedkoop en goed. Water in een fles moet met de auto naar de winkel gebracht worden, en de lege fles moet weer terug. Idee 5: sorteer. Het glas en het papier worden bij Bram en Lotte gesorteerd. De lege fles gaat naar de glasbak op de hoek, een oude stoel of een kapotte kast naar het containerpark.',
          en: 'Idea 4: drink tap water. Water from the tap is cheap and good. Water in a bottle has to be brought to the shop by car, and the empty bottle has to go back again. Idea 5: sort. Glass and paper are sorted at Bram and Lotte’s. The empty bottle goes to the bottle bank on the corner, an old chair or a broken cupboard to the recycling centre.',
        },
        {
          nl: 'Idee 6: neem zwerfvuil mee. Naast de weg naar het park ligt veel zwerfvuil: papier, zakken en een lege fles. Lotte neemt elke week een zak mee en doet hem vol. Idee 7: neem de fiets of de bus. Uitlaatgassen zijn slecht voor de stad en voor ons. De bus is ook goedkoper dan de auto, en in de bus kan je lezen. Bram gaat sinds dit jaar met de fiets naar het werk, en hij voelt zich beter.',
          en: 'Idea 6: pick up litter. Next to the road to the park there is a lot of litter: paper, bags and an empty bottle. Every week Lotte takes a bag along and fills it. Idea 7: take the bike or the bus. Exhaust fumes are bad for the city and for us. The bus is also cheaper than the car, and on the bus you can read. Since this year Bram has gone to work by bike, and he feels better.',
        },
        {
          nl: 'Idee 8: doe het licht uit als je uit de kamer gaat, en koop zuinige lampen. In veel landen komt de elektriciteit nog van steenkool en van kerncentrales. De buurman maakt zijn eigen elektriciteit met de zon. Lotte weet dat niet iedereen alles kan doen. Maar als iedereen iets zou doen, schrijft zij, was de wereld al een beetje duurzamer. Bram leest het stuk en lacht: mooi, maar wie brengt zaterdag de kapotte stoel naar het containerpark?',
          en: 'Idea 8: switch the light off when you leave the room, and buy economical lamps. In many countries electricity still comes from coal and from nuclear power stations. The neighbour makes his own electricity with the sun. Lotte knows that not everyone can do everything. But if everyone did one thing, she writes, the world would already be a bit more sustainable. Bram reads the piece and laughs: nice, but who is taking the broken chair to the recycling centre on Saturday?',
        },
      ],
      glossary: [
        { nl: 'tips', en: 'tips (de tip)' },
      ],
      items: [
        { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een stuk in de krant van de wijk', 'een brief van de stad', 'een mail van Bram'], answer: 'een stuk in de krant van de wijk' },
        { paragraph: 0, nl: 'Zuinig leven kost altijd veel geld, schrijft Lotte.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
        { paragraph: 0, nl: 'Waarover heeft Lotte in de krant gelezen?', answer: 'Over de opwarming.', accept: ['Over de opwarming van de wereld.', 'Zij heeft over de opwarming gelezen.', 'Ze heeft over de opwarming gelezen.', 'De opwarming.'] },
        { paragraph: 0, nl: 'Voor wie schrijft Lotte het stuk?', answer: 'Voor de krant van de wijk.', accept: ['Voor de krant.', 'Zij schrijft het voor de krant van de wijk.', 'Ze schrijft het voor de krant van de wijk.', 'Voor de wijk.', 'Voor de mensen in de wijk.'] },
        { paragraph: 1, nl: 'Hoe warm is het ’s nachts in het huis van Bram en Lotte?', answer: 'Zestien graden.', accept: ['16 graden.', '’s Nachts staat de thermostaat op zestien graden.', '’s Nachts staat de thermostaat op 16 graden.', 'De thermostaat staat op zestien graden.'] },
        { paragraph: 1, nl: 'Waarom vond Bram het tweede idee moeilijk?', answer: 'Omdat hij graag lang doucht.', accept: ['Hij doucht graag lang.', 'Omdat hij lang doucht.', 'Omdat hij graag lang onder de douche staat.', 'Want hij doucht graag lang.'] },
        { paragraph: 2, nl: 'Het werk aan het dak was in een week klaar.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
        { paragraph: 2, nl: 'Door wie werd het dak geïsoleerd?', answer: 'Door een bedrijf uit Leuven.', accept: ['Een bedrijf uit Leuven.', 'Het dak werd door een bedrijf uit Leuven geïsoleerd.', 'Het dak werd geïsoleerd door een bedrijf uit Leuven.', 'Door een bedrijf.'] },
        { paragraph: 2, nl: 'Wie betaalde een deel van het werk?', answer: 'De stad.', accept: ['De stad betaalde een deel.', 'De stad betaalde een deel van het werk.', 'De stad Leuven.'] },
        { paragraph: 3, nl: 'Waarom is kraantjeswater beter dan water in een fles?', answer: 'Omdat het goedkoop is en niet met de auto naar de winkel gebracht moet worden.', accept: ['Het is goedkoop en goed.', 'Omdat het goedkoop en goed is.', 'Omdat water in een fles met de auto naar de winkel gebracht moet worden.', 'Omdat het goedkoop is.', 'Water in een fles moet met de auto naar de winkel gebracht worden.', 'Omdat de fles niet naar de winkel gebracht moet worden.'] },
        { paragraph: 3, nl: 'Waar brengen zij een oude stoel of een kapotte kast?', answer: 'Naar het containerpark.', accept: ['Het containerpark.', 'Zij brengen die naar het containerpark.', 'Ze brengen die naar het containerpark.', 'Een kapotte kast gaat naar het containerpark.', 'Naar het containerpark op zaterdag.'] },
        { paragraph: 4, nl: 'Wat doet Lotte elke week met het zwerfvuil?', answer: 'Zij neemt een zak mee en doet hem vol.', accept: ['Ze neemt een zak mee en doet hem vol.', 'Zij neemt het mee.', 'Ze neemt het mee.', 'Zij neemt een zak mee.', 'Ze neemt een zak mee.', 'Zij neemt het zwerfvuil mee in een zak.', 'Ze neemt het zwerfvuil mee in een zak.', 'Een zak meenemen en vol doen.'] },
        { paragraph: 4, nl: 'Hoe gaat Bram sinds dit jaar naar het werk?', answer: 'Met de fiets.', accept: ['Hij gaat met de fiets.', 'Hij gaat met de fiets naar het werk.', 'Bram gaat met de fiets naar het werk.', 'Sinds dit jaar gaat hij met de fiets naar het werk.'] },
        { paragraph: 5, nl: 'Wat wil Lotte met het laatste deel van haar stuk zeggen?', choices: ['Iedereen moet alles doen.', 'Als iedereen iets doet, is dat al goed.', 'Zuinig leven is te moeilijk.'], answer: 'Als iedereen iets doet, is dat al goed.' },
        { paragraph: 5, nl: 'Hoe maakt de buurman zijn eigen elektriciteit?', answer: 'Met de zon.', accept: ['Hij maakt zijn elektriciteit met de zon.', 'Hij maakt zijn eigen elektriciteit met de zon.', 'De buurman maakt zijn elektriciteit met de zon.', 'Met de zon op zijn dak.'] },
        { paragraph: 5, nl: 'Wat vraagt Bram als hij het stuk gelezen heeft?', answer: 'Wie zaterdag de kapotte stoel naar het containerpark brengt.', accept: ['Wie de kapotte stoel naar het containerpark brengt.', 'Wie de stoel naar het containerpark brengt.', 'Wie brengt zaterdag de kapotte stoel naar het containerpark?', 'Wie brengt de kapotte stoel naar het containerpark?', 'Wie brengt de stoel naar het containerpark?', 'Hij vraagt wie zaterdag de kapotte stoel naar het containerpark brengt.', 'Hij vraagt wie de kapotte stoel naar het containerpark brengt.'] },
      ],
    },
    dutchOnly: [
      {
        type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
        instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
        items: [
          { nl: 'Hoe heet het water dat uit de kraan komt?', answer: 'het kraantjeswater', accept: ['kraantjeswater'] },
          { nl: 'Een lege fles van glas breng je naar de … op de hoek van de straat.', answer: 'de glasbak', accept: ['glasbak', 'een glasbak'] },
          { nl: 'Hoe heet een grote berg ijs in de zee?', answer: 'de ijsberg', accept: ['ijsberg', 'een ijsberg'] },
          { nl: 'Hoe heet het apparaat waarmee je de verwarming warmer of kouder zet?', answer: 'de thermostaat', accept: ['thermostaat', 'een thermostaat'] },
          { nl: 'Hoe heet het papier, het glas en de zakken die naast de weg liggen?', answer: 'het zwerfvuil', accept: ['zwerfvuil'] },
          { nl: 'Hoe heet het als de wereld elk jaar warmer wordt?', answer: 'de opwarming', accept: ['opwarming'] },
        ],
      },
      {
        type: 'drill', title: 'Zeg het anders',
        instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
        items: [
          { nl: 'Iemand moet het dak isoleren.', task: 'Zeg het anders, met moet … worden', answer: 'Het dak moet geïsoleerd worden.', accept: ['Het dak moet worden geïsoleerd.'] },
          { nl: 'Bram en Lotte sorteren het glas en het papier.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het glas en het papier worden door Bram en Lotte gesorteerd.', accept: ['Het glas en het papier worden gesorteerd door Bram en Lotte.'] },
          { nl: 'Een bedrijf heeft het dak geïsoleerd.', task: 'Zeg het anders, met is', answer: 'Het dak is geïsoleerd.', accept: ['Het dak is door een bedrijf geïsoleerd.', 'Het dak is geïsoleerd door een bedrijf.'] },
          { nl: 'Iedereen zou duurzaam moeten leven. Dan is de wereld mooier.', task: 'Zeg het anders: Als iedereen … zou …, zou …', answer: 'Als iedereen duurzaam zou leven, zou de wereld mooier zijn.', accept: ['Als iedereen duurzaam zou leven, was de wereld mooier.'] },
          { nl: 'Onze auto gebruikt weinig. De auto van de buurman gebruikt veel.', task: 'Zeg het in één zin, met zuiniger', answer: 'Onze auto is zuiniger dan de auto van de buurman.', accept: ['Onze auto is zuiniger dan die van de buurman.'] },
          { nl: 'Je mag geen water verspillen.', task: 'Zeg het anders, met mag niet … worden', answer: 'Water mag niet verspild worden.', accept: ['Er mag geen water verspild worden.', 'Water mag niet worden verspild.', 'Er mag geen water worden verspild.'] },
        ],
      },
    ],
  },
  // ——— B2 · lesson 33: the local paper on the summer and the climate plan ———
  'hoe-meer': {
    reading: {
      type: 'reading', title: 'Na de warmste zomer',
      instruction: 'A week after the evening with Tom, the local paper prints a long piece about the summer and the city’s climate plan. Read it one paragraph at a time and answer the questions in Dutch; each paragraph’s English opens once its questions are answered. Watch every hoe … hoe, steeds and niet alleen … maar ook.',
      paragraphs: [
        {
          nl: 'De zomer van dit jaar was de warmste sinds de temperatuur in België gemeten wordt. In juli en augustus was het in Leuven bijna elke dag warmer dan dertig graden, en in zes weken viel er maar twee keer regen. De wetenschappers van de universiteit zijn het erover eens: dit is het klimaat, niet het weer. Hoe meer uitstoot er in de lucht komt, hoe warmer het klimaat wordt, en hoe warmer de volgende zomers zullen zijn.',
          en: 'This year’s summer was the warmest since temperatures have been measured in Belgium. In July and August it was warmer than thirty degrees in Leuven almost every day, and in six weeks it rained only twice. The scientists at the university agree: this is the climate, not the weather. The more emissions go into the air, the warmer the climate gets, and the warmer the coming summers will be.',
        },
        {
          nl: 'De gevolgen waren overal te zien. Het gras in de parken was geel, de rivier stond laag, en in augustus mocht niemand nog zijn tuin met kraantjeswater water geven. In het ziekenhuis lagen bijna twee keer meer oude mensen dan in andere zomers, zeker tijdens de hitte van de laatste week van juli. De boeren rond de stad verloren een deel van hun groenten, en het water in de rivier was warmer dan vijfentwintig graden.',
          en: 'The consequences could be seen everywhere. The grass in the parks was yellow, the river was low, and in August nobody was allowed to water their garden with tap water any more. In the hospital there were almost twice as many old people as in other summers, certainly during the heat of the last week of July. The farmers around the city lost part of their vegetables, and the water in the river was warmer than twenty-five degrees.',
        },
        {
          nl: 'Daarom heeft de stad een plan gemaakt met drie delen. Het eerste deel: Leuven wil de uitstoot verminderen. Er komen minder auto’s in het centrum, meer bussen en meer fietspaden. Hoe minder auto’s er rijden, hoe schoner de lucht. Het tweede deel: de stad wil energie besparen. Oude gebouwen van de stad worden geïsoleerd, en op de daken van de scholen komen zonnepanelen. Het derde deel: meer natuur in de stad. Er komen duizend nieuwe bomen, en op de pleinen komt er meer water en minder steen, zodat het er in de zomer minder warm is.',
          en: 'That is why the city has made a plan in three parts. The first part: Leuven wants to reduce emissions. There will be fewer cars in the centre, more buses and more cycle paths. The fewer cars drive, the cleaner the air. The second part: the city wants to save energy. Old city buildings are being insulated, and solar panels are coming onto the roofs of the schools. The third part: more nature in the city. A thousand new trees are coming, and on the squares there will be more water and less stone, so that it is less hot there in summer.',
        },
        {
          nl: 'Ook water is een probleem. De zomers worden steeds droger, maar de winter wordt natter. Daarom wil de stad dat nieuwe huizen het water van de regen in de tuin houden, en niet naar de rivier laten lopen. Wie een tuin heeft, kiest beter voor bomen en bloemen dan voor steen: in een groene tuin is het in de zomer tot vijf graden minder warm, en in de winter blijft het water in de tuin. De scholen doen mee: de kinderen leren in de les hoe zij water en energie kunnen besparen, en elke school krijgt een eigen tuin.',
          en: 'Water is a problem too. The summers are getting ever drier, but the winter is getting wetter. That is why the city wants new houses to keep rainwater in the garden and not let it run off to the river. Anyone with a garden had better choose trees and flowers over stone: in a green garden it is up to five degrees cooler in summer, and in winter the water stays in the garden. The schools are joining in: in class the children learn how they can save water and energy, and every school gets a garden of its own.',
        },
        {
          nl: 'Niet iedereen is het eens met het plan. De handelaars in het centrum zijn bang dat hun klanten niet meer komen als zij niet meer met de auto kunnen komen. Wij zijn niet tegen het klimaat, zegt een van hen, maar de stad vergeet dat wij ook moeten leven. Andere mensen vinden dat het plan niet ver genoeg gaat. Volgens een groep studenten moet de stad niet alleen bomen planten, maar ook de grote weg rond Leuven veranderen. De stad luistert: in oktober is er een avond waarop iedereen zijn mening kan geven.',
          en: 'Not everyone agrees with the plan. The shopkeepers in the centre are afraid that their customers will stop coming if they can no longer come by car. We are not against the climate, says one of them, but the city forgets that we have to make a living too. Other people think the plan does not go far enough. According to a group of students the city should not only plant trees, but also change the big road around Leuven. The city is listening: in October there is an evening at which everyone can give their opinion.',
        },
        {
          nl: 'Wat kan je thuis doen? Meer dan je denkt, zegt een wetenschapper van de universiteit. Wie zijn afval sorteert en plastic recycleert, vermindert de uitstoot een beetje. Wie met de fiets naar het werk gaat en niet met de auto, bespaart niet alleen geld, maar ook energie. En wie zonnepanelen op zijn dak legt, maakt zijn eigen energie: hoe meer de zon schijnt, hoe minder hij betaalt. Een windmolen is voor een huis te groot, maar de stad bouwt er volgend jaar twee, buiten de stad, naast de grote weg.',
          en: 'What can you do at home? More than you think, says a scientist at the university. Whoever sorts their waste and recycles plastic reduces emissions a little. Whoever goes to work by bike and not by car saves not only money but also energy. And whoever puts solar panels on their roof makes their own energy: the more the sun shines, the less they pay. A wind turbine is too big for a house, but next year the city is building two, outside the city, next to the big road.',
        },
        {
          nl: 'Het moeilijkste probleem blijft het vliegtuig. Eén reis naar Spanje met het vliegtuig geeft bijna even veel uitstoot als een half jaar met de auto naar het werk rijden. Toch wil de stad niemand zeggen dat hij niet mag vliegen. Dat werkt niet, zegt de burgemeester. Wij willen de trein goedkoper en beter maken, zodat de mensen kiezen wat zij willen. Hoe beter de trein, hoe minder mensen vliegen: dat is het idee. Of dat genoeg is, weet niemand. Wat wel zeker is: de volgende zomer komt, en hij wordt misschien weer heel warm.',
          en: 'The hardest problem remains the plane. One trip to Spain by plane gives almost as many emissions as half a year of driving to work by car. Still, the city does not want to tell anyone that they may not fly. That does not work, says the mayor. We want to make the train cheaper and better, so that people choose what they want. The better the train, the fewer people fly: that is the idea. Whether that is enough, nobody knows. What is certain: the next summer is coming, and it may well be very hot again.',
        },
      ],
      items: [
        { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een stuk in de krant', 'een brief van de stad', 'een verslag van een wetenschapper'], answer: 'een stuk in de krant' },
        { paragraph: 0, nl: 'Hoe vaak viel er in zes weken regen?', answer: 'Maar twee keer.', accept: ['Twee keer.', 'Er viel maar twee keer regen.', 'In zes weken viel er maar twee keer regen.', 'Maar twee keer in zes weken.'] },
        { paragraph: 0, nl: 'Waarover zijn de wetenschappers het eens?', answer: 'Dat dit het klimaat is, en niet het weer.', accept: ['Dit is het klimaat, niet het weer.', 'Dat dit het klimaat is.', 'Dat het klimaat warmer wordt.', 'Dat dit het klimaat is en niet het weer.', 'Het is het klimaat, niet het weer.', 'Dat het niet het weer is, maar het klimaat.'] },
        { paragraph: 1, nl: 'Wat mocht niemand in augustus doen?', answer: 'Zijn tuin met kraantjeswater water geven.', accept: ['De tuin met kraantjeswater water geven.', 'Niemand mocht zijn tuin met kraantjeswater water geven.', 'De tuin water geven met kraantjeswater.', 'Zijn tuin water geven.', 'De tuin water geven.'] },
        { paragraph: 1, nl: 'Hoe warm was het water in de rivier?', answer: 'Warmer dan vijfentwintig graden.', accept: ['Warmer dan 25 graden.', 'Het was warmer dan vijfentwintig graden.', 'Het water was warmer dan vijfentwintig graden.', 'Het water was warmer dan 25 graden.', 'Meer dan vijfentwintig graden.', 'Meer dan 25 graden.'] },
        { paragraph: 2, nl: 'De stad wil minder bussen in het centrum.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
        { paragraph: 2, nl: 'Wat gebeurt er met de oude gebouwen van de stad?', answer: 'Zij worden geïsoleerd.', accept: ['Ze worden geïsoleerd.', 'De oude gebouwen worden geïsoleerd.', 'Die worden geïsoleerd.', 'De oude gebouwen van de stad worden geïsoleerd.'] },
        { paragraph: 2, nl: 'Waarom komt er op de pleinen meer water en minder steen?', answer: 'Zodat het er in de zomer minder warm is.', accept: ['Omdat het er dan in de zomer minder warm is.', 'Zodat het in de zomer minder warm is.', 'Dan is het er in de zomer minder warm.', 'Omdat het dan minder warm is.', 'Zodat het er minder warm is.'] },
        { paragraph: 3, nl: 'Hoe veel minder warm is het in de zomer in een groene tuin?', answer: 'Tot vijf graden minder warm.', accept: ['Tot 5 graden.', 'Tot vijf graden.', 'Vijf graden.', '5 graden.', 'Tot vijf graden minder.', 'In een groene tuin is het tot vijf graden minder warm.', 'In een groene tuin is het tot 5 graden minder warm.'] },
        { paragraph: 3, nl: 'Wat krijgt elke school?', answer: 'Een eigen tuin.', accept: ['Elke school krijgt een eigen tuin.', 'Een tuin.', 'Elke school krijgt een tuin.'] },
        { paragraph: 4, nl: 'Waarvoor zijn de handelaars in het centrum bang?', answer: 'Dat hun klanten niet meer komen.', accept: ['Zij zijn bang dat hun klanten niet meer komen.', 'Ze zijn bang dat hun klanten niet meer komen.', 'Dat hun klanten niet meer komen als zij niet meer met de auto kunnen komen.', 'Dat de klanten niet meer komen.'] },
        { paragraph: 4, nl: 'Wat vinden de studenten van het plan?', answer: 'Dat het niet ver genoeg gaat.', accept: ['Het plan gaat niet ver genoeg.', 'Zij vinden dat het niet ver genoeg gaat.', 'Ze vinden dat het niet ver genoeg gaat.', 'Dat het plan niet ver genoeg gaat.', 'De stad moet ook de grote weg rond Leuven veranderen.', 'Dat de stad ook de grote weg rond Leuven moet veranderen.'] },
        { paragraph: 5, nl: 'Wat bespaart iemand die met de fiets naar het werk gaat?', answer: 'Niet alleen geld, maar ook energie.', accept: ['Geld en energie.', 'Hij bespaart niet alleen geld, maar ook energie.', 'Zowel geld als energie.', 'Geld, maar ook energie.'] },
        { paragraph: 5, nl: 'Waar bouwt de stad volgend jaar twee windmolens?', answer: 'Buiten de stad, naast de grote weg.', accept: ['Naast de grote weg.', 'Buiten de stad.', 'Buiten de stad naast de grote weg.', 'De stad bouwt ze buiten de stad, naast de grote weg.', 'Ze worden buiten de stad gebouwd, naast de grote weg.'] },
        { paragraph: 6, nl: 'Wil de stad dat niemand nog vliegt?', choices: ['Nee, dat werkt niet, zegt de burgemeester.', 'Ja, vliegen mag niet meer.', 'Ja, maar alleen in de zomer.'], answer: 'Nee, dat werkt niet, zegt de burgemeester.' },
        { paragraph: 6, nl: 'Wat wil de stad met de trein doen?', answer: 'De trein goedkoper en beter maken.', accept: ['De stad wil de trein goedkoper en beter maken.', 'Goedkoper en beter maken.', 'De trein goedkoper maken.', 'De trein beter en goedkoper maken.', 'Zij wil de trein goedkoper en beter maken.', 'Ze wil de trein goedkoper en beter maken.'] },
        { paragraph: 6, nl: 'Hoe veel uitstoot geeft één reis naar Spanje met het vliegtuig?', answer: 'Bijna even veel als een half jaar met de auto naar het werk rijden.', accept: ['Even veel als een half jaar met de auto naar het werk rijden.', 'Bijna even veel als een half jaar met de auto rijden.', 'Even veel als een half jaar met de auto rijden.', 'Bijna even veel uitstoot als een half jaar met de auto naar het werk rijden.'] },
      ],
    },
    dutchOnly: [
      {
        type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
        instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
        items: [
          { nl: 'Hoe heet het weer van een land over heel veel jaren?', answer: 'het klimaat', accept: ['klimaat', 'een klimaat'] },
          { nl: 'Hoe heet alles wat je niet meer wilt en in een zak op straat zet: een lege fles, oud papier, plastic?', answer: 'het afval', accept: ['afval'] },
          { nl: 'Hoe heet het apparaat op het dak dat van de zon energie maakt?', answer: 'het zonnepaneel', accept: ['zonnepaneel', 'een zonnepaneel', 'de zonnepanelen', 'zonnepanelen'] },
          { nl: 'Hoe heet iemand die aan de universiteit werkt, het klimaat meet en probeert te begrijpen?', answer: 'de wetenschapper', accept: ['wetenschapper', 'een wetenschapper'] },
          { nl: 'Hoe heet het grote apparaat dat van de wind energie maakt?', answer: 'de windmolen', accept: ['windmolen', 'een windmolen'] },
          { nl: 'Hoe heet wat uit auto’s en fabrieken in de lucht komt en het klimaat warmer maakt?', answer: 'de uitstoot', accept: ['uitstoot'] },
        ],
      },
      {
        type: 'drill', title: 'Zeg het anders',
        instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
        items: [
          { nl: 'Als we meer fietsen, wordt de lucht schoner.', task: 'Zeg het anders, met hoe … hoe', answer: 'Hoe meer we fietsen, hoe schoner de lucht wordt.', accept: ['Hoe meer we fietsen, hoe schoner de lucht.', 'Hoe meer wij fietsen, hoe schoner de lucht wordt.', 'Hoe meer wij fietsen, hoe schoner de lucht.'] },
          { nl: 'De zomers worden elk jaar warmer.', task: 'Zeg het anders, met steeds', answer: 'De zomers worden steeds warmer.' },
          { nl: 'De fiets is goedkoper. De fiets is ook beter voor het milieu.', task: 'Zeg het in één zin, met niet alleen … maar ook', answer: 'De fiets is niet alleen goedkoper, maar ook beter voor het milieu.', accept: ['De fiets is niet alleen goedkoper maar ook beter voor het milieu.'] },
          { nl: 'Lotte wil niet met de auto. Zij wil ook niet met het vliegtuig.', task: 'Zeg het in één zin, met noch … noch', answer: 'Lotte wil noch met de auto noch met het vliegtuig.', accept: ['Lotte wil noch met de auto, noch met het vliegtuig.', 'Zij wil noch met de auto noch met het vliegtuig.', 'Ze wil noch met de auto noch met het vliegtuig.', 'Lotte wil noch met de auto noch met het vliegtuig gaan.'] },
          { nl: 'Tom heeft een beetje gelijk. Lotte heeft ook een beetje gelijk.', task: 'Zeg het in één zin, met zowel … als', answer: 'Zowel Tom als Lotte heeft een beetje gelijk.', accept: ['Zowel Tom als Lotte hebben een beetje gelijk.', 'Zowel Lotte als Tom heeft een beetje gelijk.'] },
          { nl: 'Als de zon meer schijnt, betaalt de buurman minder.', task: 'Zeg het anders, met hoe … hoe', answer: 'Hoe meer de zon schijnt, hoe minder de buurman betaalt.', accept: ['Hoe meer de zon schijnt, hoe minder hij betaalt.'] },
        ],
      },
    ],
  },
  // ——— B2 · practice after lesson 37: Noor's lab report, with Lotte's comments ———
  'b2-elektriciteit': {
    reading: {
      type: 'reading', title: 'Verslag: een lampje en een draad',
      instruction: 'Noor writes up the experiment she did with Lotte’s help, and Lotte adds her comments at the end. Read the report one section at a time and answer the questions in Dutch. Check the physics as you go: one statement in it is wrong.',
      paragraphs: [
        {
          nl: 'Verslag van Noor, met opmerkingen van Lotte. Vraag: waarvan hangt het af hoe sterk een lampje brandt? Hypothese: ik denk dat het lampje sterker brandt als de spanning hoger is, en minder sterk als er meer weerstand in de stroomkring zit. Ik denk ook dat een lange draad meer weerstand heeft dan een korte.',
          en: 'Report by Noor, with comments by Lotte. Question: what does it depend on how brightly a bulb burns? Hypothesis: I think the bulb burns more brightly when the voltage is higher, and less brightly when there is more resistance in the circuit. I also think a long wire has more resistance than a short one.',
        },
        {
          nl: 'Wat ik gebruik: een batterij van 4,5 volt, een batterij van 9 volt, drie lampjes, draden van koper, een korte en een lange draad van ijzer, een magneet, een ballon en een meter die de stroom in ampère meet. Eerst maak ik een stroomkring met de batterij van 4,5 volt en één lampje. Daarna doe ik hetzelfde met 9 volt. Dan zet ik twee lampjes achter elkaar, in serie, en daarna naast elkaar, parallel. Als laatste vervang ik de draad van koper door een draad van ijzer: eerst de korte, daarna de lange. Elke meting doe ik drie keer.',
          en: 'What I use: a 4.5-volt battery, a 9-volt battery, three bulbs, copper wires, a short and a long iron wire, a magnet, a balloon and a meter that measures the current in amperes. First I make a circuit with the 4.5-volt battery and one bulb. Then I do the same with 9 volts. Then I put two bulbs one after the other, in series, and after that side by side, in parallel. Last I replace the copper wire with an iron wire: first the short one, then the long one. I do every measurement three times.',
        },
        {
          nl: 'Metingen, deel één. Met 4,5 volt brandt het lampje zwak; met 9 volt brandt het veel sterker. De stroom stijgt van 0,1 naar 0,2 ampère. Dat klopt met de wet van Ohm: als de spanning twee keer zo hoog is en de weerstand dezelfde blijft, is de stroom ook twee keer zo groot. Met 9 volt en 0,2 ampère kan ik de weerstand berekenen: het lampje heeft een weerstand van 45 ohm.',
          en: 'Measurements, part one. With 4.5 volts the bulb burns weakly; with 9 volts it burns much more brightly. The current rises from 0.1 to 0.2 amperes. That agrees with Ohm’s law: if the voltage is twice as high and the resistance stays the same, the current is also twice as large. With 9 volts and 0.2 amperes I can calculate the resistance: the bulb has a resistance of 45 ohms.',
        },
        {
          nl: 'Metingen, deel twee. Twee lampjes in serie branden elk minder sterk dan één lampje, want de stroom moet door twee weerstanden: samen 90 ohm, en de stroom is maar 0,1 ampère. Als ik één lampje uit de stroomkring haal, gaat het andere ook uit, want de stroomkring is dan open. Parallel branden de twee lampjes even sterk als één lampje alleen. Als ik er één uit de stroomkring haal, blijft het andere branden. Daarom hangen de lampen in huis parallel: als één lamp kapot is, blijven de andere branden.',
          en: 'Measurements, part two. Two bulbs in series each burn less brightly than one bulb, because the current has to pass through two resistances: 90 ohms together, and the current is only 0.1 amperes. If I take one bulb out of the circuit, the other goes out too, because the circuit is then open. In parallel the two bulbs burn as brightly as one bulb on its own. If I take one out of the circuit, the other keeps burning. That is why the lamps in a house are in parallel: if one lamp is broken, the others keep burning.',
        },
        {
          nl: 'Metingen, deel drie. Met de korte draad van ijzer brandt het lampje bijna even sterk als met koper. Met de lange draad van ijzer brandt het veel minder sterk: de stroom daalt tot 0,15 ampère. Hoe langer de draad, hoe kleiner de weerstand. Koper geleidt beter dan ijzer, en glas geleidt helemaal niet: toen ik een stuk glas in de stroomkring zette, ging het lampje uit. Glas is een isolator.',
          en: 'Measurements, part three. With the short iron wire the bulb burns almost as brightly as with copper. With the long iron wire it burns much less brightly: the current drops to 0.15 amperes. The longer the wire, the smaller the resistance. Copper conducts better than iron, and glass does not conduct at all: when I put a piece of glass into the circuit, the bulb went out. Glass is an insulator.',
        },
        {
          nl: 'Extra proef: de magneet en de ballon. De magneet trekt de draad van ijzer aan, maar de draad van koper niet. Als ik de noordpool van mijn magneet bij de noordpool van de magneet van Lotte houd, stoten de twee magneten elkaar af; als ik de magneet anders houd, trekken zij elkaar aan. De ballon heeft, nadat ik hem over mijn trui heb bewogen, een statische lading en blijft aan de muur hangen. De naald van het kompas staat altijd naar de noordpool, maar naast mijn magneet draait zij naar de magneet.',
          en: 'Extra experiment: the magnet and the balloon. The magnet attracts the iron wire, but not the copper wire. When I hold the north pole of my magnet near the north pole of Lotte’s magnet, the two magnets repel each other; when I hold the magnet the other way, they attract each other. After I have rubbed the balloon over my sweater it has a static charge and stays hanging on the wall. The needle of the compass always points to the north pole, but next to my magnet it turns towards the magnet.',
        },
        {
          nl: 'Wat ik geleerd heb: hoe hoger de spanning, hoe sterker het lampje brandt, en hoe groter de weerstand, hoe minder sterk. Het was moeilijk om de stroom te meten terwijl ik de draden in mijn handen had, want mijn handen bewogen. Daarom heb ik elke meting drie keer gedaan.',
          en: 'What I have learned: the higher the voltage, the more brightly the bulb burns, and the greater the resistance, the less brightly. It was hard to measure the current while I was holding the wires in my hands, because my hands moved. That is why I did every measurement three times.',
        },
        {
          nl: 'Opmerkingen van Lotte: een mooi verslag, Noor. Je hypothese klopt en je metingen zijn goed. Maar in deel drie staat een fout. Je schrijft dat de weerstand kleiner wordt als de draad langer is. Dat is niet juist: hoe langer de draad, hoe groter de weerstand. Je eigen meting zegt dat ook: met de lange draad daalt de stroom. Nog iets: probeer dit nooit met het stopcontact. Daar zit 230 volt wisselstroom in, en dat is gevaarlijk. Voor volgende week: zeg eerst wat er gebeurt met drie lampjes in serie, en meet het daarna.',
          en: 'Comments by Lotte: a fine report, Noor. Your hypothesis is right and your measurements are good. But in part three there is a mistake. You write that the resistance gets smaller when the wire is longer. That is not correct: the longer the wire, the greater the resistance. Your own measurement says so too: with the long wire the current drops. One more thing: never try this with the socket. There is 230 volts of alternating current in it, and that is dangerous. For next week: first say what happens with three bulbs in series, and then measure it.',
        },
      ],
      glossary: [
        { nl: 'hypothese', en: 'hypothesis (de hypothese)' },
        { nl: 'serie', en: 'in serie: in series, one after the other in one loop' },
        { nl: 'parallel', en: 'in parallel, side by side on separate loops' },
        { nl: 'ohm', en: 'ohm, the unit of resistance (de ohm; Ohm was the physicist)' },
      ],
      items: [
        { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een verslag van een proef', 'een les uit een boek', 'een brief aan Lotte'], answer: 'een verslag van een proef' },
        { paragraph: 0, nl: 'Wat denkt Noor over een lange draad?', answer: 'Dat een lange draad meer weerstand heeft dan een korte.', accept: ['Een lange draad heeft meer weerstand dan een korte.', 'Dat hij meer weerstand heeft dan een korte.', 'Dat een lange draad meer weerstand heeft.', 'Zij denkt dat een lange draad meer weerstand heeft dan een korte.', 'Ze denkt dat een lange draad meer weerstand heeft dan een korte.'] },
        { paragraph: 1, nl: 'Hoe vaak doet Noor elke meting?', answer: 'Drie keer.', accept: ['3 keer.', 'Elke meting doet zij drie keer.', 'Elke meting doet ze drie keer.', 'Zij doet elke meting drie keer.', 'Ze doet elke meting drie keer.'] },
        { paragraph: 1, nl: 'Waardoor vervangt Noor als laatste de draad van koper?', answer: 'Door een draad van ijzer.', accept: ['Door een draad van ijzer, eerst de korte en daarna de lange.', 'Door een korte en daarna een lange draad van ijzer.', 'Een draad van ijzer.', 'Zij vervangt hem door een draad van ijzer.', 'Ze vervangt hem door een draad van ijzer.'] },
        { paragraph: 2, nl: 'Hoe groot is de stroom met 9 volt?', answer: '0,2 ampère.', accept: ['De stroom is 0,2 ampère.', 'Met 9 volt is de stroom 0,2 ampère.', 'Met 9 volt stijgt de stroom tot 0,2 ampère.'] },
        { paragraph: 2, nl: 'Welke weerstand heeft het lampje?', answer: '45 ohm.', accept: ['Het lampje heeft een weerstand van 45 ohm.', 'Een weerstand van 45 ohm.'] },
        { paragraph: 3, nl: 'Wat gebeurt er als Noor één lampje uit de stroomkring in serie haalt?', answer: 'Het andere lampje gaat ook uit.', accept: ['Het andere gaat ook uit.', 'Dan gaat het andere lampje ook uit.', 'Dan gaat het andere ook uit, want de stroomkring is open.', 'Het andere lampje gaat uit.', 'Het andere lampje gaat ook uit, want de stroomkring is dan open.'] },
        { paragraph: 3, nl: 'Waarom hangen de lampen in huis parallel?', answer: 'Omdat de andere lampen blijven branden als één lamp kapot is.', accept: ['Als één lamp kapot is, blijven de andere branden.', 'Omdat de andere blijven branden als één lamp kapot is.', 'Zodat de andere lampen blijven branden als één lamp kapot is.', 'Zodat de andere blijven branden als er één kapot is.', 'Omdat de andere lampen dan blijven branden.'] },
        { paragraph: 4, nl: 'Koper geleidt beter dan ijzer.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
        { paragraph: 4, nl: 'Tot hoeveel daalt de stroom met de lange draad van ijzer?', answer: 'Tot 0,15 ampère.', accept: ['0,15 ampère.', 'De stroom daalt tot 0,15 ampère.', 'Met de lange draad daalt de stroom tot 0,15 ampère.'] },
        { paragraph: 4, nl: 'Wat gebeurde er toen Noor een stuk glas in de stroomkring zette?', answer: 'Het lampje ging uit.', accept: ['Het lampje ging uit, want glas is een isolator.', 'Toen ging het lampje uit.', 'Het ging uit.', 'Het lampje ging uit, omdat glas een isolator is.', 'Het lampje ging uit: glas geleidt niet.'] },
        { paragraph: 5, nl: 'Wat gebeurt er als twee noordpolen bij elkaar komen?', answer: 'De magneten stoten elkaar af.', accept: ['Ze stoten elkaar af.', 'Zij stoten elkaar af.', 'De twee magneten stoten elkaar af.', 'Dan stoten de magneten elkaar af.', 'De noordpolen stoten elkaar af.'] },
        { paragraph: 5, nl: 'Waarom blijft de ballon aan de muur hangen?', answer: 'Door de statische lading.', accept: ['Omdat hij een statische lading heeft.', 'Door zijn statische lading.', 'Hij heeft een statische lading.', 'Omdat de ballon een statische lading heeft.', 'De ballon heeft een statische lading.'] },
        { paragraph: 6, nl: 'Waarom was het moeilijk om de stroom te meten?', answer: 'Omdat haar handen bewogen.', accept: ['Haar handen bewogen.', 'Omdat haar handen bewogen terwijl zij de draden in haar handen had.', 'Omdat Noor de draden in haar handen had en haar handen bewogen.', 'Omdat zij de draden in haar handen had.', 'Omdat ze de draden in haar handen had.'] },
        { paragraph: 7, nl: 'Hoe vindt Lotte het verslag?', choices: ['goed, met één fout', 'slecht', 'te kort'], answer: 'goed, met één fout' },
        { paragraph: 7, nl: 'Welke fout maakt Noor?', answer: 'Zij schrijft dat de weerstand kleiner wordt als de draad langer is.', accept: ['Ze schrijft dat de weerstand kleiner wordt als de draad langer is.', 'Hoe langer de draad, hoe groter de weerstand, niet kleiner.', 'De weerstand wordt groter als de draad langer is, niet kleiner.', 'Zij schrijft: hoe langer de draad, hoe kleiner de weerstand.', 'Ze schrijft: hoe langer de draad, hoe kleiner de weerstand.', 'De weerstand wordt niet kleiner, maar groter als de draad langer is.', 'Een lange draad heeft een grotere weerstand, niet een kleinere.'] },
        { paragraph: 7, nl: 'Waarom mag Noor dit niet met het stopcontact proberen?', answer: 'Omdat daar 230 volt wisselstroom in zit, en dat gevaarlijk is.', accept: ['Omdat het gevaarlijk is.', 'Omdat daar 230 volt wisselstroom in zit.', 'Daar zit 230 volt wisselstroom in, en dat is gevaarlijk.', 'Omdat 230 volt wisselstroom gevaarlijk is.', 'Omdat er 230 volt wisselstroom in zit.', 'Omdat er 230 volt in zit.'] },
      ],
    },
    dutchOnly: [
      {
        type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
        instruction: 'Dutch only. Read each definition and type the term it defines, with de or het.',
        items: [
          { nl: 'Koper is een goede …, want de stroom kan er goed door. Welk woord is het?', answer: 'de geleider', accept: ['geleider', 'een geleider'] },
          { nl: 'Glas is een …, want de stroom kan er niet door. Welk woord is het?', answer: 'de isolator', accept: ['isolator', 'een isolator'] },
          { nl: 'Hoe heet de weg van de stroom: van de batterij door de draden en het lampje weer terug?', answer: 'de stroomkring', accept: ['stroomkring', 'een stroomkring'] },
          { nl: 'Hoe heet wat je in volt meet?', answer: 'de spanning', accept: ['spanning'] },
          { nl: 'Hoe heet wat een lange draad meer heeft dan een korte draad?', answer: 'de weerstand', accept: ['weerstand', 'meer weerstand'] },
          { nl: 'Hoe heet de stroom die uit het stopcontact komt en die steeds van richting verandert?', answer: 'de wisselstroom', accept: ['wisselstroom'] },
        ],
      },
      {
        type: 'drill', title: 'Zeg het anders',
        instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
        items: [
          { nl: 'Noor meet de stroom met een meter.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De stroom wordt door Noor met een meter gemeten.', accept: ['De stroom wordt met een meter door Noor gemeten.', 'De stroom wordt door Noor gemeten met een meter.', 'De stroom wordt gemeten door Noor met een meter.'] },
          { nl: 'De magneet trekt ijzer aan. Hij trekt koper niet aan.', task: 'Zeg het in één zin, met maar', answer: 'De magneet trekt ijzer aan, maar koper niet.', accept: ['De magneet trekt ijzer aan, maar hij trekt koper niet aan.', 'De magneet trekt ijzer aan maar koper niet.'] },
          { nl: 'Ik zie het: de twee noordpolen stoten elkaar af.', task: 'Zeg het anders, met Ik zie dat …', answer: 'Ik zie dat de twee noordpolen elkaar afstoten.', accept: ['Ik zie dat de noordpolen elkaar afstoten.'] },
          { nl: 'Dit is het lampje. Het brandt sterker dan de andere.', task: 'Zeg het in één zin, met dat', answer: 'Dit is het lampje dat sterker brandt dan de andere.' },
          { nl: 'De spanning is hoger. Daarom brandt het lampje sterker.', task: 'Zeg het in één zin, met omdat', answer: 'Het lampje brandt sterker, omdat de spanning hoger is.', accept: ['Omdat de spanning hoger is, brandt het lampje sterker.', 'Het lampje brandt sterker omdat de spanning hoger is.'] },
          { nl: 'Probeer dit nooit met het stopcontact.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou dit nooit met het stopcontact moeten proberen.', accept: ['Je zou dit nooit moeten proberen met het stopcontact.', 'Dit zou je nooit met het stopcontact moeten proberen.'] },
        ],
      },
    ],
  },
  // ——— B2 · practice after lesson 40: Max's lab report, with Lotte's comments ———
  'b2-vloeistoffen': {
    reading: {
      type: 'reading', title: 'Verslag: drijven, zinken en waterdruk',
      instruction: 'Lotte’s pupil Max writes up the experiments they did together, and Lotte adds her comments at the end. Read the report one section at a time and answer the questions in Dutch. Check the physics as you go: one statement in it is wrong.',
      paragraphs: [
        {
          nl: 'Verslag van Max, met opmerkingen van Lotte. Vraag: waarom drijft de appel en zinkt de steen, en hoe werkt waterdruk? Hypothese: ik denk dat zware spullen zinken en lichte spullen drijven. Ik denk ook dat het water uit een gat onder in een fles sneller en verder spuit dan uit een gat boven in de fles, omdat de waterdruk daar hoger is.',
          en: 'Report by Max, with comments by Lotte. Question: why does the apple float and the stone sink, and how does water pressure work? Hypothesis: I think heavy things sink and light things float. I also think that water from a hole low in a bottle squirts faster and further than from a hole high in the bottle, because the water pressure is higher there.',
        },
        {
          nl: 'Proef één: drijven en zinken. Ik leg een appel, een steen, een stuk hout en een lege fles die gesloten is in een emmer water. De appel en het hout drijven, de steen zinkt. De lege fles drijft, maar als ik haar vol water doe, zinkt zij. Het is dus niet alleen het gewicht: een volle fles van een kilo zinkt, en een schip van staal dat zo zwaar is als honderd auto’s drijft. Lotte legt uit dat het om het volume gaat: de appel drijft omdat het water dat hij weg duwt zwaarder is dan de appel. Een schip is hol en duwt heel veel water weg.',
          en: 'Experiment one: floating and sinking. I put an apple, a stone, a piece of wood and an empty, closed bottle in a bucket of water. The apple and the wood float, the stone sinks. The empty bottle floats, but when I fill it with water, it sinks. So it is not only the weight: a full one-kilo bottle sinks, and a steel ship as heavy as a hundred cars floats. Lotte explains that it is about volume: the apple floats because the water it pushes away is heavier than the apple. A ship is hollow and pushes a great deal of water away.',
        },
        {
          nl: 'Proef twee: waterdruk. Ik maak drie gaten in een plastic fles van 30 centimeter hoog: één gat op 5 centimeter van de tafel, één op 15 en één op 25. Ik zet de fles op de tafel en vul haar tot boven. Uit het onderste gat spuit het water het snelst, uit het bovenste gat komt het water langzaam. Ik meet hoe ver elke straal komt: de onderste komt 22 centimeter ver, de middelste 30 centimeter en de bovenste 22 centimeter. De onderste straal is dus de snelste en komt ook het verst.',
          en: 'Experiment two: water pressure. I make three holes in a plastic bottle 30 centimetres tall: one hole 5 centimetres above the table, one at 15 and one at 25. I stand the bottle on the table and fill it to the top. From the lowest hole the water squirts fastest; from the top hole the water comes out slowly. I measure how far each jet reaches: the lowest reaches 22 centimetres, the middle one 30 centimetres and the top one 22 centimetres. So the lowest jet is the fastest and also reaches furthest.',
        },
        {
          nl: 'Proef drie: overdruk en onderdruk. Met een pomp blaas ik lucht in de band van mijn fiets: nu zit er overdruk in. Daarna haal ik met mijn mond de lucht uit een plastic fles: de fles wordt kleiner, want buiten de fles duwt de lucht harder dan binnen. Zo werkt ook de stofzuiger, met onderdruk. Lotte zegt dat lucht samendrukbaar is, maar water bijna niet. Daarom gebruikt een hydraulische lift in de garage olie en geen lucht: een kleine zuiger duwt op de olie, en een grote zuiger duwt de auto naar boven.',
          en: 'Experiment three: overpressure and low pressure. With a pump I blow air into the tyre of my bike: now there is overpressure in it. Then I suck the air out of a plastic bottle with my mouth: the bottle gets smaller, because outside the bottle the air pushes harder than inside. That is also how the vacuum cleaner works, with low pressure. Lotte says that air is compressible, but water hardly at all. That is why a hydraulic lift in the garage uses oil and not air: a small piston pushes on the oil, and a large piston pushes the car up.',
        },
        {
          nl: 'Proef vier: viscositeit en oppervlaktespanning. Honing komt veel minder snel uit een lepel dan water: honing heeft een hogere viscositeit. Een naald blijft op het water liggen als ik haar heel voorzichtig op het water leg, door de oppervlaktespanning. Als ik een druppel zeep in het water doe, zinkt de naald meteen.',
          en: 'Experiment four: viscosity and surface tension. Honey comes out of a spoon much more slowly than water: honey has a higher viscosity. A needle stays lying on the water if I lay it on the water very carefully, thanks to surface tension. When I put a drop of soap into the water, the needle sinks at once.',
        },
        {
          nl: 'Proef vijf, buiten: de sluis en de turbine. Bij de rivier gaat een boot in de sluis. De deuren sluiten, het water in de sluis stijgt, en de boot gaat met het water mee naar boven, naar het hogere niveau van de rivier. Naast de sluis draait een turbine: het water dat naar beneden valt, draait de turbine, en zo maakt de rivier stroom. Lotte vertelt ook hoe een onderzeeër werkt: als de ruimte in de boot vol water is, zinkt hij, en als de lucht uit een pomp het water weer weg duwt, drijft hij.',
          en: 'Experiment five, outside: the lock and the turbine. At the river a boat goes into the lock. The gates close, the water in the lock rises, and the boat goes up with the water, to the higher level of the river. Next to the lock a turbine turns: the water falling down turns the turbine, and that is how the river makes electricity. Lotte also explains how a submarine works: when the space inside the boat is full of water, it sinks, and when air from a pump pushes the water out again, it floats.',
        },
        {
          nl: 'Wat ik geleerd heb: of iets drijft, hangt niet alleen van het gewicht af, maar ook van het volume. Hoe verder je onder water gaat, hoe hoger de waterdruk. Lucht is samendrukbaar, water niet.',
          en: 'What I have learned: whether something floats depends not only on its weight, but also on its volume. The further you go under water, the higher the water pressure. Air is compressible, water is not.',
        },
        {
          nl: 'Opmerkingen van Lotte: goed gewerkt, Max. Je proeven zijn duidelijk en je metingen kloppen. Maar in proef twee staat een fout. De onderste straal is wel de snelste, maar zij komt niet het verst: je eigen meting zegt 22 centimeter, en de middelste komt 30 centimeter ver. De onderste straal heeft de hoogste snelheid, maar zij valt maar 5 centimeter voor zij op de tafel komt. De middelste straal is minder snel, maar valt langer, en komt daarom het verst. Voor volgende week: voorspel wat er gebeurt met de drie stralen als de fles maar half vol is, en meet het daarna.',
          en: 'Comments by Lotte: well done, Max. Your experiments are clear and your measurements are right. But in experiment two there is a mistake. The lowest jet is indeed the fastest, but it does not reach furthest: your own measurement says 22 centimetres, and the middle one reaches 30 centimetres. The lowest jet has the highest speed, but it only falls 5 centimetres before it reaches the table. The middle jet is slower, but falls for longer, and therefore reaches furthest. For next week: predict what happens to the three jets when the bottle is only half full, and then measure it.',
        },
      ],
      glossary: [
        { nl: 'onderste', en: 'lowest, the bottom one (het onderste gat, de onderste straal)' },
        { nl: 'middelste', en: 'the middle one' },
        { nl: 'bovenste', en: 'highest, the top one' },
      ],
      items: [
        { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een verslag van een proef', 'een stuk in de krant', 'een brief van Lotte'], answer: 'een verslag van een proef' },
        { paragraph: 0, nl: 'Waarom denkt Max dat het water uit een gat onder in de fles sneller spuit?', answer: 'Omdat de waterdruk daar hoger is.', accept: ['De waterdruk is daar hoger.', 'Omdat daar de waterdruk hoger is.', 'Omdat de waterdruk onder in de fles hoger is.', 'Omdat de waterdruk hoger is.'] },
        { paragraph: 1, nl: 'Een lege fles die gesloten is, zinkt.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
        { paragraph: 1, nl: 'Wat gebeurt er met de lege fles als Max haar vol water doet?', answer: 'Dan zinkt zij.', accept: ['Zij zinkt.', 'Ze zinkt.', 'Dan zinkt ze.', 'De fles zinkt.', 'Dan zinkt de fles.', 'De volle fles zinkt.'] },
        { paragraph: 1, nl: 'Waarom drijft de appel, volgens Lotte?', answer: 'Omdat het water dat hij weg duwt zwaarder is dan de appel.', accept: ['Het water dat hij weg duwt is zwaarder dan de appel.', 'Omdat het water dat de appel weg duwt zwaarder is dan de appel.', 'Omdat het om het volume gaat.'] },
        { paragraph: 2, nl: 'Hoe hoog is de fles, en waar zitten de drie gaten?', answer: 'De fles is 30 centimeter hoog; de gaten zitten op 5, 15 en 25 centimeter van de tafel.', accept: ['30 centimeter hoog, met gaten op 5, 15 en 25 centimeter van de tafel.', 'De fles is 30 centimeter hoog en de gaten zitten op 5, 15 en 25 centimeter.', '30 centimeter; op 5, 15 en 25 centimeter van de tafel.', 'De fles is 30 centimeter hoog. De gaten zitten op 5, 15 en 25 centimeter van de tafel.'] },
        { paragraph: 2, nl: 'Hoe ver komt de middelste straal?', answer: '30 centimeter.', accept: ['30 centimeter ver.', 'De middelste straal komt 30 centimeter ver.', 'De middelste komt 30 centimeter ver.', 'Dertig centimeter.'] },
        { paragraph: 3, nl: 'Waarom wordt de plastic fles kleiner als Max de lucht uit de fles haalt?', answer: 'Omdat de lucht buiten de fles harder duwt dan binnen.', accept: ['Buiten de fles duwt de lucht harder dan binnen.', 'Omdat buiten de fles de lucht harder duwt dan binnen.', 'Omdat er onderdruk in de fles is.', 'Door de onderdruk.', 'Omdat de lucht buiten harder duwt dan de lucht binnen.'] },
        { paragraph: 3, nl: 'Waarom gebruikt een hydraulische lift olie en geen lucht?', answer: 'Omdat lucht samendrukbaar is en olie bijna niet.', accept: ['Omdat lucht samendrukbaar is.', 'Lucht is samendrukbaar, olie niet.', 'Omdat olie niet samendrukbaar is.', 'Omdat lucht samendrukbaar is, en olie bijna niet.', 'Omdat olie bijna niet samendrukbaar is.'] },
        { paragraph: 4, nl: 'Wanneer zinkt de naald meteen?', answer: 'Als Max een druppel zeep in het water doet.', accept: ['Als er een druppel zeep in het water komt.', 'Als hij een druppel zeep in het water doet.', 'Met een druppel zeep in het water.', 'Als er zeep in het water zit.', 'Als Max zeep in het water doet.'] },
        { paragraph: 5, nl: 'Hoe gaat de boot in de sluis naar boven?', answer: 'Het water in de sluis stijgt, en de boot gaat met het water mee naar boven.', accept: ['Met het water mee.', 'Het water in de sluis stijgt.', 'De deuren sluiten, het water stijgt en de boot gaat mee naar boven.', 'Het water stijgt en de boot gaat mee naar boven.', 'De boot gaat met het water mee naar boven.', 'Omdat het water in de sluis stijgt.'] },
        { paragraph: 5, nl: 'Wanneer zinkt een onderzeeër?', answer: 'Als de ruimte in de boot vol water is.', accept: ['Als de ruimte vol water is.', 'Als hij vol water is.', 'Als de ruimte in de boot vol water zit.', 'Als er water in de ruimte van de boot is.', 'Als de ruimte in de onderzeeër vol water is.'] },
        { paragraph: 6, nl: 'Waarvan hangt het af of iets drijft?', answer: 'Van het gewicht en van het volume.', accept: ['Niet alleen van het gewicht, maar ook van het volume.', 'Van het gewicht en het volume.', 'Van het volume en het gewicht.', 'Het hangt van het gewicht en van het volume af.'] },
        { paragraph: 7, nl: 'Hoe vindt Lotte het verslag van Max?', choices: ['goed, met één fout', 'slecht', 'te lang'], answer: 'goed, met één fout' },
        { paragraph: 7, nl: 'Welke fout maakt Max?', answer: 'Hij schrijft dat de onderste straal het verst komt.', accept: ['Hij schrijft dat de onderste straal ook het verst komt.', 'De onderste straal komt niet het verst; de middelste komt het verst.', 'De onderste straal is de snelste, maar komt niet het verst.', 'Max schrijft dat de onderste straal het verst komt.', 'De middelste straal komt het verst, niet de onderste.', 'Hij denkt dat de snelste straal ook het verst komt.'] },
        { paragraph: 7, nl: 'Waarom komt de middelste straal het verst?', answer: 'Omdat zij langer valt.', accept: ['Zij valt langer.', 'Ze valt langer.', 'Omdat ze langer valt.', 'Omdat zij minder snel is, maar langer valt.', 'Zij is minder snel, maar valt langer.', 'Omdat de onderste straal maar 5 centimeter valt.', 'Omdat zij langer valt dan de onderste straal.'] },
      ],
    },
    dutchOnly: [
      {
        type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
        instruction: 'Dutch only. Read each definition and type the term it defines, with de or het.',
        items: [
          { nl: 'Hoe heet de druk van het water, die hoger wordt als je verder onder water gaat?', answer: 'de waterdruk', accept: ['waterdruk'] },
          { nl: 'Hoe heet het apparaat waarmee je lucht in de band van je fiets doet?', answer: 'de pomp', accept: ['pomp', 'een pomp'] },
          { nl: 'Waar gaat een boot op een rivier naar een hoger of een lager niveau?', answer: 'de sluis', accept: ['sluis', 'een sluis', 'in de sluis'] },
          { nl: 'Hoe heet de boot die onder water kan gaan?', answer: 'de onderzeeër', accept: ['onderzeeër', 'een onderzeeër'] },
          { nl: 'Hoe heet het apparaat dat draait als er water op valt, en zo stroom maakt?', answer: 'de turbine', accept: ['turbine', 'een turbine'] },
          { nl: 'Hoe heet wat honing meer heeft dan water, zodat honing minder snel uit een lepel komt?', answer: 'de viscositeit', accept: ['viscositeit', 'een hogere viscositeit', 'een hoge viscositeit'] },
        ],
      },
      {
        type: 'drill', title: 'Zeg het anders',
        instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
        items: [
          { nl: 'De stroming is waarschijnlijk turbulent.', task: 'Zeg het anders, met lijken … te', answer: 'De stroming lijkt turbulent te zijn.', accept: ['De stroming lijkt turbulent.'] },
          { nl: 'Misschien is de klep de oorzaak.', task: 'Zeg het anders, met zou … kunnen', answer: 'De klep zou de oorzaak kunnen zijn.', accept: ['De oorzaak zou de klep kunnen zijn.'] },
          { nl: 'Max meet de waterdruk in de fles.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De waterdruk in de fles wordt door Max gemeten.', accept: ['De waterdruk in de fles wordt gemeten door Max.'] },
          { nl: 'De pomp duwt lucht in de band. Er komt overdruk in de band.', task: 'Zeg het in één zin, met zodat', answer: 'De pomp duwt lucht in de band, zodat er overdruk in de band komt.', accept: ['De pomp duwt lucht in de band, zodat er overdruk in komt.', 'De pomp duwt lucht in de band zodat er overdruk in de band komt.'] },
          { nl: 'Het schip is zwaar. Toch drijft het.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel het schip zwaar is, drijft het.', accept: ['Het schip drijft, hoewel het zwaar is.'] },
          { nl: 'Lucht kan je kleiner maken door te duwen. Water niet.', task: 'Zeg het anders, met samendrukbaar', answer: 'Lucht is samendrukbaar, water niet.', accept: ['Lucht is samendrukbaar, maar water niet.', 'Lucht is samendrukbaar en water niet.', 'Lucht is samendrukbaar, water is dat niet.'] },
        ],
      },
    ],
  },
};

export const pilotPages = { ...Object.fromEntries(Object.entries(readingParts).filter(([, part]) => part)), ...firstBatch };

export function addPilotPages(pages, lessonId) {
  const pilot = pilotPages[lessonId];
  if (!pilot) return pages;
  const at = pages.findIndex((page) => page.part === 'Write');
  if (at < 0) throw new Error('No Write part for the pilot pages: ' + lessonId);
  // The exam-style reading closes the lesson: nothing easier (dictation, translation) comes after it.
  const reading = pilot.reading ? [{ ...pilot.reading, part: 'Exam', id: `${lessonId}-reading` }] : [];
  const dutch = (pilot.dutchOnly || []).map((page, i) => ({ ...page, ...(i === 0 ? { part: 'Write' } : {}), id: `${lessonId}-dutch-${i}` }));
  const withDutch = [...pages.slice(0, at), ...dutch, ...pages.slice(at)];
  const end = withDutch.at(-1)?.type === 'complete' ? withDutch.length - 1 : withDutch.length;
  return [...withDutch.slice(0, end), ...reading, ...withDutch.slice(end)];
}

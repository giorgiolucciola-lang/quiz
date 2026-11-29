// English Practice — contenuti della sezione "Frasi" (v1.16)
// Scritti da Claude, livello B1–B2. Ogni voce ha un id fisso: NON cambiarlo,
// perché statistiche ed errori sono legati all'id.
// Tipi: idiom = espressione idiomatica · gram = grammatica (frase da completare)
//       speak = frase del parlato · text = testo lungo (dialogo/racconto riga per riga)
// Campi: it = italiano · en = traduzioni accettate (la prima è quella "di riferimento")
//        note = spiegazione breve · s = frase con ___ · hint = suggerimento · a = risposte giuste

const FRASI_IDIOMS = [
  { id:"i01", it:"Rompere il ghiaccio", en:["break the ice"], note:"Iniziare una conversazione in una situazione un po' imbarazzante." },
  { id:"i02", it:"Dipende da te / Decidi tu", en:["it's up to you","it is up to you"], note:"Lasciare la decisione all'altro." },
  { id:"i03", it:"Non vedo l'ora di vederti", en:["I'm looking forward to seeing you","I am looking forward to seeing you","I can't wait to see you"], note:"Dopo 'look forward to' il verbo va in -ing." },
  { id:"i04", it:"Costa un occhio della testa", en:["it costs an arm and a leg","it cost an arm and a leg"], note:"Letteralmente 'un braccio e una gamba'." },
  { id:"i05", it:"In bocca al lupo!", en:["break a leg","good luck"], note:"'Break a leg' si usa soprattutto prima di uno spettacolo o una prova." },
  { id:"i06", it:"Sono sotto pressione / Sono di corsa", en:["I'm pressed for time","I am pressed for time","I'm in a hurry","I'm short on time"], note:"'Pressed for time' = avere poco tempo." },
  { id:"i07", it:"Non è la mia passione / Non fa per me", en:["it's not my cup of tea","it isn't my cup of tea","it's not my thing"], note:"Espressione molto britannica." },
  { id:"i08", it:"Prendere due piccioni con una fava", en:["kill two birds with one stone"], note:"Ottenere due risultati con un'azione sola." },
  { id:"i09", it:"Piove a catinelle", en:["it's raining cats and dogs","it is raining cats and dogs","it's pouring","it's pouring down"], note:"'It's pouring' è più usato nel parlato di oggi." },
  { id:"i10", it:"Fammi sapere", en:["let me know"], note:"Chiusura tipica di mail e messaggi." },
  { id:"i11", it:"Non vale la pena", en:["it's not worth it","it isn't worth it","it is not worth it"], note:"'Worth' + -ing: 'it's not worth waiting'." },
  { id:"i12", it:"Ci sto pensando su / Ci dormo sopra", en:["I'll sleep on it","I will sleep on it"], note:"Rimandare una decisione al giorno dopo." },
  { id:"i13", it:"Hai colto nel segno", en:["you hit the nail on the head","you've hit the nail on the head"], note:"Dire esattamente la cosa giusta." },
  { id:"i14", it:"Me ne sono completamente dimenticato", en:["it completely slipped my mind","it slipped my mind"], note:"Modo naturale per scusarsi di una dimenticanza." },
  { id:"i15", it:"Tienimi aggiornato", en:["keep me posted","keep me updated","keep me in the loop"], note:"Tre varianti, tutte comuni." },
  { id:"i16", it:"Mi sento un po' giù", en:["I'm feeling a bit under the weather","I feel a bit under the weather","I'm a bit under the weather"], note:"'Under the weather' = leggermente malato o stanco." },
  { id:"i17", it:"Ce l'ho sulla punta della lingua", en:["it's on the tip of my tongue","it is on the tip of my tongue"], note:"Identica all'italiano." },
  { id:"i18", it:"Finalmente! / Era ora!", en:["about time","it's about time","finally"], note:"'About time!' con tono un po' ironico." },
  { id:"i19", it:"Non c'è fretta", en:["there's no rush","there is no rush","no rush","take your time"], note:"'Take your time' = fai con calma." },
  { id:"i20", it:"Lascia perdere / Non importa", en:["never mind","forget it","don't worry about it"], note:"'Never mind' è il più neutro." },
  { id:"i21", it:"Sono al verde", en:["I'm broke","I am broke"], note:"Informale: senza soldi." },
  { id:"i22", it:"Siamo sulla stessa barca", en:["we're in the same boat","we are in the same boat"], note:"Avere lo stesso problema." },
  { id:"i23", it:"Mettiamoci una pietra sopra", en:["let bygones be bygones","let's put it behind us","let's move on"], note:"Dimenticare un litigio." },
  { id:"i24", it:"Vado a letto / Vado a dormire", en:["I'm going to hit the sack","I'm going to hit the hay","I'm off to bed","I'm going to bed"], note:"'Hit the sack' è informale." },
  { id:"i25", it:"Ne ho fin sopra i capelli", en:["I'm fed up with it","I am fed up with it","I'm sick of it","I'm sick and tired of it"], note:"'Fed up with' + nome o -ing." },
  { id:"i26", it:"È un gioco da ragazzi", en:["it's a piece of cake","it is a piece of cake","it's a breeze","it's easy as pie"], note:"Qualcosa di molto facile." },
  { id:"i27", it:"Tienimi un posto / Aspettami un attimo", en:["hang on a second","hold on a second","hang on","hold on a minute","wait a second"], note:"'Hang on' è molto parlato." },
  { id:"i28", it:"A dire il vero...", en:["to be honest","actually","to tell you the truth"], note:"Attenzione: 'actually' significa 'in realtà', NON 'attualmente'." },
  { id:"i29", it:"Al giorno d'oggi", en:["nowadays","these days"], note:"'Attualmente' si dice 'currently', non 'actually'." },
  { id:"i30", it:"Prima o poi", en:["sooner or later"], note:"L'ordine è invertito rispetto all'italiano." },
  { id:"i31", it:"Ogni tanto", en:["every now and then","every now and again","from time to time","once in a while"], note:"Quattro varianti equivalenti." },
  { id:"i32", it:"Per quanto ne so", en:["as far as I know"], note:"Usatissimo per non sbilanciarsi." },
  { id:"i33", it:"Comunque sia / In ogni caso", en:["anyway","in any case","either way"], note:"'Anyway' per cambiare discorso." },
  { id:"i34", it:"Non ne ho idea", en:["I have no idea","I've got no idea","no idea","I haven't got a clue","I have no clue"], note:"'I haven't got a clue' è molto comune." },
  { id:"i35", it:"Ha senso", en:["it makes sense","that makes sense"], note:"Si usa MAKE, non 'have': mai 'it has sense'." },
  { id:"i36", it:"Fai pure / Prego, accomodati", en:["go ahead","help yourself"], note:"'Help yourself' quando si offre cibo." },
  { id:"i37", it:"Mi stai prendendo in giro?", en:["are you kidding me","are you joking","you're kidding","are you pulling my leg"], note:"'Pull someone's leg' = fare uno scherzo." },
  { id:"i38", it:"Tagliamo corto", en:["to cut a long story short","long story short","let's cut to the chase"], note:"'Cut to the chase' = venire al punto." },
  { id:"i39", it:"Facciamo a metà", en:["let's split it","let's go halves","let's split the bill","let's go fifty-fifty"], note:"Al ristorante: 'let's split the bill'." },
  { id:"i40", it:"Offro io", en:["it's on me","it is on me","my treat","this one's on me"], note:"Per offrire da bere o da mangiare." },
  { id:"i41", it:"Me la cavo", en:["I get by","I can manage","I manage"], note:"'I get by in English' = me la cavo con l'inglese." },
  { id:"i42", it:"Era ora che te ne accorgessi / Hai capito finalmente", en:["the penny has dropped","the penny dropped"], note:"Britannico: capire qualcosa dopo un po'." },
  { id:"i43", it:"Dormire come un sasso", en:["sleep like a log","I slept like a log"], note:"Dormire profondamente." },
  { id:"i44", it:"Non è niente di che", en:["it's no big deal","it is no big deal","no big deal","it's not a big deal"], note:"Minimizzare qualcosa." },
  { id:"i45", it:"Meglio tardi che mai", en:["better late than never"], note:"Identico all'italiano." },
  { id:"i46", it:"Parli del diavolo...", en:["speak of the devil","talk of the devil"], note:"Quando arriva la persona di cui si parlava." },
  { id:"i47", it:"Darsi una mossa", en:["get a move on","hurry up"], note:"'Get a move on!' = sbrigati!" },
  { id:"i48", it:"Tenere le dita incrociate", en:["keep my fingers crossed","fingers crossed","cross my fingers"], note:"Per augurare fortuna." },
  { id:"i49", it:"Sono tutto orecchie", en:["I'm all ears","I am all ears"], note:"Sono pronto ad ascoltare." },
  { id:"i50", it:"Fare del proprio meglio", en:["do my best","try my best","I'll do my best"], note:"'Do your best' = fai del tuo meglio." },
  { id:"i51", it:"Cambiare idea", en:["change my mind","change your mind","I changed my mind"], note:"Si usa 'mind', non 'idea'." },
  { id:"i52", it:"Fare due chiacchiere", en:["have a chat","have a quick chat","catch up"], note:"'Catch up' = aggiornarsi con qualcuno che non si vede da tempo." },
  { id:"i53", it:"Ne vale la pena", en:["it's worth it","it is worth it","it's well worth it"], note:"Opposto di 'it's not worth it'." },
  { id:"i54", it:"Fare finta di niente", en:["pretend nothing happened","act as if nothing happened","turn a blind eye"], note:"'Turn a blind eye' = chiudere un occhio." },
  { id:"i55", it:"Mi è venuto in mente che...", en:["it occurred to me that","it crossed my mind that"], note:"'It crossed my mind' = mi è passato per la testa." },
  { id:"i56", it:"Non fa differenza per me", en:["it makes no difference to me","it doesn't make any difference to me","I don't mind either way"], note:"'I don't mind' = per me va bene uguale." },
  { id:"i57", it:"Siamo a posto / Siamo pari", en:["we're even","we are even","we're square"], note:"Dopo aver restituito un favore o dei soldi." },
  { id:"i58", it:"Andare a monte (di un piano)", en:["fall through","the plan fell through"], note:"'Our plans fell through' = i nostri piani sono saltati." },
  { id:"i59", it:"Fare la spesa", en:["do the shopping","go grocery shopping","do the food shopping"], note:"Si usa DO, non 'make'." },
  { id:"i60", it:"Chi tardi arriva male alloggia", en:["the early bird catches the worm","first come, first served"], note:"Il primo che arriva ha il vantaggio." }
];

const FRASI_GRAMMAR = [
  // ── Present perfect / past simple / for-since ──
  { id:"g01", rule:"Present perfect + since/for", s:"I ___ here since 2010.", hint:"live", a:["have lived","'ve lived","have been living","'ve been living"], it:"Vivo qui dal 2010.", why:"Azione iniziata nel passato e ancora in corso: present perfect, non presente semplice." },
  { id:"g02", rule:"Present perfect + since/for", s:"We have known each other ___ ten years.", hint:"for / since", a:["for"], it:"Ci conosciamo da dieci anni.", why:"FOR + durata (dieci anni); SINCE + punto d'inizio (2015)." },
  { id:"g03", rule:"Present perfect + since/for", s:"She has worked at the hospital ___ she finished university.", hint:"for / since", a:["since"], it:"Lavora in ospedale da quando ha finito l'università.", why:"SINCE introduce il momento d'inizio." },
  { id:"g04", rule:"Present perfect o past simple", s:"I ___ to London last year.", hint:"go", a:["went"], it:"Sono andato a Londra l'anno scorso.", why:"Con un tempo passato preciso (last year) si usa il past simple, anche se in italiano diciamo 'sono andato'." },
  { id:"g05", rule:"Present perfect o past simple", s:"Have you ever ___ sushi?", hint:"eat", a:["eaten","had","tried"], it:"Hai mai mangiato il sushi?", why:"Esperienza nella vita, senza tempo preciso: present perfect (have + eaten)." },
  { id:"g06", rule:"Present perfect o past simple", s:"I ___ my keys. I can't find them anywhere!", hint:"lose", a:["have lost","'ve lost"], it:"Ho perso le chiavi. Non le trovo da nessuna parte!", why:"Azione passata con conseguenza nel presente: present perfect." },
  { id:"g07", rule:"Present perfect o past simple", s:"When ___ you start your job?", hint:"ausiliare", a:["did"], it:"Quando hai iniziato il tuo lavoro?", why:"Le domande con WHEN vogliono il past simple." },
  { id:"g08", rule:"Present perfect o past simple", s:"I've just ___ an email from the bank.", hint:"get", a:["got","received","gotten"], it:"Ho appena ricevuto una mail dalla banca.", why:"JUST + present perfect: 'ho appena...'." },
  { id:"g09", rule:"Present perfect o past simple", s:"Have you finished the report ___?", hint:"già / ancora (in domanda)", a:["yet"], it:"Hai già finito la relazione?", why:"YET in domande e negazioni, alla fine della frase." },

  // ── Futuro ──
  { id:"g10", rule:"Futuro: will / going to / present continuous", s:"Look at those clouds! It ___ rain.", hint:"be going to", a:["is going to","'s going to"], it:"Guarda quelle nuvole! Sta per piovere.", why:"Previsione basata su un segno evidente: going to." },
  { id:"g11", rule:"Futuro: will / going to / present continuous", s:"The phone is ringing. — Don't worry, I ___ get it.", hint:"decisione presa ora", a:["will","'ll"], it:"Il telefono squilla. — Tranquillo, rispondo io.", why:"Decisione presa sul momento: will." },
  { id:"g12", rule:"Futuro: will / going to / present continuous", s:"I ___ my dentist tomorrow at 10.", hint:"see — appuntamento fissato", a:["am seeing","'m seeing"], it:"Domani alle 10 vado dal dentista.", why:"Appuntamento già fissato: present continuous." },
  { id:"g13", rule:"Futuro: will / going to / present continuous", s:"We ___ buy a new car next year. We've already decided.", hint:"intenzione", a:["are going to","'re going to"], it:"L'anno prossimo compreremo una macchina nuova. Abbiamo già deciso.", why:"Intenzione già decisa: going to." },
  { id:"g14", rule:"Futuro: will / going to / present continuous", s:"I'll call you when I ___ home.", hint:"get", a:["get"], it:"Ti chiamo quando arrivo a casa.", why:"Dopo WHEN, IF, AS SOON AS si usa il presente, non will." },

  // ── Condizionali ──
  { id:"g15", rule:"Periodo ipotetico (if)", s:"If it rains tomorrow, we ___ at home.", hint:"stay", a:["will stay","'ll stay"], it:"Se domani piove, restiamo a casa.", why:"Primo tipo (possibile): if + presente, will + verbo." },
  { id:"g16", rule:"Periodo ipotetico (if)", s:"If I ___ more time, I would learn to play the piano.", hint:"have", a:["had"], it:"Se avessi più tempo, imparerei a suonare il piano.", why:"Secondo tipo (ipotesi): if + past simple. Mai 'would' dopo if." },
  { id:"g17", rule:"Periodo ipotetico (if)", s:"If I were you, I ___ that job.", hint:"take", a:["would take","'d take"], it:"Se fossi in te, accetterei quel lavoro.", why:"'If I were you' + would: per dare consigli." },
  { id:"g18", rule:"Periodo ipotetico (if)", s:"If we had left earlier, we ___ the train.", hint:"not miss", a:["wouldn't have missed","would not have missed"], it:"Se fossimo partiti prima, non avremmo perso il treno.", why:"Terzo tipo (passato irrealizzato): if + had + participio, would have + participio." },
  { id:"g19", rule:"Periodo ipotetico (if)", s:"If you heat water to 100 degrees, it ___.", hint:"boil", a:["boils"], it:"Se scaldi l'acqua a 100 gradi, bolle.", why:"Tipo zero (verità generali): presente + presente." },
  { id:"g20", rule:"Periodo ipotetico (if)", s:"I would have called you if I ___ your number.", hint:"know", a:["had known","'d known"], it:"Ti avrei chiamato se avessi saputo il tuo numero.", why:"Terzo tipo: if + had + participio passato." },
  { id:"g21", rule:"Periodo ipotetico (if)", s:"I wish I ___ speak English fluently.", hint:"can (al passato)", a:["could"], it:"Vorrei saper parlare inglese fluentemente.", why:"WISH + past simple per un desiderio sul presente." },

  // ── Used to / be used to ──
  { id:"g22", rule:"Used to / be used to", s:"When I was a child, I ___ play football every day.", hint:"abitudine passata", a:["used to"], it:"Da bambino giocavo a calcio tutti i giorni.", why:"USED TO + verbo = abitudine nel passato (l'imperfetto italiano)." },
  { id:"g23", rule:"Used to / be used to", s:"I'm used to ___ up early.", hint:"get", a:["getting"], it:"Sono abituato ad alzarmi presto.", why:"BE USED TO + -ing = essere abituato a." },
  { id:"g24", rule:"Used to / be used to", s:"___ you use to live in Rome?", hint:"ausiliare", a:["did"], it:"Abitavi a Roma una volta?", why:"Nelle domande: did + use to (senza la d)." },
  { id:"g25", rule:"Used to / be used to", s:"It took me months to get used to ___ on the left.", hint:"drive", a:["driving"], it:"Mi ci sono voluti mesi per abituarmi a guidare a sinistra.", why:"GET USED TO + -ing = abituarsi a." },

  // ── Passivo ──
  { id:"g26", rule:"Forma passiva", s:"This bridge ___ in 1890.", hint:"build", a:["was built"], it:"Questo ponte è stato costruito nel 1890.", why:"Passivo al passato: was/were + participio." },
  { id:"g27", rule:"Forma passiva", s:"English ___ all over the world.", hint:"speak", a:["is spoken"], it:"L'inglese si parla in tutto il mondo.", why:"Il 'si' impersonale italiano spesso diventa un passivo." },
  { id:"g28", rule:"Forma passiva", s:"My car ___ at the moment, so I'm taking the bus.", hint:"repair (in corso)", a:["is being repaired"], it:"Stanno riparando la mia macchina, quindi prendo l'autobus.", why:"Passivo progressivo: is being + participio." },
  { id:"g29", rule:"Forma passiva", s:"The results ___ next week.", hint:"announce (futuro)", a:["will be announced"], it:"I risultati saranno annunciati la settimana prossima.", why:"Passivo futuro: will be + participio." },
  { id:"g30", rule:"Forma passiva", s:"I ___ my hair cut yesterday.", hint:"have (far fare)", a:["had"], it:"Mi sono fatto tagliare i capelli ieri.", why:"HAVE something DONE = farsi fare qualcosa da altri." },

  // ── Discorso indiretto ──
  { id:"g31", rule:"Discorso indiretto", s:"She said she ___ tired.", hint:"be", a:["was"], it:"Ha detto che era stanca.", why:"Nel discorso indiretto il tempo 'arretra': is → was." },
  { id:"g32", rule:"Discorso indiretto", s:"He told me he ___ call me the next day.", hint:"will (arretrato)", a:["would","'d"], it:"Mi ha detto che mi avrebbe chiamato il giorno dopo.", why:"will → would." },
  { id:"g33", rule:"Discorso indiretto", s:"She asked me where I ___.", hint:"live", a:["lived","was living"], it:"Mi ha chiesto dove abitavo.", why:"Domanda indiretta: niente inversione, niente 'did'." },
  { id:"g34", rule:"Discorso indiretto", s:"Can you tell me what time it ___?", hint:"be", a:["is"], it:"Mi sai dire che ore sono?", why:"Domanda indiretta: soggetto + verbo (it is), non 'is it'." },
  { id:"g35", rule:"Discorso indiretto", s:"He ___ me that he had lost his wallet.", hint:"say / tell", a:["told"], it:"Mi ha detto che aveva perso il portafoglio.", why:"TELL + persona (told me); SAY senza persona (he said that...)." },

  // ── Preposizioni ──
  { id:"g36", rule:"Preposizioni di tempo e luogo", s:"See you ___ Monday!", hint:"in / on / at", a:["on"], it:"Ci vediamo lunedì!", why:"ON + giorni e date." },
  { id:"g37", rule:"Preposizioni di tempo e luogo", s:"The meeting starts ___ 9 o'clock.", hint:"in / on / at", a:["at"], it:"La riunione inizia alle 9.", why:"AT + orari." },
  { id:"g38", rule:"Preposizioni di tempo e luogo", s:"My birthday is ___ July.", hint:"in / on / at", a:["in"], it:"Il mio compleanno è a luglio.", why:"IN + mesi, anni, stagioni." },
  { id:"g39", rule:"Preposizioni di tempo e luogo", s:"I'll be there ___ ten minutes.", hint:"tra (tempo)", a:["in"], it:"Sarò lì tra dieci minuti.", why:"'Tra' nel futuro si dice IN, non 'between'." },
  { id:"g40", rule:"Preposizioni di tempo e luogo", s:"It depends ___ the weather.", hint:"preposizione", a:["on"], it:"Dipende dal tempo.", why:"DEPEND ON, mai 'depend from'." },
  { id:"g41", rule:"Preposizioni di tempo e luogo", s:"I'm waiting ___ the bus.", hint:"preposizione", a:["for"], it:"Sto aspettando l'autobus.", why:"WAIT FOR something/someone." },
  { id:"g42", rule:"Preposizioni di tempo e luogo", s:"She's good ___ maths.", hint:"preposizione", a:["at"], it:"È brava in matematica.", why:"GOOD AT + materia o attività." },
  { id:"g43", rule:"Preposizioni di tempo e luogo", s:"We arrived ___ the airport late.", hint:"to / at / in", a:["at"], it:"Siamo arrivati in ritardo all'aeroporto.", why:"ARRIVE AT (luogo preciso), ARRIVE IN (città/paese). Mai 'arrive to'." },
  { id:"g44", rule:"Preposizioni di tempo e luogo", s:"I'm married ___ an Italian woman.", hint:"preposizione", a:["to"], it:"Sono sposato con una donna italiana.", why:"MARRIED TO, non 'married with'." },

  // ── Make / do ──
  { id:"g45", rule:"Make o do", s:"Could you ___ me a favour?", hint:"make / do", a:["do"], it:"Mi faresti un favore?", why:"DO a favour." },
  { id:"g46", rule:"Make o do", s:"I need to ___ a phone call.", hint:"make / do", a:["make"], it:"Devo fare una telefonata.", why:"MAKE a phone call." },
  { id:"g47", rule:"Make o do", s:"Don't worry, everybody ___ mistakes.", hint:"make / do", a:["makes"], it:"Non preoccuparti, tutti fanno errori.", why:"MAKE a mistake." },
  { id:"g48", rule:"Make o do", s:"I usually ___ my homework after dinner.", hint:"make / do", a:["do"], it:"Di solito faccio i compiti dopo cena.", why:"DO homework, DO the housework, DO the dishes." },
  { id:"g49", rule:"Make o do", s:"We have to ___ a decision today.", hint:"make / do", a:["make","take"], it:"Dobbiamo prendere una decisione oggi.", why:"MAKE a decision (in inglese britannico anche 'take')." },
  { id:"g50", rule:"Make o do", s:"He ___ a lot of exercise.", hint:"make / do", a:["does"], it:"Fa molto esercizio fisico.", why:"DO exercise, DO sport." },

  // ── Gerundio / infinito ──
  { id:"g51", rule:"Verbo + -ing o + to", s:"I enjoy ___ by the sea.", hint:"walk", a:["walking"], it:"Mi piace passeggiare in riva al mare.", why:"ENJOY + -ing." },
  { id:"g52", rule:"Verbo + -ing o + to", s:"I've decided ___ a new language.", hint:"learn", a:["to learn"], it:"Ho deciso di imparare una nuova lingua.", why:"DECIDE + to + verbo." },
  { id:"g53", rule:"Verbo + -ing o + to", s:"Would you mind ___ the window?", hint:"close", a:["closing"], it:"Ti dispiacerebbe chiudere la finestra?", why:"MIND + -ing." },
  { id:"g54", rule:"Verbo + -ing o + to", s:"I stopped ___ ten years ago.", hint:"smoke", a:["smoking"], it:"Ho smesso di fumare dieci anni fa.", why:"STOP + -ing = smettere di fare. STOP + to = fermarsi per fare." },
  { id:"g55", rule:"Verbo + -ing o + to", s:"Don't forget ___ the lights off.", hint:"turn", a:["to turn"], it:"Non dimenticare di spegnere le luci.", why:"FORGET + to = dimenticare di fare (in futuro)." },
  { id:"g56", rule:"Verbo + -ing o + to", s:"I'm thinking ___ changing my car.", hint:"preposizione", a:["of","about"], it:"Sto pensando di cambiare macchina.", why:"Dopo una preposizione il verbo va sempre in -ing." },
  { id:"g57", rule:"Verbo + -ing o + to", s:"She suggested ___ a taxi.", hint:"take", a:["taking"], it:"Ha suggerito di prendere un taxi.", why:"SUGGEST + -ing (mai 'suggest to')." },
  { id:"g58", rule:"Verbo + -ing o + to", s:"I can't afford ___ a new house.", hint:"buy", a:["to buy"], it:"Non posso permettermi di comprare una casa nuova.", why:"AFFORD + to + verbo." },

  // ── Quantità ──
  { id:"g59", rule:"Some / any / much / many", s:"Is there ___ milk in the fridge?", hint:"some / any", a:["any"], it:"C'è del latte in frigo?", why:"ANY nelle domande e nelle negazioni." },
  { id:"g60", rule:"Some / any / much / many", s:"Would you like ___ coffee?", hint:"some / any", a:["some"], it:"Vuoi un po' di caffè?", why:"SOME nelle offerte, anche se è una domanda." },
  { id:"g61", rule:"Some / any / much / many", s:"How ___ money do you need?", hint:"much / many", a:["much"], it:"Di quanti soldi hai bisogno?", why:"MUCH con i non numerabili (money, time, water)." },
  { id:"g62", rule:"Some / any / much / many", s:"There weren't ___ people at the party.", hint:"much / many", a:["many"], it:"Non c'era molta gente alla festa.", why:"MANY con i numerabili (people è plurale)." },
  { id:"g63", rule:"Some / any / much / many", s:"I need ___ information about the trip.", hint:"a / some", a:["some"], it:"Mi servono delle informazioni sul viaggio.", why:"Information è non numerabile: niente 'an' e niente plurale." },
  { id:"g64", rule:"Some / any / much / many", s:"I have ___ friends here, so I'm not lonely.", hint:"a few / few", a:["a few"], it:"Ho qualche amico qui, quindi non mi sento solo.", why:"A FEW = alcuni (positivo); FEW = pochi (negativo)." },

  // ── Comparativi ──
  { id:"g65", rule:"Comparativi e superlativi", s:"This exercise is ___ than the last one.", hint:"easy", a:["easier"], it:"Questo esercizio è più facile dell'ultimo.", why:"Aggettivi corti: -er + than. Easy → easier." },
  { id:"g66", rule:"Comparativi e superlativi", s:"It's the ___ film I've ever seen.", hint:"bad", a:["worst"], it:"È il film peggiore che abbia mai visto.", why:"Bad → worse → the worst." },
  { id:"g67", rule:"Comparativi e superlativi", s:"My brother is not as tall ___ me.", hint:"preposizione", a:["as"], it:"Mio fratello non è alto quanto me.", why:"AS ... AS = tanto quanto." },
  { id:"g68", rule:"Comparativi e superlativi", s:"The ___ you practise, the better you get.", hint:"more / most", a:["more"], it:"Più ti eserciti, più migliori.", why:"THE more ..., THE better ... = più..., più..." },
  { id:"g69", rule:"Comparativi e superlativi", s:"Rome is ___ expensive than Formia.", hint:"more / most", a:["more"], it:"Roma è più cara di Formia.", why:"Aggettivi lunghi: more + aggettivo + than." },

  // ── Modali ──
  { id:"g70", rule:"Verbi modali (must, have to, should...)", s:"You ___ smoke here. It's forbidden.", hint:"divieto", a:["mustn't","must not","can't","cannot"], it:"Qui non puoi fumare. È vietato.", why:"MUSTN'T = è vietato." },
  { id:"g71", rule:"Verbi modali (must, have to, should...)", s:"You ___ come if you don't want to.", hint:"non è necessario", a:["don't have to","do not have to","needn't","don't need to"], it:"Non sei obbligato a venire se non vuoi.", why:"DON'T HAVE TO = non è necessario (diverso da mustn't!)." },
  { id:"g72", rule:"Verbi modali (must, have to, should...)", s:"You look tired. You ___ go to bed earlier.", hint:"consiglio", a:["should","ought to"], it:"Sembri stanco. Dovresti andare a letto prima.", why:"SHOULD per i consigli." },
  { id:"g73", rule:"Verbi modali (must, have to, should...)", s:"I ___ get up at 6 yesterday.", hint:"have to (passato)", a:["had to"], it:"Ieri ho dovuto alzarmi alle 6.", why:"MUST non ha il passato: si usa HAD TO." },
  { id:"g74", rule:"Verbi modali (must, have to, should...)", s:"He isn't answering. He ___ be asleep.", hint:"deduzione", a:["must","might","may","could"], it:"Non risponde. Starà dormendo.", why:"MUST per una deduzione quasi certa; MIGHT/MAY se è solo possibile." },
  { id:"g75", rule:"Verbi modali (must, have to, should...)", s:"You ___ have told me! I would have helped you.", hint:"rimprovero", a:["should","ought to"], it:"Avresti dovuto dirmelo! Ti avrei aiutato.", why:"SHOULD HAVE + participio = avresti dovuto." },
  { id:"g76", rule:"Verbi modali (must, have to, should...)", s:"___ I open the window? It's hot in here.", hint:"proposta", a:["shall","can","may","could"], it:"Apro la finestra? Fa caldo qui.", why:"SHALL I...? per offrirsi di fare qualcosa." },

  // ── Relative ──
  { id:"g77", rule:"Frasi relative (who, which, whose...)", s:"The man ___ lives next door is a doctor.", hint:"who / which", a:["who","that"], it:"L'uomo che abita qui accanto è un medico.", why:"WHO (o THAT) per le persone." },
  { id:"g78", rule:"Frasi relative (who, which, whose...)", s:"The book ___ you lent me was great.", hint:"who / which", a:["which","that"], it:"Il libro che mi hai prestato era bellissimo.", why:"WHICH/THAT per le cose; quando è complemento oggetto si può anche omettere (The book you lent me...)." },
  { id:"g79", rule:"Frasi relative (who, which, whose...)", s:"That's the woman ___ son plays in my team.", hint:"di cui / il cui", a:["whose"], it:"Quella è la donna il cui figlio gioca nella mia squadra.", why:"WHOSE = il cui / la cui." },
  { id:"g80", rule:"Frasi relative (who, which, whose...)", s:"This is the town ___ I was born.", hint:"dove", a:["where"], it:"Questa è la città dove sono nato.", why:"WHERE per i luoghi." },

  // ── Question tags e risposte brevi ──
  { id:"g81", rule:"Question tags (..., vero?)", s:"It's a nice day, ___ it?", hint:"vero?", a:["isn't"], it:"È una bella giornata, vero?", why:"Frase positiva → tag negativo con lo stesso ausiliare." },
  { id:"g82", rule:"Question tags (..., vero?)", s:"You don't eat meat, ___ you?", hint:"vero?", a:["do"], it:"Non mangi carne, vero?", why:"Frase negativa → tag positivo." },
  { id:"g83", rule:"Question tags (..., vero?)", s:"She went to the party, ___ she?", hint:"vero?", a:["didn't"], it:"È andata alla festa, vero?", why:"Past simple senza ausiliare → si usa DID." },
  { id:"g84", rule:"Question tags (..., vero?)", s:"I love this song. — So ___ I!", hint:"anch'io", a:["do"], it:"Adoro questa canzone. — Anch'io!", why:"SO DO I = anch'io (con verbo al presente)." },
  { id:"g85", rule:"Question tags (..., vero?)", s:"I can't swim. — Neither ___ I.", hint:"neanch'io", a:["can"], it:"Non so nuotare. — Neanch'io.", why:"NEITHER + ausiliare + I = neanch'io." },

  // ── Phrasal verbs comuni ──
  { id:"g86", rule:"Phrasal verbs comuni", s:"Can you pick me ___ from the station?", hint:"particella", a:["up"], it:"Puoi venirmi a prendere alla stazione?", why:"PICK UP = andare a prendere qualcuno." },
  { id:"g87", rule:"Phrasal verbs comuni", s:"I'm looking ___ my glasses. Have you seen them?", hint:"particella", a:["for"], it:"Sto cercando gli occhiali. Li hai visti?", why:"LOOK FOR = cercare. LOOK AFTER = prendersi cura." },
  { id:"g88", rule:"Phrasal verbs comuni", s:"Could you turn ___ the TV? I'm trying to sleep.", hint:"spegnere", a:["off","down"], it:"Puoi spegnere la TV? Sto cercando di dormire.", why:"TURN OFF = spegnere; TURN DOWN = abbassare il volume." },
  { id:"g89", rule:"Phrasal verbs comuni", s:"We ran ___ of petrol on the motorway.", hint:"rimanere senza", a:["out"], it:"Siamo rimasti senza benzina in autostrada.", why:"RUN OUT OF = rimanere senza." },
  { id:"g90", rule:"Phrasal verbs comuni", s:"I get ___ well with my neighbours.", hint:"andare d'accordo", a:["on","along"], it:"Vado d'accordo con i miei vicini.", why:"GET ON (WELL) WITH = andare d'accordo con." },
  { id:"g91", rule:"Phrasal verbs comuni", s:"Don't give ___! You're almost there.", hint:"arrendersi", a:["up"], it:"Non mollare! Ci sei quasi.", why:"GIVE UP = arrendersi, smettere." },
  { id:"g92", rule:"Phrasal verbs comuni", s:"The meeting has been put ___ until next week.", hint:"rimandare", a:["off","back"], it:"La riunione è stata rimandata alla settimana prossima.", why:"PUT OFF = rimandare." },
  { id:"g93", rule:"Phrasal verbs comuni", s:"Can you fill ___ this form, please?", hint:"compilare", a:["in","out"], it:"Può compilare questo modulo, per favore?", why:"FILL IN (UK) / FILL OUT (USA) = compilare." },

  // ── Errori tipici degli italiani ──
  { id:"g94", rule:"Errori tipici degli italiani", s:"I ___ 55 years old.", hint:"avere (età)", a:["am","'m"], it:"Ho 55 anni.", why:"L'età si dice con BE, non con 'have'." },
  { id:"g95", rule:"Errori tipici degli italiani", s:"I ___ cold. Can you close the window?", hint:"avere freddo", a:["am","'m","feel"], it:"Ho freddo. Puoi chiudere la finestra?", why:"Avere freddo/caldo/fame = BE cold/hot/hungry." },
  { id:"g96", rule:"Errori tipici degli italiani", s:"She ___ me to wait outside.", hint:"dire di fare", a:["told","asked"], it:"Mi ha detto di aspettare fuori.", why:"TELL someone TO do something." },
  { id:"g97", rule:"Errori tipici degli italiani", s:"I've been waiting ___ two hours!", hint:"da (durata)", a:["for"], it:"Aspetto da due ore!", why:"'Da' + durata = FOR, con il present perfect continuous." },
  { id:"g98", rule:"Errori tipici degli italiani", s:"Let me ___ you a question.", hint:"fare una domanda", a:["ask"], it:"Lascia che ti faccia una domanda.", why:"ASK a question, mai 'make a question'." },
  { id:"g99", rule:"Errori tipici degli italiani", s:"The ___ are very kind here.", hint:"gente / persone", a:["people"], it:"La gente qui è molto gentile.", why:"PEOPLE è plurale: 'people are', non 'people is'." },
  { id:"g100", rule:"Errori tipici degli italiani", s:"I ___ a shower every morning.", hint:"fare la doccia", a:["have","take"], it:"Faccio la doccia ogni mattina.", why:"HAVE (UK) o TAKE (USA) a shower, mai 'make a shower'." }
];

const FRASI_SPEAK = [
  // Situazioni quotidiane
  { id:"p01", cat:"Cortesia e richieste", it:"Ti dispiace se apro la finestra?", en:["Do you mind if I open the window?","Would you mind if I opened the window?"] },
  { id:"p02", cat:"Cortesia e richieste", it:"Potresti ripetere, per favore? Non ho capito.", en:["Could you say that again, please? I didn't catch that.","Could you repeat that, please? I didn't understand."] },
  { id:"p03", cat:"Cortesia e richieste", it:"Potresti parlare un po' più lentamente?", en:["Could you speak a bit more slowly?","Could you speak a little more slowly, please?"] },
  { id:"p04", cat:"Cortesia e richieste", it:"Scusi, mi può aiutare?", en:["Excuse me, could you help me?","Excuse me, can you help me?"] },
  { id:"p05", cat:"Cortesia e richieste", it:"Grazie mille, sei stato molto gentile.", en:["Thank you so much, that was very kind of you.","Thanks a lot, you've been very kind."] },
  { id:"p06", cat:"Cortesia e richieste", it:"Mi scusi per il ritardo.", en:["Sorry I'm late.","I'm sorry for being late.","Sorry for the delay."] },
  { id:"p07", cat:"Cortesia e richieste", it:"Non si preoccupi, non è un problema.", en:["Don't worry, it's not a problem.","Don't worry, it's no problem at all."] },
  { id:"p08", cat:"Cortesia e richieste", it:"Le dispiacerebbe aspettare un momento?", en:["Would you mind waiting a moment?","Would you mind waiting for a moment?"] },
  { id:"p09", cat:"Cortesia e richieste", it:"Posso farti una domanda?", en:["Can I ask you a question?","May I ask you a question?"] },
  { id:"p10", cat:"Cortesia e richieste", it:"Che cosa vuol dire questa parola?", en:["What does this word mean?"] },
  // Al ristorante / bar
  { id:"p11", cat:"Ristorante e bar", it:"Vorrei prenotare un tavolo per quattro per sabato sera.", en:["I'd like to book a table for four for Saturday evening.","I would like to reserve a table for four on Saturday night."] },
  { id:"p12", cat:"Ristorante e bar", it:"Possiamo avere il conto, per favore?", en:["Could we have the bill, please?","Can we have the check, please?"] },
  { id:"p13", cat:"Ristorante e bar", it:"Cosa mi consiglia?", en:["What would you recommend?","What do you recommend?"] },
  { id:"p14", cat:"Ristorante e bar", it:"Per me lo stesso, grazie.", en:["The same for me, thanks.","I'll have the same, please."] },
  { id:"p15", cat:"Ristorante e bar", it:"Sono allergico alle noci. Questo piatto le contiene?", en:["I'm allergic to nuts. Does this dish contain any?","I'm allergic to nuts. Are there any nuts in this dish?"] },
  { id:"p16", cat:"Ristorante e bar", it:"Possiamo sederci fuori?", en:["Can we sit outside?","Could we sit outside?"] },
  { id:"p17", cat:"Ristorante e bar", it:"Si può pagare con la carta?", en:["Can I pay by card?","Do you take cards?","Can I pay with a card?"] },
  { id:"p18", cat:"Ristorante e bar", it:"Era tutto buonissimo, complimenti allo chef.", en:["Everything was delicious, my compliments to the chef."] },
  // Viaggi
  { id:"p19", cat:"Viaggi e trasporti", it:"A che ora parte il prossimo treno per Londra?", en:["What time does the next train to London leave?","When does the next train to London leave?"] },
  { id:"p20", cat:"Viaggi e trasporti", it:"Quanto ci vuole per arrivare in centro?", en:["How long does it take to get to the city centre?","How long does it take to get downtown?"] },
  { id:"p21", cat:"Viaggi e trasporti", it:"Mi sono perso. Mi sa dire dov'è la stazione?", en:["I'm lost. Could you tell me where the station is?","I'm lost. Can you tell me where the station is?"] },
  { id:"p22", cat:"Viaggi e trasporti", it:"Ho perso la coincidenza.", en:["I missed my connection.","I've missed my connecting flight."] },
  { id:"p23", cat:"Viaggi e trasporti", it:"Il mio bagaglio non è arrivato.", en:["My luggage hasn't arrived.","My suitcase didn't arrive."] },
  { id:"p24", cat:"Viaggi e trasporti", it:"Ho una prenotazione a nome Lucciola.", en:["I have a reservation under the name Lucciola.","I've got a booking in the name of Lucciola."] },
  { id:"p25", cat:"Viaggi e trasporti", it:"È compresa la colazione?", en:["Is breakfast included?"] },
  { id:"p26", cat:"Viaggi e trasporti", it:"A che ora dobbiamo lasciare la camera?", en:["What time is check-out?","What time do we have to check out?"] },
  { id:"p27", cat:"Viaggi e trasporti", it:"Quanto costa un biglietto di andata e ritorno?", en:["How much is a return ticket?","How much does a round-trip ticket cost?"] },
  { id:"p28", cat:"Viaggi e trasporti", it:"Questo posto è libero?", en:["Is this seat free?","Is this seat taken?","Is anyone sitting here?"] },
  // Conversazione
  { id:"p29", cat:"Conversazione", it:"Da quanto tempo non ci vediamo!", en:["Long time no see!","It's been ages!","I haven't seen you for ages!"] },
  { id:"p30", cat:"Conversazione", it:"Come va? Tutto bene?", en:["How's it going? Everything OK?","How are you doing? Is everything alright?"] },
  { id:"p31", cat:"Conversazione", it:"Che lavoro fai?", en:["What do you do?","What do you do for a living?"] },
  { id:"p32", cat:"Conversazione", it:"Di dove sei?", en:["Where are you from?"] },
  { id:"p33", cat:"Conversazione", it:"Sono d'accordo con te.", en:["I agree with you."] },
  { id:"p34", cat:"Conversazione", it:"Non sono sicuro di aver capito.", en:["I'm not sure I understand.","I'm not sure I've understood."] },
  { id:"p35", cat:"Conversazione", it:"Cosa intendi?", en:["What do you mean?"] },
  { id:"p36", cat:"Conversazione", it:"Cosa ne pensi?", en:["What do you think?","What do you think about it?"] },
  { id:"p37", cat:"Conversazione", it:"Secondo me hai ragione.", en:["In my opinion, you're right.","I think you're right."] },
  { id:"p38", cat:"Conversazione", it:"Che cosa hai fatto nel fine settimana?", en:["What did you do at the weekend?","What did you do over the weekend?"] },
  { id:"p39", cat:"Conversazione", it:"Ci sentiamo presto.", en:["Talk to you soon.","Speak soon."] },
  { id:"p40", cat:"Conversazione", it:"È stato un piacere conoscerti.", en:["It was nice to meet you.","It was a pleasure to meet you.","Nice meeting you."] },
  { id:"p41", cat:"Conversazione", it:"Mi è piaciuto molto parlare con te.", en:["I really enjoyed talking to you.","I really enjoyed chatting with you."] },
  { id:"p42", cat:"Conversazione", it:"Ti va di prendere un caffè?", en:["Do you fancy a coffee?","Would you like to grab a coffee?","Do you want to get a coffee?"] },
  { id:"p43", cat:"Conversazione", it:"Purtroppo stasera non posso, magari un'altra volta.", en:["Unfortunately I can't tonight, maybe another time.","I'm afraid I can't make it tonight, maybe some other time."] },
  { id:"p44", cat:"Conversazione", it:"Mi fa piacere sentirlo.", en:["I'm glad to hear that.","Glad to hear it."] },
  { id:"p45", cat:"Conversazione", it:"Mi dispiace sentirlo.", en:["I'm sorry to hear that."] },
  { id:"p46", cat:"Conversazione", it:"Sto imparando l'inglese da qualche mese.", en:["I've been learning English for a few months.","I have been learning English for a few months."] },
  // Casa, famiglia, salute
  { id:"p47", cat:"Casa, famiglia e salute", it:"Ho mal di testa da stamattina.", en:["I've had a headache since this morning.","I have had a headache since this morning."] },
  { id:"p48", cat:"Casa, famiglia e salute", it:"Vorrei prendere un appuntamento con il medico.", en:["I'd like to make an appointment with the doctor.","I would like to book an appointment with the doctor."] },
  { id:"p49", cat:"Casa, famiglia e salute", it:"Devo prendere questa medicina prima o dopo i pasti?", en:["Should I take this medicine before or after meals?","Do I take this medicine before or after meals?"] },
  { id:"p50", cat:"Casa, famiglia e salute", it:"Mia figlia studia all'estero da due anni.", en:["My daughter has been studying abroad for two years."] },
  { id:"p51", cat:"Casa, famiglia e salute", it:"Abitiamo in una casa con un terrazzo sul mare.", en:["We live in a house with a terrace overlooking the sea.","We live in a house with a terrace by the sea."] },
  { id:"p52", cat:"Casa, famiglia e salute", it:"Si è rotta la lavatrice, devo chiamare il tecnico.", en:["The washing machine has broken down, I need to call a repairman.","The washing machine is broken, I have to call a technician."] },
  { id:"p53", cat:"Casa, famiglia e salute", it:"Stiamo ristrutturando la veranda.", en:["We're renovating the veranda.","We are doing up the veranda."] },
  { id:"p54", cat:"Casa, famiglia e salute", it:"Mi piace lavorare il legno nel tempo libero.", en:["I like woodworking in my free time.","I enjoy working with wood in my spare time."] },
  // Lavoro e telefono
  { id:"p55", cat:"Lavoro e telefono", it:"Pronto, parlo con il signor Smith?", en:["Hello, is that Mr Smith?","Hello, am I speaking to Mr Smith?","Hello, is this Mr Smith?"] },
  { id:"p56", cat:"Lavoro e telefono", it:"Posso lasciare un messaggio?", en:["Can I leave a message?","Could I leave a message?"] },
  { id:"p57", cat:"Lavoro e telefono", it:"La richiamo appena possibile.", en:["I'll call you back as soon as possible.","I'll get back to you as soon as I can."] },
  { id:"p58", cat:"Lavoro e telefono", it:"La linea è disturbata, non la sento bene.", en:["The line is bad, I can't hear you very well.","It's a bad line, I can't hear you properly."] },
  { id:"p59", cat:"Lavoro e telefono", it:"Le mando una mail con tutti i dettagli.", en:["I'll send you an email with all the details."] },
  { id:"p60", cat:"Lavoro e telefono", it:"Possiamo spostare la riunione a giovedì?", en:["Can we move the meeting to Thursday?","Could we reschedule the meeting for Thursday?"] },
  { id:"p61", cat:"Lavoro e telefono", it:"Ti faccio sapere entro domani.", en:["I'll let you know by tomorrow."] },
  { id:"p62", cat:"Lavoro e telefono", it:"In allegato trova il preventivo.", en:["Please find the quote attached.","Please find attached the estimate.","I've attached the quote."] },
  // Negozi e servizi
  { id:"p63", cat:"Negozi e servizi", it:"Sto solo dando un'occhiata, grazie.", en:["I'm just looking, thanks.","I'm just browsing, thank you."] },
  { id:"p64", cat:"Negozi e servizi", it:"Ce l'avete in una taglia più grande?", en:["Do you have this in a bigger size?","Have you got this in a larger size?"] },
  { id:"p65", cat:"Negozi e servizi", it:"Posso provarlo?", en:["Can I try it on?","Could I try it on?"] },
  { id:"p66", cat:"Negozi e servizi", it:"Vorrei restituire questo articolo, non funziona.", en:["I'd like to return this item, it doesn't work.","I would like to return this, it's not working."] },
  { id:"p67", cat:"Negozi e servizi", it:"È in saldo?", en:["Is it on sale?","Is this on sale?"] },
  { id:"p68", cat:"Negozi e servizi", it:"Me lo può incartare? È un regalo.", en:["Could you gift-wrap it? It's a present.","Can you wrap it for me? It's a gift."] },
  { id:"p69", cat:"Negozi e servizi", it:"Dove posso trovare un ferramenta qui vicino?", en:["Where can I find a hardware store near here?","Is there a hardware shop nearby?"] },
  { id:"p70", cat:"Negozi e servizi", it:"Mi servirebbe una punta da trapano per il legno.", en:["I need a wood drill bit.","I'd need a drill bit for wood."] },
  // Frasi per esprimersi meglio
  { id:"p71", cat:"Esprimere opinioni ed emozioni", it:"Non vedo l'ora che arrivi l'estate.", en:["I can't wait for summer.","I'm looking forward to the summer."] },
  { id:"p72", cat:"Esprimere opinioni ed emozioni", it:"Avrei dovuto ascoltarti.", en:["I should have listened to you."] },
  { id:"p73", cat:"Esprimere opinioni ed emozioni", it:"Se l'avessi saputo, sarei venuto prima.", en:["If I had known, I would have come earlier.","If I'd known, I'd have come earlier."] },
  { id:"p74", cat:"Esprimere opinioni ed emozioni", it:"È la prima volta che vengo qui.", en:["It's the first time I've been here.","This is my first time here."] },
  { id:"p75", cat:"Esprimere opinioni ed emozioni", it:"Mi sono divertito un sacco.", en:["I had a great time.","I really enjoyed myself.","I had a lot of fun."] },
  { id:"p76", cat:"Esprimere opinioni ed emozioni", it:"Sono un po' preoccupato per il viaggio.", en:["I'm a bit worried about the trip.","I'm a little worried about the journey."] },
  { id:"p77", cat:"Esprimere opinioni ed emozioni", it:"Non mi aspettavo una cosa del genere.", en:["I didn't expect something like that.","I wasn't expecting anything like that."] },
  { id:"p78", cat:"Esprimere opinioni ed emozioni", it:"Preferirei restare a casa stasera.", en:["I'd rather stay at home tonight.","I would prefer to stay in tonight."] },
  { id:"p79", cat:"Esprimere opinioni ed emozioni", it:"Più ci penso, meno mi convince.", en:["The more I think about it, the less convinced I am.","The more I think about it, the less I like it."] },
  { id:"p80", cat:"Esprimere opinioni ed emozioni", it:"Ce l'abbiamo fatta, finalmente!", en:["We made it, finally!","We did it, at last!"] }
];

const FRASI_TEXTS = [
  { id:"t01", title:"Al bar", ctx:"Ordini la colazione in un bar a Londra.", lines:[
    { it:"Buongiorno, posso avere un cappuccino e un cornetto, per favore?", en:["Good morning, could I have a cappuccino and a croissant, please?"] },
    { it:"Certo. Da bere qui o da portare via?", en:["Sure. Is that to have here or to take away?","Of course. For here or to go?"] },
    { it:"Da bere qui, grazie. Posso sedermi vicino alla finestra?", en:["To have here, thanks. Can I sit by the window?"] },
    { it:"Sì, si accomodi pure. Vuole anche un bicchiere d'acqua?", en:["Yes, please take a seat. Would you like a glass of water as well?"] },
    { it:"Sì, grazie. Quanto le devo?", en:["Yes, thanks. How much do I owe you?","Yes, please. How much is that?"] },
    { it:"Sono sei sterline e cinquanta. Si può pagare anche con il telefono.", en:["That's six pounds fifty. You can also pay with your phone."] }
  ]},
  { id:"t02", title:"Dal medico", ctx:"Spieghi al medico come ti senti.", lines:[
    { it:"Buongiorno dottore. Da qualche giorno non mi sento molto bene.", en:["Good morning, doctor. I haven't been feeling very well for a few days."] },
    { it:"Ho mal di gola e un po' di febbre, soprattutto la sera.", en:["I've got a sore throat and a bit of a temperature, especially in the evening."] },
    { it:"Ha preso qualcosa per la febbre?", en:["Have you taken anything for the fever?","Have you taken anything for your temperature?"] },
    { it:"Solo del paracetamolo, ma non è servito a molto.", en:["Only some paracetamol, but it didn't help much."] },
    { it:"Le prescrivo un antibiotico. Lo prenda due volte al giorno per una settimana.", en:["I'll prescribe you an antibiotic. Take it twice a day for a week."] },
    { it:"Se tra tre giorni non sta meglio, torni da me.", en:["If you don't feel better in three days, come back and see me."] }
  ]},
  { id:"t03", title:"Una telefonata di lavoro", ctx:"Chiami un fornitore per un ordine in ritardo.", lines:[
    { it:"Buongiorno, sono Giorgio Lucciola. Chiamo per un ordine che non è ancora arrivato.", en:["Good morning, this is Giorgio Lucciola. I'm calling about an order that hasn't arrived yet."] },
    { it:"L'ho fatto tre settimane fa e mi avevate detto che sarebbe arrivato in dieci giorni.", en:["I placed it three weeks ago and you told me it would arrive in ten days."] },
    { it:"Mi dispiace molto. Mi può dare il numero dell'ordine?", en:["I'm very sorry. Could you give me the order number?"] },
    { it:"Sì, è il 4 5 7 2. È a nome mio.", en:["Yes, it's 4572. It's under my name."] },
    { it:"Vedo che è stato spedito ieri. Dovrebbe arrivare entro venerdì.", en:["I can see it was shipped yesterday. It should arrive by Friday."] },
    { it:"Perfetto, grazie. Se ci sono altri problemi la richiamo.", en:["Perfect, thank you. If there are any other problems, I'll call you back."] }
  ]},
  { id:"t04", title:"Il fine settimana", ctx:"Racconti a un amico cosa hai fatto.", lines:[
    { it:"Sabato mattina sono andato al mercato con un amico.", en:["On Saturday morning I went to the market with a friend."] },
    { it:"Abbiamo comprato del pesce fresco e un po' di verdura per il pranzo.", en:["We bought some fresh fish and some vegetables for lunch."] },
    { it:"Nel pomeriggio ho lavorato in garage al mio nuovo banco da lavoro.", en:["In the afternoon I worked in the garage on my new workbench."] },
    { it:"Domenica invece sono venuti a trovarmi dei vecchi amici.", en:["On Sunday, some old friends came to visit me."] },
    { it:"Abbiamo fatto una lunga passeggiata sul lungomare, anche se faceva un po' freddo.", en:["We went for a long walk along the seafront, even though it was a bit cold."] },
    { it:"È stato un fine settimana tranquillo, ma ne avevo proprio bisogno.", en:["It was a quiet weekend, but I really needed it."] }
  ]},
  { id:"t05", title:"In albergo", ctx:"Arrivi in hotel e c'è un problema con la camera.", lines:[
    { it:"Buonasera, ho prenotato una camera doppia per tre notti.", en:["Good evening, I've booked a double room for three nights."] },
    { it:"Benvenuto. Mi può mostrare un documento, per favore?", en:["Welcome. Could I see some ID, please?","Welcome. Can you show me a document, please?"] },
    { it:"Scusi, ma avevo chiesto una camera con vista sul mare.", en:["Excuse me, but I had asked for a room with a sea view."] },
    { it:"Ha ragione, mi scusi. Purtroppo stasera siamo al completo.", en:["You're right, I'm sorry. Unfortunately we're fully booked tonight."] },
    { it:"Domani mattina però possiamo spostarvi in una camera migliore.", en:["But tomorrow morning we can move you to a better room."] },
    { it:"Va bene, grazie. A che ora servite la colazione?", en:["That's fine, thank you. What time do you serve breakfast?"] }
  ]},
  { id:"t06", title:"Chiedere indicazioni", ctx:"Ti sei perso in una città inglese.", lines:[
    { it:"Mi scusi, sa dirmi come arrivare al museo?", en:["Excuse me, could you tell me how to get to the museum?"] },
    { it:"Certo. Vada dritto fino al semaforo e poi giri a sinistra.", en:["Sure. Go straight on until the traffic lights and then turn left."] },
    { it:"È lontano? Posso andarci a piedi?", en:["Is it far? Can I walk there?"] },
    { it:"Ci vogliono circa quindici minuti a piedi, oppure può prendere l'autobus numero 12.", en:["It's about fifteen minutes on foot, or you can take the number 12 bus."] },
    { it:"Dove si comprano i biglietti dell'autobus?", en:["Where can I buy bus tickets?"] },
    { it:"Può pagare direttamente sull'autobus con la carta.", en:["You can pay directly on the bus by card."] }
  ]},
  { id:"t07", title:"Un invito a cena", ctx:"Inviti dei colleghi stranieri a casa tua.", lines:[
    { it:"Vi andrebbe di venire a cena da me sabato prossimo?", en:["Would you like to come over for dinner next Saturday?","Would you like to come to my place for dinner next Saturday?"] },
    { it:"Preparo un ottimo risotto ai frutti di mare.", en:["I make an excellent seafood risotto.","I make a really good seafood risotto."] },
    { it:"Che gentile! Ci farebbe molto piacere. Dobbiamo portare qualcosa?", en:["How kind! We'd love to. Should we bring anything?"] },
    { it:"Non c'è bisogno, basta che portiate voi stessi.", en:["There's no need, just bring yourselves."] },
    { it:"C'è qualcosa che non mangiate?", en:["Is there anything you don't eat?"] },
    { it:"No, mangiamo di tutto. Allora ci vediamo sabato verso le otto.", en:["No, we eat everything. See you on Saturday around eight, then."] }
  ]},
  { id:"t08", title:"La mia città", ctx:"Descrivi Formia a un turista.", lines:[
    { it:"Abito a Formia, una piccola città sul mare tra Roma e Napoli.", en:["I live in Formia, a small town by the sea between Rome and Naples."] },
    { it:"D'estate è piena di turisti, ma d'inverno è molto tranquilla.", en:["In summer it's full of tourists, but in winter it's very quiet."] },
    { it:"Da qui partono i traghetti per le isole di Ponza e Ventotene.", en:["Ferries leave from here for the islands of Ponza and Ventotene."] },
    { it:"Se ti piace la storia, puoi visitare la tomba di Cicerone.", en:["If you like history, you can visit Cicero's tomb."] },
    { it:"Si mangia benissimo, soprattutto il pesce.", en:["The food is excellent, especially the fish."] },
    { it:"Se vieni a trovarmi, ti porto a vedere i posti più belli.", en:["If you come and visit me, I'll show you the most beautiful places."] }
  ]},
  { id:"t09", title:"Dal meccanico", ctx:"La macchina fa un rumore strano.", lines:[
    { it:"Buongiorno, la mia macchina fa un rumore strano quando freno.", en:["Good morning, my car makes a strange noise when I brake."] },
    { it:"Da quanto tempo succede?", en:["How long has it been happening?","How long has this been going on?"] },
    { it:"Me ne sono accorto la settimana scorsa, ma sta peggiorando.", en:["I noticed it last week, but it's getting worse."] },
    { it:"Probabilmente bisogna cambiare le pastiglie dei freni.", en:["The brake pads probably need changing.","You probably need to change the brake pads."] },
    { it:"Quanto verrebbe a costare, più o meno?", en:["Roughly how much would it cost?","How much would it cost, more or less?"] },
    { it:"Le preparo un preventivo. Può lasciarmi la macchina fino a domani?", en:["I'll prepare a quote for you. Can you leave the car with me until tomorrow?"] }
  ]},
  { id:"t10", title:"Raccontare un imprevisto", ctx:"Racconti a un amico un viaggio andato storto.", lines:[
    { it:"L'anno scorso stavamo andando a Londra quando hanno cancellato il nostro volo.", en:["Last year we were going to London when they cancelled our flight."] },
    { it:"Abbiamo dovuto aspettare in aeroporto per quasi sei ore.", en:["We had to wait at the airport for almost six hours."] },
    { it:"Nessuno ci diceva niente e la gente cominciava ad arrabbiarsi.", en:["Nobody was telling us anything and people were starting to get angry."] },
    { it:"Alla fine ci hanno messo su un altro volo, ma siamo arrivati a mezzanotte.", en:["In the end they put us on another flight, but we arrived at midnight."] },
    { it:"Se l'avessi saputo, avrei preso il treno.", en:["If I had known, I would have taken the train."] },
    { it:"Però alla fine la compagnia ci ha rimborsato, quindi è andata bene.", en:["But in the end the airline refunded us, so it worked out fine."] }
  ]},
  { id:"t11", title:"Al negozio di bricolage", ctx:"Cerchi materiale per un lavoro in legno.", lines:[
    { it:"Buongiorno, sto costruendo un banco da lavoro e mi servono dei pannelli di compensato.", en:["Good morning, I'm building a workbench and I need some plywood panels."] },
    { it:"Di che spessore li vuole?", en:["What thickness would you like?","How thick do you want them?"] },
    { it:"Diciotto millimetri. Me li potete tagliare su misura?", en:["Eighteen millimetres. Could you cut them to size for me?"] },
    { it:"Sì, il servizio di taglio è gratuito per i primi cinque tagli.", en:["Yes, the cutting service is free for the first five cuts."] },
    { it:"Perfetto. Avete anche delle viti per legno da quattro centimetri?", en:["Perfect. Do you also have four-centimetre wood screws?"] },
    { it:"Sono nella corsia sette, accanto agli attrezzi elettrici.", en:["They're in aisle seven, next to the power tools."] }
  ]},
  { id:"t12", title:"Parlare dei propri progetti", ctx:"Racconti cosa vuoi fare il prossimo anno.", lines:[
    { it:"Il prossimo anno voglio migliorare il mio inglese.", en:["Next year I want to improve my English."] },
    { it:"Ho iniziato a usare un'app che ho costruito io stesso.", en:["I've started using an app that I built myself."] },
    { it:"Mi esercito tutti i giorni per almeno mezz'ora.", en:["I practise every day for at least half an hour."] },
    { it:"Il mio obiettivo è riuscire a fare una conversazione senza pensare troppo.", en:["My goal is to be able to have a conversation without thinking too much."] },
    { it:"Ad aprile vorrei fare un viaggio in Inghilterra per mettermi alla prova.", en:["In April I'd like to take a trip to England to put myself to the test."] },
    { it:"Se andrà bene, l'anno dopo proverò con gli Stati Uniti.", en:["If it goes well, the year after I'll try the United States."] }
  ]},
  { id:"t13", title:"Lamentarsi con gentilezza", ctx:"Al ristorante il piatto non va bene.", lines:[
    { it:"Mi scusi, credo che ci sia stato un errore.", en:["Excuse me, I think there's been a mistake."] },
    { it:"Avevo ordinato il pesce alla griglia, non fritto.", en:["I had ordered the grilled fish, not fried."] },
    { it:"E poi la pasta è arrivata fredda.", en:["And also, the pasta arrived cold.","And the pasta was cold when it arrived."] },
    { it:"Mi dispiace tantissimo, la faccio rifare subito.", en:["I'm terribly sorry, I'll have it remade straight away."] },
    { it:"Grazie, è molto gentile. Non c'è fretta.", en:["Thank you, that's very kind. There's no rush."] },
    { it:"Per scusarci, il dolce lo offriamo noi.", en:["To apologise, dessert is on us.","As an apology, the dessert is on the house."] }
  ]},
  { id:"t14", title:"Al telefono con un amico", ctx:"Organizzi un'uscita.", lines:[
    { it:"Ciao Mark, come stai? È da un po' che non ci sentiamo.", en:["Hi Mark, how are you? We haven't spoken for a while."] },
    { it:"Ti chiamo perché sabato andiamo a pescare. Vuoi venire?", en:["I'm calling because we're going fishing on Saturday. Do you want to come?"] },
    { it:"Mi piacerebbe, ma devo controllare se sono libero.", en:["I'd love to, but I need to check if I'm free."] },
    { it:"Nessun problema, fammi sapere entro giovedì.", en:["No problem, let me know by Thursday."] },
    { it:"Partiamo alle sei di mattina, quindi porta qualcosa di caldo.", en:["We're leaving at six in the morning, so bring something warm."] },
    { it:"D'accordo, ti mando un messaggio domani. Ciao!", en:["OK, I'll send you a message tomorrow. Bye!","Alright, I'll text you tomorrow. Bye!"] }
  ]},
  { id:"t15", title:"Una notizia", ctx:"Racconti una bella novità.", lines:[
    { it:"Ho una bella notizia: il figlio di un mio amico si è appena laureato in ingegneria.", en:["I've got some great news: a friend's son has just graduated in engineering.","I've got some great news: my friend's son has just graduated in engineering."] },
    { it:"Ha studiato tantissimo negli ultimi anni e se lo merita.", en:["He's studied really hard over the last few years and he deserves it."] },
    { it:"Ha già ricevuto due offerte di lavoro, una a Milano e una a Londra.", en:["He's already had two job offers, one in Milan and one in London."] },
    { it:"Non ha ancora deciso quale accettare.", en:["He hasn't decided which one to accept yet."] },
    { it:"Suo padre spera che resti in Italia, ma la decisione è sua.", en:["His father hopes he stays in Italy, but it's up to him."] },
    { it:"Sabato fanno una festa per festeggiare e siamo invitati anche noi.", en:["They're having a party on Saturday to celebrate and we're invited too."] }
  ]}
];

// Tutte le voci in un unico elenco, con il tipo indicato
const FRASI_ALL = [
  ...FRASI_IDIOMS.map(x => ({ ...x, t:'idiom' })),
  ...FRASI_GRAMMAR.map(x => ({ ...x, t:'gram' })),
  ...FRASI_SPEAK.map(x => ({ ...x, t:'speak' })),
  ...FRASI_TEXTS.map(x => ({ ...x, t:'text' }))
];

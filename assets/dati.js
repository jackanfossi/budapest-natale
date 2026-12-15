/* Programma, spostamenti e prenotazioni. Per cambiare un testo o un orario basta modificare questo file. */
const LUOGHI = {
  bb:{n:'Rock Rose',x:332,y:504,q:'Petőfi tér 3-5, 1052 Budapest'},
  deak:{n:'Deák Ferenc tér',x:382,y:418,q:'Deák Ferenc tér, Budapest'},
  voros:{n:'Vörösmarty tér',x:327,y:447,q:'Vörösmarty tér, Budapest'},
  basilica:{n:'Basilica',x:379,y:364,q:'Szent István Bazilika, Budapest'},
  mama:{n:'Mama Goulash',x:485,y:406,q:'Mama Goulash, Dob utca 31, Budapest'},
  parl:{n:'Parlamento',x:275,y:215,q:'Országház Látogatóközpont, Kossuth Lajos tér, Budapest'},
  shoes:{n:'Scarpe sul Danubio',x:254,y:301,q:'Cipők a Duna-parton, Budapest'},
  t26:{n:'Twentysix',x:439,y:383,q:'Twentysix, Király utca 26, Budapest'},
  rolly:{n:'Rolly',x:462,y:332,q:'Rolly, Paulay Ede utca 44, Budapest'},
  opera:{n:'Opera',x:435,y:323,q:'Magyar Állami Operaház, Andrássy út 22, Budapest'},
  chain:{n:'Ponte delle Catene',x:265,y:413,q:'Széchenyi Lánchíd, Budapest'},
  dock:{n:'Molo 7',x:309,y:497,q:'Legenda, Jane Haining rakpart, Budapest'},
  karavan:{n:'Karaván e Szimpla',x:501,y:439,q:'Karaván, Kazinczy utca 18, 1075 Budapest'},
  szimpla:{n:'Szimpla Kert',x:504,y:441,q:'Szimpla Kert, Kazinczy utca 14, 1075 Budapest'},
  bastion:{n:'Bastione',x:118,y:334,q:'Halászbástya, Budapest'},
  matthias:{n:'Chiesa di Mattia',x:111,y:340,q:'Mátyás-templom, Budapest'},
  castle:{n:'Castello di Buda',x:186,y:460,q:'Budavári Palota, Budapest'},
  lui:{n:'Lui',x:351,y:267,q:'Lui, Aulich utca 7, Budapest'},
  heroes:{n:'Piazza degli Eroi',x:712,y:85,q:'Hősök tere, Budapest'},
  vajda:{n:'Vajdahunyad',x:755,y:73,q:'Vajdahunyad vára, Budapest'},
  rink:{n:'Pista di ghiaccio',x:734,y:80,q:'Városligeti Műjégpálya, Budapest'},
  smashy:{n:'Smashy',x:497,y:585,q:'Smashy, Baross utca 4, Budapest'},
  nyc:{n:'New York Café',x:605,y:407,q:'New York Café, Erzsébet körút 9, Budapest'},
  market:{n:'Mercato Centrale',x:446,y:648,q:'Központi Vásárcsarnok, Vámház körút 1, Budapest'},
  pichler:{n:'Pichler',x:396,y:563,q:'Pichler, Váci utca 46, Budapest'}
};

/* leg = come si arriva alla tappa. tipo: piedi | bus | metro */
const GIORNI = [
 {g:19,nome:'Sabato',titolo:'Si accendono le luci',cover:'noi-luci',
  intro:'Si atterra, si posano le valigie e si va dritti ai mercatini. Il B&B è a 7 minuti dal primo.',
  tappe:[
   {ora:'18:45',t:'Aeroporto di Budapest',d:'Fuori dal terminal prendiamo il bus 100E. Il biglietto è quello speciale per l’aeroporto: 2.500 Ft a testa (circa 6,80 €), si paga a bordo con la carta.'},
   {ora:'19:40',t:'Rock Rose, casa nostra',l:'bb',d:'Check-in, valigie giù, sciarpa su. Siamo proprio sul Danubio, a fianco del Ponte Elisabetta.',
    leg:{tipo:'bus',m:'Bus 100E fino al capolinea Deák Ferenc tér, circa 40 min, poi 10 min a piedi (700 m)',da:'deak'}},
   {ora:'20:15',t:'Mercatino di Vörösmarty tér',l:'voros',foto:'albero',star:1,d:'Il più storico della città. Vin brulé (si chiama forralt bor) e giro tra le casette di legno. Il sabato chiude verso le 22. Poi prendiamo Fashion Street, tutta illuminata.',
    leg:{tipo:'piedi',m:'7 min a piedi · 530 m',da:'bb'}},
   {ora:'21:00',t:'Mercatino della Basilica',l:'basilica',foto:'basilica',star:1,d:'Lo spettacolo di luci sulla facciata parte ogni mezz’ora: puntiamo a quello delle 21:00 o delle 21:30. Chiude alle 23. Qui si paga solo con la carta.',
    leg:{tipo:'piedi',m:'9 min a piedi · 690 m',da:'voros'}},
   {ora:'21:50',t:'Cena da Mama Goulash',l:'mama',foto:'goulash',d:'Cucina ungherese, Dob utca 31. Aperto fino alle 23 e non si prenota: si entra e basta.',
    leg:{tipo:'piedi',m:'12 min a piedi · 900 m',da:'basilica'}},
   {ora:'23:00',t:'A nanna',l:'bb',d:'Domani ci si sveglia presto.',
    leg:{tipo:'piedi',m:'17 min a piedi · 1,3 km',da:'mama'}}
  ]},
 {g:20,nome:'Domenica',titolo:'L’Opera e il Danubio di notte',cover:'neve-crociera',
  intro:'La giornata più ricca. Le due cose con l’orario fisso sono l’Opera alle 15 e la crociera alle 18.',
  tappe:[
   {ora:'07:50',t:'Parlamento',l:'parl',foto:'parlamento',d:'Online è tutto esaurito, ma dalle 8 il centro visitatori dovrebbe vendere pochi biglietti per il giorno stesso. Se va male: foto da fuori e colazione con calma.',link:['Controlla i biglietti','https://jegymester.hu/production/480000/parliament-visit'],
    leg:{tipo:'piedi',m:'Usciamo alle 7:25 · 23 min a piedi lungo il fiume (1,7 km), oppure tram 2 da Vigadó tér',da:'bb'}},
   {ora:'10:15',t:'Scarpe sulla riva del Danubio',l:'shoes',foto:'scarpe',d:'Sessanta paia di scarpe in ferro, in ricordo degli ebrei uccisi qui. Un posto silenzioso, bastano venti minuti.',
    leg:{tipo:'piedi',m:'5 min a piedi · 370 m',da:'parl'}},
   {ora:'11:45',t:'Pranzo da Twentysix',l:'t26',d:'Il ristorante giardino pieno di piante, Király utca 26. Meglio avere il tavolo prenotato.',link:['Prenota il tavolo','https://twentysixbudapest.com/reservation/'],
    leg:{tipo:'piedi',m:'22 min a piedi · 1,7 km, senza fretta passando dal centro',da:'shoes'}},
   {ora:'13:15',t:'Dentro la Basilica',l:'basilica',foto:'cupola',d:'La domenica la chiesa apre ai visitatori alle 13. Saliamo anche sulla terrazza per vedere i tetti.',link:['Biglietti','https://www.bazilika.jegy.eu/'],
    leg:{tipo:'piedi',m:'8 min a piedi · 570 m',da:'t26'}},
   {ora:'14:25',t:'Cinnamon roll da Rolly',l:'rolly',foto:'cinnamon',d:'Paulay Ede utca 44. La domenica chiude alle 17 e il lunedì non apre, quindi è oggi o mai più.',
    leg:{tipo:'piedi',m:'9 min a piedi · 710 m',da:'basilica'}},
   {ora:'15:00',t:'Tour dell’Opera in italiano',l:'opera',foto:'opera',star:1,d:'Un’ora tra ori e velluti, con un mini concerto alla fine. Sul biglietto c’è scritto 15:03: presentiamoci per le 14:50.',link:['Compra i biglietti','https://opera.jegy.hu/program/operatour-olaszita-i-138454/1551717'],
    leg:{tipo:'piedi',m:'4 min a piedi · 270 m',da:'rolly'}},
   {ora:'16:25',t:'Ponte delle Catene illuminato',l:'chain',foto:'ponte',d:'Il sole tramonta verso le 15:55: arriviamo con il cielo ancora blu e le luci già accese.',
    leg:{tipo:'piedi',m:'15 min a piedi · 1,1 km',da:'opera'}},
   {ora:'17:00',t:'Pausa al caldo',l:'bb',d:'Il B&B è di strada: mezz’ora per scaldarsi e aggiungere uno strato, sul fiume fa freddo.',
    leg:{tipo:'piedi',m:'9 min a piedi · 670 m',da:'chain'}},
   {ora:'18:00',t:'Crociera sul Danubio',l:'dock',foto:'notte',star:1,d:'Danube Legend, un’ora con un drink incluso. Usciamo alle 17:30: l’imbarco è al molo 7, praticamente sotto casa.',link:['Prenota la crociera','https://legenda.hu/en/ticket-purchase'],
    leg:{tipo:'piedi',m:'6 min a piedi · 430 m',da:'bb'}},
   {ora:'19:25',t:'Cena al Karaván',l:'karavan',foto:'langos',d:'Cortile di street food: lángos, panini, patatine. Se vogliamo stare seduti al caldo, Kőleves è a 4 minuti.',link:['Alternativa: Kőleves','https://book.dinnerbooking.com/hu/hu-HU/book/table/pax/4121/2'],
    leg:{tipo:'piedi',m:'20 min a piedi · 1,5 km',da:'dock'}},
   {ora:'20:30',t:'Szimpla Kert',l:'szimpla',foto:'szimpla',d:'Il ruin pub più famoso di Budapest. È la porta accanto.',
    leg:{tipo:'piedi',m:'1 min a piedi',da:'karavan'}},
   {ora:'22:30',t:'Verso casa',l:'bb',d:'Buonanotte, Budapest.',
    leg:{tipo:'piedi',m:'17 min a piedi · 1,3 km',da:'szimpla'}}
  ]},
 {g:21,nome:'Lunedì',titolo:'Castelli, ghiaccio e vin brulé',cover:'neve-pista',
  intro:'Mattina sulla collina di Buda, pomeriggio sui pattini, sera di nuovo al mercatino.',
  tappe:[
   {ora:'08:30',t:'Bastione dei Pescatori',l:'bastion',foto:'bastione',d:'Presto, prima dei pullman. Da qui il Parlamento si vede intero, dall’altra parte del fiume.',
    leg:{tipo:'bus',m:'Usciamo alle 7:55 · 9 min a piedi fino a Széchenyi István tér, poi bus 16 per il castello. A piedi sono 28 min, in salita',da:'bb'}},
   {ora:'09:15',t:'Chiesa di Mattia',l:'matthias',foto:'mattia',d:'Le tegole colorate fuori, le pareti dipinte dentro. Ricontrolliamo l’orario la sera prima: può chiudere per le messe.',link:['Orari e biglietti','https://matyas-templom.hu/en/buy-tickets/'],
    leg:{tipo:'piedi',m:'1 min a piedi',da:'bastion'}},
   {ora:'10:30',t:'Castello di Buda',l:'castle',foto:'castello',d:'Cortili, Fontana di Mattia e terrazza sul Danubio. I cortili sono gratis.',
    leg:{tipo:'piedi',m:'13 min a piedi · 970 m',da:'matthias'}},
   {ora:'12:45',t:'Sfogliato da Lui',l:'lui',d:'Pranzo leggero in pasticceria, Aulich utca 7. Nei giorni feriali dovrebbe chiudere alle 17.',
    leg:{tipo:'piedi',m:'29 min a piedi · 2,2 km attraversando il Ponte delle Catene, oppure bus 16 fino a Pest e poi a piedi',da:'castle'}},
   {ora:'15:00',t:'Piazza degli Eroi',l:'heroes',foto:'eroi',d:'Prima passeggiamo su Andrássy út guardando le vetrine, poi saliamo sulla metro più antica dell’Europa continentale.',
    leg:{tipo:'metro',m:'11 min a piedi fino all’Opera, poi metro M1 fino a Hősök tere (circa 8 min)',da:'lui'}},
   {ora:'15:25',t:'Castello di Vajdahunyad',l:'vajda',foto:'vajda',d:'Il castello delle fiabe sul lago, proprio all’ora del tramonto. Intorno ci sono le bancarelle del parco.',
    leg:{tipo:'piedi',m:'10 min a piedi · 710 m',da:'heroes'}},
   {ora:'16:15',t:'Pattinaggio sul ghiaccio',l:'rink',foto:'pattini',star:1,d:'La pista riapre alle 16 e va avanti fino alle 21. Per i pattini servono 2.000 Ft di cauzione in contanti a testa.',link:['Compra l’ingresso','https://jegy.mujegpalya.hu/'],
    leg:{tipo:'piedi',m:'7 min a piedi · 520 m',da:'vajda'}},
   {ora:'18:45',t:'Secondo giro al mercatino',l:'basilica',foto:'bancarella',star:1,d:'La sera giusta per i regali e per rivedere le luci con calma: la Basilica resta aperta fino alle 22.',
    leg:{tipo:'metro',m:'Metro M1 da Hősök tere a Bajcsy-Zsilinszky út (circa 12 min), poi 3 min a piedi',da:'rink'}},
   {ora:'20:15',t:'Smash burger da Smashy',l:'smashy',foto:'burger',d:'Baross utca 4, costa poco. Chiude alle 22.',
    leg:{tipo:'metro',m:'Metro M3 da Arany János utca a Kálvin tér (circa 6 min), più 8 min a piedi in tutto',da:'basilica'}},
   {ora:'21:15',t:'Passeggiata verso casa',l:'bb',d:'Ultima notte: facciamo le valigie stasera, così domani siamo liberi.',
    leg:{tipo:'piedi',m:'17 min a piedi · 1,3 km',da:'smashy'}}
  ]},
 {g:22,nome:'Martedì',titolo:'L’ultimo morso',cover:'neve-tram',
  intro:'Colazione da film, spezie e un camino dolce caldo prima di ripartire.',
  tappe:[
   {ora:'07:15',t:'Colazione al New York Café',l:'nyc',foto:'newyork',d:'Apre alle 7. A colazione non si prenota: chi arriva presto si siede subito.',
    leg:{tipo:'metro',m:'Usciamo alle 6:50 · 14 min a piedi fino ad Astoria, poi metro M2 per una fermata. A piedi sono 26 min',da:'bb'}},
   {ora:'09:00',t:'Mercato Centrale',l:'market',foto:'mercato',d:'Paprika, salumi e un lángos al piano di sopra. Apre alle 6, quindi siamo tranquilli.',
    leg:{tipo:'bus',m:'12 min a piedi fino ad Astoria, poi tram 47 o 49 fino a Fővám tér. A piedi sono 29 min',da:'nyc'}},
   {ora:'09:50',t:'Camino dolce da Pichler',l:'pichler',foto:'camino',star:1,d:'Il kürtőskalács, arrotolato e caramellato sulla brace. Váci utca 46, apre alle 9:30. Poi ultimi regali lungo la via.',
    leg:{tipo:'piedi',m:'8 min a piedi · 580 m',da:'market'}},
   {ora:'10:35',t:'Ritiro valigie al Rock Rose',l:'bb',d:'Chiediamo al check-in entro che ora lasciare la stanza e se possiamo lasciare lì i bagagli.',
    leg:{tipo:'piedi',m:'9 min a piedi · 670 m',da:'pichler'}},
   {ora:'11:15',t:'Bus per l’aeroporto',l:'deak',d:'Bus 100E dal capolinea, così ci sediamo. Arriviamo verso mezzogiorno, con due ore di margine.',
    leg:{tipo:'piedi',m:'10 min a piedi con le valigie · 690 m',da:'bb'}},
   {ora:'14:10',t:'Si vola a casa',d:'Con la valigia che sa di cannella.',
    leg:{tipo:'bus',m:'Bus 100E, circa 40 min'}}
  ]}
];

const PRENOTA = [
 {id:'opera',t:'Tour dell’Opera in italiano',q:'Domenica 20, 15:00',p:'32,60 €',pn:32.6,u:'https://opera.jegy.hu/program/operatour-olaszita-i-138454/1551717',n:'È solo domenica: da prendere per primo.'},
 {id:'crociera',t:'Crociera Danube Legend',q:'Domenica 20, 18:00',p:'25 €',pn:25,u:'https://legenda.hu/en/ticket-purchase',n:'Drink incluso. Studenti 22,50 € con tessera.'},
 {id:'pista',t:'Pista di ghiaccio',q:'Lunedì 21, dalle 16:00',p:'12,20 €',pn:12.2,u:'https://jegy.mujegpalya.hu/',n:'Studenti 9,50 €. Noleggio pattini 9,50 € a parte: online risultava esaurito, meglio chiamare prima.',tel:'+3613632673'},
 {id:'t26',t:'Tavolo da Twentysix',q:'Domenica 20, 11:45',p:'alla carta',u:'https://twentysixbudapest.com/reservation/'},
 {id:'mattia',t:'Chiesa di Mattia',q:'Lunedì 21, 9:15',p:'9,20 €',pn:9.2,u:'https://matyas-templom.hu/en/buy-tickets/',n:'Studenti 7,30 €. Controllare l’orario del 21 prima di comprare.'},
 {id:'basilica',t:'Basilica con terrazza',q:'Domenica 20, 13:15',p:'19,50 €',pn:19.5,u:'https://www.bazilika.jegy.eu/',n:'Studenti 15,70 €, ma solo in biglietteria con la tessera.'},
 {id:'parl',t:'Parlamento',q:'Se si libera un posto',p:'circa 19 €',u:'https://jegymester.hu/production/480000/parliament-visit',n:'Esaurito online fino al 6 gennaio: vale la pena ricontrollare.'}
];

const GOLOSI = [
 {t:'Camino dolce',s:'Pichler, Váci utca 46',o:'Tutti i giorni 9:30-22:00',foto:'rotolo',w:'Martedì mattina',l:'pichler'},
 {t:'Cinnamon roll',s:'Rolly, Paulay Ede utca 44',o:'Domenica 9:30-17:00, chiuso lunedì',foto:'cinnamon',w:'Domenica pomeriggio',l:'rolly'},
 {t:'Gulasch',s:'Mama Goulash, Dob utca 31',o:'Tutti i giorni 11:00-23:00',foto:'goulash',w:'Sabato sera',l:'mama'},
 {t:'Lángos',s:'Karaván, Kazinczy utca 18',o:'Dalle 11:30 a mezzanotte, da confermare a dicembre',foto:'langos',w:'Domenica sera',l:'karavan'},
 {t:'Smash burger',s:'Smashy, Baross utca 4',o:'Lunedì 11:00-22:00',foto:'burger',w:'Lunedì sera',l:'smashy'}
];
const RISERVE = [
 ['Lui','Sfogliato, Aulich utca 7. Chiuso la domenica.','Lui, Aulich utca 7, Budapest'],
 ['Kőleves','Cucina ungherese, Kazinczy utca 41. Chiuso il lunedì.','Kőleves, Kazinczy utca 41, Budapest'],
 ['Budapest Bakehouse','Orari da controllare prima di andare.','Budapest Bakehouse'],
 ['Bite Bakery Café','Orari da controllare prima di andare.','Bite Bakery Cafe Budapest']
];

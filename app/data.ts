export const books = [
  {
    id: 'tajemna-vez-a-kouzlo-v-ni',
    title: 'Tajemná věž a kouzlo v ní',
    author: 'Helena Dostálová',
    illustrator: 'Veronika Jílková',
    price: 259,
    genre: 'Fantasy pohádka pro větší děti',
    custody: 'vázaná',
    buyLink: 'https://www.knihydobrovsky.cz/kniha/tajemna-vez-a-kouzlo-v-ni-elvina-122745375',
    cover: '/tajemna-vez.jpg',
    description: 'Pokračování knihy Dech stromu pro větší děti. Anežka a Ríša vstoupí přes Tajemnou věž na Kampě do vesmíru, kde je provede průvodkyně Svitea z planety Jupiter — záhadná bytost stvořená z hvězdného prachu a světla.',
    longDescription: 'Na pomyslném konci vesmíru mohou děti potkat ženu Proměnu, která mění vše. Třeba dva obrovské Poutníky — protikladné bytosti, které cestují rychleji než světlo. V této knize se potkáte i s rodiči dětí a navštívíte na planetě Zemi město Polička a věž Bohuslava Martinů. Příběh je o to zajímavější, že se neví, jestli je to ten opravdový vesmír, nebo si ho děti tvoří v sobě samy.',
    excerpt: '„Kam jdeme? Co je okolo nás?" vyzvídal Ríša. „Jste v nekonečném vesmíru," odpověděla víla. „Záleží jen na vás, kam půjdete." Děti se stále držely za ruce a jejich oči se nemohly vynadívat na tu nádheru.',
    authorBio: 'Píšu doma — byl to můj sen psát a starat se o domov. Jak to ale v mládí bývá, procestovala jsem půl světa, žila po hotelích a pronájmech. Na můj vkus ale životu chyběly jakési kořeny. Toužila jsem někde zakotvit — a stalo se.',
    reviews: [{ initial: 'M', name: 'Markéta V.', stars: '★★★★★', text: 'Četli jsme s dcerou každý večer a nemohly se odtrhnout. Krásný jazyk a fantazie, která vás vtáhne. Doporučuji každému, kdo má rád pohádky s hloubkou.' }]
  },
  {
    id: 'madlen',
    title: 'Madlen',
    author: 'Helena Dostálová',
    illustrator: 'Jana Fuková',
    price: 267,
    genre: 'Skutečnost podle Heleny Dostálové',
    custody: 'měkká',
    buyLink: 'https://www.knihydobrovsky.cz/kniha/madlen-368769819',
    cover: '/madlen.jpg',
    description: 'Kniha pro dospělé o prvním životě na planetě Zemi — o lidech, kteří zde žili, jak vypadali a jak ve vzájemném souladu se Zemí tvořili svůj svět. Příběhem nás provede hlavní hrdinka Madlen.',
    longDescription: 'Madlen se do světa Velkých lidí vnoří přes starověké lázně a zjistí, že v prvním životě na Zemi byla první dívkou. Lidský život zde trval i tisíc let — proto je jasné, že civilizace na planetě byla vždy, jen v různých obměnách.',
    excerpt: 'Madlen tušila, že to, co se děje, bude její součástí. Ze stránek, které před chvílí četla uprostřed knihy, jí bylo sděleno, že se nějakým způsobem propojí nebo vtělí do té velké krásky ležící na podlaze chrámu.',
    authorBio: 'Píšu doma — byl to můj sen psát a starat se o domov. Jak to ale v mládí bývá, procestovala jsem půl světa, žila po hotelích a pronájmech. Na můj vkus ale životu chyběly jakési kořeny.',
    reviews: [{ initial: 'J', name: 'Jan P.', stars: '★★★★★', text: 'Madlen mě překvapila. Čekal jsem pohádku a dostal příběh, který nutí přemýšlet o naší planetě i o nás samých. Po dlouhé době kniha, ke které se vracím.' }]
  },
  {
    id: 'dech-stromu',
    title: 'Dech stromu',
    author: 'Helena Dostálová',
    illustrator: 'Veronika Jílková',
    price: 150,
    genre: 'Pohádka pro malé děti',
    custody: 'měkká',
    buyLink: 'https://www.knihydobrovsky.cz/kniha/tajemna-vez-a-kouzlo-v-ni-elvina-122745375',
    cover: '',
    description: 'Něžná kniha pro malé děti o kamarádech z Kampy. Anežka a Ríša se seznámí na hřišti pod Petřínem a společně zažijí dobrodružný a kouzelný příběh.',
    longDescription: 'V příběhu pomáhá straka Zlobinda, víla Vůněnka a její kamarád Alív. Je v něm mnoho dějů i pocitů, které děti zažívají v běžném životě — přátelství a pevné spojení, které pomůže v těch nejtěžších chvílích.',
    excerpt: 'Na pasece u lesa, v krajině známé i neznámé, odpočívala víla. Její půvab z jemného vánku se podobal spíše pavoučí záclonce než bytosti, která se ještě před chvílí pohybovala mezi lidmi z masa a kostí.',
    authorBio: 'Píšu doma — byl to můj sen psát a starat se o domov. Jak to ale v mládí bývá, procestovala jsem půl světa, žila po hotelích a pronájmech.',
    reviews: [{ initial: 'L', name: 'Lucie H.', stars: '★★★★☆', text: 'Něžné a hřejivé čtení pro nejmenší. Ilustrace jsou kouzelné a děti milují vílu Vůněnku. Skvělý dárek.' }]
  }
]

export const audioItems = [
  { id: 'a1', title: 'Dech stromu — Setkání na Kampě', len: '12:40', price: 49 },
  { id: 'a2', title: 'Tajemná věž — Vstup do vesmíru', len: '18:05', price: 49 },
  { id: 'a3', title: 'Madlen — Starověké lázně', len: '21:30', price: 59 },
  { id: 'a4', title: 'Hvězdná zahrada — Večerníček', len: '18:30', price: 49 }
]

export const events = [
  { day: '15', mon: 'Čer', tag: 'Beseda', title: 'Otevřené setkání srdcí s Danielem', place: 'Centrum Mezi nebem a zemí', time: '18:00', desc: 'Diskuse nad zajímavými tématy v našem jindy tichém ateliéru. Vstup volný, kapacita omezená.' },
  { day: '10', mon: 'Říj', tag: 'Soukromé setkání', title: 'Setkání srdcí s Helenou Máslovou', place: 'Moskevská 42, Praha 10', time: '19:00', desc: 'Sdílení otázek a odpovědí v malém počtu lidí, v komorní a intimní atmosféře.' },
  { day: '02', mon: 'Lis', tag: 'Autorské čtení', title: 'Čtení z knihy Madlen', place: 'Centrum Mezi nebem a zemí', time: '17:30', desc: 'Helena čte úryvky z knihy Madlen a povídá o vzniku starodávného světa. Po čtení autogramiáda.' },
  { day: '01', mon: 'Pro', tag: 'Soukromé setkání', title: 'Setkání s Pjér la Šé´z', place: 'Moskevská 42, Praha 10', time: '19:00', desc: 'Vzácná návštěva a otevřená diskuze u kávy a zákusků. Přihlaste se předem.' }
]

export const blogPosts = [
  { id: 'b1', title: 'Soukromé setkání srdcí s Helenou Máslovou', category: 'Novinka', date: '10. 10. 2025', image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=70', excerpt: 'Opět vznikla myšlenka sdílet otázky a následně odpovědi v malém počtu lidí. Připojte se k nám v intimní atmosféře.' },
  { id: 'b2', title: 'Otevřené setkání srdcí s Danielem', category: 'Ze zákulisí', date: '15. 6. 2025', image: '/centrum1.jpg', excerpt: 'Výjimečné setkání a diskuse nad zajímavými tématy už v polovině června v našem jindy tak tichém ateliéru.' },
  { id: 'b3', title: 'Soukromé setkání s Pjér la Šé´z', category: 'Novinka', date: '1. 12. 2025', image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=70', excerpt: 'V prosinci proběhne vzácná návštěva. Pjér la Šé´z se připojí k našemu tradičnímu večernímu setkání s otevřenou diskuzí.' },
  { id: 'b4', title: 'Kniha Madlen — Jak vznikala?', category: 'Úryvek', date: '20. 5. 2024', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=70', excerpt: 'Pojďme se podívat na samotný začátek příběhu Madlen a co inspirovalo vytvoření tohoto starodávného světa.' },
  { id: 'b5', title: 'Večerníček měsíce: jak to funguje', category: 'Audio', date: '1. 6. 2026', image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=800&q=70', excerpt: 'Každý měsíc jedna nová pohádka, zdarma jen ve vymezeném čase. Vysvětlujeme, jak si ji poslechnout.' }
]

export const extraProducts = [
  { id: 'balicek-15', title: '15 knížeček + šuplík zdarma', tag: 'Balíček pro celou rodinu', price: 1990, isBundle: true, desc: 'Patnáct Šuplíkových pohádek v dárkové sadě — a dřevěný šuplík na jejich uschování dostáváte zdarma.' },
  { id: 'sada-2', title: 'Dech stromu + Tajemná věž', tag: 'Zvýhodněná sada', price: 380, isBundle: true, desc: 'Obě knihy o Anežce a Ríšovi pohromadě, se slevou oproti samostatnému nákupu.' }
]

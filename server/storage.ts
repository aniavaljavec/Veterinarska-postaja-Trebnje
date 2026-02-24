import { type NewsArticle, type InsertNewsArticle, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllNews(): Promise<NewsArticle[]>;
  getNewsById(id: string): Promise<NewsArticle | undefined>;
  createNews(article: InsertNewsArticle): Promise<NewsArticle>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private news: Map<string, NewsArticle>;

  constructor() {
    this.users = new Map();
    this.news = new Map();
    this.seedNews();
  }

  private seedNews() {
    const sampleNews: NewsArticle[] = [
      {
        id: "1",
        title: "OBVEZNO CEPLJENJE GOVEDA IN DROBNICE PROTI MODRIKASTEMU JEZIKU 2026",
        excerpt: "Zaradi izbruha bolezni modrikastega jezika (BTV) v Sloveniji v letu 2025 ter z namenom zaščite drobnice in goveda bo v letu 2026 izvedeno obvezno cepljenje.",
        content: `Zaradi izbruha bolezni modrikastega jezika (BTV) v Sloveniji v letu 2025 ter z namenom zaščite drobnice in goveda bo v letu 2026 izvedeno obvezno cepljenje goveda in drobnice.
Republika Slovenija predpisuje cepljenje proti serotipom BTV 3, 4 in 8, ki se pojavljajo v Sloveniji in sosednjih državah EU.

### Rok in prijava na cepljenje
🗓 **Rok za cepljenje**
Vse živali morajo biti cepljene najkasneje do 24. aprila 2026.

📝 **Prijava na cepljenje**
Prijave so možne do 15. februarja 2026:
- po telefonu: **07 348 21 22**

### Kaj je bolezen modrikastega jezika?
Modrikasti jezik (BTV) je virusna bolezen domačih in divjih prežvekovalcev, ki se ne prenaša neposredno med živalmi, temveč izključno s piki krvosesnih mušic iz rodu Culicoides.
Mušice so najbolj aktivne od aprila do decembra, zato se bolezen pojavlja sezonsko. Zaradi tega je pravočasno cepljenje ključno, saj brez njega širjenja bolezni ni mogoče učinkovito preprečiti.

### Dovzetne živali
Ovce so najbolj ogrožene in pogosto zbolijo v hudi, akutni obliki.
Govedo in koze bolezen večinoma prebolijo v blažji obliki ali brez vidnih znakov, vendar lahko delujejo kot rezervoarji virusa in s tem širijo okužbo naprej.

### Klinični znaki bolezni
V čredi običajno zbolijo posamezne živali. Najpogostejši znaki so:
- povišana telesna temperatura
- izcedek iz smrčka in slinjenje (penasta slina)
- pordele očesne veznice
- otekline ustnic, dlesni, jezika in ustne votline
- razjede v ustni votlini in na smrčku, včasih tudi na vimenu
- padec mlečnosti, mastitis
- oteženo gibanje, motnje v reprodukciji
- v hujših primerih tudi pogin

Znaki so najizrazitejši pri ovcah, pri govedu pa bolezen pogosto poteka blago ali brez očitnih simptomov.

### Zdravljenje in ukrepi
Ker gre za virusno bolezen, specifičnega zdravljenja ni. Izvaja se podporno zdravljenje za lajšanje kliničnih znakov.
Ob sumu na BTV v čredi je potrebno nemudoma obvestiti veterinarja, ki svetuje glede nadaljnjih ukrepov.
Ko je bolezen prisotna, je cepljenje edini in najučinkovitejši preventivni ukrep. Živali morajo biti cepljene tako, da razvijejo imunost pred začetkom sezone aktivnosti mušic, to je do konca aprila.

### O cepljenju
**Ovce:** Cepljenje individualno označenih živali, starejših od 3 mesecev.
**Govedo:** Cepljenje individualno označenih živali, starejših od 2 mesecev, ki do 24. 4. 2026 ne bodo šle v klavnico. 2 odmerka v razmaku 3 tednov.
**Koze:** Enak protokol kot pri govedu. 2 odmerka v razmaku 3 tednov (2 ml subkutano).

### Kaj lahko storite?
Pravočasno se prijavite na cepljenje pri pooblaščeni veterinarski organizaciji.
Prijava do 15. februarja 2026:
**Telefon: 07 348 21 22**

---
Več o bolezni si preberite na tej povezavi:
[Program cepljenja BTV 2026](https://www.gov.si/assets/organi-v-sestavi/UVHVVR/Bolezni-zivali/Bolezen-modrikastega-jezika/2026/Program-cepljenja_BTV-3-4-8_drobnica_govedo_2026_posodobitev-29.1.2026.pdf)

Več o cepljenju si preberite tu:
[Obvezno cepljenje BTV info](https://www.gov.si/assets/organi-v-sestavi/UVHVVR/Bolezni-zivali/Bolezen-modrikastega-jezika/2026/ObveznoCepljenjeBTV_WEB.pdf)`,
        publishedAt: "2026-01-01T08:00:00.000Z",
        imageUrl: "/src/assets/btv-news.jpg",
        isPublished: true,
      },
      {
        id: "2",
        title: "JAVNI POZIV: SOFINANCIRANJE STERILIZACIJE IN KASTRACIJE MAČK 2026",
        excerpt: "Subvencionirane storitve sterilizacije in kastracije za mačke iz občin Trebnje, Mirna, Mirna Peč in Šentrupert.",
        content: `Občine Trebnje, Mirna, Mirna Peč in Šentrupert so zagotovile sredstva za sofinanciranje sterilizacije in kastracije mačk za prebivalce navedenih občin.
Do subvencionirane storitve so upravičeni vsi lastniki mačk s stalnim prebivališčem v eni izmed omenjenih občin. Posegi se izvajajo na Veterinarski postaji Trebnje.

Sofinanciranje velja za največ dve (2) živali na posameznega lastnika oziroma gospodinjstvo. Pogoj za uveljavitev subvencije je izpolnjena obveznost registracije hišne živali v skladu z veljavno zakonodajo.

Subvencijo lahko lastniki koristijo od dneva objave poziva do 30. 10. 2026 oziroma do porabe razpoložljivih sredstev. V primeru predčasne porabe sredstev bodo občine zaključek poziva objavile na svojih spletnih straneh.

### Višina doplačila lastnika po sofinanciranju znaša:
* **Občina Mirna Peč:**
  20,00 € za sterilizacijo mačke
  15,00 € za kastracijo mačka
* **Občina Šentrupert:**
  25,00 € za sterilizacijo mačke
  20,00 € za kastracijo mačka
* **Občini Mirna in Trebnje:**
  30,00 € za sterilizacijo mačke
  25,00 € za kastracijo mačka

Za poseg se je potrebno predhodno naročiti na telefonsko številko **07 348 21 22**.

Ob obisku je obvezno predložiti veljaven osebni dokument.

Prijavni obrazec je dostopen na spletnih straneh posameznih občin ali na Veterinarski postaji Trebnje.

### Javni pozivi posameznih občin:
* **Občina Trebnje:** [Povezava](https://trebnje.si/subvencioniranje-storitev-sterilizacije-mack-in-kastracije-mackov)
* **Občina Mirna:** [Povezava](https://www.mirna.si/DownloadFile?id=878848)
* **Občina Mirna Peč:** [Povezava](https://www.mirnapec.si/objava/1228123)
* **Občina Šentrupert:** [Povezava](https://www.sentrupert.si/objava/1241853)`,
        publishedAt: "2026-02-24T09:00:00.000Z",
        imageUrl: "/src/assets/sofinanciranje-mack-2026.png",
        isPublished: true,
      }
    ];

    sampleNews.forEach((article) => {
      this.news.set(article.id, article);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllNews(): Promise<NewsArticle[]> {
    return Array.from(this.news.values())
      .filter((article) => article.isPublished)
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }

  async getNewsById(id: string): Promise<NewsArticle | undefined> {
    return this.news.get(id);
  }

  async createNews(insertArticle: InsertNewsArticle): Promise<NewsArticle> {
    const id = randomUUID();
    const article: NewsArticle = { ...insertArticle, id };
    this.news.set(id, article);
    return article;
  }
}

export const storage = new MemStorage();

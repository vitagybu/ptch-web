# Správa webu Parqline – návod pro majitele

Web je sada souborů v repozitáři na GitHubu. Hosting (Cloudflare Pages) z nich po každé změně
během asi minuty sestaví nový web. Texty a obrázky měníte v administraci na adrese
`https://pt-ch.cz/admin/` – bez programování. Všechny účty jsou vaše (brief: účty, doména
a přístupy pod kontrolou Parqline).

## 1. Jednorázové založení (cca 1 hodina)

Doporučuji vytvořit účty na firemní e-mail, ideálně sdílený typu `web@…`, a zapnout dvoufázové ověření.

1. **Doména** – registrujte u českého registrátora (např. Wedos, Forpsi, Active24). Stačí samotná doména,
   webhosting nekupujte.
2. **E-mail na doméně** – Google Workspace nebo Microsoft 365 (cca 6 € měsíčně za osobu). Adresa
   `tomas@…` pak bude i na webu.
3. **GitHub** (github.com, zdarma) – založte účet a **soukromý** repozitář `ptch-web`. Nahrajte do něj tento
   projekt (pošlete mi název repozitáře a nahraji ho za vás).
4. **Cloudflare** (cloudflare.com, zdarma)
   - *Websites → Add a site* → zadejte doménu → Cloudflare ukáže dva „nameservery“.
     U registrátora domény je nastavte místo původních. (Pozor na záznamy pro e-mail – Cloudflare je obvykle
     převezme sám; zkontrolujte MX záznamy.)
   - *Workers & Pages → Create → Pages → Connect to Git* → vyberte repozitář `ptch-web`.
     - Framework preset: **Astro**, Build command: `npm run build`, Output: `dist`
     - Environment variable: `SITE_URL` = `https://pt-ch.cz`
   - *Custom domains* → přidejte `pt-ch.cz` i `www.pt-ch.cz` (www přesměrovat na pt-ch.cz). Domény ptchcompany.cz a partsch.cz přesměrovat na pt-ch.cz.
5. V souboru `public/admin/config.yml` doplnit `repo: vitagybu/ptch-web` a adresu webu (udělám já).

## 2. Přihlášení do administrace

1. Na GitHubu: *Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate*.
   - Repository access: **jen** `ptch-web`
   - Permissions → Repository → **Contents: Read and write**
   - Platnost např. 1 rok (do kalendáře si dejte připomínku na obnovení).
2. Otevřete `https://pt-ch.cz/admin/` → **Sign in with token** → vložte token.
   Token nikomu neposílejte; prohlížeč si ho pamatuje.

## 3. Běžné úpravy

| Co | Kde v administraci |
|---|---|
| Fáze, rozsah a údaje projektu Olomouc | Projekty → Olomouc – Rezidenční projekt |
| Zveřejnit / skrýt údaj | Projekty → Základní údaje → „Ověřeno – zveřejnit“ |
| Fotografie (portrét, Olomouc) | u příslušného pole „Obrázek“ → nahrát. Fotky se samy zmenší a převedou do WebP. |
| Vizualizace | Projekty → Olomouc → Vizualizace → přidat obrázek a **datum** (do té doby se zobrazí „v přípravě“) |
| Logo architekta | Projekty → Olomouc → Spolupracujeme → Logo |
| Nová reference | Projekty → New → vyplnit období, klienta, lokalitu, oblast služeb, stav |
| Karty projektů na hlavní stránce | Vznikají samy ze sekce Projekty (pořadí = „Pořadí“). Bez fotky se zobrazí modrá (probíhající) nebo zelená (realizované) plocha s rozsahem a lokalitou; s fotkou se zobrazí první fotka pod modrou. |
| Více fotek u projektu | Projekty → projekt → Další fotografie. Na kartě je jen první fotka a počet, celá galerie je na stránce projektu. |
| Činnosti (dvě oblasti vedle sebe) | Hlavní stránka → 03 Čemu se věnujeme → Oblasti. Každá má název, popis a seznam činností. |
| Partneři a jejich loga | Hlavní stránka → 04 Partneři. Bez loga se zobrazí název firmy. |
| Fotografie nebo principy v úvodu (nepovinné) | Hlavní stránka → 01 Úvodní obrazovka. Prázdné = čistý modrý úvod (doporučeno). |
| Texty hlavní stránky | Hlavní stránka – česky / anglicky |
| Telefon, e-mail, LinkedIn, IČO, sídlo | Kontakty a firemní údaje |
| Skrýt projekt | Projekty → „Skrýt na webu (koncept)“ |

Každá jazyková verze má svou záložku – po změně češtiny nezapomeňte na angličtinu.
Uložení (**Save**) = zveřejnění, web se aktualizuje asi do 1–2 minut. Každá změna se dá na GitHubu vrátit.

Popis obrázku („alt“) vyplňujte vždy – čte ho software pro nevidomé a vyhledávače.

Česká typografie se řeší sama: při sestavení webu se za jednopísmenné předložky a spojky
(a, i, k, o, s, u, v, z) a do čísel s jednotkou („45 000 m²“) vloží nezlomitelná mezera.
Pište běžné mezery.

## 4. Další projekt s vlastní stránkou

V administraci *Projekty → New* a zaškrtnout „Má vlastní stránku“. Zvýraznění na hlavní stránce řídí
„Hlavní projekt“ (zvýrazněný by měl být vždy jen jeden).

## 5. Před spuštěním (kontrolní seznam z briefu)

- [ ] Firemní údaje (obchodní firma, IČO, sídlo, spisová značka) – vše s „DOPLNIT“
- [ ] Portrét a fotografie Olomouce (park s dominantou města)
- [ ] Loga partnerů jsou převedená z obrázků; ostřejší verze (SVG) od partnerů lze nahrát v Hlavní stránka → 04 Partneři
- [ ] Odkaz na LinkedIn
- [ ] Právní kontrola textu Ochrana osobních údajů
- [ ] Kontrola anglických textů rodilým mluvčím (pracovní překlad)
- [ ] Kontaktní formulář: nastavit odesílání (níže) a poslat zkušební zprávu
- [ ] Náhled při sdílení (vložit odkaz do LinkedIn Post Inspector), mobilní zobrazení
- [ ] Finální logo/favicon od designéra nahradí `public/logo.svg` a `public/favicon.svg`

### Nastavení kontaktního formuláře (jednorázově, cca 15 minut)

Zprávy z formuláře odesílá služba Resend (zdarma do 3 000 e-mailů měsíčně) na adresu info@ptchgroup.cz.

1. Založte účet na resend.com.
2. *Domains → Add Domain* → `pt-ch.cz`. Resend nabídne automatické přidání DNS záznamů do Cloudflare
   (nebo je zkopírujte do Cloudflare → DNS ručně). Počkejte, až bude doména „Verified“.
3. *API Keys → Create API Key* (oprávnění „Sending access“). Klíč zkopírujte.
4. Cloudflare → Workers & Pages → `ptch-web` → *Settings → Variables and Secrets → Add*:
   název `RESEND_API_KEY`, typ *Secret*, hodnota = klíč. Uložte a v *Deployments* spusťte nové nasazení
   (*Retry deployment*).
5. Pošlete z webu zkušební zprávu. Odpověď na ni půjde rovnou odesílateli.

Jiný příjemce: přidejte proměnnou `CONTACT_TO` (např. jiný e-mail) a znovu nasaďte.

## 6. Předání profesionálovi

Vývojáři stačí přístup do repozitáře na GitHubu (pozvat jako *collaborator*) a přečíst `README.md`.
Jde o standardní Astro projekt bez databáze a serveru, nemá žádnou vazbu na konkrétního dodavatele.

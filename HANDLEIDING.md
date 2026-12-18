# Gitaarles oefenen: zelfstandige app

Deze map is een volledige web-app die los van Claude werkt. Op een Android-tablet installeer je ze via Chrome als app met een eigen icoon.

- Partituren (pdf/foto) en backing tracks (mp3, m4a, wav) komen rechtstreeks uit je Google Drive-map.
- Je lijsten ("Nu aan het leren" en je playlists) worden bewaard in een verborgen app-map in je eigen Google Drive. Gsm en tablet tonen dus dezelfde lijsten.
- Bestanden die je één keer geopend hebt, blijven op het toestel bewaard en werken daarna ook zonder internet.

Er zijn twee eenmalige stappen: (1) de app online zetten en (2) een Google-sleutel (client-ID) aanmaken.

---

## 1. De app online zetten (gratis, met GitHub Pages)

1. Maak een (gratis) account op github.com.
2. Maak een nieuwe repository, bv. `gitaarles`, en upload alle bestanden uit deze map (index.html, config.js, manifest.webmanifest, sw.js, en de mappen `icons` en `vendor`).
3. Ga in de repository naar **Settings → Pages**. Kies bij *Source*: **Deploy from a branch**, branch **main**, map **/ (root)**, en klik **Save**.
4. Na een minuutje staat de app op een adres zoals `https://JOUWNAAM.github.io/gitaarles/`. Noteer het deel `https://JOUWNAAM.github.io`, want dat heb je in stap 2 nodig.

(Een andere webhost mag ook, zolang het adres met **https** begint.)

## 2. Google client-ID aanmaken (± 10 minuten, eenmalig)

Hiermee mag de app, na jouw toestemming, je Drive lezen.

1. Ga naar https://console.cloud.google.com en log in met je Google-account.
2. Bovenaan: **Project selecteren → Nieuw project**, naam bv. `Gitaarles`, **Maken**.
3. Menu **API's en services → Bibliotheek**: zoek **Google Drive API** en klik **Inschakelen**.
4. Menu **API's en services → OAuth-toestemmingsscherm** (of *Google Auth Platform*):
   - Type gebruiker: **Extern**, app-naam `Gitaarles`, je eigen e-mail als contact.
   - Bij **Doelgroep / Testgebruikers**: voeg je eigen Google-adres toe.
   - Laat de app in de status **Testen** staan. Voor eigen gebruik is publiceren of verificatie niet nodig.
5. Menu **API's en services → Inloggegevens → Inloggegevens maken → OAuth-client-ID**:
   - Type: **Webapplicatie**.
   - **Geautoriseerde JavaScript-bronnen**: voeg `https://JOUWNAAM.github.io` toe (zonder `/gitaarles` erachter).
   - Klik **Maken** en kopieer de **Client-ID** (eindigt op `.apps.googleusercontent.com`).
6. Je kan de client-ID op twee manieren invullen:
   - in `config.js` (`clientId: "…"`), en die opnieuw uploaden, **of**
   - in de app zelf via het tandwiel → **Google client-ID**.

## 3. Op de Android-tablet installeren

1. Open het adres uit stap 1 in **Chrome**.
2. Tik op **Inloggen met Google** en geef toestemming. Omdat de app in testmodus staat, toont Google eerst een waarschuwing: kies **Doorgaan**.
3. Chrome-menu (⋮) → **Toevoegen aan startscherm** / **App installeren**.
4. Voortaan open je de app vanaf je startscherm, schermvullend en zonder adresbalk.

## Anderen laten meedoen (bv. medeleerlingen of je leraar)

Iedereen logt in met zijn **eigen** Google-account en kiest zijn **eigen** map. Ieders lijsten staan in zijn eigen Google Drive; niemand ziet die van een ander.

1. Voeg in Google Cloud Console bij **Google Auth Platform → Audience → Test users** het Gmail-adres van elke persoon toe (max. 100). Wie niet op die lijst staat, krijgt "access_denied".
2. Stuur hen het adres van de app en de client-ID (die is niet geheim). Zet je de client-ID in `config.js`, dan hoeven ze niets in te vullen.
3. Bij de eerste keer inloggen vraagt de app **"Waar staan je liedjes?"**. Je kiest een map uit *Mijn Drive*, uit *Gedeeld met mij*, of je plakt een maplink.

Tip: deelt je leraar één map met partituren en backing tracks met alle leerlingen, dan kiest iedereen die gedeelde map en houdt toch zijn eigen lijsten bij.

Op één gedeelde tablet: tandwiel → **Wissel van account**. Elk account heeft op dat toestel zijn eigen lijsten en bibliotheek.

## Handig om te weten

- **Andere map?** Tandwiel → **Andere map kiezen**. Je keuze wordt in je Google Drive bewaard, dus op je andere toestellen hoef je ze niet opnieuw te kiezen.
- **Pagina-pedaal (bluetooth):** pijltjes/PageDown scrollen de partituur, spatie is afspelen/pauze.
- **Nieuwe bestanden in Drive gezet?** Bibliotheek → *Drive opnieuw scannen*.
- **Opnieuw inloggen gevraagd?** Google geeft telkens een toegang van één uur. Daarna vraagt de app soms opnieuw "Inloggen". Dat is één tik.
- **Privacy:** de app praat alleen rechtstreeks tussen je toestel en Google. Er zit geen server van iemand anders tussen.

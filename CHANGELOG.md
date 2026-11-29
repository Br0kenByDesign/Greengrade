# Changelog

Alle nennenswerten Änderungen an greengrade. Das Format orientiert sich an [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), die Versionen an [Semantic Versioning](https://semver.org/lang/de/).

## [1.5.1] - 2026-11-29

### Neu
- **Fotos im Vollbild:** Antippen eines Fotos öffnet es bildschirmfüllend in voller Auflösung, im Eintrag, auf der Sortenseite, in den Fotos im Bearbeiten-Formular und bei gemeldeten Fotos in der Moderation. In Übersicht und öffentlicher Liste öffnet Antippen weiterhin den Eintrag bzw. die Sorte.
  - Wischen zum nächsten oder vorherigen Foto, am Computer mit den Pfeiltasten oder Pfeilen am Rand
  - Zoomen per Doppeltippen, mit zwei Fingern oder mit dem Mausrad, gezoomt verschieben
  - Schließen über das X, nach unten wischen, Esc oder die Zurück-Taste (auch in der installierten App)
  - Die benachbarten Fotos werden vorgeladen, damit das Wischen ohne Wartezeit geht
- Ein Symbol oben rechts am großen Foto zeigt, dass es sich vergrößern lässt.

## [1.5.0] - 2026-11-20

### Neu
- **Sorte + Hersteller bzw. Breeder als Einheit:** Dieselbe Sorte von zwei Herstellern oder Breedern sind jetzt zwei getrennte Sorten mit eigener Sortenseite, eigenem Schnitt, eigenen Kommentaren und eigenem Titelbild. So lässt sich zum Beispiel "Lemon Sorbet" von zwei Apothekenherstellern direkt vergleichen.
- **Ein gemeinsames Feld** direkt unter dem Sortennamen: "Hersteller" bei Apotheke, "Breeder" beim eigenen Grow, mit Autovervollständigung. Schreibvarianten werden zusammengeführt: "Bathera", "bathera" und "Bathera GmbH" sind derselbe Hersteller, "Barney's Farm" und "Barneys Farm" derselbe Breeder. Auch Grows haben das Feld.
- **Vorschläge mit Vorschaubild:** Beim Tippen erscheinen Sorte, darunter Hersteller bzw. Breeder, ein kleines Foto (öffentliches Titelbild oder eigenes Foto) sowie Schnitt und Anzahl der Bewertungen. Ein Klick übernimmt Sorte und Hersteller.
- **Pflichtangabe beim Teilen:** Öffentlich teilen geht nur mit Hersteller (Apotheke) bzw. Breeder (eigener Grow). Beim Grow kann ausdrücklich "Breeder unbekannt" gewählt werden, zum Beispiel bei Samen aus einer Blüte. Private Einträge brauchen die Angabe nicht.
- **Moderation:** Neuer Bereich "Hersteller / Breeder" zum Umbenennen und Zusammenführen (gilt für alle Sorten des Herstellers; gleichnamige Sorten werden dabei zusammengelegt). Gemeldete Namen lassen sich direkt in der Meldung korrigieren, Sortenname und Hersteller getrennt.

### Geändert
- Hersteller bzw. Breeder erscheinen in der Übersicht, im Eintrag, auf der öffentlichen Liste und Sortenseite, im Vergleich (eigene Zeile), in der Bestenliste, im Grow und im Datenexport. Die öffentliche Suche findet auch Hersteller.
- Ändert man den Hersteller eines geteilten Eintrags, wandert die öffentliche Bewertung mit zur passenden Sorte. Entfernen lässt er sich nur, solange der Eintrag nicht geteilt ist.
- Meldungen, Benachrichtigungen und das Moderationsprotokoll nennen die Sorte mit Hersteller ("Lemon Sorbet · Bathera").
- Landingpage, Datenschutzerklärung und Nutzungsbedingungen nennen den Hersteller bzw. Breeder als öffentliche Angabe beim Teilen (Stand 20. November 2026).
- README: Funktionsliste ergänzt, Social Login genauer beschrieben (die Anbieter schicken Profildaten mit, greengrade verwirft sie), nginx-Beispiel ohne fest eingeschaltetes HTTP/2.

### Migration
- Läuft beim Start automatisch (004). Die bisherigen Freitexte "Hersteller" und "Breeder" werden übernommen und zusammengeführt. Wurde eine Sorte bisher mit verschiedenen Herstellern bewertet, wird sie aufgeteilt; die Sorte mit den meisten öffentlichen Bewertungen behält ihre Adresse. Bewertungen, Meldungen, Grows und Titelbilder wandern mit. Einträge ohne Angabe landen bei "ohne Angabe".
- Freitexte, die keine gültigen öffentlichen Namen sind (z. B. mit Link), bleiben privat im Eintrag als "Hersteller (Notiz)" stehen.

### Behoben
- Sorten zusammenführen in der Moderation schlug mit einem internen Fehler fehl.

## [1.4.1] - 2026-11-19

### Sicherheit
- **Landing-Container auf nginx 1.30 (stable):** Basis-Image von `nginx-unprivileged:1.29-alpine` auf `1.30-alpine` angehoben. Die 1.29-Reihe bekommt keine Updates mehr; ab 1.30.7 sind die "NGINX2Root"-Lücken (u. a. CVE-2026-123007, CVE-2026-123633) behoben. greengrade war nach unserer Einschätzung nicht ausnutzbar: Der Container spricht nur HTTP/1.1 hinter dem Reverse Proxy und nutzt weder HTTP/2 noch HTTP/3, `resolver`/`mirror` oder den Mail-Proxy. App und Statusseite laufen ohne nginx.
- **Hinweis für Betreiber:** Exponiert ist vor allem der Reverse Proxy vor greengrade (z. B. Nginx Proxy Manager, der auf OpenResty basiert). Dort bis zu einem gepatchten Update HTTP/2 abschalten und danach aktualisieren.

## [1.4.0] - 2026-10-09

### Neu
- **Kontaktformular** unter `/kontakt`, auch ohne Konto. Nachrichten werden nicht gespeichert, sondern per Mail an `CONTACT_EMAIL` weitergeleitet (Antwortadresse = Absender). Geschützt durch die Rechenaufgabe im Browser und Anfragebegrenzungen. Verlinkt im Footer, im Impressum, auf der Anmeldeseite und im Konto. Taugt als zweiter schneller Kontaktweg nach § 5 DDG.
- **Suchmaschinen und Link-Vorschau:** `robots.txt`, `sitemap.xml`, Canonical- und Open-Graph-Tags sowie ein Vorschaubild für die Landingpage. Die Adresse kommt aus `LANDING_URL`.

### Geändert
- **Abmelden räumt auf:** Entwürfe und Anmeldehinweise werden vom Gerät gelöscht. Liegt ein Entwurf vor, fragt die App vorher. Endet eine Anmeldung auf anderem Weg (abgelaufen, überall abgemeldet), räumt die App beim nächsten Öffnen auf. Design und Installationshinweis bleiben.
- **`MAIL_PROVIDER` ist Pflicht.** Ohne Angabe startet die App nicht mehr, statt still Anmeldelinks ins Log zu schreiben. `log` geht nur noch mit `localhost` oder ausdrücklich mit `ALLOW_LOG_MAIL=1`.
- **Moderation sieht weniger:** Die Sortenliste zeigt nur Sorten mit öffentlichen Bewertungen oder offenen Meldungen, ohne Anzahl privater Einträge. Sperren werden über die anonyme Kennung aufgehoben, die Oberfläche bekommt keine echten Konto-IDs mehr.
- **Reproduzierbarer Build:** Das Dockerfile führt kein `go mod tidy` mehr aus, sondern lädt genau die Versionen aus `go.sum` (`go mod download`, `go mod verify`, `-mod=readonly`). `go.sum` gehört ins Repository.

### Behoben
- Mengen-Limits (Einträge, Verkostungen, Fotos) ließen sich mit parallelen Anfragen leicht überschreiten. Sie werden jetzt pro Konto unter Sperre geprüft.
- Die stündliche Aufräumroutine konnte die temporäre Datei eines gerade laufenden Uploads löschen. Sie entfernt nur noch Reste, die älter als 10 Minuten sind.

## [1.3.0] - 2026-10-09

### Neu
- **Nutzungsbedingungen:** Vorlage `landing/site/nutzungsbedingungen.html` mit den Moderationsregeln nach Art. 14 DSA (was nicht erlaubt ist, automatische Prüfungen, menschliche Prüfung, Maßnahmen, Widerspruch). Verlinkt in allen Footern, auf der Anmeldeseite und bei der Registrierung. Neue Variable `TERMS_URL`.
- **Rückmeldung für Meldende:** Wer etwas meldet, erhält in der App eine Nachricht, ob der Inhalt ausgeblendet, umbenannt oder belassen wurde (Art. 16 Abs. 5 DSA). Die gemeldete Person bleibt dabei anonym.
- **Statistik und Vergleichen auf dem Smartphone:** Im Tab "Übersicht" gibt es oben eine Umschaltung zwischen Übersicht, Statistik und Vergleichen. Bisher waren beide Seiten mobil nicht erreichbar.

### Geändert
- **Impressum-Vorlage:** zweiter schneller Kontaktweg neben E-Mail, Kontaktstelle nach Art. 11 und 12 DSA mit Sprachen, Verweis auf die Nutzungsbedingungen.
- **Datenschutz-Vorlage:** Übermittlung in Drittländer (EU-US Data Privacy Framework, Standardvertragsklauseln), Rechtsgrundlage für Missbrauchsschutz (Art. 6 Abs. 1 lit. f DSGVO), Social Login als pseudonyme Kennung, Art. 9 DSGVO für öffentliche Bewertungen, Statusseite, Speicher im Browser (§ 25 Abs. 2 TDDDG), Protokolle bei Reverse Proxy und Hoster, Speicherfristen, Stand.
- **Moderationsnachrichten** an Betroffene nennen jetzt den Weg zum Widerspruch (Art. 17 DSA).

### Behoben
- Auf dem Smartphone waren die Werte in den Details einer Bewertung nicht alle rechtsbündig.
- Die Links zu Impressum und Datenschutz auf der Anmeldeseite standen ohne Abstand aneinander.
- Lange Überschriften auf den Rechtsseiten und die Geräteabbildung auf der Startseite erzeugten auf schmalen Bildschirmen seitliches Scrollen. Footer-Links brechen jetzt um.

## [1.2.0] - 2026-10-08

Sicherheits- und Moderationsupdate nach einer Code-Prüfung.

### Neu
- **Bestätigung vor sensiblen Aktionen:** Passkey hinzufügen oder entfernen, Anmeldungen verknüpfen oder trennen, Datenexport und Konto löschen verlangen eine Anmeldung, die höchstens 10 Minuten zurückliegt. Sonst fragt die App kurz nach - per Passkey, Code per Mail oder verknüpftem Social Login. Wer kurz an ein entsperrtes Gerät kommt, kann sich so keinen dauerhaften Zugang anlegen.
- **Hinweise bei neuen Anmeldemethoden:** Neue Passkeys und verknüpfte Anbieter erscheinen als Hinweis im Konto.
- **Moderation, die hält:** Ausgeblendete Kommentare und Fotos bleiben ausgeblendet, auch wenn sie erneut geteilt werden. Lange Texte und Fotos werden für alle gesperrt, kurze allgemeine Kommentare nur für die Person, die sie geschrieben hat.
- **Sperre fürs öffentliche Teilen:** Bei wiederholten Verstößen kann die Moderation das Teilen für ein Konto sperren. Das private Logbuch bleibt nutzbar, öffentliche Bewertungen des Kontos werden entfernt. Die Sperre lässt sich wieder aufheben.
- **Moderationsprotokoll:** Alle Entscheidungen werden protokolliert. Konten erscheinen nur als anonyme Kennung, mit der Anzahl früherer Ausblendungen. Beim Löschen eines Kontos bleiben nur Datum, Aktion und Grund.
- **Sortennamen melden** und direkt aus der Meldung umbenennen.

### Geändert
- **Meldungen bleiben erhalten,** wenn die gemeldete Bewertung zurückgezogen wird. Sie speichern, was gemeldet wurde.
- **Sortennamen** werden wie Kommentare auf Links, Telefonnummern und Kontaktangebote geprüft und dürfen nur Buchstaben, Ziffern, Leerzeichen und `# + - . ' & ( ) / !` enthalten.
- **Passkeys:** PIN oder Biometrie sind jetzt Pflicht. Passkeys, die sich wie eine Kopie verhalten (Signaturzähler), werden gesperrt statt nur protokolliert. Jeder Anmeldevorgang ist nur einmal gültig.
- **Refresh-Token** gelten 14 statt 30 Tage. Sessions werden weiterhin nicht gespeichert.
- **Fotos:** höchstens 24 statt 50 Megapixel, höchstens zwei gleichzeitige Verarbeitungen. Der Browser muss vor jeder Anzeige nachfragen (`no-cache` mit ETag), sodass Zugriffsregeln sofort greifen.
- **Container:** App mit 768 MB Speicher und `GOMEMLIMIT`, `/tmp` in allen Containern auf 16 MB begrenzt.
- **Anmeldung per Code:** Auf dem Gerät wird nur noch eine gekürzte Adresse (`m•••@example.com`) zwischengespeichert und nach Ablauf gelöscht.

### Behoben
- Ausgeblendete Inhalte ließen sich durch Zurückziehen und erneutes Teilen wieder sichtbar machen.
- Beim Zurückziehen einer Bewertung wurden zugehörige Meldungen gelöscht.
- Über Sortennamen ließen sich Inhalte verbreiten, die der Kommentarfilter blockiert.
- Sehr große Bilder konnten den App-Container an die Speichergrenze bringen.
- Die README empfahl für den Graph-Schlüssel `chmod 644`. Richtig ist `chown 65532:65532` und `chmod 600`, das Verzeichnis `secrets/` mit `chmod 700`.

### Hinweise zum Update
- Die Migration `003_moderation.sql` läuft beim Start automatisch. Bestehende Meldungen werden übernommen.
- Rechte am Graph-Schlüssel anpassen: `sudo chown -R 65532:65532 secrets && sudo chmod 700 secrets && sudo chmod 600 secrets/*`
- Bestehende Anmeldungen bleiben gültig. Für sensible Aktionen fragt die App beim ersten Mal nach einer Bestätigung.
- Wer einen Hardware-Sicherheitsschlüssel ohne PIN nutzt, muss dort eine PIN einrichten oder sich per Mail anmelden.
- Datenschutzerklärung um den Absatz zur Moderation ergänzen (Formulierung siehe Vorlage).

## [1.1.0] - 2026-10-08

### Neu
- **Anmeldung per Code:** Die Anmeldemail enthält zusätzlich zum Link einen kurzen Code (z. B. `K7Q-4MX`). Er löst das Problem, dass Links aus der Mail in der installierten iPhone-App in Safari statt in der App aufgehen. Der Code gilt nur auf dem Gerät, das ihn angefordert hat, 10 Minuten lang und für höchstens 5 Versuche. Link und Code heben sich gegenseitig auf.
- **Hinweis zum Installieren als App:** Auf dem Handy erscheint ab dem zweiten Start ein Hinweis auf der Übersicht, für 60 Tage wegklickbar. Android bietet eine Ein-Klick-Installation, auf dem iPhone gibt es eine kurze Anleitung. Unter "Konto" steht der Hinweis dauerhaft, auch auf dem Desktop.
- **Statusseite (optional):** Neuer Container `status` mit [Gatus](https://github.com/TwiN/gatus) im Design von greengrade. Prüft jede Minute Server und Datenbank, die App und die Landingpage, inklusive Ablaufdatum der TLS-Zertifikate. Aktivierung über `COMPOSE_PROFILES=status`, Aussehen in `design/status.css`.
- **Eigene Seiten für die Landingpage:** Dateien in `landing/local/` überschreiben beim Build die Vorlagen aus `landing/site/`. Der Ordner wird von git ignoriert, persönliche Angaben bleiben so aus dem Repository heraus.
- **Landingpage:** "Kostenlos, werbefrei, Open Source" im Kopfbereich, zwei neue Punkte im Datenschutzblock ("Server in Deutschland", "Open Source und nachprüfbar"), Links zur App und zum Systemstatus im Fußbereich.
- Neue Einstellungen: `LANDING_URL`, `STATUS_URL`, `COMPOSE_PROFILES`.

### Geändert
- **Rate-Limits pro Netz:** IPv6-Adressen werden pro /64-Netz gezählt statt einzeln, IPv4 weiterhin pro Adresse. Ein Anschluss kann das Limit nicht mehr durch wechselnde Adressen umgehen.
- Anmeldelinks pro Adresse bzw. Netz: höchstens 5 statt 10 pro Stunde.
- **`/healthz`** prüft jetzt auch die Datenbank (Antwort `503`, wenn sie nicht erreichbar ist) und antwortet nur auf direkte Anfragen im Docker-Netz. Anfragen über einen Reverse Proxy erhalten `404`.
- **Statistik:** "Verkostungen pro Monat" zeigt eine durchgehende Zeitleiste der letzten 12 Monate mit leeren Monaten und markiertem Jahreswechsel.
- **Vergleichen:** Das Netzdiagramm hat auf dem Desktop eine feste Mindestgröße.

### Behoben
- Eigene Fotos konnten auf der Sortenseite gemeldet werden.
- Singular und Plural, z. B. "1 gemeinsam bewertete Sorte" statt "1 gemeinsam bewertete Sorten".
- `.env.example`, `.gitignore` und `.dockerignore` fehlten im Repository.

### Hinweise zum Update
- Die Datenbank-Migration `002_login_codes.sql` läuft beim Start automatisch.
- Wer eigene Impressum- und Datenschutzseiten in `landing/site/` gepflegt hat: nach `landing/local/` verschieben, sonst erscheinen nach dem Build die Vorlagen.
- Die Datenschutzerklärung um den Anmeldecode ergänzen (Formulierung siehe Vorlage).
- Im Reverse Proxy Containernamen (`app`, `landing`, `status`) als Ziel verwenden, keine IP-Adressen.

## [1.0.0] - 2026-10-02

Erste Version.

- Privates Logbuch für Apothekensorten und eigene Grows mit fünf Teilnoten, Aromen, Terpenen, Wirkung, Nebenwirkungen, Fotos und mehreren Verkostungen pro Sorte
- Laufende Grows mit Blütetag-Zähler und Logbuch
- Statistik, Vergleich zweier Sorten, Vergleich mit dem Community-Durchschnitt
- Anonyme öffentliche Bewertungen mit Sortenseiten, Kommentaren und Fotos
- Moderation mit Meldungen, Ausblenden, Sorten zusammenführen und Titelbildern
- Anmeldung per Passkey, Magic Link oder Google, GitHub, Discord - ohne Passwörter und ohne gespeicherte E-Mail-Adressen
- Datenexport und sofortiges Löschen des Kontos
- Statische Landingpage, drei gehärtete Container mit Docker Compose

[1.5.1]: https://github.com/Br0kenByDesign/Greengrade/releases/tag/v1.5.1
[1.5.0]: https://github.com/Br0kenByDesign/Greengrade/releases/tag/v1.5.0
[1.4.1]: https://github.com/Br0kenByDesign/Greengrade/releases/tag/v1.4.1
[1.4.0]: https://github.com/Br0kenByDesign/Greengrade/releases/tag/v1.4.0
[1.3.0]: https://github.com/Br0kenByDesign/Greengrade/releases/tag/v1.3.0
[1.2.0]: https://github.com/Br0kenByDesign/Greengrade/releases/tag/v1.2.0
[1.1.0]: https://github.com/Br0kenByDesign/Greengrade/releases/tag/v1.1.0
[1.0.0]: https://github.com/Br0kenByDesign/Greengrade/releases/tag/1.0.0

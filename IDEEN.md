# Ideen – Verbesserungen & Vereinfachungen

> **Nur Ideensammlung – nichts davon ist umgesetzt.** Wer etwas davon anpackt, streicht
> oder hakt es hier ab. (Stand: 16.12.2026 – Fehler, die beim Überarbeiten direkt
> auffielen, wurden parallel gefixt; hier stehen nur neue Ideen.)

## Struktur & Inhalt

- **Kontaktorte vereinen:** Es gibt zwei Kontaktstellen – „Mitmachen“ (`#mitmachen`,
  Karten) und den Kontakt-Block im Footer (`#kontakt`). Langfristig könnte eine
  Sektion reichen (z. B. WhatsApp- und Mail-Karten direkt über den Footer ziehen),
  damit der Sprungziel-Konflikt verschwindet.
- **Versteckte Sektionen entscheiden:** `showStrikeCall`, `showPlannedEvents` und
  `showBwExamples` schalten drei ausgebauten Blöcke frei. Entweder einen festen Plan
  machen, wann sie kommen – oder den Code entfernen, sobald klar ist, dass er nicht
  gebraucht wird (Git behält die Historie).
- **`values` (sechs Grundsätze)** stehen in `content.ts`, werden aber nirgends
  gezeigt. Entweder als kompakte Sektion unterbringen (etwa auf `/themen`) oder
  streichen – die Referenz auf das Grundsatzpapier existiert ja schon.
- ~~**Social Preview:** Ein `og:image` (z. B. das Plakatmotiv) fehlt, ebenso
  `metadataBase` für absolute Open-Graph-URLs.~~ ✅ erledigt (16.12.2026):
  eigene Previews pro Seite via `scripts/generate-og.mjs`, `metadataBase` gesetzt.
- **Inhaltsdatei teilen, wenn sie wächst:** Erst sinnvoll, wenn mehrere Petitionen
  und Kampagnen dazukommen (z. B. `src/content/` mit `petitions.ts`, `site.ts`).
  Bei einer Petition lohnt sich die Aufteilung (noch) nicht.
- **Impressum & Hosting** (`legal` in `content.ts`) müssen vor der Veröffentlichung
  ausgefüllt werden – steht auch schon in der README, hier als Doppel-Erinnerung.

## Petition & Datenschutz

- **Unterstützungsliste begrenzt:** Es werden maximal 60 Namen gezeigt („… und N
  weitere“). Bei großen Listen wäre eine Paginierung oder ein „Mehr laden“ schöner;
  optional nach Rolle gruppieren (Schüler*innen, Eltern, Lehrkräfte …).
- ~~**Mehrfache Nachnamen:** „Mara van der Berg“ wird zu „Mara B.“, weil nur das
  letzte Wort abgekürzt wird.~~ ✅ erledigt (16.12.2026): „Mara van der B.“ –
  alle Teile zwischen Vor- und Nachnamen bleiben stehen.
- **Rate-Limit ist pro Server-Instanz:** Die Map in `actions.ts` zählt je Prozess –
  bei serverless Aufrufen (Vercel) teilt sich das nicht. Für großen Andrang eher
  über die Datenbank zählen oder ein Captcha/Turnstile ergänzen.
- **Löschen einfacher machen:** Statt „schreib eine Mail“ könnte ein kleines
  Löschtformular oder ein Bestätigungslink helfen. Mehr Aufwand, mehr Komfort.
- **Rückfragen per Mail:** Ein optionales E-Mail-Feld (mit eigener Einwilligung)
  würde Löschen/Rückfragen erleichtern – bewusst gegen die Datensparsamkeit.
  Nur umsetzen, wenn es wirklich gebraucht wird.

## Design & Animation

- **Hero-Board ist empfindlich:** Die absoluten `cqw`-Positionen brechen, wenn sich
  Texte deutlich ändern. Ein Grid-Layout wäre robuster, kostet aber den Plakat-Look.
- **Reveal-Stagger automatisieren:** Statt manueller `--reveal-delay`-Werte pro
  Element ein Attribut wie `data-stagger`, das Kinder automatisch staffelt.
- ~~**Seitenübergänge:** Mit der View-Transition-API (Next 16 experimentell) wären
  Sprünge zwischen Seiten flüssiger.~~ ✅ erledigt (16.12.2026): React
  `<ViewTransition>` in `SiteShell`, Fade+Slide-Rezept in `globals.css`.
- **HalftoneEdge wiederverwenden:** Die große Inline-SVG sitzt auf fast jeder Seite.
  Als gemeinsames CSS-Pattern (wie jetzt die Punktfelder der Blobs) wäre sie
  schmaler im Code – aber weniger flexibel in der Punktgröße.
- ~~**Farbtoken „red“ heißt Blau:** Historisch gewachsen. Irgendwann in
  `primary`/`accent` umbenennen.~~ ✅ erledigt (16.12.2026): `--color-brand`,
  `--color-brand-hot`, `--color-brand-deep`, `on-brand`, Theme-Wert `"blue"`.
- ~~**Namen der Theme-Variablen:** Auch `--color-red` in `.theme-green`/`.theme-orange`
  ist verwirrend.~~ ✅ erledigt (16.12.2026): mit dem Token-Rename gelöst.

## Technik & Code

- **Schema-Wartung:** `ensureSchema()` legt die Tabelle bei jedem Kaltstart an
  (`CREATE TABLE IF NOT EXISTS`). Sauberer: einmaliges Migrations-Skript mit
  `drizzle-kit`, dann nur noch bei Bedarf prüfen.
- **Unbenutzte Teile:** `Stamp` (Stempel-Komponente) wird nirgends eingesetzt,
  `PageHero`-`aside`-Option ebenfalls nicht. Entfernen oder bewusst einsetzen.
- **Tests:** Es gibt keine. Ein erster Playwright-Lauf für den Petitions-Flow
  (unterschreiben → Erfolg → Liste) würde die wichtigste Interaktion absichern.
- **`next dev`-Telemetrie:** Beim Entwickeln erscheint der Next-Telemetrie-Hinweis.
  Mit `NEXT_TELEMETRY_DISABLED=1` dauerhaft aus.
- **Kommentare in `content.ts` pflegen:** Manche Hinweise („Derzeit nicht auf der
  Website“) altern schnell – beim nächsten Inhaltewechsel kurz durchgehen.

## Vielleicht mal (kleine Sachen)

- E-Mail-Adresse im Footer als `mailto:` plus Kopier-Button gibt es – zusätzlich
  ein „QR-Code fürs Plakat“ mit dem Mail-Link wäre was für Aktionen.
- Die 404-Seite könnte den Ikarus zeigen (der ist aktuell auf Unterseiten-Heros
  ausgeblendet).
- „Nach oben“-Link erst ab einer gewissen Scroll-Höhe einblenden.

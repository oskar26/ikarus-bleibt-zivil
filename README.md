# Ikarus bleibt zivil – Website

Next.js (App Router) + Tailwind CSS + PostgreSQL (Drizzle ORM).

## Seiten

| Pfad | Inhalt |
| --- | --- |
| `/` | Startseite (kurz): Hero, Über uns, drei Hauptpunkte, unterstützte Initiativen, Wochentermin, Mitmachen |
| `/themen` | Alle Themen mit Forderungen |
| `/schulstreik-gegen-wehrpflicht` | Eigene Schulstreik-Seite mit Plakat, Hintergründen, Teilnahmehinweisen und Kampagnenlinks – ohne abgelaufenen Termin |
| `/bundeswehrfreie-schulen` | Kampagnenseite in Dunkelgrün mit Camouflage und Petition |
| `/petition/<slug>` | Eigene Seite für jede Petition (Vorlage) |

## Inhalte ändern

Fast alle Texte stehen in **`src/content.ts`**:

- `topics` – Themen (Hauptpunkte und weitere)
- `showPlannedEvents` – auf `true` stellen, damit „Außerdem geplant“ wieder erscheint
- `showStrikeCall` – auf `true` stellen, sobald wieder ein Schulstreik-Termin feststeht (große Sektion)
- `allies` – Organisationen, die wir unterstützen (Logos in `public/img/logos/`)
- `strike`, `meeting`, `channels` – Schulstreik-Links, Wochentermin, Kontaktwege
- `paper` – Grundsatzpapier (Datei liegt in `public/downloads/`)
- `bw…` – Inhalte, Argumente, Beispiele und Quellen der Seite „Bundeswehrfreie Schulen“
- `legal` – **vor der Veröffentlichung ausfüllen** (Impressum, Hosting)

Die frühere Über-uns-Seite ist entfernt. Die Haltung (sechs Grundsätze) steht weiterhin im Grundsatzpapier.

## Petitionen (Vorlage)

Jeder Eintrag in `petitions` (`src/content.ts`) ist eine funktionierende Petition:

1. Eintrag kopieren, `slug`, Texte, `goal` und `theme` (`"red"` oder `"green"`) anpassen.
2. Die Petition ist sofort unter `/petition/<slug>` erreichbar.
3. Optional in eine Seite einbauen: `<PetitionSection slug="…" />`.
4. Mit `status: "closed"` wird sie beendet (Stand bleibt sichtbar).

Gespeichert werden nur Name, Rolle, optional Klasse und die Einwilligung zur
öffentlichen Unterstützungsliste (Name dort abgekürzt, z. B. „Mara S.“) –
keine E-Mail-Adresse, keine IP-Adresse.

### Unterschriften exportieren

Umgebungsvariable `PETITION_ADMIN_TOKEN` setzen (langes, zufälliges Passwort), dann:

```bash
curl -H "Authorization: Bearer <Token>" \
  https://<domain>/api/petitions/bundeswehrfreies-fwg/export -o liste.csv
```

Ohne gesetztes Token ist der Export abgeschaltet.

## Farben

Das grüne Thema überschreibt nur Farbvariablen (`.theme-green` in `src/app/globals.css`).
Die Camouflage-Kachel lässt sich mit `node scripts/generate-camo.mjs` neu erzeugen.

## Entwicklung

Für die Petitionsseite braucht es eine lokale Postgres-Datenbank. Sie liegt als Docker-Compose-Dienst bei:

```bash
docker compose up -d db
npm install
npm run dev
```

In `.env.local` kannst du eine andere Datenbank setzen:

```bash
DATABASE_URL=postgres://user:pass@127.0.0.1:5432/ikarus
```

Ohne `DATABASE_URL` nutzt die Entwicklung automatisch die lokale Docker-DB. Die Tabelle `petition_signatures` legt die Anwendung beim ersten Zugriff selbst an. Ohne erreichbare Datenbank bleibt die Seite nutzbar und zeigt einen Hinweis statt des aktuellen Stands.

## Veröffentlichung

Die Seite läuft als Next.js-Projekt auf Vercel:

- Produktion: <https://ikarus-bleibt-zivil.vercel.app>
- Vercel-Projekt: `ikarus-bleibt-zivil`
- Datenbank: Neon (Postgres) über die Vercel-Integration, `DATABASE_URL` wird automatisch gesetzt
- GitHub: <https://github.com/oskar26/ikarus-bleibt-zivil>

Die Tabelle `petition_signatures` legt die Anwendung beim ersten Zugriff selbst an.
Für den CSV-Export zusätzlich `PETITION_ADMIN_TOKEN` in Vercel setzen (siehe oben).

# Qualitäts- und Änderungsbericht – BPMN-Labor UE 3 · V3

Stand: 05.12.2026 · Zielgruppe: Berufliches Gymnasium, Klasse 11.

## Ausgangsbasis und fachliche Orientierung

Überarbeitet wurde die bereitgestellte **BPMN-Labor UE 3 V2 (12 Zeichen)**. Die verbesserte UE 2 V5 dient als Maßstab für Rückmeldung, Hilfen und Selbstprüfung. Die drei WR-Präsentationen zur CampusPrint-Prozesswelt wurden für Beispiele und Anschlusskompetenzen berücksichtigt:

- *WR – Betriebliche Grundfunktionen*: Aufgaben von Einkauf, Vertrieb, Personal, Buchhaltung sowie Produktion/Qualität und deren Zielkonflikte.
- *WR – Betriebliche Prozesse*: Expertengruppen lösen Beginner-/Advanced-Prozesse; anschließend werden Abläufe aus Prozessprotokollen in BPMN modelliert. Zwei Abschlussfälle verbinden alle fünf Abteilungen.
- *WR – Prozessverbesserung*: Verschwendung, Mehrfachfreigaben, ungeeignete Reihenfolgen und Parallelisierung verbessern; unter anderem Reklamation, Rechnungsbearbeitung und Einkauf.

Die bereitgestellten WiLMo- und Wirtschaftsinformatik-Beispiele wurden als **Obergrenze** des Niveaus gesichtet, nicht als Aufgabenpflicht für UE 3. Pools, Lanes und Nachrichtenflüsse werden **erst in UE 4** systematisch eingeführt.

## Wichtigste Änderungen

| Bereich | Veränderung |
|---|---|
| Abwechslung und fachliche Anforderungen | Ausgewählte Single-Choice-Distraktoren (u1-1, u2-1, u3-1, u4-2, u5-1, u5-3, t3) sind inhaltlich näher an typischen Modellierungsfehlern. |
| Verwirrende Aufgabenbeschreibung | u4-3 behauptet nicht mehr, dass Symbole übrig bleiben; alle fünf Symbolarten sind dort erforderlich. Drag-and-drop-Anweisung ist neutral und nennt die barrierearme Auswahlliste. |
| WR-Anschluss (fünf Kapitel) | Jeweils eigener Abschnitt zu betriebswirtschaftlicher Anwendung: Liefertermin, Qualitätsprüfung, Materialbestand, Rechnungen, Prozessoptimierung und späterer BPMN-Transfer. |
| Neu konzipierte Modellierung | u5-9 wurde aus einer zweiten, fast identischen Motiv-/Trikot-Aufgabe zu einem **Rechnungsprüfungsprozess** mit zwei XOR-Entscheidungen, 1 Rückschleife, 1 AND-Split/Join und zwei sinnvoll verschiedenen Endzuständen. Dazu ein neues, bearbeitbares Draw.io-Modell und SVG/PNG. |
| Parallelität bei CampusPrint | u3-6 benutzt nun die unabhängige Prüfung von Maschine und Hoodie-Rohlingen vor dem Probedruck. Das Musterdiagramm wurde passend erzeugt. |
| Abschlusstest | t10 verweist ebenfalls auf CampusPrint, verwendet aber einen eigenen Ablauf. Aufgabe, textliche Lösung und Diagramm wurden abgestimmt. |
| Individuelle Hilfen | **Alle 46 Aufgaben** besitzen eine aufklappbare, aufgabenspezifische Hilfestellung (ohne sofortige Musterlösung). |
| Selbstkontrolle nach Draw.io-Modellierung | Die Lernenden prüfen vier konkrete Kriterien vor dem selbstvergebenen Häkchen (Vollständigkeit, XOR-Wege, ggf. Schleife, ggf. AND). Die Kontrolle bleibt ausdrücklich Selbsteinschätzung. |
| Musterdateien und Bedienung | Diagramme über Großansicht, PNG und editierbare Draw.io-Datei erreichbar. Touch-/Tastaturzuordnung über Auswahlfelder; größere Schaltflächen und mobile Regeln. |
| Lesbarkeit | Musterdiagramme werden höher aufgelöst ausgegeben; Textgrößen in den Diagrammen erhöht, Beschriftungen teilweise neu positioniert. |
| Version und Cache | Frontend-Assets besitzen neue Query-Version `ue3-v3-wr`, damit ältere Browser-Caches weniger wahrscheinlich veraltete Kursdaten zeigen. |

## Bestand und Progression

- 5 Kapitel mit **32 regulären Übungen** (AFB I: 8; AFB II: 16; AFB III: 8).
- 4 Bonusaufgaben und 10 Abschlusstestaufgaben; **46 Aufgaben insgesamt**.
- Inhalte: Wiederholung von UE 2, Rückführungsschleifen, AND-Aufspaltung/-Zusammenführung, XOR-/AND-Abgrenzung und eigenständige BPMN-Modellierung aus Geschäftstexten.
- **Keine** Pflichtaufgaben zu Pools, Lanes und Nachrichtenflüssen – diese folgen in UE 4. Die Aufgaben verwenden Abteilungsnamen als **inhaltliche Rollenhinweise**, nicht als BPMN-Lanes.
- Einzelne frühere Abschlüsse bleiben gespeichert. Wer u5-9 oder t10 bereits bearbeitet hat, sollte diese nach dem Update erneut öffnen, da der Inhalt geändert wurde.

## Prüfung und bekannte Grenzen

Ausgeführt:

1. `npm run check` – Inhaltsstruktur, richtige Schlüsselfelder und AFB-Verteilung: bestanden.
2. `npm test` – **23/23 automatisierte Tests bestanden**; darunter Aufgabenbewertung, Server-API/Auth-Mocks, Diagrammdateien, neue WR-Szenarien, individuelle Hinweise und Sichtbarkeit der Selbstkontrolle.
3. `node scripts/render-smoke.mjs` – Rendering aller fünf Kapitel und des Abschlusstests im simulierten DOM: bestanden.
4. `python scripts/generate-diagrams-ue3.py` – Diagramme als SVG/PNG/Draw.io regeneriert, einschließlich neuer Rechnungsprüfung.
5. `npm run build` – vollständiger statischer Netlify-Build: bestanden.
6. Bildprüfung des neuen Rechnungsprüfungsdiagramms im PNG: Tätigkeiten, XOR-, AND- und Rückwege erkennbar.

**Nicht als abgeschlossen bezeichnet:** Ein echter Praxistest auf Handy/Tablet/Schul-PC. Chromium ließ sich starten, aber lokale Browsernavigation wurde mit `ERR_BLOCKED_BY_ADMINISTRATOR` unterbunden. Auch produktiver Netlify-Blobs-Betrieb, PDF-Export nach Deployment und die fachliche Bewertung von *frei gezeichneten* Schülerdiagrammen wurden nicht live getestet. Vor einer produktiven Nutzung sollten diese Punkte auf Schulgeräten verifiziert werden.

## Kompatibilität und Deployment

- Eigene **UE-3-Site** verwenden, nicht das Repository von UE 2 überschreiben.
- Bestehende UE-3-Aufgaben-IDs, Authentifizierung und Cloud-Schlüssel bleiben erhalten; beim Update derselben UE-3-Netlify-Site kann der bestehende Fortschritt übernommen werden. Vor Produktiv-Updates Daten-Backup erstellen.
- Build: `npm run build`; Netlify-Publishordner `dist`; Serverfunktionen `netlify/functions`; `TEACHER_ACCESS_CODE` als Umgebungsvariable (mindestens 12 Zeichen).
- Der ZIP-Inhalt ist direkt als GitHub-Repository nutzbar. Es sind keine `node_modules` enthalten; Netlify installiert die Abhängigkeiten über `package.json`.

## Empfehlung für die Unterrichtsfolge

UE 3 dient als **Zwischenschritt**: nach dem Erkennen von XOR in UE 2 lernen die Schüler zunächst die Ausführung und Synchronisierung mehrerer Wege. Als Transfer eignet sich insbesondere u5-9 (Rechnungsprüfung). **Erst nach UE 4** sollen sie die späteren CampusPrint-Teamprozesse als Zusammenarbeit mehrerer Pools mit Nachrichten selbstständig modellieren.

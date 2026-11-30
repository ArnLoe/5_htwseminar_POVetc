# Raumreservierung für Studierende

## POV

Studierende brauchen Reservierungsmöglichkeiten, um gemeinsam und in Ruhe an Projekten in leeren Räumen arbeiten zu können.

## Annahmen

- „Leere Räume“ sind buchbare Projekt- oder Arbeitsräume auf dem Campus.
- Studierende können sich als Nutzergruppe oder mit ihrem Namen identifizieren.
- Das gewünschte Ergebnis ist die gemeinsame, ruhige Reservierung eines passenden Raums.
- Reservierungen können bis zum geplanten Ende angezeigt und vor Beginn abgesagt werden.

## Fachliches Domainmodell

| Domainobjekt | Definition | Attribute | Zustände | Fachliche Aktionen | Beziehungen |
|---|---|---|---|---|---|
| Raum | Buchbarer Projekt- oder Arbeitsraum | Name, Gebäude, Kapazität, Ausstattung, Ruhezone | verfügbar, reserviert | suchen, anzeigen | besitzt Zeitfenster |
| Reservierung | Gebuchte Nutzung eines Raums | Raum, Gruppe, Datum, Start, Ende | angefragt, bestätigt, abgesagt, beendet | erstellen, anzeigen, absagen | gehört zu Raum und Nutzergruppe |
| Nutzergruppe | Studierende, die einen Raum gemeinsam nutzen | Name, Mitgliederhinweis | aktiv | identifizieren | besitzt Reservierungen |
| Zeitfenster | Zeitabschnitt für eine mögliche Nutzung | Datum, Start, Ende | frei, belegt | prüfen | gehört zu Raum |

### Fachliche Regeln

- Ein Raum darf nicht für überlappende bestätigte Zeitfenster reserviert werden.
- Das Enddatum darf nicht vor dem Startdatum liegen.
- Die Endzeit muss nach der Startzeit liegen.
- Eine Reservierung kann nur vor ihrem Start abgesagt werden.
- Bei Ablauf wechselt eine Reservierung in den Zustand „beendet“.

### Glossar

- **Ruheraum:** Raum mit einer ruhigen Arbeitsumgebung.
- **Zeitfenster:** Start- und Endzeit einer möglichen oder gebuchten Nutzung.
- **Projektgruppe:** Gruppe Studierender, die gemeinsam reserviert und arbeitet.

## Kernprozess

**Auslöser:** Studierende möchten gemeinsam einen ruhigen Arbeitsraum nutzen.

**Beteiligte Rollen:** Studierende bzw. Projektgruppe und Reservierungssystem.

**Ausgangszustand:** Räume existieren mit Kapazität, Ausstattung und Verfügbarkeit.

1. Studierende wählen Datum und gewünschte Uhrzeit.
2. Das System zeigt freie passende Räume.
3. Studierende wählen einen Raum.
4. Studierende hinterlegen ihre Gruppe oder ihren Namen.
5. Das System prüft Verfügbarkeit und Konflikte.
6. Das System bestätigt die Reservierung.
7. Studierende sehen Reservierungsdetails und können sie bei Bedarf absagen.

**Ergebnis:** Eine bestätigte Reservierung eines freien Raums für eine Projektgruppe.

## Priorisierung

### Muss

- Datum und Uhrzeit auswählen
- Verfügbare Räume filtern
- Raumdetails sehen
- Reservierung erstellen
- Reservierungsdetails sehen
- Eigene Reservierungen absagen

### Sollte

- Gebäude und Ausstattung anzeigen
- Gruppennamen hinterlegen
- Konflikte verständlich anzeigen

### Optional

- Dauerhafte Speicherung
- E-Mail-Erinnerungen
- Check-in im Raum

## Screen-Konzept

### 1. Raum finden

- **Zweck:** Passende freie Räume für gewünschte Zeit finden.
- **Domainobjekte:** Raum, Zeitfenster.
- **Aktionen:** Datum, Startzeit und Endzeit wählen; nach Gebäuden oder Ausstattung filtern.
- **Informationen:** Raumname, Gebäude, Kapazität, Ausstattung, Verfügbarkeit.
- **Navigation:** Auswahl eines Raums führt zur Reservierungsseite.
- **Eingaben und Rückmeldungen:** Ungültige Zeitfenster werden direkt erklärt. Keine Treffer zeigen einen leeren Zustand mit Vorschlägen.

### 2. Raum reservieren

- **Zweck:** Eine freie Buchung abschließen.
- **Domainobjekte:** Raum, Reservierung, Nutzergruppe.
- **Aktionen:** Gruppe oder Name hinterlegen; Reservierung bestätigen; zurück zur Suche.
- **Informationen:** Raumdetails und gewähltes Zeitfenster.
- **Eingaben und Rückmeldungen:** Pflichtfelder werden gekennzeichnet. Überlappende oder belegte Zeitfenster führen zu einer verständlichen Konfliktmeldung.

### 3. Reservierungsbestätigung

- **Zweck:** Den erfolgreichen Abschluss sichtbar bestätigen.
- **Domainobjekte:** Reservierung, Raum.
- **Aktionen:** Reservierung öffnen, neue Suche starten.
- **Informationen:** Raum, Datum, Uhrzeit, Gruppe, Status.
- **Navigation:** Übergang zu „Meine Reservierungen“.

### 4. Meine Reservierungen

- **Zweck:** Aktuelle Reservierungen verwalten.
- **Domainobjekte:** Reservierung.
- **Aktionen:** Reservierung öffnen oder absagen.
- **Informationen:** Raum, Datum, Uhrzeit, Status.
- **Rückmeldungen:** Absage wird bestätigt und der Raumstatus wird wieder verfügbar.

## Nächster freigegebener Schritt

Nach Freigabe des Screen-Konzepts wird in einem eigenen `prototype/`-Ordner ein HTML/CSS/JavaScript-Prototyp umgesetzt. GitHub Pages bleibt ausdrücklich ausgenommen, bis eine separate Freigabe erfolgt.

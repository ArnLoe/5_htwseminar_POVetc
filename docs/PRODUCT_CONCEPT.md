# Raumreservierung für Studierende

## POV

Studierende brauchen Reservierungsmöglichkeiten, um gemeinsam und in Ruhe an Projekten in leeren Räumen arbeiten zu können.

## Annahmen

- „Leere Räume“ sind buchbare Projekt- oder Arbeitsräume auf dem Campus.
- Studierende können sich als Nutzergruppe oder mit ihrem Namen identifizieren.
- Das gewünschte Ergebnis ist die gemeinsame, ruhige Reservierung eines passenden Raums.
- Reservierungen können bis zum geplanten Ende angezeigt und vor Beginn abgesagt werden.
- Der Klickdummy nutzt veröffentlichte HTW-Raumangaben. Verfügbarkeit und Reservierungen sind ausschließlich simuliert und keine echte Buchung.
- Öffentliche HTW-Seiten nennen nicht für alle Räume Ausstattung und Kapazität. Fehlende Angaben werden nicht ergänzt oder als Fakten ausgegeben.

## Fachliches Domainmodell

| Domainobjekt | Definition | Attribute | Zustände | Fachliche Aktionen | Beziehungen |
|---|---|---|---|---|---|
| Raum | Arbeits-, Lern- oder Veranstaltungsraum an einem HTW-Standort | Name, Standort, Gebäude, optionale Kapazität, veröffentlichte Ausstattung | verfügbar, reserviert | suchen, anzeigen | besitzt Zeitfenster |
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

## Raumkatalog und Filter

Der Prototyp enthält eine Auswahl öffentlich beschriebener HTW-Räume und den IDiA Co-Working Space. Ergänzend gibt es fiktive, deutlich als „Demo“ markierte Räume im Campus Wilhelminenhof, damit sich die Filter und Gebäudestruktur ausprobieren lassen. Filterbar sind beide HTW-Standorte, die zu den Treffern passenden Gebäude sowie Computerraum, Lernraum, Beamer, Whiteboard und Audimax. Mehrere Eigenschaften werden gemeinsam angewendet.

Das visuelle Branding verwendet das offizielle HTW-Logo aus der lokalen Icon-Schriftdatei `prototype/assets/htwicons.woff` und die HTW-Markenfarbe Grün (`#76b900`); die dunklere Variante (`#5e8c00`) wird für Kontrastzustände genutzt.

Öffentlich belegte Beispiele:

- **Campus Wilhelminenhof:** IDiA Co-Working Space (Haus C), Hörsäle G 001 und G 002, Veranstaltungsräume G 007, G 008 und H 001.
- **Campus Treskowallee:** Große Aula A 238 und Audimax im Gebäude D.

Die fiktiven Räume in Wilhelminenhof beginnen bei **A001, B001, C001, D001, E001 und F001**; zusätzlich veranschaulicht **C123** das Schema „Gebäude C, Etage 1, Raum 23“. Gebäude G und H enthalten bereits die öffentlich belegten Räume G 001 und H 001. Demo-Räume, Eigenschaften und Kapazitäten sind erfunden und keine offiziellen HTW-Angaben. Der Computerraum-Filter findet daher Demo-Einträge, aber keine öffentlich verifizierten Computerraumdaten. Die Kapazitäten und Ausstattungsangaben der offiziellen Veranstaltungsräume stammen aus den jeweiligen HTW-Seiten. Beim IDiA Co-Working Space ist keine Raumkapazität angegeben.

Quellen:

- [Campus Wilhelminenhof: Standort, Lageplan und Gebäude](https://www.htw-berlin.de/campus/campus-wilhelminenhof)
- [Campus Treskowallee: Standort und Lageplan](https://www.htw-berlin.de/campus/campus-treskowallee)
- [Veranstaltungsräume Wilhelminenhof](https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-wilhelminenhof)
- [Veranstaltungsräume Treskowallee](https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-treskowallee)
- [IDiA Co-Working Space: Lage und Nutzung](https://entrepreneurship.htw-berlin.de/stipendien-unterstuetzung/idia-spaces-1/co-working-space)

## Nächster freigegebener Schritt

GitHub Pages bleibt ausdrücklich ausgenommen, bis eine separate Freigabe erfolgt.

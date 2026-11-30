const locations = [
  {
    id: "wilhelminenhof",
    name: "Campus Wilhelminenhof",
    address: "Wilhelminenhofstraße 75A, 12459 Berlin"
  },
  {
    id: "treskowallee",
    name: "Campus Treskowallee",
    address: "Treskowallee 8, 10318 Berlin"
  }
];

const features = [
  { id: "computerraum", label: "Computerraum" },
  { id: "lernraum", label: "Lernraum" },
  { id: "beamer", label: "Beamer" },
  { id: "whiteboard", label: "Whiteboard" },
  { id: "audimax", label: "Audimax" }
];

const rooms = [
  {
    id: "idia-coworking",
    name: "IDiA Co-Working Space",
    room: "Foyer Haus C",
    location: "wilhelminenhof",
    building: "C",
    category: "Lernraum",
    capacity: null,
    features: ["lernraum"],
    description: "Abgeschlossener Arbeitsbereich mit Besprechungsnischen und Arbeitstisch. Für die exklusive Nutzung mit einem HTW-Projekt buchbar.",
    source: "https://entrepreneurship.htw-berlin.de/stipendien-unterstuetzung/idia-spaces-1/co-working-space"
  },
  {
    id: "idia-open-space",
    name: "IDiA Open Space · Sitztreppe",
    room: "Foyer Haus C",
    location: "wilhelminenhof",
    building: "C",
    category: "Lernraum",
    capacity: 50,
    features: ["lernraum", "beamer"],
    description: "Offener Arbeits- und Begegnungsbereich. Die Sitztreppe bietet Platz für bis zu 50 Personen; eine Projektionsfläche ist vorhanden.",
    source: "https://campus-stories.htw-berlin.de/jahr/2025/schoener-zusammenarbeiten-im-neuen-idia-co-working-space",
    availabilityNote: "Keine Reservierung: offene Nutzung"
  },
  {
    id: "wh-a001",
    name: "Lernraum A001",
    room: "A001",
    location: "wilhelminenhof",
    building: "A",
    category: "Lernraum",
    capacity: 8,
    features: ["lernraum", "whiteboard"],
    description: "Fiktiver, ruhiger Gruppenarbeitsraum mit Whiteboard und acht Arbeitsplätzen.",
    source: null,
    isDemo: true
  },
  {
    id: "wh-b001",
    name: "Projektarbeitsraum B001",
    room: "B001",
    location: "wilhelminenhof",
    building: "B",
    category: "Projektarbeitsraum",
    capacity: 6,
    features: ["lernraum", "beamer", "whiteboard"],
    description: "Fiktiver Projektraum mit Beamer, Whiteboard und Platz für sechs Personen.",
    source: null,
    isDemo: true
  },
  {
    id: "wh-c001",
    name: "Lernraum C001",
    room: "C001",
    location: "wilhelminenhof",
    building: "C",
    category: "Lernraum",
    capacity: 4,
    features: ["lernraum", "whiteboard"],
    description: "Fiktiver kleiner Lernraum mit Whiteboard für Gruppenarbeit.",
    source: null,
    isDemo: true
  },
  {
    id: "wh-c123",
    name: "Computerraum C123",
    room: "C123",
    location: "wilhelminenhof",
    building: "C",
    category: "Computerraum",
    capacity: 24,
    features: ["computerraum", "beamer"],
    description: "Fiktiver Computerraum im 1. Obergeschoss, Raum 23, mit 24 Arbeitsplätzen und Beamer.",
    source: null,
    isDemo: true
  },
  {
    id: "wh-d001",
    name: "Lernraum D001",
    room: "D001",
    location: "wilhelminenhof",
    building: "D",
    category: "Lernraum",
    capacity: 4,
    features: ["lernraum", "whiteboard"],
    description: "Fiktiver ruhiger Lernraum mit Whiteboard und vier Plätzen.",
    source: null,
    isDemo: true
  },
  {
    id: "wh-e001",
    name: "Computerraum E001",
    room: "E001",
    location: "wilhelminenhof",
    building: "E",
    category: "Computerraum",
    capacity: 20,
    features: ["computerraum"],
    description: "Fiktiver Computerraum mit 20 Arbeitsplätzen.",
    source: null,
    isDemo: true
  },
  {
    id: "wh-f001",
    name: "Projektstudio F001",
    room: "F001",
    location: "wilhelminenhof",
    building: "F",
    category: "Projektarbeitsraum",
    capacity: 10,
    features: ["lernraum", "beamer", "whiteboard"],
    description: "Fiktiver Projektraum mit Beamer und Whiteboard für bis zu zehn Personen.",
    source: null,
    isDemo: true
  },
  {
    id: "wh-g001",
    name: "Hörsaal G 001",
    room: "G 001",
    location: "wilhelminenhof",
    building: "G",
    category: "Hörsaal",
    capacity: 171,
    features: ["beamer"],
    description: "Hörsaal mit Schreibboards, aufsteigender Bestuhlung und zwei Beamern.",
    source: "https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-wilhelminenhof"
  },
  {
    id: "wh-g002",
    name: "Hörsaal G 002",
    room: "G 002",
    location: "wilhelminenhof",
    building: "G",
    category: "Hörsaal",
    capacity: 126,
    features: ["beamer"],
    description: "Hörsaal mit Schreibboards, aufsteigender Bestuhlung und Beamer.",
    source: "https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-wilhelminenhof"
  },
  {
    id: "wh-g007",
    name: "Veranstaltungsraum G 007",
    room: "G 007",
    location: "wilhelminenhof",
    building: "G",
    category: "Veranstaltungsraum",
    capacity: 48,
    features: ["beamer"],
    description: "Seminarbestuhlung für bis zu 48 Personen; mit Raum G 008 kombinierbar.",
    source: "https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-wilhelminenhof"
  },
  {
    id: "wh-g008",
    name: "Veranstaltungsraum G 008",
    room: "G 008",
    location: "wilhelminenhof",
    building: "G",
    category: "Veranstaltungsraum",
    capacity: 40,
    features: ["beamer"],
    description: "Seminarbestuhlung für bis zu 40 Personen; mit Raum G 007 kombinierbar.",
    source: "https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-wilhelminenhof"
  },
  {
    id: "wh-h001",
    name: "Veranstaltungsraum H 001",
    room: "H 001",
    location: "wilhelminenhof",
    building: "H",
    category: "Veranstaltungsraum",
    capacity: 66,
    features: ["beamer"],
    description: "Seminarbestuhlung für bis zu 66 Personen; mit Medientechnik für hybride Übertragungen.",
    source: "https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-wilhelminenhof"
  },
  {
    id: "ta-a238",
    name: "Große Aula",
    room: "A 238",
    location: "treskowallee",
    building: "A",
    category: "Aula",
    capacity: 162,
    features: ["beamer", "whiteboard"],
    description: "Aula mit aufsteigender Bestuhlung, zwei Beamern und zwei Whiteboards.",
    source: "https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-treskowallee"
  },
  {
    id: "ta-audimax",
    name: "Audimax",
    room: "Gebäude D",
    location: "treskowallee",
    building: "D",
    category: "Audimax",
    capacity: 200,
    features: ["beamer", "audimax"],
    description: "Historischer Festsaal mit Bühne und Großbildleinwand; Seminarbestuhlung für bis zu 200 Personen.",
    source: "https://www.htw-berlin.de/campus/veranstaltungssupport/veranstaltungsraeume-treskowallee"
  }
];

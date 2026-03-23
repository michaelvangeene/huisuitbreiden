export interface RegionData {
  slug: string;
  name: string;
  heroSubtitle: string;
  contextText: string;
  permitText: string;
  projectsLabel: string;
}

export const regions: Record<string, RegionData> = {
  amsterdam: {
    slug: 'amsterdam',
    name: 'Amsterdam',
    heroSubtitle: 'Creëer direct meer leefruimte én overwaarde zonder de stress van verhuizen in de huidige Amsterdamse huizenmarkt.',
    contextText: 'De vierkante meterprijzen in Amsterdam rijzen de pan uit. Verhuizen naar een groter huis binnen de ring of net daarbuiten is vaak een onmogelijke opgave. Door uw huidige woning uit te bouwen, voegt u direct de kostbaarste vierkante meters toe, terwijl u lekker in uw eigen vertrouwde Amsterdamse buurt kunt blijven wonen.',
    permitText: 'Regelgeving rondom bouwprojecten verschilt sterk per stadsdeel in Amsterdam. Wij zijn goed bekend met de Amsterdamse welstandscommissie, bestemmingsplannen en strenge vergunningseisen. Zelfs in Amsterdam kan een aanbouw aan de achterzijde in veel gevallen vergunningsvrij gerealiseerd worden! Wij doen de check en ontzorgen u volledig.',
    projectsLabel: 'Luxe Amsterdamse aanbouwen'
  },
  amstelveen: {
    slug: 'amstelveen',
    name: 'Amstelveen',
    heroSubtitle: 'Transformeer uw eengezinswoning of 2-onder-1-kap met een prachtige, lichte aanbouw in Amstelveen.',
    contextText: 'De rustgevende en groene omgeving van Amstelveen is perfect voor gezinnen. Veel karakteristieke eengezinswoningen en riante 2-onder-1-kap huizen uit de jaren 70 en 80 missen echter de moderne open structuur. Met een luxe (glazen) achteruitbouw creëren we in een handomdraai die ultieme woonkeuken met schitterend uitzicht op uw tuin.',
    permitText: 'De gemeente Amstelveen hanteert haar eigen verordeningen ten opzichte van omliggende steden. Wij zijn reeds zeer bekend met de lokale welstandscommissie en de bestemmingsplannen van Amstelveen. Wij onderzoeken direct de mogelijkheden voor een (vergunningsvrije) aanbouw en nemen indien nodig het complete complexe vergunningstraject voor u uit handen.',
    projectsLabel: 'Gerealiseerd in Amstelveen'
  },
  utrecht: {
    slug: 'utrecht',
    name: 'Utrecht',
    heroSubtitle: 'Meer leefruimte voor uw gezin in Utrecht en omstreken. Wij bouwen razendsnel, vakkundig en met eerlijke, transparante kosten.',
    contextText: 'Utrecht is onverminderd populair. Voor groeiende gezinnen die dolgraag in hun geliefde wijk (of net aan de rand zoals Leidsche Rijn of Vleuten) willen blijven wonen, is een ruime uitbouw of licht overgoten dakopbouw veruit de meest logische stap. Geniet van aanzienlijk meer leefruimte zónder dat u afscheid hoeft te nemen van de ideale ligging.',
    permitText: 'Bouwen in de gemeente Utrecht of binnenstedelijk gebied vereist specifieke kennis van de lokale, historische bouwregels. Wij kennen de directe weg binnen de Utrechtse gemeente en nemen de gehele vergunningsaanvraag voor u uit handen. Soms is een zeer riante en open uitbouw aan de achterzijde zelfs compleet vergunningsvrij mogelijk!',
    projectsLabel: 'Uitbouwen regio Utrecht'
  }
};

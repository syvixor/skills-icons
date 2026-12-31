<p align="center">
  <img src="https://builder.syvixor.com/apple-touch-icon.png" width="90" height="90" alt="Skills Icons" />
</p>
<h1 align="center">Skills Icons</h1>
<p align="center">
  <a href="https://www.npmjs.com/package/@syvixor/skills-icons" target="_blank">
    <img src="https://img.shields.io/npm/v/%40syvixor%2Fskills-icons?style=flat-square&label=VERSION&color=%2334A2EB" alt="NPM Version" />
  </a>
  <a href="https://github.com/syvixor/skills-icons" target="_blank">
    <img src="https://img.shields.io/github/stars/syvixor/skills-icons?style=flat-square&label=STARS&color=%23EBAE34" alt="Github Stars" />
  </a>
  <a href="https://github.com/syvixor/skills-icons/issues" target="_blank">
    <img src="https://img.shields.io/github/issues/syvixor/skills-icons?style=flat-square&label=ISSUES&color=%23F25633" alt="Github Stars" />
  </a>
</p>

<p align="center">
Laat je tech stack zien met schone, aanpasbare iconen. Geef gewoon de technologieën op die je gebruikt, gescheiden door komma's.
</p>

> [!IMPORTANT]
> We zouden het erg waarderen als je overweegt onze repository een ster te geven! Het helpt ons zichtbaarheid te krijgen en het project te ondersteunen.

### Beschikbare talen 🌐

- 🇬🇧 [English (Engels)](../../README.md)
- 🇨🇳 [中文 (Chinees)](../zh/README.md)
- 🇪🇸 [Español (Spaans)](../es/README.md)
- 🇪🇸 [Català (Catalaans)](../ca/README.md)
- 🇮🇹 [Italiano (Italiaans)](../it/README.md)
- 🇷🇺 [Русский (Russisch)](../ru/README.md)
- 🇺🇦 [Українська (Ukrainian)](../uk/README.md)
- 🇹🇷 [Türkçe (Turks)](../tr/README.md)
- 🇵🇹 [Português (Portugees)](../pt/README.md)
- 🇩🇪 [Deutsch (Duits)](../de/README.md)
- 🇰🇷 [한국어 (Koreaans)](../ko/README.md)
- 🇯🇵 [日本語 (Japans)](../ja/README.md)
- 🇮🇳 [हिन्दी (Hindi)](../hin/README.md)
- 🇮🇳 [മലയാളം (Malayalam)](../ml/README.md)
- 🇮🇳 [ಕನ್ನಡ (Kannada)](../kn/README.md)
- 🇬🇷 [Ελληνικά (Grieks)](../el/README.md)
- 🇧🇷 [Português Brasileiro (Braziliaans Portugees)](../pt-BR/README.md)
- 🇲🇾 [Bahasa Melayu (Maleis)](../ms/README.md)
- 🇧🇩 [বাংলা (Bengaals)](../bn/README.md)
- 🇮🇩 [Bahasa Indonesia (Indonesisch)](../id/README.md)
- 🇳🇱 Nederlands (Dutch) ⬅

#### Hoofd-URL's 🔗

- https://skills.syvixor.com
- https://skills-icons.vercel.app

##### Voorbeeld ❔

```markdown
[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)
```

##### Voorvertoning 🌄

[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)

### Configuratieopties 🛠️

| Parameter | Beschrijving                                        | Verplicht | Standaard |
| --------- | --------------------------------------------------- | --------- | --------- |
| `i`       | Door komma's gescheiden lijst van icoonnamen        | Ja        | /         |
| `perline` | Aantal iconen per regel                             | Nee       | 15        |
| `radius`  | Hoekradius van icoon(en) (waarde tussen 25 en 85)   | Nee       | 40        |

### Donker en licht thema 🌗

`Skills Icons` ondersteunt nu automatische themadetectie — iconen passen zich naadloos aan het donkere 🌙 of lichte ☀️ thema van je systeem aan zonder parameters of handmatige instelling.

Dit gedrag wordt mogelijk gemaakt door de ingebouwde `CSS`-mediaquery `prefers-color-scheme`, die de huidige themavoorkeur van de gebruiker detecteert en de SVG-kleuren dienovereenkomstig aanpast.

### Beschikbare iconen 🎨

Bekijk alle beschikbare iconen via de [URL Builder](https://builder.syvixor.com). Hiermee kun je iconen eenvoudig bladeren, zoeken en aanpassen.

### Bijdragen 🎖️

We verwelkomen bijdragen van iedereen! Als je wilt helpen, volg dan de gedetailleerde richtlijnen in ons [CONTRIBUTING.md](./CONTRIBUTING.md)-bestand.

#### Manieren om bij te dragen

- Nieuwe iconen toevoegen: Dien PR's in om onze icooncollectie uit te breiden.
- Bugfixes: Help ons problemen te identificeren en op te lossen.
- Documentatie: Help de documentatie te verbeteren.

#### Ontwikkelomgeving instellen

```bash
# Kloon de repository
git clone https://github.com/syvixor/skills-icons.git

# Installeer afhankelijkheden
yarn install

# Start ontwikkelserver
yarn dev

# Tests uitvoeren
yarn test
```

Voor meer instructies over hoe je aan de slag kunt, bekijk de richtlijnen in [CONTRIBUTING.md](./CONTRIBUTING.md).

### Docker-gebruik 🐳

Deze sectie biedt instructies voor het bouwen en uitvoeren van het `Skills Icons` project met Docker. Volg de onderstaande stappen om de applicatie efficiënt te containeriseren en te beheren.

#### Vereisten

Zorg ervoor dat het volgende geïnstalleerd is voordat je begint:

- Docker (versie 18.09 of hoger)

#### De Docker-image bouwen

Volg deze stappen om de Docker-image voor `Skills Icons` te bouwen:

1. Open een terminal en navigeer naar de map.
2. Voer het volgende commando uit om de image te bouwen:

```bash
docker build -t skills-icons .
# of
sudo docker build -t skills-icons .
```

#### De Docker-container uitvoeren

Zodra de image gebouwd is, kun je deze in een container uitvoeren:

1. Voer het volgende commando uit:

```bash
docker run -p 3000:3000 skills-icons
# of
sudo docker run -p 3000:3000 skills-icons
```

Dit commando koppelt poort 3000 van je hostmachine aan poort 3000 van de container, waardoor je `Skills Icons` kunt bereiken via http://localhost:3000.

### Verzoeken tot verwijdering van iconen 🚫

We streven ernaar alle merkrichtlijnen en intellectuele eigendomsrechten te respecteren. Als je een bedrijf vertegenwoordigt waarvan een icoon in dit project is opgenomen en je wilt dat het verwijderd wordt, of als je denkt dat we een icoon hebben gebruikt op een manier die jouw merkrichtlijnen schendt, open dan een issue in deze repository met details over je verzoek. We zullen je verzoek snel beoordelen en passende actie ondernemen. We waarderen je begrip en medewerking.

### Ondersteuning 💝

Als je dit project nuttig vindt, overweeg dan:

- De repository een ster geven
- Het delen met anderen
- Bijdragen aan de ontwikkeling

### Dank aan alle bijdragers 🙏

[![Bijdragers](https://contrib.rocks/image?repo=syvixor/skills-icons)](https://github.com/syvixor/skills-icons/graphs/contributors)

### Licentie 📝

Dit project is gelicentieerd onder de [MIT-licentie](../../LICENSE)

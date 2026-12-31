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
Präsentieren Sie Ihren Tech-Stack mit anpassbaren Icons, liste einfach die Technologien, die Sie verwenden wollen getrennt durch Kommas.
</p>

> [!IMPORTANT]
> Wir würden uns sehr freuen, wenn Sie unserem Repository einen Stern geben würden! Dies hilft uns, mehr Sichtbarkeit zu erlangen und das Projekt zu unterstützen.

### Verfügbare Sprachen 🌐

- 🇬🇧 [English (Englisch)](../../README.md)
- 🇨🇳 [中文 (Chinese)](../zh/README.md)
- 🇪🇸 [Español (Spanish)](../es/README.md)
- 🇪🇸 [Català (Català)](../ca/README.md)
- 🇮🇹 [Italiano (Italian)](../it/README.md)
- 🇷🇺 [Русский (Russian)](../ru/README.md)
- 🇺🇦 [Українська (Ukrainian)](../uk/README.md)
- 🇹🇷 [Türkçe (Turkish)](../tr/README.md)
- 🇵🇹 [Português (Portuguese)](../pt/README.md)
- 🇩🇪 Deutsch (German) ⬅
- 🇰🇷 [한국어 (Korean)](../ko/README.md)
- 🇯🇵 [日本語 (Japanese)](../ja/README.md)
- 🇮🇳 [हिन्दी (Hindi)](../hin/README.md)
- 🇮🇳 [മലയാളം (Malayalam)](../ml/README.md)
- 🇮🇳 [ಕನ್ನಡ (Kannada)](../kn/README.md)
- 🇬🇷 [Ελληνικά (Greek)](../el/README.md)
- 🇧🇷 [Português Brasileiro (Brazilian Portuguese)](../pt-BR/README.md)
- 🇲🇾 [Bahasa Melayu (Malay)](../ms/README.md)
- 🇧🇩 [বাংলা (Bengali)](../bn/README.md)
- 🇮🇩 [Bahasa Indonesia (Indonesian)](../id/README.md)
- 🇳🇱 [Nederlands (Dutch)](../nl/README.md)

#### Main-URLs 🔗

- https://skills.syvixor.com
- https://skills-icons.vercel.app

##### Beispiel ❔

```markdown
[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)
```

##### Vorschau 🌄

[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)

### Konfigurationsoptionen 🛠️

| Parameter | Beschreibung                                      | Erforderlich | Standard |
| --------- | ------------------------------------------------- | ------------ | -------- |
| `i`       | Komma-getrennte Liste von Icon-Namen              | Ja           | /        |
| `perline` | Anzahl der Icons pro Zeile                        | Nein         | 15       |
| `radius`  | Eckenradius der Icons (Wert zwischen 25 und 85)   | Nein         | 40       |

### Dunkel- & Hellmodus 🌗

`Skills Icons` unterstützt jetzt die automatische Erkennung des Themes — Icons passen sich nahtlos an den dunklen 🌙 oder hellen ☀️ Modus deines Systems an, ohne Parameter oder manuelle Einrichtung.

Dieses Verhalten wird durch die `CSS`-Media-Query `prefers-color-scheme` ermöglicht, die die aktuelle Theme-Präferenz des Benutzers erkennt und die SVG-Farben entsprechend anpasst.

### Verfügbare Icons 🎨

Um alle verfügbaren Icons anzuzeigen, besuchen Sie bitte den [URL Builder](https://builder.syvixor.com). Hier können Sie Icons suchen und anpassen.

### Mitwirkung 🎖️

Wir begrüßen Unterstützung von allen! Falls Sie bei der Weiterentwicklung helfen möchten, lesen Sie bitte die detaillierten Richtlinien unter [CONTRIBUTING.md](./CONTRIBUTING.md).

#### Möglichkeiten zur Mitwirkung

- Neue Icons hinzufügen: Erstellen von Pull Requests um unsere Icon-Sammlung zu erweitern.
- Fehlerbehebung: Unterstütze uns beim Identifizieren und Beheben von Fehler.
- Dokumentation: Helfen Sie uns dabei, die Dokumentation zu verbessern

#### Entwicklungsumgebung einrichten

```bash
# Repository klonen
git clone https://github.com/syvixor/skills-icons.git

# Abhängigkeiten installieren
yarn install

# Entwicklungsserver starten
yarn dev

# Tests ausführen
yarn test
```

Für weitere Anweisungen um zu starten, lesen Sie bitte die Richtlinien in der [CONTRIBUTING.md](./CONTRIBUTING.md).

### Docker-Verwendung 🐳

Dieser Abschnitt enthält Instruktionen zum Erstellen und Ausführen des `Skills Icons` Projekts mit Docker. Befolgen Sie die folgenden Schritte, um die Anwendung zu containerisieren und zu verwalten.

#### Voraussetzungen

Stellen Sie sicher, dass Sie folgende Software installiert haben:
- Docker (Version 18.09 oder höher)

#### Docker Image erstellen

Um das Docker Image für `Skills Icons` zu erstellen:
1. Öffnen Sie ein Terminal und navigieren Sie zum Projektverzeichnis
2. Führen Sie folgenden Befehl aus:
```bash
docker build -t skills-icons .
# oder
sudo docker build -t skills-icons .
```

#### Docker Container ausführen

Sobald das Image erstellt wurde, können Sie es in einem Container ausführen:
1. Führen Sie folgenden Befehl aus:
```bash
docker run -p 3000:3000 skills-icons
# oder
sudo docker run -p 3000:3000 skills-icons
```

Durch diesen Befehl wird der Container gestartet und über Port 3000 zur verfügung gestellt, wodurch die `Skills Icons` Anwendung über http://localhost:3000 in Ihrem Browser erreichbar wird.

### Anfrage zur Entfernung von Icons 🚫

Wir bemühen uns, alle Markenrichtlinien und Urheberrechte zu respektieren. Falls Sie ein Unternehmen vertreten, dessen Icon in diesem Projekt enthalten ist und Sie eine Entfernung wünschen, oder falls Sie der Ansicht sind, dass wir ein Icon in einer Weise verwendet haben, die gegen Ihre Markenrichtlinien verstößt, erstellen Sie bitte ein Issue in diesem Repository und schildern Sie Ihr Anliegen. Wir werden Ihre Anfrage umgehend prüfen und entsprechende Maßnahmen ergreifen. Vielen Dank für Ihr Verständnis und Ihre Kooperation.

### Unterstützung 💝

Falls Sie dieses Projekt hilfreich finden, würden wir uns sehr freuen, wenn Sie:

- Dem Repository einen Stern zu geben
- Es mit anderen zu teilen
- Zur Entwicklung beizutragen

### Dank an alle Mitwirkenden 🙏

[![Contributors](https://contrib.rocks/image?repo=syvixor/skills-icons)](https://github.com/syvixor/skills-icons/graphs/contributors)

### Lizenz 📝

Dieses Projekt ist unter der [MIT License](../../LICENSE) lizenziert

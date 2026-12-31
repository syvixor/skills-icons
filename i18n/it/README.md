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
Mostra il tuo stack tecnico con icone pulite e personalizzabili: ti basta elencare le tecnologie che usi, separate da virgole.
</p>

> [!IMPORTANT]
> Ci farebbe molto piacere se volessi mettere una stella al nostro repository! Ci aiuta a ottenere visibilità e a sostenere il progetto.

### Lingue disponibili 🌐

- 🇬🇧 [English](../../README.md)
- 🇨🇳 [中文 (Chinese)](../zh/README.md)
- 🇪🇸 [Español (Spanish)](../es/README.md)
- 🇪🇸 [Català (Català)](../ca/README.md)
- 🇮🇹 Italiano (Italian) ⬅
- 🇷🇺 [Русский (Russian)](../ru/README.md)
- 🇺🇦 [Українська (Ukrainian)](../uk/README.md)
- 🇹🇷 [Türkçe (Turkish)](../tr/README.md)
- 🇵🇹 [Português (Portuguese)](../pt/README.md)
- 🇩🇪 [Deutsch (German)](../de/README.md)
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

#### URL principali 🔗

- https://skills.syvixor.com
- https://skills-icons.vercel.app

##### Esempio ❔

```markdown
[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)
```

##### Anteprima 🌄

[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)

### Opzioni di configurazione 🛠️

| Parametro | Descrizione                                   | Obbligatorio | Predefinito |
| --------- | --------------------------------------------- | ------------ | ----------- |
| `i`       | Elenco di nomi di icone separati da virgole   | Sì           | /           |
| `perline` | Numero di icone per riga                      | No           | 15          |
| `radius`  | Raggio degli angoli delle icone (tra 25 e 85) | No           | 40          |

### Modalità Chiaro e Scuro 🌗

`Skills Icons` ora supporta il rilevamento automatico del tema: le icone si adattano senza soluzione di continuità alla modalità scura 🌙 o chiara ☀️ del tuo sistema, senza parametri né configurazione manuale.

Questo comportamento è reso possibile dalla media query integrata di `CSS` `prefers-color-scheme`, che rileva la preferenza del tema corrente dell'utente e regola di conseguenza i colori SVG.

### Icone disponibili 🎨

Per vedere tutte le icone disponibili, consulta lo [URL Builder](https://builder.syvixor.com). Ti permette di sfogliare, cercare e personalizzare facilmente le icone.

### Contribuire 🎖️

Accogliamo contributi da chiunque! Se vuoi dare una mano, segui le linee guida dettagliate nel file [CONTRIBUTING.md](./CONTRIBUTING.md).

#### Modi per contribuire

- Aggiungere nuove icone: invia PR per ampliare la nostra raccolta di icone.
- Correzione bug: aiutaci a trovare e risolvere problemi.
- Documentazione: aiuta a migliorare la documentazione.

#### Configurazione di sviluppo

```bash
# Clona il repository
git clone https://github.com/syvixor/skills-icons.git

# Installa le dipendenze
yarn install

# Run il server di sviluppo
yarn dev

# Esegui i test
yarn test
```

Per altre istruzioni su come iniziare, consulta le linee guida in [CONTRIBUTING.md](./CONTRIBUTING.md).

### Uso di Docker 🐳

Questa sezione fornisce istruzioni per creare e avviare il progetto `Skills Icons` usando Docker. Segui i passaggi qui sotto per eseguire e gestire l'applicazione in container in modo efficiente.

#### Prerequisiti

Prima di iniziare, assicurati di avere installato:

- Docker (versione 18.09 o superiore)

#### Creare l'immagine Docker

Per creare l'immagine Docker per `Skills Icons`, segui questi passaggi:

1. Apri un terminale e naviga nella directory.
2. Esegui il seguente comando per creare l'immagine:

```bash
docker build -t skills-icons .
# or
sudo docker build -t skills-icons .
```

#### Eseguire il container Docker

Una volta creata l'immagine, puoi eseguirla in un container:

1. Esegui il seguente comando:

```bash
docker run -p 3000:3000 skills-icons
# or
sudo docker run -p 3000:3000 skills-icons
```

Questo comando mappa la porta 3000 della tua macchina host alla porta 3000 del container, permettendoti di accedere a `Skills Icons` su http://localhost:3000.

### Richieste di rimozione icone 🚫

Ci impegniamo a rispettare tutte le linee guida di branding e la proprietà intellettuale. Se rappresenti un'azienda la cui icona è inclusa in questo progetto e desideri che venga rimossa, o se ritieni che abbiamo usato un'icona in modo non conforme alle tue linee guida di branding, apri una issue in questo repository descrivendo la tua richiesta. La esamineremo rapidamente e prenderemo le misure appropriate. Grazie per la comprensione e la collaborazione.

### Supporto 💝

Se trovi utile questo progetto, valuta di:

- Mettere una stella al repository
- Condividerlo con altri
- Contribuire al suo sviluppo

### Grazie a tutti i contributor 🙏

[![Contributors](https://contrib.rocks/image?repo=syvixor/skills-icons)](https://github.com/syvixor/skills-icons/graphs/contributors)

### Licenza 📝

Questo progetto è rilasciato sotto [MIT License](../../LICENSE)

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
Muestra tu 'tech stack' con íconos modernos y personalizables; solo enumera las tecnologías que usas, separadas por comas.
</p>

> [!IMPORTANT]
> Si te gusta el proyecto, ¡considera darle una estrella ⭐! Eso nos ayuda a ganar visibilidad y seguir mejorándolo.

### Idiomas Disponibles 🌐

- 🇬🇧 [English](../../README.md)
- 🇨🇳 [中文 (Chinese)](../zh/README.md)
- 🇪🇸 Español (Spanish) ⬅
- 🇪🇸 [Català (Català)](../ca/README.md)
- 🇮🇹 [Italiano (Italian)](../it/README.md)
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

#### URLs Principales 🔗

- https://skills.syvixor.com
- https://skills-icons.vercel.app

##### Ejemplo ❔

```markdown
[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)
```

##### Vista previa 🌄

[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)

### Opciones de Configuración 🛠️

| Parámetro | Descripción                                                  | Requerido | Default |
| --------- | ------------------------------------------------------------ | --------- | ------- |
| `i`       | Nombres de los iconos separados por comas                    | Sí        | /       |
| `perline` | Número de iconos por línea                                   | No        | 15      |
| `radius`  | Redondeo de las esquinas de los iconos (valor entre 25 y 85) | No        | 40      |

### Modo Oscuro y Claro 🌗

`Skills Icons` ahora admite la detección automática de tema: los íconos se adaptarán sin problemas al modo oscuro 🌙 o claro ☀️ de tu sistema sin parámetros ni configuración manual.

Este comportamiento funciona gracias a la consulta de medios integrada de `CSS` `prefers-color-scheme`, que detecta la preferencia de tema actual del usuario y ajusta los colores SVG en consecuencia.

### Íconos Disponibles 🎨

Para ver todos los íconos disponibles, dale un vistazo a [URL Builder](https://builder.syvixor.com). Ahí podrás explorar, buscar y editar íconos muy fácilmente.

### Contribuciones 🎖️

¡Estamos abiertos a cualquier contribución! Si te gustaría ayudar, por favor seguí los pasos de nuestra guía [CONTRIBUTING.md](./CONTRIBUTING.md).

#### Formas de Contribuir

- Agregar nuevos Íconos: Envía tu PRs para expandir nuestra coleccion de íconos.
- Corregir Bugs: Ayúdanos a identificar y solucionar errores.
- Documentación: Ayúdanos a mejorar la documentación.

#### Setup de Desarrollo

```bash
# Clone the repository
git clone https://github.com/syvixor/skills-icons.git

# Install dependencies
yarn install

# Run development server
yarn dev

# Run tests
yarn test
```

Para más instrucciones sobre cómo empezar, revisa las pautas en el archivo [CONTRIBUTING.md](./CONTRIBUTING.md).

### Uso de Docker 🐳

Esta Sección te proporcionará instrucciones de cómo compilar y ejecutar el proyecto `Skills Icons` usando Docker. Seguí los pasos a continuación para crear los contenedores y administrar tu aplicación correctamente.

#### Requisitos Previos

Antes de comenzar, asegúrate de tener lo siguiente instalado:

- Docker (version 18.09 or higher)

#### Creando la Imagen de Docker

Para crear la 'Docker image' para `Skills Icons`, seguí los siguientes pasos:

1. Abrí la terminal y navega hacia el directorio del proyecto .
2. Ejecuta el siguiente comando para crear la imagen:

```bash
docker build -t skills-icons .
# or
sudo docker build -t skills-icons .
```

#### Ejecutando el Docker Container

Una vez que la imagen se creó, puedes ejecutarla en un contenedor

1. Ejecuta el siguiente comando:

```bash
docker run -p 3000:3000 skills-icons
# or
sudo docker run -p 3000:3000 skills-icons
```

Este comando asigna el puerto 3000 de tu host local al puerto 3000 del contenedor, permitiendo acceder a `Skills Icons` en http://localhost:3000.

### Solicitudes de Eliminación de Íconos 🚫

Nos esforzamos por respetar todas las pautas de marca y la propiedad intelectual. Si representas a una empresa cuyo ícono está incluido en este proyecto y deseas que se elimine, o si crees que hemos usado un ícono de una manera que viola tus pautas de marca, por favor abre un issue en este repositorio detallando tu solicitud. Revisaremos tu petición de manera rápida y tomaremos las medidas adecuadas. Agradecemos tu comprensión y cooperación.

### Apoyo 💝

Si encuentras este proyecto útil, considera:

- Darle una estrella al repositorio
- Compartirlo con otros
- Contribuir a su desarrollo

### Gracias a todos los colaboradores 🙏

[![Contributors](https://contrib.rocks/image?repo=syvixor/skills-icons)](https://github.com/syvixor/skills-icons/graphs/contributors)

### Licencia 📝

Este proyecto está bajo la [MIT License](../../LICENSE)

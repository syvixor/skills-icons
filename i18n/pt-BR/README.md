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
Apresente a sua stack tecnológica com ícones simples e personalizáveis, basta listar as tecnologias que utiliza, separadas por vírgulas.
</p>

> [!IMPORTANT]
> Agradeceríamos muito se considerasse dar uma estrela ⭐ ao nosso repositório! Isso nos ajuda a ganhar visibilidade e apoio ao projeto.

### Idiomas Disponíveis 🌐

- 🇬🇧 [English](../../README.md)
- 🇨🇳 [中文 (Chinese)](../zh/README.md)
- 🇪🇸 [Español (Spanish)](../es/README.md)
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
- 🇧🇷 Português Brasileiro (Brazilian Portuguese) ⬅
- 🇲🇾 [Bahasa Melayu (Malay)](../ms/README.md)
- 🇧🇩 [বাংলা (Bengali)](../bn/README.md)
- 🇮🇩 [Bahasa Indonesia (Indonesian)](../id/README.md)
- 🇳🇱 [Nederlands (Dutch)](../nl/README.md)

#### Principais Links 🔗

- https://skills.syvixor.com
- https://skills-icons.vercel.app

##### Exemplo ❔

```markdown
[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)
```

##### Pré-visualização 🌄

[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)

### Opções de Configuração 🛠️

| Parâmetro | Descrição                                        | Obrigatório | Padrão |
| --------- | ------------------------------------------------ | ----------- | ------ |
| `i`       | Lista de nomes de ícones separados por vírgulas  | Sim         | /      |
| `perline` | Número de ícones por linha                       | Não         | 15     |
| `radius`  | Raio dos cantos dos ícones (valor entre 25 e 85) | Não         | 40     |

### Modo Escuro e Claro 🌗

O `Skills Icons` agora suporta detecção automática de tema — os ícones se adaptam perfeitamente ao modo escuro 🌙 ou claro ☀️ do seu sistema, sem parâmetros ou configuração manual.

Esse comportamento é possível graças à media query integrada do `CSS` `prefers-color-scheme`, que detecta a preferência de tema atual do usuário e ajusta as cores do SVG de acordo.

### Ícones Disponíveis 🎨

Para ver todos os ícones disponíveis, consulte o [Construtor de Links](https://builder.syvixor.com). Permite-lhe navegar, procurar e personalizar ícones facilmente.

### Contribuições 🎖️

Estamos abertos a contribuições de qualquer pessoa! Se tem interesse em ajudar, por favor siga as regras detalhadas no nosso arquivo [CONTRIBUTING.md](./CONTRIBUTING.md).

#### Formas de Contribuir

- Adicionar novos ícones: submeta PRs para expandir a nossa coleção de ícones.
- Corrigir bugs: ajude-nos a identificar e corrigir problemas.
- Documentação: ajude-nos a melhorar a documentação.

#### Configuração do Ambiente de Desenvolvimento

```bash
# Clonar o repositório
git clone https://github.com/syvixor/skills-icons.git

# Instalar as dependências
yarn install

# Iniciar o servidor de desenvolvimento
yarn dev

# Executar testes
yarn test
```

Para mais instruções sobre como começar, consulte as regras no arquivo [CONTRIBUTING.md](./CONTRIBUTING.md).

### Utilização do Docker 🐳

Esta secção fornece instruções sobre como compilar e executar o projeto `Skills Icons` utilizando Docker. Siga os passos abaixo para containerizar e gerir a aplicação de forma eficiente.

#### Pré-requisitos

Antes de começar, certifique-se de que tem o seguinte instalado:

- Docker (versão 18.09 ou superior)

#### Criação da Imagem Docker

Para criar a imagem Docker para `Skills Icons`, siga os seguintes passos:

1. Abra um terminal e navegue até o diretório.
2. Execute o seguinte comando para criar a imagem:

```bash
docker build -t skills-icons .
# ou
sudo docker build -t skills-icons .
```

#### Execução do Container Docker

Depois de criar a imagem, pode executá-la num container:

1. Execute o seguinte comando:

```bash
docker run -p 3000:3000 skills-icons
# ou
sudo docker run -p 3000:3000 skills-icons
```

Este comando mapeia a porta 3000 da sua máquina local para a porta 3000 do container, permitindo-lhe acessar a `Skills Icons` em <http://localhost:3000>.

### Pedidos de Remoção de Ícones 🚫

Empenhamo-nos em respeitar todas as diretrizes de marca e propriedade intelectual. Se você representa uma empresa cujo ícone está incluído neste projeto e gostaria que fosse removido, ou se acredita que utilizamos um ícone de forma que viola as suas diretrizes de marca, por favor abra uma issue neste repositório detalhando o seu pedido. Iremos analisar o seu pedido prontamente e tomar as medidas apropriadas. Agradecemos a sua compreensão e cooperação.

### Apoio 💝

Se achar este projeto útil, considere:

- Dar uma estrela ao repositório
- Compartilhar com outros usuários
- Contribuir para o desenvolvimento

### Obrigado a Todos os Contribuidores 🙏

[![Contributors](https://contrib.rocks/image?repo=syvixor/skills-icons)](https://github.com/syvixor/skills-icons/graphs/contributors)

### Licença 📝

Esse projeto está licenciado sob a [MIT License](../../LICENSE)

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
使用干净、可定制的图标展示您的技术堆栈，只需列出您使用的技术，用逗号分隔。
</p>

> [!IMPORTANT]
> 如果您能为我们的仓库点个星星，我们将不胜感激！这有助于提升项目可见度并获得支持。

### 可用语言 🌐

- 🇬🇧 [English](../../README.md)
- 🇨🇳 中文 (Chinese) ⬅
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
- 🇧🇷 [Português Brasileiro (Brazilian Portuguese)](../pt-BR/README.md)
- 🇲🇾 [Bahasa Melayu (Malay)](../ms/README.md)
- 🇧🇩 [বাংলা (Bengali)](../bn/README.md)
- 🇮🇩 [Bahasa Indonesia (Indonesian)](../id/README.md)
- 🇳🇱 [Nederlands (Dutch)](../nl/README.md)

#### 主链接 🔗

- https://skills.syvixor.com
- https://skills-icons.vercel.app

##### 例子 ❔

```markdown
[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)
```

##### 预览 🌄

[![Skills](https://skills.syvixor.com/api/icons?i=ts,node,expressjs,react,tailwindcss,postgresql,prisma,zustand)](https://github.com/syvixor/skills-icons)

### 配置选项 🛠️

| 参数       | 说明                        | 必填  | 默认值  |
| --------- | -------------------------- | ----- | ------ |
| `i`       | 逗号分隔的图标名称列表         | 是    | /      |
| `perline` | 每行显示的图标数量            | 否    | 15     |
| `radius`  | 图标圆角半径 (取值范围 25-85)  | 否    | 40     |

### 深色与浅色模式 🌗

`Skills Icons` 现已支持自动主题检测 — 图标将自动适应您系统的深色 🌙 或浅色 ☀️ 模式，无需任何参数或手动设置。

此功能由 `CSS` 内置媒体查询 `prefers-color-scheme` 实现，它会检测用户当前的主题偏好并相应调整 SVG 颜色。

### 可用图标 🎨

查看所有可用图标，请访问 [图标生成器](https://builder.syvixor.com)。您可轻松浏览、搜索和自定义图标。

### 参与贡献 🎖️

欢迎任何人参与贡献！请遵循 [贡献指南](./CONTRIBUTING.md) 中的详细说明。

#### 贡献方式

- 添加新图标：提交 PR 扩展图标库
- 修复问题：协助识别并修复缺陷
- 改进文档：优化项目文档

#### 开发环境配置

```bash
# 克隆仓库
git clone https://github.com/syvixor/skills-icons.git

# 安装依赖
yarn install

# 启动开发服务器
yarn dev

# 运行测试
yarn test
```

更多指引请查看 [贡献指南](./CONTRIBUTING.md)。

### Docker 使用 🐳

以下指南介绍如何使用 Docker 构建和运行本项目：

#### 先决条件

确保已安装：

- Docker (版本 18.09 或更高)

#### 构建镜像

```bash
docker build -t skills-icons .
# 或
sudo docker build -t skills-icons .
```

#### 运行容器

```bash
docker run -p 3000:3000 skills-icons
# 或
sudo docker run -p 3000:3000 skills-icons
```

此命令将容器 3000 端口映射到本地，可通过 http://localhost:3000 访问。

### 图标移除请求 🚫

我们尊重所有品牌指南和知识产权。若您代表图标所属公司需要移除图标，或认为图标使用违反品牌规范，请在本仓库提交 issue 说明请求。我们将及时审核并处理，感谢理解与配合。

### 支持项目 💝

若本项目对您有帮助，请考虑：

- 为仓库点一个 Star
- 分享给他人
- 参与项目开发

### 感谢所有贡献者 🙏

[![Contributors](https://contrib.rocks/image?repo=syvixor/skills-icons)](https://github.com/syvixor/skills-icons/graphs/contributors)

### 许可证 📝

[MIT 许可证](../../LICENSE)

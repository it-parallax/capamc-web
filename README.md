# CAPA-MC 官网

蒙郡华人家长协会（Chinese American Parent Association of Montgomery County）官网
重构 —— **静态优先、内容/布局解耦、中英双语**。

- **框架**：Next.js 16（App Router）· React 19 · TypeScript · Tailwind CSS v4
- **包管理器**：pnpm（版本由 `package.json` 的 `packageManager` 字段固定）
- **构建方式**：全站构建期静态生成（SSG），`output: 'standalone'` 打成轻量 Node 镜像
- **部署**：Dokploy + Docker Compose

## 三层解耦

| 层 | 位置 | 换的时候只改这里 |
| --- | --- | --- |
| 内容 | `content/{en,zh}/**` | 改文字 / 条目，不碰代码 |
| 主题（look & feel） | `src/styles/theme.css` | 改一处令牌 = 全站换观感 |
| 结构 | `src/app`、`src/components` | 组件只引用令牌与类型化内容 |

---

## 一、本地开发与构建

前置：Node 24、pnpm（`npm i -g pnpm`）。

```bash
pnpm install            # 安装依赖（首次会为本机编译 sharp）
pnpm dev                # 开发服务器 → http://localhost:3000（自动跳 /en）
pnpm build              # 生产构建（含内容 Zod 校验，字段写错即失败）
```

> 注：本项目用 `output: 'standalone'`，**不要用 `pnpm start`**（`next start` 与 standalone
> 不兼容，会报警告）。要在本地预览生产版本，用 Docker（与线上一致）：

```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up --build   # http://localhost:3000
```

> 注：根目录的 `docker-compose.yml` 不发布主机端口（只有 `expose`），避免和 Dokploy
> 服务器上其他项目抢 3000 端口。`docker-compose.local.yml` 只是本地预览时叠加的端口映射，
> Dokploy 部署不会用到这个文件。

---

## 二、修改内容（非开发者也能改）

内容文件与页面 **1:1 对应**，在 GitHub 网页端直接编辑对应文件即可，push 后由 CI/CD 自动重建。

| 页面 | 英文文件 | 中文文件 |
| --- | --- | --- |
| 首页 | `content/en/home.md` | `content/zh/home.md` |
| 关于我们 | `content/en/about.md` | `content/zh/about.md` |
| 学生社团 | `content/en/clubs.yaml` | `content/zh/clubs.yaml` |
| 奖励表彰 | `content/en/awards.yaml` | `content/zh/awards.yaml` |
| 支持我们 | `content/en/give.md` | `content/zh/give.md` |
| 资源 | `content/en/resources.md` | `content/zh/resources.md` |
| 新闻/活动 | `content/en/news/<slug>.md` | `content/zh/news/<slug>.md` |

规则：

- **`.md` 文件**：上方 `---` 之间是结构化字段（YAML frontmatter），下方是正文（Markdown）。
- **`.yaml` 文件**：整份就是结构化列表（社团、奖项）。加一条 = 复制一个 `- name: ...` 块。
- **新增一条新闻**：在 `content/en/news/` 和 `content/zh/news/` 各放一个同名 `.md`（如 `2026-gala.md`），
  文件名即网址 slug，`date` 字段决定排序。
- **字段写错**：构建会**直接失败并指出具体文件和字段**（校验规则见 `src/lib/content.ts`）。
  这是有意的"内容契约"——防止坏内容上线。

### 照片

把图片放进 `public/images/`，在内容文件里引用路径（如 `/images/community.jpg`）。
- 文件存在 → 用真图并做 duotone 处理融入色板；
- 文件缺失 → 显示得体的印章色占位。
（逻辑见 `src/components/ImageFrame.tsx`。）

### 界面文字（导航、按钮、页脚）

不在页面正文里的通用文案放在 `src/i18n/dictionaries/{en,zh}.json`，两个文件字段结构需一致。

---

## 三、换肤 / 换主题（look & feel）

所有颜色 / 字体 / 圆角 / 间距 / 动效令牌集中在 **`src/styles/theme.css`**，组件只引用令牌、不写死样式值。

- **改一套配色/字体** = 只改 `theme.css`，页面与组件零改动。
- 文件里已附一个 `[data-theme="plain"]` 备选主题示例；把 `data-theme="plain"` 挂到
  `src/app/[locale]/layout.tsx` 的 `<html>` 上即可整体切换。
- 签名视觉元素（印章、双语标题）封装在 `src/components/signature/`，换主题若要换掉它们只改这一处。

---

## 四、部署（Dokploy + Docker Compose）

1. 在 Dokploy 新建 **Compose** 应用，源指向本 Git 仓库，使用根目录的 `Dockerfile` 与 `docker-compose.yml`。
2. 开启 **Git 自动部署**：push 到 `main` 后 Dokploy 自动重建镜像并滚动发布（内容改动同样触发）。
3. 容器监听 **3000** 端口；在 Dokploy 绑定域名 `capamc.org` 并签发 TLS。

CI（`.github/workflows/ci.yml`）在每次 push / PR 上跑 `pnpm build` 做校验（含内容契约），作为发布前的安全闸。

镜像构建流程（多阶段 → `output: standalone`）：`deps`（容器内装依赖、编译 sharp）→ `builder`（读 `content/` 做 SSG）→ `runner`（`node server.js`，约 40MB）。

---

## 待补 / 后续

- 官方 logo 与内容中引用的照片已放进 `public/images/`（`logo.png`、`about.png`、
  `photo-community.jpg`、`photo-advocacy.jpg`、`photo-learning.jpg`、
  `news-scholarship.jpg`、`news-pvsa.jpg`）；后续新增活动照片按同样方式放入并在内容文件里引用即可。
- `resources.md` 里各资源的目标链接（当前是占位列表，尚未填真实 URL）。
- 会员/登录首期外链到 `capamc.org/subscription-plan/`；将来需要真实账户时，可在 `src/app/api/`
  加服务端逻辑（tRPC/DB/Auth），部署形态无需改变。

# 发布流程（定制分支）

本仓库是 [xmanrui/dsh-im](https://github.com/xmanrui/dsh-im) 的定制分支，npm 包名 `@laraveladmin/dsh-im`。

## 0. 发布前自检

```sh
npm run build              # 重新生成 lib/client.js 与 lib/index.js
npm test                   # 全量测试
node scripts/verify-package.mjs
npm pack --dry-run         # 检查包内容（约 11 MB / 524 文件）
```

- `package.json` 版本按 semver 递增，`CHANGELOG.md` 有对应小节。
- 工作区干净；`lib/` 是构建产物，按本仓库惯例一并提交。

## 1. 提交并推送

```sh
git add -A && git commit -m "chore: release vX.Y.Z"
git push origin custom        # 定制开发分支
git push origin custom:main   # fork 的默认分支与发布一致
```

## 2. 发布到 npm

### 2.1 全自动（推荐，一次性配置）

推 `v*` tag 会触发 [`.github/workflows/release.yml`](../.github/workflows/release.yml)：创建/刷新 GitHub Release，并用 **npm Trusted Publishing（OIDC）** 自动 `npm publish`，无需 token、网页授权或 OTP。

一次性配置：npmjs.com → 包 `@laraveladmin/dsh-im` → **Settings → Trusted Publisher → GitHub Actions**：

| 字段 | 值 |
| --- | --- |
| Organization or user | `laraveladmin-cn` |
| Repository | `dsh-im` |
| Workflow filename | `release.yml` |
| Environment name | 留空 |

Allowed actions 勾选 `Allow npm publish`，`Set up connection` 并完成 2FA 确认。仓库 secret `NPM_TOKEN`（Automation / bypass 2FA granular token）存在时改用 token 发布作为兜底。

### 2.2 手动（兜底）

npm 账号开启了两步验证，**不要直接 `npm publish`**（需要 TTY）：

```sh
HTTPS_PROXY=http://127.0.0.1:1087 HTTP_PROXY=http://127.0.0.1:1087 \
  python3 scripts/publish-npm.py
```

- 脚本会打印 `AUTH_URL`，在浏览器里批准后继续；
- 新版本约 2–5 分钟后出现在 registry（期间只有 `0.0.0-stage` 占位版本，属正常）；
- token 过期（401/404）时先执行 `python3 scripts/npm-login.py`。

## 3. 发布后校验

```sh
HTTPS_PROXY=http://127.0.0.1:1087 npm view @laraveladmin/dsh-im version dist-tags.latest --registry=https://registry.npmjs.org
```

## 4. 插件市场目录（awesome-dsh-plugin）

条目草稿：`market/awesome-dsh-plugin-entry.yml`。提交时：

- 只新增一个文件 `data/plugins/laraveladmin-cn__dsh-im.yml` 到 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)；
- 仓库需创建满 1 天、带 `dsh-plugin` topic；
- 上游 `xmanrui/dsh-im` 已在目录中，fork 条目必须在 PR 里说明差异，否则可能被判重复。

## 5. 本地开发（link 安装）

```sh
dsh plugin --profile desktop remove @laraveladmin/dsh-im
dsh plugin --profile desktop add -w link:$PWD
```

改动 `lib/` 后重启 DSH Desktop 才会加载新的 Host 代码。

## 4.1 市场条目（本仓库具体状态）

- 条目文件：`market/awesome-dsh-plugin-entry.yml`（对应目标仓库的 `data/plugins/laraveladmin-cn__dsh-im.yml`）。
- PR 分支已推送到 fork：`laraveladmin-cn/awesome-dsh-plugin` 的 **`add/laraveladmin-cn-dsh-im`**（提交 `ee9ae99`，基于上游 `main`）。
- PR 正文草稿：`market/awesome-dsh-plugin-pr.md`。
- **提交时间门槛**：fork 仓库 `laraveladmin-cn/dsh-im` 创建于 `2026-12-09T04:03:56Z`，CI 要求仓库满 1 天 → **2026-12-10T04:03:56Z 之后**（北京时间 2026-12-10 12:03）再开 PR。
- 上游 `xmanrui/dsh-im` 已在目录中；PR 正文已说明本包是独立 npm 包并列出差异，维护者若判定重复则关闭并不再重复提交。

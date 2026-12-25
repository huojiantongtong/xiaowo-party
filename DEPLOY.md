# 小窝派对 · 纯静态部署包

这个文件夹可以直接上传到任何静态托管平台。它不依赖 Node 服务、不需要隧道、不需要构建，也不包含原来的访客同步代码和访客数据。

## 包含什么

- `index.html`
- `app.bundle.js`：当前完整版前端（主界面、照片打卡、小窝 12 件家具、饮品小游戏、手账、连续奖励都在里面）
- `src/features/*.css`、`src/styles/base.css`
- `assets/`：全部图标、家具、小游戏原料、手账贴纸和背景
- `start-static.bat`：只用于本地预览
- `DEPLOY.md`：本说明

**不要上传**工作区的 `share-runtime/` 文件夹，也不要上传 `share-runtime/data/`。那些是之前的访客云端同步服务与测试数据，这个静态版不需要它们。

## 数据怎么保存

- 所有数据都保存在访问者自己的浏览器里：
  - 记录、资源、家具、手账文字和贴纸等在 `localStorage`
  - 照片在 `IndexedDB`
- 不会上传服务器，也没有跨访客的共享数据；
- 不同的人用不同浏览器/设备打开，各自都是独立空存档，互相看不到；
- 同一个电脑的同一个浏览器打开同一个链接，会看到同一份本地存档，这一点和任何网页的本地存储一样；
- 换浏览器/换设备/清站点数据/换域名会得到新的空白存档，不能跨设备同步。

## 上传方式（任选其一）

### 方式 A：Cloudflare Pages（推荐，免费，稳定）

1. 打开 <https://dash.cloudflare.com/> 登录，进入 **Workers & Pages**。
2. 选 **Create** → **Pages** → **Upload assets**（Direct Upload / 直接上传）。
3. 上传 `cozy-nest-party-static` 文件夹；如果平台要求压缩包，上传工作区里的 `小窝派对-静态托管包-20261225.zip`（根目录就是 `index.html`）。
4. 不需要构建命令；部署完成会得到 `https://项目名.pages.dev`。

### 方式 B：Netlify Drop

1. 打开 <https://app.netlify.com/drop> 登录。
2. 把 `cozy-nest-party-static` 文件夹拖进页面（或上传同名 zip）。
3. 得到 `https://随机名.netlify.app`。

### 方式 C：GitHub Pages

1. 新建一个公开仓库。
2. 把本文件夹里的所有内容放到仓库根目录（`index.html` 要在仓库根目录）。
3. Settings → Pages → Deploy from a branch → 选择 `main` 分支和 `/ (root)`。
4. 得到 `https://用户名.github.io/仓库名/`。

国内访问不同平台的速度可能不一样；如果某个平台打不开，换另一个平台试。

## 本地先试一下

双击 `start-static.bat`，然后在浏览器打开 <http://127.0.0.1:8080/>。这个本地预览和上传到静态托管后的行为一样，都是只使用浏览器本地存储。

也可以不用批处理：在本文件夹运行 `python -m http.server 8080 --bind 127.0.0.1`。

> 静态部署后也要通过 `https://` 打开，不要双击 `index.html` 用 `file://`，因为 ES Module、IndexedDB 和模拟上传都要求 HTTP(S)。

## 上传后怎么验收

- 首页 → 五个图标入口能进入；
- 打卡上传一条照片后，出现照片和星星/券；刷新还在；
- 换一个浏览器或无痕窗口打开同一链接，应该是完全空的 0 记录存档；
- 回到原浏览器，之前的记录还在。

## 如果以后要更新内容

把新版 `app.bundle.js` 和对应的 CSS/素材更新到这个文件夹，然后重新上传/部署到同一个站点即可。当前包的前端是**编译后的 `app.bundle.js`**；工作区 `cozy-nest-party/src` 里的源码仍是之前第 1、2 批的源码预览，不是这份完整版的源码。

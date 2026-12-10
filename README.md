# letparttime

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## 元件架構

| 目錄                            | 用途                             | 例子                                 |
| ------------------------------- | -------------------------------- | ------------------------------------ |
| `src/components/layouts`        | 跨頁面的頁面骨架                 | `AppHeader`、`AppFooter`             |
| `src/components/ui`             | 不依賴旅程或使用者資料的基礎元件 | `NavLink`、`PopupModal`              |
| `src/components/global`         | 多數頁面會顯示的功能元件         | `SubscribeMe`                        |
| `src/components/features/home`  | 首頁專用區塊                     | `HomeBanner`、`HomeNews`             |
| `src/components/features/trips` | 旅程瀏覽及編輯                   | `TripBrowse`、`TripForm`、`TripCard` |
| `src/components/features/visit` | 前往總部頁面專用內容             | `NavigationMap`、`RouteAni`          |

頁面放在 `src/views`，負責資料載入、路由與儲存動作。功能元件負責可重用的畫面與互動；只有實際出現共用需求時才抽到 `ui` 或 `global`。`TripBrowse` 以 `articles` prop 接收結果，並透過 `header-actions`、`article-actions` slots 插入頁面專屬操作；`TripForm` 以 `article` prop 接收初始資料，透過 `save` event 交回編輯結果。

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

### Commit Message Convention

本專案使用 [Conventional Commits](https://www.conventionalcommits.org/)；安裝依賴後，Git 會在每次 commit 時自動檢查訊息格式。

格式：`<type>(可選 scope): <description>`

常用類型：`feat`（新功能）、`fix`（修正）、`docs`（文件）、`refactor`（重構）、`test`（測試）、`chore`（維護）。

範例：

```text
feat: 新增景點搜尋
fix(map): 修正地圖縮放問題
docs: 更新安裝說明
```

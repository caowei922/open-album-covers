# Open Album Covers（开源无版权虚拟专辑封面库）

**39 张高艺术质感、CC0 公共领域原创虚拟专辑封面——专为音乐类 App、App Store 商店截图、Demo 演示模式与 UI 原型打造。**

[English](./README.md) | 简体中文 | [在线画廊与唱片墙预览](https://caowei922.github.io/open-album-covers/) | [App Store 5.2.1 过审避坑模板](./APP_REVIEW_5_2_1.md)

[![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](./LICENSE)
[![Covers](https://img.shields.io/badge/Covers-39_张精选唱片-E5A93C.svg)](#包含内容)
[![Built by Sleeve](https://img.shields.io/badge/出品-Sleeve_专辑播放器-111114.svg)](https://apps.apple.com/app/id6774548921)

<p align="center">
  <img src="./previews/hero_wall.jpg" alt="Open Album Covers — 39 张 CC0 原创虚拟专辑封面" width="100%" />
</p>

---

## 为什么做这个项目？

只要你在做音乐播放器、Apple Music / Spotify 第三方客户端、桌面小组件、Plex / Navidrome 前端或唱片墙产品，大概率都会遇到 **Apple App Store 审核条款 5.2.1**：

> *“App 图标、截图或预览中包含了未经授权的受保护专辑封面。”*

很多独立开发者要么冒着被拒的风险放真实商业专辑封面，要么退而求其次用单调的渐变色块或一眼塑料感的 AI 商业插画，白白拉低了精心打磨的音乐 App 质感。

**Open Album Covers** 诞生于我们打磨 [**Sleeve 专辑播放器**](https://apps.apple.com/app/id6774548921) 的真实过审实践。我们以 **Blue Note 现代主义、ECM 北欧极简画框、4AD 暗房质感、Factory 静物色码、Warp 瑞士公路图形、Hipgnosis 超现实实拍、90 年代自赏胶片晕染、独立志 Risograph 孔版印、波普丝网印** 等经典厂牌设计语法为灵感，制作了 **39 张 100% 原创主体、原创虚构专辑名与虚构艺人名** 的唱片级封面：

- **CC0 1.0 公共领域协议**：个人与商业项目、App Store / Google Play 商店截图、开源演示、设计稿全部免费可用，**无需署名**；
- **零侵权风险**：不含任何真实歌手、真实乐队、唱片公司商标或受保护摄影作品；
- **专为「唱片墙 / 3D 封面流」调校的色彩与明暗节奏**：平铺在一起一眼就像真实发烧友的 Apple Music 资料库。

---

## 包含内容

| 路径 | 说明 | 体积 |
| :--- | :--- | :--- |
| `covers/1024/` | 39 张 `1024×1024` 高清 JPG 封面（适配商店截图 / iOS / macOS / Web） | ~5.2 MB |
| `covers/300/` | 39 张 `300×300` 轻量缩略图（适配 Apple Watch / 小组件 / 网页墙） | ~470 KB |
| `catalog.json` | 完整结构化元数据：虚构专辑名、虚构艺人、流派、年份、美学流派、主色调 Hex、明暗分类及每张 6 首虚构曲目 | ~18 KB |
| `swift/OpenAlbumCatalog.swift` | 零依赖 Swift `Sendable` 模型，直接拖进 SwiftUI 项目即可用于 Demo 模式 | 开箱即用 |
| `typescript/catalog.ts` | 带完整类型定义的 TypeScript 模块，适配 React / Next.js / Electron | 开箱即用 |
| `scripts/export_xcassets.py` | 一条命令把封面批量导出为 Xcode `Assets.xcassets`（`.imageset`） | Python 3 + Pillow |
| `APP_REVIEW_5_2_1.md` | 实战验证过的 App Store 5.2.1 审核备注模板与原创封面声明模板 | 直接复制使用 |

---

## 快速上手

### 1. Xcode / SwiftUI（iOS · macOS · watchOS · tvOS · visionOS）

一键生成 Xcode 资源目录：

```bash
# iOS / macOS / tvOS (1024x1024)
python3 scripts/export_xcassets.py --out /path/to/YourApp/Assets.xcassets --size 1024 --quality 82

# watchOS (300x300，全套不到 500 KB)
python3 scripts/export_xcassets.py --out /path/to/YourWatchApp/Assets.xcassets --size 300 --quality 78
```

再将 [`swift/OpenAlbumCatalog.swift`](./swift/OpenAlbumCatalog.swift) 拖入工程即可直接使用。

### 2. App Store 5.2.1 提审建议

由于这套封面刻意还原了真实黑胶/CD 厂牌排版质感，**强烈建议**在提审时把 [`APP_REVIEW_5_2_1.md`](./APP_REVIEW_5_2_1.md) 里的英文说明复制到 **App Store Connect → App 审核备注（App Review Notes）**，并附上编号缩略图对照表，避免审核员误以为是真实商业专辑而多绕一轮。

---

## 全部 39 张编号总览（`#01`–`#39`）

<p align="center">
  <img src="./previews/contact_sheet.jpg" alt="编号总览表 #01–#39" width="100%" />
</p>

前往 **[在线交互画廊 →](https://caowei922.github.io/open-album-covers/)** 实时预览唱片墙平铺效果并单张下载。

---

## 开源协议

本项目基于 **[CC0 1.0 Universal](./LICENSE)** 奉献至公共领域，可自由用于任何个人或商业用途（含付费 App 与应用商店截图），无需署名。

---

<p align="center">
  由 <a href="https://sleeve.vercel.app"><b>Sleeve 专辑播放器</b></a> 团队开源分享 — 把你的 Apple Music 资料库变成一面流动唱片墙、横屏 3D 翻阅架、杂志内页与桌面唱片时钟。<br/>
  <a href="https://apps.apple.com/app/id6774548921">在 App Store 下载 Sleeve</a> · <a href="https://sleeve.vercel.app">官方网站</a>
</p>

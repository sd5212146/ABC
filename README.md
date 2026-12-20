<div align="center">

# 单词通 · Word Master

纯前端英语单词学习应用 —— 打开即背，进度存在你自己的浏览器里。

![Vanilla JS](https://img.shields.io/badge/Vanilla%20JS-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![No Build](https://img.shields.io/badge/build-none-brightgreen?style=flat-square)
![Offline](https://img.shields.io/badge/offline-first-1E4E79?style=flat-square)
![License](https://img.shields.io/badge/license-GPL--3.0-2F6F44?style=flat-square)

</div>

---

## 词库

| 词库 | 词数 |
| --- | ---: |
| 小学 `primary` | 478 |
| 初中 `junior` | 1541 |
| 高中 `senior` | 3504 |
| 大学 `college` | 4369 |
| **合计** | **9892** |

每个词条包含：**单词 · 音标 · 词根（构词拆解）· 中文释义 · 例句**。

## 功能

- **学习**：按每日目标推进新词，支持“继续上次学习”
- **复习昨日**：按日期回看昨天学过的词
- **错词复习**：自动收集答错的词，支持错词筛选与重学
- **综合测试**：按设定题数与范围随机抽测，出分并给学习评估
- **字典 / 词库浏览**：按词库浏览全部词条，带查询历史
- **单词发音**：优先 Web Speech API（语速可调），不支持的浏览器回退在线 TTS
- **设置**：默认词库、每日学习目标、步骤冷却时间、测试题目数量、测试范围、
  自动发音 / 显示音标 / 显示词根 / 强制复习 / 随机顺序 等
- **数据本地化**：学习进度、错词、设置都存在浏览器 `localStorage`，可一键清除重来

## 快速开始

> 不想克隆仓库：直接到 [Releases](https://github.com/sd5212146/ABC/releases) 下载打包好的 zip，解压即用。

1. 双击 `word.html` 用浏览器打开（纯静态，无需服务器 / 无需构建）
2. 选词库 → 设定每日目标 → 开始学习

## 目录结构

```
word.html        单页入口（学习 / 字典 / 设置 三个标签页）
css/style.css    样式
js/app.js        全部逻辑（状态 / 学习流程 / 测试 / 字典 / 设置，当前版本 0.8.63）
words/
├── primary.js   小学词库
├── junior.js    初中词库
├── senior.js    高中词库
└── college.js   大学词库
```

## 说明

- 进度存在当前浏览器的 `localStorage`（换浏览器 / 清缓存会丢，可在设置里清除）
- 在线 TTS 回退需要能访问在线语音接口的网络环境；离线时使用系统语音（Web Speech API）

## 许可证

本项目以 **GNU General Public License v3.0（GPL-3.0）** 发布，完整条款见 [`LICENSE`](LICENSE)。

- ✅ 自由使用、修改、分发（含商用）
- ⚠️ 对外分发本程序或修改版 / 衍生作品时，**必须同样以 GPL-3.0 开源**，保留版权与许可声明，并说明改动
- ❌ 不允许闭源分发
- 按“现状”提供，不附带任何担保

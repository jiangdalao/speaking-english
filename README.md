# SpeakingPractice

一个基于 Expo + React Native + TypeScript 的英语口语练习应用。用户可以选择话题，先获得 AI 生成的准备材料，再进行两轮口语录音，系统会完成语音转写、反馈分析和总结输出，帮助用户针对同一题目反复打磨表达。

## 项目定位

这不是一个“刷题库”应用，而是一个围绕单次 speaking session 设计的口语训练流程。它更像一个极简的 AI 英语口语教练，重点在于：

- 帮用户快速进入表达状态
- 在开口前提供词汇、句型和引导问题
- 用第一轮口语生成有针对性的反馈
- 让用户基于反馈进行第二轮改进
- 在结束时给出总结、可复用表达和示范 monologue

## 当前功能

- 随机选题或手动输入题目
- AI 生成准备材料
  - 6 个相关词汇
  - 3 个句型结构
  - 3 个引导问题
- 录制第一轮 1 到 2 分钟口语
- 使用 Whisper 接口进行英文转写
- AI 生成首轮反馈
  - 原文 transcript
  - 语法纠正
  - 词汇升级建议
  - 结构建议
  - 总体点评
- 录制第二轮口语
- AI 生成训练总结
  - 最终 transcript
  - 改进点
  - 3 个 takeaway
  - 一篇示范 monologue

## 用户流程

应用当前是一个清晰的单向流程，核心阶段定义在 [`src/types/index.ts`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/types/index.ts) 和 [`src/store/useAppStore.ts`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/store/useAppStore.ts) 中：

1. `topic_selection`
2. `preparation`
3. `first_monologue`
4. `feedback`
5. `second_monologue`
6. `summary`

`App.tsx` 会根据当前 `phase` 渲染不同页面，形成一个轻量级状态驱动导航，而不是引入完整的路由库。

## 技术栈

- Expo
- React Native
- TypeScript
- Zustand
- Axios
- `expo-av` 用于录音
- `expo-file-system/legacy` 用于音频文件上传

## 代码结构

```text
.
├── App.tsx
├── index.ts
├── src
│   ├── api
│   │   └── api.ts
│   ├── components
│   │   ├── Button.tsx
│   │   ├── ErrorModal.tsx
│   │   ├── LoadingOverlay.tsx
│   │   ├── ProgressHeader.tsx
│   │   └── Recorder.tsx
│   ├── config
│   │   └── env.ts
│   ├── screens
│   │   ├── TopicSelectionScreen.tsx
│   │   ├── PreparationScreen.tsx
│   │   ├── MonologueScreen.tsx
│   │   ├── FeedbackScreen.tsx
│   │   └── SummaryScreen.tsx
│   ├── store
│   │   └── useAppStore.ts
│   ├── theme
│   │   └── index.ts
│   └── types
│       └── index.ts
├── assets
├── app.json
└── package.json
```

## 核心模块解读

### 1. 应用入口

[`App.tsx`](/Users/neoj/Desktop/英语口语/SpeakingPractice/App.tsx)

职责：

- 读取全局状态中的 `phase`
- 根据阶段切换页面
- 承载全局 loading 和错误弹窗
- 在非首页时显示进度条头部

这个项目目前没有使用 React Navigation，而是直接通过 Zustand 中的 `phase` 控制页面切换。对当前这种线性流程来说，这种做法足够简单直接。

### 2. 全局状态管理

[`src/store/useAppStore.ts`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/store/useAppStore.ts)

这是项目的核心编排层，负责：

- 保存当前话题、准备材料、反馈结果、总结结果
- 管理 `isLoading`、`loadingMessage`、`error`
- 串联整个异步流程

关键 action：

- `fetchPreparationMaterial(topic)`
- `processFirstMonologue(audioUri)`
- `processSecondMonologue(audioUri)`
- `resetApp()`

可以把它理解成整个 session 的状态机控制中心。

### 3. API 层

[`src/api/api.ts`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/api/api.ts)

API 层封装了 4 个关键能力：

- `generatePreparationMaterial`
- `transcribeAudio`
- `generateFeedback`
- `generateSummary`

其中有几个实现特点值得注意：

- 聊天模型和转写模型都走同一个 OpenAI-compatible base URL
- 通过 prompt 强约束模型只返回 JSON
- 使用 `extractJson()` 兼容某些代理模型返回带代码块包裹的 JSON
- 音频转写采用 `expo-file-system/legacy` 的 multipart 上传

从代码注释看，你目前的目标是兼容 OpenAI 风格接口，同时也兼容通过 `yunwu.ai` 这类代理访问模型。

### 4. 页面层

`src/screens` 下的页面基本对应完整训练链路：

- [`src/screens/TopicSelectionScreen.tsx`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/screens/TopicSelectionScreen.tsx)
  负责选题，支持随机题目和自定义输入。
- [`src/screens/PreparationScreen.tsx`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/screens/PreparationScreen.tsx)
  展示 AI 生成的词汇、句型和引导问题。
- [`src/screens/MonologueScreen.tsx`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/screens/MonologueScreen.tsx)
  负责第一轮和第二轮录音页复用，区别只在于 `attempt` 参数和提交后的处理函数。
- [`src/screens/FeedbackScreen.tsx`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/screens/FeedbackScreen.tsx)
  展示第一轮口语的分析结果。
- [`src/screens/SummaryScreen.tsx`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/screens/SummaryScreen.tsx)
  展示第二轮后的最终总结与示范答案。

### 5. 录音组件

[`src/components/Recorder.tsx`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/components/Recorder.tsx)

这个组件负责：

- 请求麦克风权限
- 开始和结束录音
- 记录当前录音时长
- 在录音完成后把音频文件 URI 回传给上层

目前设计非常轻量，适合 MVP：

- 没有播放回听
- 没有波形可视化
- 没有最大时长硬限制
- 录完后直接进入后续 AI 处理

### 6. 主题系统

[`src/theme/index.ts`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/theme/index.ts)

当前视觉风格是极简黑白系，抽离了：

- 颜色
- 间距
- 圆角
- 字号和字重
- 阴影

这让 UI 保持了统一，也方便后续替换为更完整的 design system。

## 环境变量

项目通过 Expo 的 `EXPO_PUBLIC_` 前缀读取环境变量，定义在 [`src/config/env.ts`](/Users/neoj/Desktop/英语口语/SpeakingPractice/src/config/env.ts)。

`.env` 中至少需要这些变量：

```env
EXPO_PUBLIC_OPENAI_API_KEY=your_api_key
EXPO_PUBLIC_OPENAI_BASE_URL=https://api.openai.com/v1
EXPO_PUBLIC_OPENAI_MODEL=deepseek-v3.2
```

说明：

- `EXPO_PUBLIC_OPENAI_API_KEY`：请求模型服务所需的 API Key
- `EXPO_PUBLIC_OPENAI_BASE_URL`：OpenAI-compatible 接口地址
- `EXPO_PUBLIC_OPENAI_MODEL`：聊天模型名称
- 语音转写模型当前在代码中固定为 `whisper-1`

## 本地运行

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

在项目根目录创建 `.env`，填入可用的接口配置。

### 3. 启动项目

```bash
npm run start
```

可选：

```bash
npm run ios
npm run android
npm run web
```

## 当前架构特点

这个项目现在的架构很适合快速验证产品思路：

- 页面少，流程清晰
- Zustand 足以覆盖状态管理需求
- API 封装集中，便于后续切换模型服务
- UI 组件和页面分层清楚

如果后续继续迭代，比较自然的演进方向会是：

- 引入真正的页面导航和返回逻辑
- 增加录音回放、重录、最大录音时长控制
- 增加 session 历史记录
- 为 API 返回增加 schema 校验和更稳健的错误处理
- 拆出更细粒度的 domain hooks 或 service 层

## 当前已知限制

基于现有代码，README 里也建议明确这些现实限制：

- 依赖外部模型接口，离线不可用
- 录音结果和训练记录当前不会持久化保存
- JSON 解析依赖模型按要求返回，虽然已有容错，但仍可能出现脏数据
- 没有自动化测试
- 没有后端，API Key 直接通过 Expo 公共环境变量注入到客户端

最后这一点尤其需要注意：如果这个项目将来要正式发布，API Key 不适合长期直接放在前端客户端里，建议迁移到服务端中转。

## 脚本命令

[`package.json`](/Users/neoj/Desktop/英语口语/SpeakingPractice/package.json) 中当前可用命令：

```bash
npm run start
npm run ios
npm run android
npm run web
```

## 适合谁继续接手

这份代码已经很适合继续往下面几个方向发展：

- 做成个人英语练习工具
- 做成一个更完整的口语训练 MVP
- 接入用户系统和历史练习记录
- 接入更丰富的评分维度，例如 fluency、grammar、content coverage

如果你愿意，我下一步还可以继续帮你做两件事中的任意一个：

1. 把这份 README 再改成更偏“开源项目说明”的版本
2. 再补一份更偏“代码架构说明”的开发文档

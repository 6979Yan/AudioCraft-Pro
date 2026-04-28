# 🎵 AudioCraft Pro

> **让音频创作像编辑文字一样简单**

AudioCraft Pro 是一款专业的桌面音频批量处理工具,支持从多个平台批量获取音频、精确剪辑、格式转换,并集成AI辅助功能,大幅提升音频创作效率。

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)
![Phase](https://img.shields.io/badge/phase-2.0-brightgreen.svg)

---

## ✨ 核心特性

### 📋 批量任务管理
- ✅ Excel/CSV批量导入任务
- ✅ 智能字段识别和映射
- ✅ 任务模板系统
- ✅ 项目分组管理

### 🎬 多平台音频获取
- ✅ **B站** - 自动提取视频音频
- ✅ **智能搜索** - 输入名称自动搜索B站视频（Phase 2 新增）
- 🔄 **网易云音乐** - 支持音乐下载
- ✅ **直接URL** - HTTP/HTTPS音频链接
- ✅ **本地文件** - 使用已有音频

### ✂️ 精确音频剪辑
- ✅ 0.01秒精度剪辑
- ✅ 多片段智能合并
- ✅ 渐入渐出效果（Phase 2 优化）
- ✅ 波形可视化
- ✅ 实时预览

### 🎨 格式与质量控制
- ✅ 支持MP3, WAV, FLAC, AAC, M4A
- ✅ 4个质量等级 (低/中/高/无损)
- ✅ 自定义比特率和采样率
- ✅ 批量格式转换
- ✅ 自定义输出文件夹（Phase 2 新增）

### 🚀 自动化处理（Phase 2 新增）
- ✅ 根据名称自动搜索视频
- ✅ 自动下载音频
- ✅ 自动剪辑和处理
- ✅ 完整批量自动化流程

### 🤖 AI辅助功能 (Phase 3)
- 🔄 智能静音检测
- 🔄 口头禅识别
- 🔄 自动标点和分段
- 🔄 内容摘要生成

### 👥 团队协作 (Phase 3)
- 🔄 项目共享
- 🔄 权限管理
- 🔄 任务分配
- 🔄 进度跟踪

---

## 🚀 快速开始

### 系统要求

- **操作系统**: Windows 10+, macOS 10.15+, Ubuntu 20.04+
- **Node.js**: 18.0+
- **内存**: 4GB+
- **硬盘**: 500MB+ (不含音频文件)

### 前置安装

#### 1. FFmpeg (必需)

**Windows**:
1. 从 [ffmpeg.org](https://ffmpeg.org/download.html) 下载
2. 解压到 `C:\ffmpeg`
3. 添加 `C:\ffmpeg\bin` 到系统PATH

**macOS**:
```bash
brew install ffmpeg
```

**Linux**:
```bash
sudo apt install ffmpeg
```

验证安装:
```bash
ffmpeg -version
```

#### 2. 下载工具 (可选,用于B站下载)

```bash
# 安装you-get
pip install you-get

# 或安装yt-dlp
pip install yt-dlp
```

### 安装和运行

```bash
# 克隆仓库
git clone https://github.com/your-org/audiocraft-pro.git
cd audiocraft-pro

# 安装依赖
npm install

# 开发模式运行
npm run dev

# 构建生产版本
npm run make
```

---

## 📖 使用指南

### 1. 批量导入任务

#### 方法一: 使用Excel/CSV

1. 点击"导入任务"按钮
2. 下载导入模板
3. 填写任务信息:
   - **任务名称**: 任务的描述名称
   - **来源链接**: B站链接、音频URL或本地路径
   - **开始时间**: HH:MM:SS 或秒数
   - **结束时间**: HH:MM:SS 或秒数
   - **优先级**: high/medium/low
4. 导入填好的文件
5. 预览并确认

**示例Excel内容**:
| 任务名称 | 来源链接 | 开始时间 | 结束时间 | 优先级 |
|---------|---------|---------|---------|--------|
| BGM片段1 | https://www.bilibili.com/video/BV1xx | 00:01:30 | 00:02:45 | high |
| 音效素材 | https://example.com/sound.mp3 | 10 | 25 | medium |

#### 方法二: 手动创建

1. 点击"新建任务"
2. 填写任务信息
3. 设置剪辑时间
4. 选择输出格式和质量
5. 保存任务

### 2. 音频剪辑

1. 选择任务或直接打开音频文件
2. 在波形查看器中:
   - 拖拽滑块选择时间范围
   - 或输入精确的开始/结束时间
3. 设置淡入淡出效果(可选)
4. 选择输出格式和质量
5. 点击"开始剪辑"

### 3. 批量处理

1. 在任务列表中选择多个任务
2. 点击"批量操作" → "开始处理"
3. 系统自动按优先级和并发数处理
4. 实时查看进度
5. 完成后自动导出

---

## 🎯 应用场景

### 🎬 内容创作者 (林小雨)
**场景**: 为视频制作BGM合集
```
问题: 手动下载20首B站BGM并剪辑,需要一整天
解决: 准备Excel表格 → 批量导入 → 一键处理 → 1小时完成
效率提升: 8倍
```

### 📚 音乐教师 (王老师)
**场景**: 制作钢琴练习材料
```
问题: 从完整曲目中提取重点段落并标注
解决: 上传完整音频 → 可视化标记 → 生成不同速度版本
效率提升: 10倍
```

### 🎙️ 播客制作 (张明)
**场景**: 剪辑播客节目
```
问题: 手动删除静音、口头禅,耗时费力
解决: AI自动识别 → 一键审批 → 批量删除
效率提升: 5倍
```

### 🏢 企业培训 (李经理)
**场景**: 处理在线课程音频
```
问题: 团队需要标准化处理大量课程
解决: 创建项目 → 分配任务 → 使用统一模板
效率提升: 团队协作效率提升3倍
```

---

## 🛠️ 技术栈

### 客户端
- **框架**: Electron 28+
- **UI**: React 18 + TypeScript
- **状态管理**: Zustand
- **组件库**: Ant Design 5
- **路由**: React Router v6

### 数据存储
- **本地数据库**: SQLite (better-sqlite3)
- **持久化**: Zustand persist

### 音频处理
- **核心**: FFmpeg
- **下载**: you-get / yt-dlp
- **解析**: ffprobe

### 文件处理
- **Excel**: xlsx
- **CSV**: csv-parse
- **HTTP**: axios

### 构建工具
- **打包**: Electron Forge
- **构建**: Vite
- **测试**: Jest + Playwright

---

## 📁 项目结构

```
audiocraft-pro/
├── src/
│   ├── main/                  # Electron主进程
│   │   ├── index.ts          # 入口文件
│   │   ├── preload.ts        # 预加载脚本
│   │   ├── services/         # 业务服务
│   │   │   ├── WindowManager.ts     # 窗口管理
│   │   │   ├── IPCHandler.ts        # IPC通信
│   │   │   ├── MenuBuilder.ts       # 菜单构建
│   │   │   ├── FileParser.ts        # 文件解析
│   │   │   ├── AudioDownloader.ts   # 音频下载
│   │   │   └── AudioClipper.ts      # 音频剪辑
│   │   └── database/         # 数据库层
│   │       ├── Database.ts           # 数据库连接
│   │       └── repositories/         # 数据仓库
│   ├── renderer/             # React渲染进程
│   │   ├── App.tsx          # 根组件
│   │   ├── routes/          # 路由配置
│   │   ├── pages/           # 页面组件
│   │   ├── components/      # UI组件
│   │   ├── store/           # Zustand状态
│   │   ├── hooks/           # React Hooks
│   │   └── styles/          # 样式文件
│   └── shared/              # 共享类型和工具
│       └── types/           # TypeScript类型定义
├── docs/                    # 项目文档
│   ├── requirements/        # 需求文档
│   ├── design/             # 设计文档
│   └── development/        # 开发文档
├── tests/                   # 测试文件
├── package.json            # 项目配置
└── README.md               # 本文件
```

---

## 🧪 测试

```bash
# 单元测试
npm test

# 监听模式
npm run test:watch

# 覆盖率报告
npm run test:coverage

# E2E测试
npm run test:e2e
```

---

## 📦 构建和发布

```bash
# 打包应用
npm run package

# 生成安装包
npm run make

# 发布
npm run publish
```

**生成的安装包**:
- Windows: `.exe` 安装程序
- macOS: `.dmg` 安装镜像
- Linux: `.deb` / `.rpm` 包

---

## 🤝 贡献指南

我们欢迎所有形式的贡献! 

### 如何贡献

1. Fork本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

### 代码规范

- 遵循ESLint和Prettier配置
- 使用TypeScript类型
- 编写单元测试
- 更新相关文档

---

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源协议。

---

## 🔗 相关链接

- [产品需求文档](docs/requirements/PRD-AudioCraftPro-v1.0.md)
- [设计文档](docs/design/Design-AudioCraftPro-v1.0.md)
- [开发规范](docs/development/ProjectRules-AudioCraftPro-v1.0.md)
- [音频下载指南](docs/development/AUDIO-DOWNLOAD-GUIDE.md)
- [音频剪辑指南](docs/development/AUDIO-CLIP-GUIDE.md)

---

## 📞 联系我们

- **官网**: https://audiocraft-pro.com
- **邮箱**: team@audiocraft-pro.com
- **GitHub**: https://github.com/your-org/audiocraft-pro
- **Issues**: https://github.com/your-org/audiocraft-pro/issues

---

## 🙏 致谢

感谢以下开源项目:

- [Electron](https://www.electronjs.org/)
- [React](https://react.dev/)
- [FFmpeg](https://ffmpeg.org/)
- [Ant Design](https://ant.design/)
- [Zustand](https://github.com/pmndrs/zustand)
- [you-get](https://you-get.org/)

---

## 📊 项目状态

- ✅ **Phase 1 (MVP)**: 核心功能已完成
- 🔄 **Phase 2**: AI功能开发中
- 📅 **Phase 3**: 计划中

**当前版本**: v1.0.0-alpha  
**最后更新**: 2025-12-29

---

**Made with ❤️ by AudioCraft Pro Team**

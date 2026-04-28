# AudioCraft Pro - 开发者快速入门

---

**版本**: v1.0  
**更新日期**: 2025年12月29日  
**项目状态**: 🟡 Week 1 - 环境配置阶段

---

## 🎯 快速开始（5分钟）

### 1. 确认环境

```bash
# 检查Node.js版本（需要 >= 18.0.0）
node --version

# 检查npm版本（需要 >= 9.0.0）
npm --version
```

### 2. 安装依赖

```bash
# 安装所有依赖
npm install
```

### 3. 启动开发服务器

```bash
# 启动开发模式
npm run dev
```

应该看到Electron窗口打开，显示欢迎页面。

### 4. 运行测试

```bash
# 运行测试
npm test
```

---

## 📂 项目结构

```
audiocraft-pro/
├── src/                    # 源代码
│   ├── main/              # Electron主进程
│   │   ├── index.ts       # 主进程入口
│   │   └── preload.ts     # 预加载脚本
│   ├── renderer/          # React渲染进程
│   │   ├── index.tsx      # 前端入口
│   │   ├── App.tsx        # 根组件
│   │   └── styles/        # 样式文件
│   └── shared/            # 共享代码
│       ├── types/         # TypeScript类型
│       └── constants/     # 常量定义
├── docs/                  # 项目文档
│   ├── requirements/      # 需求文档
│   ├── design/           # 设计文档
│   ├── development/      # 开发文档
│   ├── testing/          # 测试文档
│   └── project/          # 项目管理
├── tests/                 # 测试文件（待创建）
├── .github/              # GitHub配置
│   └── workflows/        # CI/CD配置
└── [配置文件...]         # 14个配置文件
```

---

## 🛠️ 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run lint` | 代码规范检查 |
| `npm run lint:fix` | 自动修复代码规范 |
| `npm run type-check` | TypeScript类型检查 |
| `npm run format` | 格式化代码 |
| `npm test` | 运行测试 |
| `npm run test:coverage` | 测试覆盖率报告 |
| `npm run package` | 打包应用 |
| `npm run clean` | 清理构建文件 |

---

## 📚 核心文档

**必读文档**（开发前必须阅读）：

1. **[PRD产品需求文档](./docs/requirements/PRD-AudioCraftPro-v1.0.md)** ⭐⭐⭐⭐⭐
   - 产品愿景、功能需求、验收标准

2. **[设计文档](./docs/design/Design-AudioCraftPro-v1.0.md)** ⭐⭐⭐⭐⭐
   - 技术架构、模块设计、数据库设计

3. **[用户故事](./docs/requirements/UserStory-AudioCraftPro-v1.0.md)** ⭐⭐⭐⭐⭐
   - 用户画像、使用场景、用户旅程

4. **[项目开发规则](./docs/development/ProjectRules-AudioCraftPro-v1.0.md)** ⭐⭐⭐⭐⭐
   - 开发流程、验收标准、变更管理

5. **[编码规范](./docs/development/Coding-Standards.md)** ⭐⭐⭐⭐
   - TypeScript、React、测试规范

**辅助文档**：

- [开发环境配置](./docs/development/DEVELOPMENT-SETUP.md) - 详细配置步骤
- [测试策略](./docs/testing/Test-Strategy.md) - 测试层级和覆盖率
- [里程碑时间线](./docs/project/Milestone-Timeline.md) - 项目计划
- [Week 1行动计划](./docs/WEEK1-ACTION-PLAN.md) - 本周任务

---

## ✅ 开发检查清单

### 提交代码前必须检查

- [ ] `npm run lint` - 代码规范通过
- [ ] `npm run type-check` - 类型检查通过
- [ ] `npm test` - 所有测试通过
- [ ] `npm run format` - 代码已格式化
- [ ] 新功能有对应的测试用例
- [ ] 提交信息符合规范（feat/fix/docs等）
- [ ] 代码已在本地运行验证

---

## 🎨 开发工作流

```bash
# 1. 更新代码
git pull origin develop

# 2. 创建功能分支
git checkout -b feature/your-feature-name

# 3. 开发功能
npm run dev

# 4. 运行测试
npm test

# 5. 代码检查
npm run lint
npm run type-check

# 6. 提交代码
git add .
git commit -m "feat(module): 功能描述"

# 7. 推送代码
git push origin feature/your-feature-name

# 8. 创建Pull Request
```

---

## 🐛 常见问题

### Q: npm install失败？

```bash
# 清理缓存
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Q: Electron窗口未打开？

```bash
# 清理构建文件
npm run clean
npm run dev
```

### Q: TypeScript类型错误？

在VS Code中：`Ctrl+Shift+P` → `TypeScript: Restart TS Server`

---

## 📞 获取帮助

- 📖 查看 [开发环境配置指南](./docs/development/DEVELOPMENT-SETUP.md)
- 📋 查看 [项目准备度评估报告](./docs/PROJECT-READINESS-ASSESSMENT.md)
- 💬 联系技术负责人（待填写）

---

## 🚀 下一步

1. ✅ 阅读核心文档（PRD、设计、用户故事）
2. ✅ 配置开发环境
3. ⏳ 等待团队配置确认
4. ⏳ 开始Week 2的基础框架开发

---

**当前进度**: Week 1 Day 1 完成 ✅  
**下一个里程碑**: M1.2 基础框架搭建（Week 2-4）

**祝开发愉快！🎉**

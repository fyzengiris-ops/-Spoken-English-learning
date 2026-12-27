# My English · 个人口语知识库

通过真实口语表达发现知识缺口，再按五大模块持续归档。不是掌握度考试，也不是预先填满的英语教材。

## 使用与部署

本项目为纯静态 HTML/CSS/JavaScript，无需安装依赖、构建步骤、环境变量或数据库。

- 本地：直接打开 index.html，或在仓库目录执行 `python -m http.server 8000` 后访问 `http://localhost:8000`。
- Vercel：New Project → Import Git Repository → 选择本仓库 → Framework Preset 选 Other → Root Directory 使用仓库根目录 → 不设置 Build Command，Output Directory 使用根目录（如需手动填写则为 `.`）→ Deploy。
- GitHub 默认分支为 main。后续提交 data.js 后，已连接 Git 仓库的 Vercel 项目可按其生产部署设置更新页面。

## 页面功能

首页展示五库动态数量、学习次数、复习数与最近记录。各库支持搜索、复习状态筛选、详情、来源记录和相关知识跳转。学习记录展示原题、自主表达、推荐答案、其他表达、连读和重音，例句可复制。支持 JSON 导出。

## 每次学习的执行机制

1. 先自主翻译一道实际场景中的中文句子，不提前给答案。
2. 发现真实缺口，针对词汇、搭配和语法解释，尝试重新表达。
3. 句子正确后给出适合跟读的连读与重音提示；单词音标只在主动询问时讲解。
4. 可选一道迁移题；建议最多两道或约十五分钟，也可随时结束。不因错误无限追加。
5. 将实际学习内容归入五库；重复知识追加新的例句、用法和来源，不重复建条目。

## 文件与数据

- index.html：页面、样式和交互。
- data.js：唯一的正式知识数据来源，含 modules、entries、sessions。
- entries 采用稳定 id；module 为 phonetics、words、phrases、grammar 或 speech。title、meaning、rule、examples、wrong 为核心内容。sources 数组记录 sessionId 和 questions；relatedIds 保存跨库关联。单词发音可另存 ipa 字段并链接单词条目。
- 更新流程：读取 data.js → 新增学习记录（使用唯一 ID）→ 对新知识新增条目，对旧知识追加 examples / sources / relatedIds 及必要规则 → 提交 main。
- 首批数据为 2026-12-27 的三道翻译练习。音标库为空；语流发音有两条技巧，部分示例是整理时补充的待跟读参考，而非发音测评结果。

## 当前边界

正式知识随 GitHub 版本保存并可随部署跨设备查看。复习标记保存在当前浏览器的 localStorage，不能自动跨设备同步；JSON 导出可保留当时的记录与标记，但当前版本未实现导入。没有账号、云数据库、在线编辑、自动聊天同步或实际掌握度评分。新增知识由后续 GitHub 提交维护。仓库为公开仓库，不要添加不希望公开的个人信息。

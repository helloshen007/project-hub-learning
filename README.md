# Project Hub · 工程研习室

正式网站：https://helloshen007.github.io/project-hub-learning/

本仓库是 Project Hub 唯一的源码、课程、测试与部署维护依据。仓库公开；严禁提交私人数据库、学习记录、备份、访问令牌或其他敏感资料。

## 结构
- `src/`：React/Vite 源码、32 个单元、40 课正文、练习案例、图示与样式。
- `lessons.test.mjs`：课程结构、练习对应关系及数值样例测试。
- `COURSE-CHECKS.md`：逐课核验记录与证据边界。
- `live.mjs`：可选的本地 Edge 无登录线上验收。
- `.github/workflows/deploy.yml`：自动测试、构建与 Pages 部署。
- 根目录原有 `index.html`、`assets/` 是历史静态产物；正式发布使用 Actions 从 `src/` 构建，不要手工修改产物。

## 恢复与验证
要求 Node.js 24、npm。在 D 盘工作目录克隆后：
```powershell
npm ci
npm test
npm run build
```
构建产物位于 `build/`。可选线上验收需安装 Microsoft Edge：`npm run test:live`。

## 修改与部署
修改 `src/` 中的源码或课程数据，先运行上述安装、测试和构建命令。推送到 `main` 后，GitHub Actions 自动再次测试、构建并部署 Pages。到 Actions 确认 Deploy job 成功，再检查正式网站。

仓库 Settings → Pages → Build and deployment → Source 必须设置为 **GitHub Actions**。网站继续公开免登录访问。当前归档通过独立提交迁入经过审查的工作树文件，不包含私有仓库 Git 历史。

## 课程范围与验收边界
自学 AI V3.2（18课）、CT107D U0–U7（8课）、EdgeGuard V2.0（14课），共 32 个单元、40 课。自动测试不证明学习者已经掌握，也不替代实板实验、独立教师评审或学习成效研究。

## 隐私约束
不得提交 `data/`、`backups/`、私人学习日志、私人笔记本、数据库、凭据或密钥。课程交付不得表述为学习者已掌握。

## 归档来源与历史说明

本仓库从原私有源码仓库迁入经审查的工作树文件，不包含原私有仓库的 Git 提交历史。原项目历史记录中，自学 AI V3.2、CT107D U0–U7 与 EdgeGuard V2.0 共 32 个单元、40 课；教学核对记录见 `COURSE-CHECKS.md`，补充选读以 `src/cases.json` 为准。原本地管理系统已退役，不属于当前网站恢复链。当前唯一维护流程是本仓库的 GitHub Actions 自动测试、构建与 Pages 部署。

## 发布与故障恢复
2026-12-18 修正发布源与产物路径。Vite 根目录是 src，输出 ../build 对应仓库顶层 build。只上传构建产物，不发布仓库根目录。修改后从干净检出安装依赖和构建，检查 build/index.html、相对路径及实际 JS/CSS。避免在 build 放入私人文件。
若网站显示仓库说明或空白页，先确认 Pages 来源为 GitHub Actions 且最近部署的提交与 main 一致，检查首页和脚本响应内容。只看到 HTTP 200 或任务绿色不足以判定成功。需要恢复时通过 git revert 回退有问题的变更，经测试后推送 main。通过 npm run test:live 使用 Edge 无登录检查线上各课，站点缓存更新前可能仍返回旧版。

## 课程维护
src/units.json 保存单元知识、数值题、应用练习和验收要求，src/cases.json 按课号保存教学案例和精确选读。历史核验表仅供追溯，当前页面采用 39 处外部选读与一课站内推演。进度按浏览器保存在本地，清除网站数据会重置进度。

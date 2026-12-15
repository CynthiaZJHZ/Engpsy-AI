# 把心工匠 AI 发布到 GitHub Pages

[回到项目说明](README.md)　·　[新建 GitHub 仓库](https://github.com/new)　·　[发布设置](https://github.com/CynthiaZJHZ/Engpsy-AI/settings/pages)

## 已经建成 -AI 的仓库怎样改名

用 CynthiaZJHZ 登录后进入[原仓库设置](https://github.com/CynthiaZJHZ/-AI/settings)，在 General 顶部找到 Repository name，改为 `Engpsy-AI`，点 Rename。如果已经改好名字，先解压公开包，再从下面第 4 步开始。改名不需要先删库。已发布的项目站点要改用新的 Pages 网址。

## 一、第一次上传

使用 **Engpsy-AI_GitHub部署版.zip**。教师核查包另含原始问卷和个人作答，请通过课程指定的非公开渠道交给老师。

| 步骤 | 操作 | 做完后看哪里 |
|---|---|---|
| 1　解压 | 在 Mac 的“访达”里双击公开部署包，打开解压出的 `Engpsy-AI` 文件夹 | 同一层能看到 `index.html`、`config.js` 和 `audio` 文件夹。双击 `index.html` 可以先看课堂 |
| 2　选账号 | 登录 GitHub，点击右上角的 **＋ → New repository**。在 **Owner** 选个人账号 **CynthiaZJHZ** | 如果已有同名项目，先核对仓库内容。确认是心工匠后直接走第 4 步，不用删除重建 |
| 3　建仓库 | **Repository name** 填 `Engpsy-AI`，选择 **Public**，关闭 **Add README**，点击 **Create repository** | 地址应为 [github.com/CynthiaZJHZ/Engpsy-AI](https://github.com/CynthiaZJHZ/Engpsy-AI)，不要传到原来的课程作业仓库 |
| 4　上传 | 空仓库点击 **uploading an existing file**。已有仓库选 **Add file → Upload files**。在访达中进入 `Engpsy-AI`，按 **⌘ A**，把选中的全部文件和子文件夹一起拖进网页 | 传文件夹里面的内容，保留子目录。不要拖 ZIP 或最外层的 `Engpsy-AI`。首页文件和 README 必须与 audio 等文件夹在同一层 |
| 5　提交 | 等文件列表载入，填写提交说明“加入心工匠 AI 课堂和匿名试用”，点 **Commit changes**，如有分支选项则提交到 `main` | 打开 **Code**，根目录能直接看到 `index.html` 和 README，并有 `audio`、`fonts`、`vendor`、`docs`、`skills` |
| 6　启用 Pages | 仓库内点击 **Settings → Pages**。在 **Build and deployment** 把 **Source** 设为 **Deploy from a branch** | 在 **Branch** 选择 `main`，右边选 `/(root)`，点击 **Save**。若主分支实际名称不同，选刚才提交的分支 |
| 7　查看网址 | 打开 **Actions**，等待 Pages 的部署任务出现绿色对勾。回到 **Settings → Pages**，点 **Visit site** | 用无痕窗口打开下表前两个地址。若 GitHub 给出的地址不同，以它为准，并更新 README 首行 |
| 8　验证交付 | 在仓库点 **Code → Download ZIP**，解压后双击 `index.html` | 再试一次页面切换、朗读和连续追问，确认助教拿到的文件也能运行 |

上传后确认仓库中没有 dev 或 evidence 文件夹。如果仓库里已有旧文件，网页上传同名文件不会替你清理其他内容。

## 二、发布之后逐项检查

| 用途 | 地址 | 检查方法 |
|---|---|---|
| 交作业的网页 | [https://cynthiazjhz.github.io/Engpsy-AI/](https://cynthiazjhz.github.io/Engpsy-AI/) | 依次切换随堂学习、教材大纲、考前复习，确认第九周能查看教材出处 |
| 给同学试用 | [试用入口](https://cynthiazjhz.github.io/Engpsy-AI/#study) | 打开后先要求输入匿名编号。试用过程暂停模型问答，结束时由同学下载 JSON |
| 单文件电子问卷 | [独立试用页](https://cynthiazjhz.github.io/Engpsy-AI/survey.html) | 无法访问 Pages 时，可单独发送解压后的 `survey.html`，同学保存到电脑再用浏览器打开 |
| 组织者汇总 | [问卷汇总](https://cynthiazjhz.github.io/Engpsy-AI/usability-report.html) | 用浏览器选择同一界面版本的文件，核对作答和页面事件。个人问卷留在本机，无需提交到公开仓库 |
| 课程模型测评 | [测试台](https://cynthiazjhz.github.io/Engpsy-AI/eval.html) | 正式运行前先完成题目与参考答案，确认页面版本。两轮记录在本机用 [对比页](audit.html) 检查 |

### 核对课程模型

日常版本为 `dev`。从课堂右上角进入 **设置 → 课程问答 · DeepSeek → 检查连接**。这一步会发出一次独立请求，消耗课程额度。收到回复后，回到第六周提问“帮我回顾第九周”，再追问“换一个心算的例子呢”。确认回复能接上上一轮，并核对第九周出处。可以在[课程项目页](https://attention-lab-production.up.railway.app/hw3)查看用量与日志。

网页只保留六位公开项目码，DeepSeek 密钥由课程后台管理。下载密钥、原始日志、学号截图和个人作答都不要上传。其他人使用公开项目码也会消耗项目额度。

## 三、遇到问题怎么查

| 现象 | 先检查什么 |
|---|---|
| 首页只显示项目说明或 404 | 看 **Code** 首页有没有 `index.html`，文件名是否小写，Pages 是否选对分支和根目录。检查地址末尾的 `/Engpsy-AI/` |
| 样式、角色或声音缺失 | 核对五个子文件夹是否保留原目录。特别检查音频、字体、检索脚本。文件名大小写应与源码一致 |
| 能做实验但找不到聊天框 | 看网址是否以 `#study` 或 `survey.html` 结尾。回到普通课堂再试 |
| 问答提示超时、额度不足或项目码错误 | 按返回信息核对网络、项目状态和额度。请勿在前端填写私人 API Key |
| 修改后仍看到旧界面 | 等本次提交的部署完成，再用 **⌘ Shift R** 刷新，或重新开一个无痕窗口 |
| 试用汇总提示不同版本 | 旧记录和加入比较提示后的记录分开导入。一个人的重复文件只保留一次，不合并不同条件的分数 |

后续更新时进入原仓库，将变更文件放回原路径并提交。只改 README 时可以点开文件，再点铅笔编辑。Pages 会按已选分支重新发布。若改了试用流程，需要同步更新独立电子问卷，以免两种入口行为不同。

[GitHub 官方上传说明](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)　·　[选择 Pages 发布来源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)　·　[创建 Pages 站点](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

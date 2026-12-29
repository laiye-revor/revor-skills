# Revor AI 的 ChatGPT Plugin 提交包

已有发布条目。新版 ZIP 用于在原条目创建草稿，上传与送审分开进行。
插件配置位于本目录；业务 Skill 直接取自仓库根目录的 `skills/`，不维护第二份副本。ZIP 根目录直接包含 `plugin.json`、`mcp.json`、`assets/` 和 `skills/`，没有多余外层目录。

## 重新打包

在仓库根目录执行：

```bash
node scripts/build-chatgpt-plugin.mjs
unzip -t dist/chatgpt/revor-ai-1.3.2.zip
```

产物：`dist/chatgpt/revor-ai-1.3.2.zip`，旁边的 `.validation.json` 记录文件清单、大小、SHA-256 和未完成事项。
脚本使用明确的文件白名单，不读取 `.env`，不注册 OAuth client，不执行 MCP 业务操作。
包内图标来源于 MailBridge 的 `public/favicon.ico` 内嵌的 128×128 PNG，存放在本目录 `assets/logo.png`。脚本仅依赖 Node.js 标准库，无需安装 MailBridge 依赖。

## 已准备的内容

- Portable Agent Plugins 格式及 OpenAI 展示信息，当前版本 `1.3.2`。
- 生产 MCP：`https://revor.ai/api/mcp`，Streamable HTTP、OAuth DCR；授权、令牌及客户端注册端点均按正式环境的服务发现结果显式声明。
- 保留当前完整功能所需 scope，包含 `offline_access`；没有在本任务中改动已暂缓的最小权限方案。
- 直接打包安装引导、企业发现、企业背调、联系人搜索、账号接入、智能体配置、外联、领英、海关、知识库、收件箱与商机 11 个 Skill。通过 onboardingSkill 指向 revor-get-started，安装后由用户选择运行。随包附带智能体和外联的 3 篇业务指南，按技能校验链接和白名单，排除独立客户端脚本。
- 导出时将现有扩展 frontmatter 字段归入 `metadata`，保留多语言描述、版本和作者；打包 MCP 说明和所引用的业务指南。独立客户端的使用说明保留在 references/standalone.md，脚本和本地配置不进入 ZIP。
- 5 个正向、3 个反向审核用例定义仅在本地校验，ZIP 省略 test_cases 以保留管理页原用例。它们尚未通过审核账号端到端执行，不能当作已通过的测试报告。
- 官网、隐私政策、条款和 MCP 支持文档链接；官网公开支持邮箱为 `support@revor.ai`。

开发者名称取自官网条款的 `LAIYE PTE. LTD.`；平台选择的已验证主体必须与实际发布主体一致。
`supportURL` 指向当前可访问的 MCP 文档，官网 `/support` 和 `/contact` 当前返回 404，未填入包中。
没有加入不存在的演示视频、截图、审核账号、虚构许可证或仓库地址。

## 上传和送审

1. 先在同事的发布账户检查是否已有 Revor 草稿或已登记 MCP；如已有，沿用原条目和身份，根据后台要求调整版本，避免创建重复条目。
2. 在平台 Plugin 提交流程选择 **With MCP**，上传 ZIP。确认导入的名称、介绍、OAuth DCR 和生产 MCP URL。
3. 使用有权限的发布主体完成身份及域名验证，在后台连接 OAuth 并运行 MCP 扫描。包内不放 client secret 或用户 token。
4. 准备专用审核账号及足够积分/套餐。建议预置至少一个带结果的 saved search，验证空列表分支之外的详情和分页。凭据及审核说明只填后台对应安全字段。
5. 逐条执行 `review-cases.json` 中 5 个正向、3 个反向用例，记录实际结果；若要开放外联能力，还应使用自己控制的收件人和渠道账号验证批准、发送、状态及失败行为，避免联系真实潜在客户。
6. 录制审核人员可访问的演示视频，在后台补充；如需随包导入，可在 `extensions.com.openai.review.demo_recording_url` 填入真实 HTTPS 链接后重新打包。
7. 在后台确认支持国家/地区、发布主体、数据使用权限及扫描结果，再正式提交。包里未代填国家/地区，也没有声称已获官方审核通过。

当前包的正向用例会消耗真实 Revor 积分，需使用审核账号执行。任务结果依赖数据覆盖，不保证固定公司数或联系人信息。
本次打包不修改服务器、不执行付费任务，也不替用户提交审核。

## 验证范围与记录

- ZIP 的全部条目需通过 `unzip -t` 完整性检查；固定时间和排序支持重复构建核对 SHA-256。
- 打包时检查 JSON 字段、展示长度、图标尺寸、11 个 Skill 的 frontmatter 以及资源类型；文件清单和哈希记录在 `.validation.json`。
- 官网、支持文档、隐私政策及条款均返回 HTTP 200。
- 生产 OAuth 元数据返回 HTTP 200，声明 DCR、PKCE S256，包内 scope 均在服务端声明范围内。
- 以上不包含官方完整 schema 验证、平台 MCP 扫描、登录授权、付费业务调用或审核账号端到端测试。

## 官方依据

- [Plugin 开发与打包](https://developers.openai.com/plugins/build/plugins)
- [提交审核及元数据格式](https://developers.openai.com/plugins/deploy/submission)
- [提交错误说明](https://developers.openai.com/plugins/deploy/submission-errors)

## 源文件状态

打包读取工作区当前文件，包括尚未提交的 Skill 修改；这不是远端已提交版本的证明。送审前请在本仓库审阅并提交所需变更，再重新打包。

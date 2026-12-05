# GitHub Copilot 實戰工作坊｜待辦清單 Web App

這是在 GitHub Copilot 實戰工作坊完成的待辦清單 Web App。使用者可以管理待辦、切換主題與篩選清單，資料則保存在瀏覽器中。

## 線上展示

https://fishtvlvoe.github.io/copilot-workshop-agent-mode/

## 功能

- 新增待辦；空白內容不會加入清單。
- 勾選待辦為已完成，或取消完成狀態。
- 刪除單筆待辦，也可在確認後一次清除所有已完成項目。
- 以「全部」、「未完成」、「已完成」篩選清單，重新整理後保留篩選條件。
- 顯示未完成項目數量；空清單或篩選結果為空時提供提示。
- 切換深色與淺色模式，並記住手動選擇；尚未選擇時依作業系統主題顯示。
- 以響應式版面支援桌面與手機瀏覽。

## 技術

- 使用 HTML、CSS 與原生 JavaScript，沒有框架、第三方套件或外部 CDN。
- 透過 CSS 變數管理色彩，並支援 `prefers-color-scheme`。
- 待辦清單、篩選條件與主題偏好儲存在瀏覽器 `localStorage`。
- 動態清單項目以 DOM API 建立，文字以 `textContent` 顯示。

## 開發方式

- **GitHub Copilot Agent Mode：** 依工作坊需求建立待辦 App，並跨 `index.html`、`styles.css`、`app.js` 加入主題與篩選功能；後續也協助修正篩選問題及加入批次清除功能。
- **MCP：** 專案以 `.vscode/mcp.json` 設定 Microsoft Learn 與 GitHub MCP Server，供 Copilot 查詢文件及 GitHub 資料。
- **Agentic workflow：** `.github/copilot-instructions.md` 記錄專案規範，`.github/prompts/fix-issue.prompt.md` 定義 issue 修復流程，包含讀取需求、提出計畫、修改、驗證與建立 PR。
- 篩選修正與批次清除分別透過 [PR #5](https://github.com/fishtvlvoe/copilot-workshop-agent-mode/pull/5) 和 [PR #6](https://github.com/fishtvlvoe/copilot-workshop-agent-mode/pull/6) 合併。

## 我學到什麼

- 交代清楚需求與限制，有助於 Agent 跨檔案完成修改；輸出仍要檢查並實際驗證。
- MCP 能讓 AI 連接外部文件與工具，設定時要確認伺服器來源和授權範圍。
- 把重複的工作流程寫成 prompt，方便日後重用與透過 Git 審查。
- Git 還原方式與 Pull Request 審查，能讓 AI 產生的修改更容易檢查和回復。

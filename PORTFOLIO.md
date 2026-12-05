# 待辦清單 Web App

以純前端技術製作的待辦清單，作為 GitHub Copilot 實戰工作坊的成果展示。

## 線上展示

https://fishtvlvoe.github.io/copilot-workshop-agent-mode/

## 功能

- 新增、完成與刪除待辦事項，並拒絕空白內容。
- 使用 `localStorage` 保存待辦清單與深色模式偏好。
- 依「全部」、「未完成」、「已完成」篩選待辦。
- 深色模式可手動切換；未設定偏好時依作業系統主題顯示。
- 顯示未完成項目數量，並在清單或篩選結果為空時提供提示。
- 以響應式卡片版面支援桌面與手機瀏覽。

## 技術

- HTML、CSS、原生 JavaScript；沒有框架、第三方套件或外部 CDN。
- CSS 變數管理色彩，並支援 `prefers-color-scheme`。
- 使用瀏覽器 `localStorage` 儲存待辦事項與介面偏好。

## 工作坊素材

專案包含 Copilot instructions、可重複使用的 issue 修復 prompt、MCP 設定範例與 GitHub Actions 關卡，示範如何將專案規範、外部工具與多步驟任務納入版本控制。這些檔案是工作坊練習素材，不代表每項外部服務都已在此環境完成授權或操作。

## 學習重點

- Agent Mode 可依明確目標跨檔案執行工作，仍需由人檢查結果。
- MCP 可用一致的協定連接外部工具與資料來源，使用前應確認伺服器來源和授權範圍。
- 可重複的多步驟任務適合整理成版本控制中的 instructions 與 prompt。
- Git 檢查點與還原方式能降低代理修改程式時的風險。

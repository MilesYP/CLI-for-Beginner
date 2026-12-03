# CLI for Beginner — Herdr `estro9k` AI 終端機工作台

專為 **Claude Code**、**Antigravity (`agy`)** 與 **OpenAI Codex** 打造的一站式 Herdr 終端機桌面佈局。
原始檔完整保存在本儲存庫；Herdr 實際讀的是 `~/.config/herdr-app/`，由 `sh install.sh` 自動備份並同步安裝。

> 🌐 **互動式 1:1 介面介紹網頁（[index.html](index.html)）**
> 本儲存庫內建零外部依賴的 [index.html](index.html) 互動式展示頁：
> - **本機／Herdr 內觀看**：在右側 `Files` 點擊 `index.html`（或按 `Open in browser`）即可直接操作 1:1 介面模擬器。
> - **線上直接開啟**：若啟用 GitHub Pages，或透過 [htmlpreview.github.io 線上預覽點此開啟](https://htmlpreview.github.io/?https://github.com/MilesYP/CLI-for-Beginner/blob/main/index.html) 即可直接在瀏覽器互動體驗**右下角三段權限開關**、**左側 Agent 右鍵標記未讀藍點**、**並排多媒體預覽**與**三合一用量面板**！

---

## ✨ 六大核心客製化亮點

| 功能亮點 | 解決痛點與實際效果 |
|---|---|
| **1. 底部三段權限開關**<br>（`custom-status` + `permission-guard.py`） | 在視窗最底部提供針對**當前對話框 session** 獨立生效的滑鼠點擊按鈕，並與三套 AI 狀態列及 `PreToolUse` / `PermissionRequest` Hook 即時連動：<br>• **`💬 每次都問`（預設，深石板藍 `#3B4252`）**：寫檔、改檔或執行指令前每次詢問（純讀檔自動放行）。<br>• **`🚧 刪改才問`（皇家亮藍 `#2563EB`）**：一般讀寫與測試自動放行；**只有遇到刪除檔案**（`rm`、`unlink`、`trash`）、**覆蓋既有檔案**或**危險強制指令**（`git reset --hard`、`git clean`、`mv -f`）才攔截詢問。<br>• **`🚀 最高權限`（烈焰橘紅 `#EA580C`）**：當前對話全速自動放行。 |
| **2. 並排共用預覽框 ＋ 右側 Files 自動跟隨**<br>（`cria-file-preview` + `cria-files-extended`） | • **預設並排、原地換圖**：按 `Cmd + 點擊` 終端機檔案連結（含 `file://`）或點右側 `Files` 檔案時，在右半邊並排開啟預覽；再點其他圖片／文件時**共用同一預覽框原地切換**。<br>• **自動跟隨目錄＋高亮**：預覽切換檔案時，右側 `Files` 自動切換至該媒體檔所在資料夾並高亮該檔，標題列提供 `↑`（上一層）與 `⌂`（回專案根目錄）。<br>• **四方向鍵切圖＋兩指捏合縮放＋PPT 簡報預覽**：支援 `← → ↑ ↓` 切圖、觸控板**兩指捏合（Pinch）**無段縮放，並內建 **`.pptx / .ppt` 16:9 簡報預覽器**（含單頁／連續／大綱模式、表格、內嵌圖片、講者備忘稿與 `Open in App ↗`）。 |
| **3. 左側 Agent 列右鍵「標記為未讀藍點」**<br>（`better-sidebar/views/agents.js`） | 對左側 `Agents` 清單中任一已讀 Agent 按**滑鼠右鍵**彈出選單，點選 **「🔵 標記為未讀（顯示藍點）」** 即可將空心圓環恢復為**未讀實心亮藍點**與亮白字體；下次左鍵點進該對話時自動恢復為已讀。 |
| **4. 三套 AI 統一彩色狀態列 ＋ 70% 轉紅警示**<br>（`statusline/*`） | Claude Code、`agy`、Codex 底部統一顯示：`[模型] [目前路徑] [Context 已用 %] [權限模式] [對話標題]`。<br>• **70% 警戒轉紅**：Context 達 `70%` 自動由灰轉紅。<br>• **`agy` 官方對話標題即時同步**：自動讀取 `~/.gemini/antigravity-cli/conversation_summaries.db` 官方生成標題並透過 PTY OSC 0 即時更新 Herdr 側欄、分頁與紫色狀態列色塊。 |
| **5. Codex 待複製內容標色 ＋ 高對比深色主題**<br>（`cli-beginner-dark.tmTheme` + `codex-AGENTS.md`） | 自動將 Codex 設為高對比深色主題 `cli-beginner-dark`，並規範 `📋 ：` 後方的待複製指令一律以亮青色膠囊與深藍底色醒目標示。 |
| **6. 左下三合一用量 ＋ Claude Credit 剩餘額度**<br>（`over9k-usage`） | 左下角一次掌握 **Claude `Pro`**（含 **`Credit Est.`** 預付額度即時剩餘美金與 1d/1w/2w/30d 每日長條圖）、**Codex `Plus`** 與 **Gemini `Pro`（agy）** 的 5h / 7d 配額進度條。 |

## 要改版面時

開一個 Claude 或 Codex 的 session，跟它說：

> 我要改 Herdr 版面，資料夾是 ~/Developer/CLI-for-Beginners，先讀裡面的 AGENTS.md。

接著描述想改什麼就好。AI 會照 [AGENTS.md](AGENTS.md) 的流程處理：先跟你討論，改完跑 `install.sh`、檢查錯誤，再截圖確認。不需要你自己執行任何指令。

## 長相

```
┌─────────────┬────────────────────────────────┬─────────────┐
│ Herdr       │ [分頁][分頁] +  Changes Files Plan ⋮      ▣ │  ← better-tabs ＋ 面板開關
├─────────────┼────────────────────────────────┼─────────────┤
│ Spaces      │                                │ 右側面板    │
│  （空間）   │      終端機（卡片樣式）         │ 一次顯示一個│
├─────────────┤                                │             │
│ Agents      │                                │             │
├─────────────┤                                │             │
│ Claude 用量 │                                │             │  ← over9k-usage
│ Codex  用量 │                                │             │
│ Gemini 用量 │                                │             │
├─────────────┼────────────────────────────────┴─────────────┤
│ Settings    │ 狀態列                                        │
└─────────────┴──────────────────────────────────────────────┘
```

| 區塊 | mod | 來源 |
|---|---|---|
| 空間（上）、Agent（下） | `better-sidebar`（`agents` view） | munza/herdr-mods（estro） |
| 分頁列與面板按鈕、右上面板開關 | `better-tabs`、`better-sidebar`（`panel-toggle` view） | munza/herdr-mods（estro） |
| 左下用量 | `over9k-usage` | herunan/herdr-over9k |
| 右側 Files | `cria-files-extended` ＋ 預覽分頁 `cria-file-preview` | gsydler/herdr-cria（整合 HTML／Mermaid／音訊／影片） |
| 右側 Changes | Herdr 內建 `changes` | Herdr |
| 右側 Plan（跟著 agent 終端機的任務） | `agent-plans` | dendenlarin/herdr-agent-plans |
| 右側 To-do（跟著專案的待辦） | `over9k-todos` | herunan/herdr-over9k |
| 底部狀態列與三段權限開關 | `custom-status` | 由 Herdr `workspace-status` 客製擴充 |

layout 由 Herdr 0.1.16 內建 `main` 改出（`layouts/estro9k.json`）；內建 `main` 不動。

## 安裝、切換、移除

```sh
cd ~/Developer/CLI-for-Beginners
sh install.sh                 # 安裝或更新（可重複執行；舊版先備份到 backups/<時間>/）
sh install.sh --no-statusline # 不碰 Claude／共用狀態列
sh install.sh --permission-only # 只更新權限判定與 Codex 狀態列提供者
sh uninstall.sh               # 切回 main 並移除；資料檔保留
```

切換 layout：Herdr 裡按 `Cmd+Shift+L`。卡住時按 `Ctrl+Option+Shift+Esc` 會回到預設 `main`。

## 已客製化功能與操作速查（防遺失紀錄）

這套設定的原始碼全部保存在本資料夾（`~/Developer/CLI-for-Beginners/`）。Herdr App 升級時只會重寫它自己的內建 `main` layout 與內建 mod，**不會覆蓋 `estro9k` 與自訂 mod**；就算換電腦或重置設定，只要跑一次 `sh install.sh` 就能 100% 還原。

### 1. 並排預覽與右側 Files 自動跟隨目錄（`cria-file-preview` ＋ `cria-files-extended`）
- **預設並排、不蓋住對話框**：
  - 在對話框按住 **`Cmd` + 點擊**圖片或檔案連結（支援一般路徑與 `file://` 超連結）、或在右側 `Files` 點擊檔案時，會在對話框右半邊**並排打開預覽框**。
  - 已連接 Plan 的 Codex 每輪也會收到 Herdr 預覽交付指引，包含接回的舊對話。對回覆中的原檔路徑按 `Cmd` + 點擊即可開啟。若想在 Herdr 選單啟動時一併套用 Codex 專用設定，可另跑 `sh install.sh --codex-preview-only`。已有不同的 `programs.json` 時，安裝器會提示先合併。
- **共用同一預覽框（原地換圖，不開新分頁）**：
  - 只要當前分頁已開著預覽框，再點其他圖片或檔案時會**直接在同一個預覽框原地切換**，不會越切越多欄，也不會跳去新分頁。
- **右側 `Files` 自動切換到媒體檔目錄＋高亮**：
  - 預覽框開啟或切換圖片時，右側 `Files` 會**自動切換到該圖片所在的資料夾**，並將正在預覽的檔案**高亮標示**。
  - 當 `Files` 不在專案根目錄時，標題列會出現 **`↑`**（回上一層）與 **`⌂`**（返回專案根目錄）按鈕。
  - 圖片預覽開著時也可按 **`⌂`** 回專案根目錄。換到下一個預覽檔案後，`Files` 會再次跟隨。
- **鍵盤方向鍵切圖＋觸控板兩指縮放**：
  - **鍵盤切圖**：預覽框或右側 `Files` 有焦點時，按鍵盤 **`←` / `→` / `↑` / `↓`**（或 `[` / `]`）直接切換上下一張圖片；按 **`Backspace`** 退回上一張看過的圖；點預覽框頂部 **`All` / `Media`** 可切換「全部檔案」或「只看圖片／文件／影音」。
  - **觸控板縮放**：游標移到圖片或 PDF 上，直接用**觸控板兩指張開／捏合（Pinch）**（或 `Cmd + 滾輪`）即可縮放；放大後用兩指滑動或滑鼠拖曳平移，點 **`Fit`** 恢復適應視窗。
- **`Auto` 自動預覽與 PPT 簡報預覽（`.pptx` / `.ppt`）**：
  - 點 `Files` 右上角 **`Auto`** 可展開類型篩選列（圖片／PDF/PPT／HTML／MD／影音／略過系統MD），當 agent 產出新檔案時會自動在並排預覽框更新。
  - **PPT / PPTX 簡報預覽器（`cria-file-preview/viewers/pptx.js`）**：點擊 `.pptx` 或 `.ppt` 即可在並排預覽框以 **16:9 投影片卡片**預覽（自動提取標題、多層級條列重點、表格、內嵌圖片與講者備忘稿），支援 **`單頁 | 連續 | 大綱`** 三種模式、`‹ 1 / N ›` 上下頁切換、觸控板兩指捏合縮放，以及 **`Open in App ↗`** 一鍵以 Keynote / PowerPoint 開啟。
  - **視覺化 HTML 網頁閱覽器（`cria-file-preview/viewers/html.js`）**：點擊 `.html` 檔案時，預設以 **Retina 2x 完整 CSS/JS 視覺排版畫面**渲染於並排預覽框內（不再只是純文字），支援 **`視覺網頁 | 文字 | Raw`** 切換、**`🖥 桌面 (1360px) | 📱 手機 (430px)`** 響應式視角切換、上下捲動、觸控板兩指捏合縮放，以及 **`Open in browser ↗`** 一鍵於瀏覽器開啟。

### 2. 左下三合一用量與 Claude Credit 剩餘額度（`over9k-usage`）
- **Claude `Pro`**：由 `~/.claude/statusline-cat.sh` 結尾呼叫 `~/.claude/herdr-usage-cache.sh` 寫入 `~/.cache/over9k/usage/claude.json`；支援讀取 `organizationType` 顯示 `Pro` 標籤，並根據 `~/.cache/over9k/usage/claude-credit.json` 基準點與 `api-cost.py` 追蹤 **`Credit Est.`** 預估剩餘額度。左下角的 Credit 列預設收起，點 Claude 用量列旁的 `$` 可展開或收合，再點 Credit 列可切換 1d / 1w / 2w / 30d 與查看每日長條圖。
- **Codex `Plus`**：直接讀取 `~/.codex/sessions/`，不需額外設定。
- **Gemini `Pro`（agy）**：由共用狀態列 `~/.config/ai-statusline/statusline.sh` 結尾呼叫 `~/.gemini/antigravity-cli/herdr-usage-cache.sh` 寫入 `~/.cache/over9k/usage/antigravity.json`。

### 3. 三套 Agent（Claude Code、agy、Codex）設定、三段權限開關、Hook 與 Credit 額度

本 repo 的 `statusline/` 與 `mods/` 已完整收錄三套 CLI 的共用狀態列、底部三段權限開關、對話標題腳本、Agent Plans Hook、Codex 複製標色設定以及 Claude Credit 額度計算程式：

- **底部狀態列三段權限開關（`mods/custom-status/` ＋ `statusline/permission-guard.py`）**：
  - 在 Herdr 視窗最底部狀態列右側提供針對**當前對話框 session** 獨立生效的三顆滑鼠點擊按鈕，並與每個 AI 終端機內的彩色狀態列即時連動（狀態儲存於 `~/.cache/over9k/usage/permissions.json`）：
    1. **`💬 每次都問`（預設，深石板藍底 `#3B4252`）**：寫入、修改檔案或執行終端機指令前，每次都會詢問你確認（純讀檔自動放行）。
    2. **`🚧 刪改才問`（皇家亮藍底 `#2563EB`）**：一般讀寫、改程式碼與跑測試自動放行；**只有遇到刪除檔案**（`rm`、`rmdir`、`unlink`、`trash`）、**覆蓋既有檔案**或**危險強制操作**（`mv -f`、`cp -f`、`git reset --hard`、`git clean`、`git checkout --`、`git push -f`）時才攔截並詢問你。
    3. **`🚀 最高權限`（烈焰橘紅底 `#EA580C`）**：當前對話 session 自動放行所有工具與指令。
- **左側 Agent 列右鍵選單「恢復成未讀樣式（藍點）」（`mods/better-sidebar/views/agents.js`）**：
  - 在左側 `Agents` 清單中對任一 Agent 按**滑鼠右鍵**會彈出下拉選單，可點選 **`標記為未讀（顯示藍點）`** 將已讀的空心灰圓環恢復為未讀實心藍點與亮白標題（並提供 **`標記為已讀（清除藍點）`** 與 **`釘選到最上方 / 取消釘選`**）；下次左鍵點擊該 Agent 查看對話時會自動恢復為已讀。
- **左側 Agent 釘選改為空間內置頂（`mods/better-sidebar/views/agents.js`，2026-12-03）**：
  - 依空間分組時，釘選的對話留在原本的空間、排在該空間第一個，名稱旁顯示小圖釘；不再另開「Pinned」區塊。只有「Priority」排序（沒有空間分組）才集中到 Pinned。
- **分頁名稱跟著 AI 對話主題（`mods/better-tabs/actions/names.js`，2026-12-03）**：
  - 分頁名稱若剛好是 AI 程式名（Claude Code、Codex、Antigravity 等，新增選單開分頁時的預設名），一律當成自動命名，會繼續跟著對話主題更新；AI 還沒啟動完成前不判定「手動命名」。你自己改過的名字仍保留不動。
- **右上工具列（`layouts/estro9k.json` ＋ `mods/better-tabs/views/menu.js`，2026-12-03）**：
  - 順序為 To-do → Changes → Files → Plan，To-do 預設隱藏。
  - `⋮` 列出全部功能，每項前有勾選框，點一下就顯示或隱藏，選單不會關閉，可連續調整；設定依 layout 記住（`shared` 的 `better-tabs.toolbar`）。
- **Codex 複製內容自動標色與深色主題（`statusline/codex-AGENTS.md` ＋ `cli-beginner-dark.tmTheme`）**：
  - `install.sh` 會自動安裝 `~/.codex/themes/cli-beginner-dark.tmTheme` 並將 `~/.codex/config.toml` 的 `theme` 設為 `"cli-beginner-dark"`（為多行複製區塊加上深藍底色與亮青色文字），同時更新 `~/.codex/AGENTS.md` 規定 `📋 ：` 後方的待複製內容一律以反引號包住上色。
- **共用彩色狀態列（`statusline/`）**：
  - 統一顯示：`[模型] [目前路徑] [Context 已用百分比（達 70% 自動轉紅）] [對話標題]`，配色定義於 `statusline/palette.json`。
  - **Claude Code（`~/.claude/settings.json`）**：
    ```json
    {
      "statusLine": {
        "type": "command",
        "command": "sh \"$HOME/.config/ai-statusline/statusline.sh\" claude"
      }
    }
    ```
  - **Antigravity CLI `agy`（`~/.gemini/antigravity-cli/settings.json`）**：
    - 固定輸入框於畫面底部：在 `agy` 內輸入 `/config` 將 **`Rendering Mode`** 設為 **`full screen (altscreen)`**。
    - 狀態列與分頁標題（讓 Herdr 側欄顯示 `agy` 對話主題）：
      ```json
      {
        "statusLine": {
          "enabled": true,
          "type": "command",
          "command": "~/.gemini/antigravity-cli/statusline.sh"
        },
        "title": {
          "command": "~/.gemini/antigravity-cli/title.sh"
        }
      }
      ```
  - **Codex CLI（`~/.codex/config.toml`）**：
    - 使用 `statusline/codex_statusline.py` 作為 MCP statusline provider（在 Codex 內執行 `/statusline` → 選擇 **AI 狀態列**）。
- **Agent Plans 任務同步 Hook（`mods/agent-plans/hook/plan.py`）**：
  - 已內建在 `mods/agent-plans/hook/plan.py` 中。在 Herdr 右側 **Plan** 面板點右上角 `⚙` → 按下 Claude Code 或 Codex 的 **Connect**，面板就會自動幫你把 `plan.py` 掛進 `~/.claude/settings.json` 的 `hooks`（或 `~/.codex/config.toml`），即時同步 Agent 的 TodoWrite / Plan 進度。
- **Claude Credit 剩餘額度設定（`mods/over9k-usage/api-cost.py`）**：
  - 計算邏輯已內建於 `mods/over9k-usage/api-cost.py` 與 `main.js`。
  - 欲初始化或校準你的 Claude 預付額度基準點，將 `statusline/claude-credit.example.json` 複製為 `~/.cache/over9k/usage/claude-credit.json` 並填入當下餘額與時間：
    ```json
    {
      "balance": 46.53,
      "as_of": "2026-11-24T00:19:00+08:00"
    }
    ```
    Herdr 左下角的 `Credit Est.` 就會從該時間點起自動扣除本機對話新增的 Token 估算花費，顯示即時預估剩餘金額。

## 各面板注意事項

- **Plan**：在面板 ⚙ 裡按對應 CLI 的 Connect，即可連接 Claude Code、Codex 或 Antigravity CLI。連接器會備份對應的設定，再按一次可移除。資料在 `~/.config/herdr-app/data/agent-plans/`，一週未更新自動刪。
  - **子代理** 縮排在對應的 Plan 步驟下。能辨識派工關係時，下一層子代理會再縮排一層。點列可展開其分支及 CLI 回報的完整步驟清單。主進度條只計算主步驟；缺少對應任務的子代理顯示在主步驟末尾。Antigravity CLI 也能顯示原 Plan 中以 `[子代理]` 標記的列，其內建 `/agents` 可查看更多狀態。
  - 已連線的 CLI 在 Plan 設定顯示 ↻ 時，可按一次更新事件設定。Codex 若要求信任新事件，從 `/hooks` 核准。重新開啟 CLI 對話再測試派工。
  - 進行中和已完成的計畫都可清除。點 `Clear` 會顯示 `Clear?`，3 秒內再點一次才會清除目前終端的計畫與已記錄的 CLI 子代理事件，逾時會恢復成 `Clear`。清除後可在同一個對話繼續工作，新的計畫會再次出現在面板。
  - 已連接的 AI 每輪自行判斷是否需要拆步驟。拆步驟時即把工作計畫同步到 Plan，涵蓋調查、規劃、除錯、實作與驗證，並隨進度更新。單純問答可直接回答。若原生任務工具不可用，AI 可用 mod 自帶的 `plan.py set` 和 `plan.py next` 更新面板。
  - 接回 Codex 舊對話時，Plan 會向 Herdr 查詢現行終端。舊終端已關閉時，會依工作目錄與對話資訊重新定位分頁。
  - Antigravity CLI 透過原生 `update_steps` 更新 Plan。
- **權限模式**由終端專屬設定優先決定。沒有終端專屬設定時，權限 hook 與 Codex 狀態列會從目前目錄向上查找最近的設定，避免切入子目錄後跳回預設值。
- **To-do**：清單存在 `~/.local/share/over9k/todos/<專案>.md`，不寫進專案。例外：專案原本就有 `TODO.md` 時，打勾會同步劃掉相同文字那行；在「From TODO.md」刪建議會刪掉那行；開啟某專案的 Sync 會建立 `TODO.md`（並加進 `.git/info/exclude`）。
  - 面板上「Let agents keep these lists → Set up」需要 over9k 的 Options mod（沒安裝），按了只會失敗、不會改任何檔案。若日後要讓 agent 自動記待辦，需另外評估：它會寫 `~/.claude/CLAUDE.md`、`~/.codex/AGENTS.md` 與 hook。

## 第三方來源版本

| repo | commit | 取用內容 | 授權 |
|---|---|---|---|
| github.com/munza/herdr-mods | `f3e7881`（2026-11-23） | `better-sidebar`（**已客製**：Agent 列右鍵下拉選單標記未讀藍點／已讀／釘選）、`better-tabs`（**已修改**：分頁自動命名誤判、⋮ 顯示／隱藏清單） | `mods/LICENSE-herdr-mods` |
| github.com/herunan/herdr-over9k | `193e9cc`（2026-11-21） | `over9k-usage`（**已深度客製**：Claude `Pro` 標籤與 `Credit Est.` 剩餘額度追蹤）、`over9k-todos`（未修改） | `mods/LICENSE-herdr-over9k` |
| github.com/dendenlarin/herdr-agent-plans | `b48d853`（2026-11-20） | `mods/agent-plans`（已修改：清除確認、三套 CLI 計畫同步、子代理顯示） | `mods/LICENSE-herdr-agent-plans` |
| github.com/gsydler/herdr-cria | `6cff06a`（2026-11-23） | `cria-files-extended`（**已深度客製**：並排／分頁切換、自動跟隨預覽檔目錄＋高亮＋`↑`/`⌂` 導覽、方向鍵切檔、`Auto` 自動預覽篩選 UI）、`cria-file-preview`（**已深度客製**：同分頁並排共用預覽框原地換檔、`Cmd+點擊` 含 `file://` 連結攔截、`All`/`Media` 與四方向鍵切檔、觸控板兩指捏合 `on_pinch` 縮放） | `mods/LICENSE-herdr-cria` |
| github.com/jjongkwann/herdr-files-plus | `7563016`（2026-11-23） | HTML 結構預覽＋瀏覽器外開、Markdown Mermaid 離線渲染（整合進 `cria-file-preview`） | `mods/LICENSE-herdr-files-plus-jjong` |
| github.com/ondrapopik/herdr-files-plus | `a21720e`（2026-11-23） | 音訊內嵌播放條（`ffplay`）與影片外開邏輯（整合進 `cria-file-preview`） | `mods/LICENSE-herdr-files-plus-ondra` |

> ⚠️ **防覆蓋提醒**：`cria-files-extended`、`cria-file-preview`、`over9k-usage`、`better-sidebar`、`custom-status` 與 `agent-plans` 均包含客製化功能，**不可直接拿上游 repo 原版覆蓋**。`better-tabs` 也已客製，不再跟隨上游；`over9k-todos` 若需更新，可下載對應資料夾覆蓋後執行 `sh install.sh`。

## 資料夾

```
HerdrSetup/
  README.md                 本檔（給人看）
  AGENTS.md                 給 AI 的修改規則（Claude、Codex 共用）
  CLAUDE.md                 Claude 入口，指向 AGENTS.md
  install.sh / uninstall.sh
  evidence/                 安裝驗收截圖
  layouts/estro9k.json
  mods/<7 個 mod>/ 與 LICENSE-*（含 agent-plans/hook/plan.py 與 over9k-usage/api-cost.py）
  statusline/
    ai-statusline.sh        三套 CLI 共用彩色狀態列（安裝至 ~/.config/ai-statusline/statusline.sh）
    palette.json            三套 CLI 共用色盤與 70% Context 警示門檻
    codex_statusline.py     Codex 專用 MCP 狀態列 provider
    claude-usage-cache.sh   Claude 用量快取腳本（安裝為 ~/.claude/herdr-usage-cache.sh）
    agy-usage-cache.sh      agy 用量快取腳本（安裝為 ~/.gemini/antigravity-cli/herdr-usage-cache.sh）
    agy-statusline.sh       agy 狀態列入口（安裝為 ~/.gemini/antigravity-cli/statusline.sh）
    agy-title.sh            agy 對話標題腳本（安裝為 ~/.gemini/antigravity-cli/title.sh）
    claude-credit.example.json  Claude Credit 剩餘額度基準檔範本（可複製至 ~/.cache/over9k/usage/claude-credit.json）
  backups/<時間>/           install.sh 覆蓋前的本機備份（已由 .gitignore 排除不上傳）
```

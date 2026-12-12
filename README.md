# 韋柏言｜個人簡歷網站

輔仁大學「計算機概論」專案實作：個人簡歷網頁設計與 Git / GitHub 實作驗收。

- 製作方式：本網站由我與 AI（Claude）共同創作，內容與需求由我提供，並以 Git / GitHub 管理版本。
- 網站預覽：https://weipoyen970211.github.io/portfolio-resume/
- Repo：https://github.com/weipoyen970211/portfolio-resume

## 專案結構

```
index.html        單頁式個人簡歷（About / Skills / Experience / Projects / Contact）
style.css         樣式（含響應式、hover 與捲動動畫）
script.js         平滑捲動、導覽列高亮、捲動淡入
assets/mark.svg 品牌標誌（favicon 與首頁標誌）
assets/photo.jpg 首頁大頭照（取自自我介紹履歷圖）
- assets/cert-*.jpg 四張證照圖（已遮蔽出生日期、身分證字號、Email 與報名編號），用於「證照」區的捲動動畫
- assets/proj-*.jpg 作品卡片圖（取自各專案畫面與學習歷程；車趟系統截圖中的客戶資料已模糊處理；醫療科技自主學習一張取自三份 ewant 修課證明，已裁掉簽名與認證字號）
```

## 功能重點

- 響應式設計：含 `<meta name="viewport" content="width=device-width, initial-scale=1.0">`，寬度 < 600px 時改為單欄。
- 互動與動畫：錨點平滑捲動、導覽列高亮、卡片與時間軸 hover 動畫、技能進度條捲動展開。

## Git / GitHub 流程紀錄

| 項目 | 內容 |
| --- | --- |
| 功能分支 + PR | `feature/projects-section` → [PR #1](https://github.com/weipoyen970211/portfolio-resume/pull/1)（已合併） |
| A 版（進度條） | `feature/skills-bars` → [PR #3](https://github.com/weipoyen970211/portfolio-resume/pull/3)（**已合併**） |
| B 版（標籤雲） | `feature/skills-tags` → [PR #2](https://github.com/weipoyen970211/portfolio-resume/pull/2)（**未合併，保留對照**） |
| 版本回復 | 使用 `git revert`（見下方說明） |
| 部署 | GitHub Pages，來源為 `main` 分支 |

## A/B 版本實驗：Skills 區塊

- **A：進度條版**（`feature/skills-bars`）
- **B：標籤雲版**（`feature/skills-tags`）

**採用 A（進度條版）的原因：**

1. 進度條可以直接看出各項技能之間熟悉程度的高低，比較直覺。
2. 捲動進入畫面時會有展開動畫，與整站的互動風格一致。
3. 在手機窄螢幕下也能維持單欄、整齊排列。

**未採用 B（標籤雲版）的原因：**

1. 只靠標籤大小區分程度，不易精準比較。
2. 標籤換行後的排版較雜，視覺重心不夠集中。

B 版的 PR 保留未合併，作為 A/B 實驗的對照紀錄。

## 版本回復（git revert）

我在這次作業中使用 `git revert` 回復某個 commit，原因是……我嘗試把網站背景改成淺色主題（commit `fad4265`，`style: try light background theme`），但文字顏色仍是淺色，導致內容幾乎無法閱讀。因為這個 commit 已經在 `main` 上，所以我不用 `reset` 改寫歷史，而是用 `git revert` 建立一個反向 commit（`604312b`）把它還原，這樣歷史紀錄仍然完整保留，也方便日後追溯這次嘗試。

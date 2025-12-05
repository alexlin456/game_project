# 🎮 配對卡牌遊戲

一個使用 HTML、CSS 和 JavaScript 製作的配對卡牌遊戲，具有發牌動畫和卡牌翻轉效果。

## ✨ 功能特色

- 🎯 **配對遊戲機制**：翻轉卡牌找出所有配對
- 🎬 **發牌動畫**：遊戲開始時卡牌依次發出的動畫效果
- 🔄 **翻轉動畫**：流暢的 3D 卡牌翻轉效果
- ⏱️ **計時功能**：記錄完成遊戲所需時間
- 📊 **移動計數**：追蹤翻轉次數
- 🎉 **勝利提示**：完成遊戲後顯示成績
- 📱 **響應式設計**：支援手機、平板和電腦

## 🚀 如何部署到 GitHub Pages

### 步驟 1：創建 GitHub 倉庫

1. 登入您的 GitHub 帳號
2. 點擊右上角的 "+" 按鈕，選擇 "New repository"
3. 輸入倉庫名稱（例如：`matching-game`）
4. 選擇 "Public"（公開倉庫才能使用免費的 GitHub Pages）
5. **不要**勾選 "Initialize this repository with a README"
6. 點擊 "Create repository"

### 步驟 2：上傳文件到 GitHub

#### 方法 A：使用 Git 命令列（推薦）

在終端機中執行以下命令：

```bash
# 進入專案目錄
cd /Users/alex/game_project

# 初始化 Git 倉庫
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit: 配對卡牌遊戲"

# 添加遠端倉庫（將 YOUR_USERNAME 和 YOUR_REPO_NAME 替換為您的實際值）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

#### 方法 B：使用 GitHub 網頁介面

1. 在您的 GitHub 倉庫頁面，點擊 "uploading an existing file"
2. 將 `index.html`、`styles.css`、`script.js` 和 `README.md` 拖放到頁面上
3. 點擊 "Commit changes"

### 步驟 3：啟用 GitHub Pages

1. 進入您的 GitHub 倉庫
2. 點擊右上角的 "Settings"（設定）
3. 在左側選單中找到 "Pages"
4. 在 "Source" 部分，選擇：
   - Branch: `main`（或 `master`）
   - Folder: `/ (root)`
5. 點擊 "Save"
6. GitHub 會生成一個網址，格式為：
   ```
   https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
   ```

### 步驟 4：訪問您的遊戲

等待幾分鐘讓 GitHub Pages 部署完成，然後訪問您的遊戲網址即可開始遊玩！

## 📁 文件結構

```
game_project/
├── index.html      # 主 HTML 文件
├── styles.css      # 樣式表
├── script.js       # 遊戲邏輯
└── README.md       # 說明文件
```

## 🎮 遊戲玩法

1. 點擊任意卡牌翻轉它
2. 再點擊另一張卡牌
3. 如果兩張卡牌相同，它們會保持翻轉並標記為已匹配
4. 如果不同，它們會自動翻回背面
5. 找出所有配對即可完成遊戲！

## 🛠️ 本地測試

如果想在本地測試遊戲，可以：

1. 直接在瀏覽器中打開 `index.html` 文件
2. 或使用本地伺服器（推薦）：
   ```bash
   # 使用 Python 3
   python3 -m http.server 8000
   
   # 或使用 Node.js 的 http-server
   npx http-server
   ```
   然後在瀏覽器中訪問 `http://localhost:8000`

## 📝 技術說明

- **HTML5**：遊戲結構
- **CSS3**：樣式、動畫和響應式設計
- **JavaScript (ES6+)**：遊戲邏輯和互動

## 🎨 自訂修改

您可以輕鬆修改遊戲：

- **卡牌數量**：在 `script.js` 中修改 `CARD_VALUES` 陣列
- **卡牌圖案**：更改 `CARD_VALUES` 中的 emoji 或文字
- **顏色主題**：在 `styles.css` 中修改漸層顏色
- **動畫速度**：調整 CSS 中的 `transition` 和 `animation` 時間

## 📄 授權

此專案為開源專案，可自由使用和修改。

---

祝您遊戲愉快！🎉


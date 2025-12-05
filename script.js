// 遊戲配置
const ALL_CARD_VALUES = ['🎮', '🎯', '🎲', '🎨', '🎪', '🎭', '🎸', '🎺', '🎹', '🎤', '🎧', '🎬', '🎯', '🎲', '🎳', '🎰', '🎪', '🎭'];

// 難度配置
const DIFFICULTY_CONFIG = {
    easy: {
        rows: 2,
        cols: 4,
        pairs: 4,
        name: 'easy'
    },
    medium: {
        rows: 4,
        cols: 4,
        pairs: 8,
        name: 'medium'
    },
    hard: {
        rows: 6,
        cols: 6,
        pairs: 18,
        name: 'hard'
    }
};

// 遊戲狀態
let currentDifficulty = 'easy';
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval = null;
let gameStarted = false;
let canFlip = true;

// DOM 元素
const gameContainer = document.getElementById('game-container');
const timerElement = document.getElementById('timer');
const movesElement = document.getElementById('moves');
const restartBtn = document.getElementById('restart-btn');
const winModal = document.getElementById('win-modal');
const finalTimeElement = document.getElementById('final-time');
const finalMovesElement = document.getElementById('final-moves');
const playAgainBtn = document.getElementById('play-again-btn');
const difficultyButtons = document.querySelectorAll('.difficulty-btn');

/**
 * 獲取當前難度等級所需的卡牌值陣列
 * 
 * @description 根據當前選擇的難度等級（易、中、難），從所有可用的卡牌值中
 * 截取對應數量的卡牌值。易模式需要4對（8張），中模式需要8對（16張），
 * 難模式需要18對（36張）。
 * 
 * @returns {string[]} 返回當前難度所需的卡牌值陣列，每個值代表一種卡牌圖案
 * 
 * @example
 * // 如果當前難度是 'easy'，返回前4個卡牌值
 * const cardValues = getCardValuesForDifficulty();
 * // 返回: ['🎮', '🎯', '🎲', '🎨']
 */
function getCardValuesForDifficulty() {
    const config = DIFFICULTY_CONFIG[currentDifficulty];
    return ALL_CARD_VALUES.slice(0, config.pairs);
}

/**
 * 初始化遊戲，重置所有遊戲狀態並創建新的卡牌佈局
 * 
 * @description 這是遊戲的核心初始化函數，負責：
 * 1. 重置所有遊戲狀態變數（卡牌陣列、翻轉狀態、計數器等）
 * 2. 清空遊戲容器並更新難度樣式
 * 3. 停止並重置計時器
 * 4. 根據當前難度生成對應數量的卡牌
 * 5. 洗牌並創建卡牌 DOM 元素
 * 6. 執行發牌動畫
 * 
 * 此函數會在遊戲開始、重新開始或切換難度時被調用。
 * 
 * @returns {void} 此函數不返回任何值
 */
function initGame() {
    // 重置遊戲狀態
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    timer = 0;
    gameStarted = false;
    canFlip = true;
    
    // 清空容器
    gameContainer.innerHTML = '';
    
    // 更新難度樣式
    updateDifficultyStyle();
    
    // 更新顯示
    updateTimer();
    updateMoves();
    winModal.classList.remove('show');
    
    // 停止計時器
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    // 獲取當前難度的卡牌值
    const cardValues = getCardValuesForDifficulty();
    
    // 創建卡牌陣列（每張卡牌出現兩次）
    const cardPairs = [...cardValues, ...cardValues];
    
    // 洗牌
    shuffleArray(cardPairs);
    
    // 創建卡牌元素
    cardPairs.forEach((value, index) => {
        createCard(value, index);
    });
    
    // 發牌動畫
    dealCards();
}

/**
 * 更新遊戲容器的 CSS 類別以匹配當前難度等級
 * 
 * @description 根據當前選擇的難度等級，為遊戲容器添加對應的 CSS 類別。
 * 這些類別會控制卡牌的網格佈局（列數）：
 * - 易模式：4列網格
 * - 中模式：4列網格
 * - 難模式：6列網格
 * 
 * CSS 類別格式為 `difficulty-{難度名稱}`，例如 `difficulty-easy`。
 * 
 * @returns {void} 此函數不返回任何值
 */
function updateDifficultyStyle() {
    gameContainer.className = 'game-container';
    gameContainer.classList.add(`difficulty-${currentDifficulty}`);
}

/**
 * 使用 Fisher-Yates 洗牌算法隨機打亂陣列元素的順序
 * 
 * @description 這是一個原地洗牌函數，使用 Fisher-Yates 洗牌算法（也稱為
 * Knuth 洗牌算法）來隨機重新排列陣列中的元素。該算法保證每個排列出現的
 * 機率相等，是一種公平且高效的洗牌方法。
 * 
 * 算法原理：從陣列的最後一個元素開始，每次隨機選擇一個位置（包括當前位置），
 * 然後交換這兩個位置的元素，直到處理完所有元素。
 * 
 * @param {Array} array - 需要洗牌的陣列，函數會直接修改此陣列（原地操作）
 * 
 * @returns {void} 此函數不返回任何值，直接修改輸入的陣列
 * 
 * @example
 * const cards = ['A', 'B', 'C', 'D'];
 * shuffleArray(cards);
 * // cards 現在可能是: ['C', 'A', 'D', 'B'] 或其他隨機順序
 */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

/**
 * 創建單張卡牌的 DOM 元素並添加到遊戲容器中
 * 
 * @description 此函數負責創建完整的卡牌 DOM 結構，包括：
 * 1. 外層卡牌容器（.card）
 * 2. 內層翻轉容器（.card-inner）
 * 3. 卡牌正面（.card-front，顯示問號）
 * 4. 卡牌背面（.card-back，顯示卡牌值）
 * 
 * 創建的卡牌會自動添加點擊事件監聽器，並在初始狀態下顯示發牌動畫。
 * 卡牌會被添加到全局 cards 陣列中以便後續管理。
 * 
 * @param {string} value - 卡牌的值（圖案），例如 '🎮'、'🎯' 等
 * @param {number} index - 卡牌在陣列中的索引位置，用於設置發牌動畫的延遲時間
 * 
 * @returns {void} 此函數不返回任何值，直接操作 DOM 並修改全局 cards 陣列
 */
function createCard(value, index) {
    const card = document.createElement('div');
    card.className = 'card dealing';
    card.dataset.value = value;
    card.dataset.index = index;
    
    const cardInner = document.createElement('div');
    cardInner.className = 'card-inner';
    
    const cardFront = document.createElement('div');
    cardFront.className = 'card-face card-front';
    
    const cardBack = document.createElement('div');
    cardBack.className = 'card-face card-back';
    cardBack.textContent = value;
    
    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);
    
    // 添加點擊事件
    card.addEventListener('click', () => handleCardClick(card));
    
    gameContainer.appendChild(card);
    cards.push(card);
}

/**
 * 執行發牌動畫效果，讓卡牌依次從上方飛入並顯示
 * 
 * @description 此函數為所有卡牌添加發牌動畫效果。每張卡牌會根據其在陣列中的
 * 位置設置不同的動畫延遲時間，創造出卡牌依次出現的視覺效果。
 * 
 * 動畫流程：
 * 1. 每張卡牌初始狀態為 `dealing` 類別（隱藏且位於上方）
 * 2. 根據索引設置遞增的延遲時間（每張卡牌延遲 50ms）
 * 3. 移除 `dealing` 類別觸發 CSS 動畫
 * 4. 所有卡牌動畫完成後，允許玩家開始點擊卡牌
 * 
 * @returns {void} 此函數不返回任何值
 */
function dealCards() {
    cards.forEach((card, index) => {
        // 設置延遲，讓卡牌依次出現
        setTimeout(() => {
            card.style.animationDelay = `${index * 0.05}s`;
            card.classList.remove('dealing');
        }, index * 50);
    });
    
    // 發牌完成後，允許點擊
    setTimeout(() => {
        canFlip = true;
    }, cards.length * 50 + 500);
}

/**
 * 處理玩家點擊卡牌的事件
 * 
 * @description 這是卡牌點擊事件的主要處理函數，負責：
 * 1. 驗證點擊是否有效（檢查卡牌狀態和遊戲狀態）
 * 2. 如果是第一次點擊，啟動計時器
 * 3. 翻轉被點擊的卡牌
 * 4. 將卡牌添加到已翻轉卡牌陣列
 * 5. 如果已翻轉兩張卡牌，觸發匹配檢查
 * 
 * 點擊無效的情況：
 * - 遊戲不允許翻轉（canFlip 為 false）
 * - 卡牌已經翻轉
 * - 卡牌已經匹配
 * - 已經有兩張卡牌正在等待匹配檢查
 * 
 * @param {HTMLElement} card - 被點擊的卡牌 DOM 元素
 * 
 * @returns {void} 此函數不返回任何值
 */
function handleCardClick(card) {
    // 如果已經翻轉、已匹配、或正在處理，則不響應
    if (!canFlip || 
        card.classList.contains('flipped') || 
        card.classList.contains('matched') ||
        flippedCards.length >= 2) {
        return;
    }
    
    // 開始計時
    if (!gameStarted) {
        startTimer();
        gameStarted = true;
    }
    
    // 翻轉卡牌
    flipCard(card);
    
    // 添加到已翻轉卡牌陣列
    flippedCards.push(card);
    
    // 如果翻轉了兩張卡牌，檢查是否匹配
    if (flippedCards.length === 2) {
        canFlip = false;
        moves++;
        updateMoves();
        
        setTimeout(() => {
            checkMatch();
        }, 800);
    }
}

/**
 * 翻轉單張卡牌，顯示卡牌的正面內容
 * 
 * @description 此函數通過為卡牌元素添加 `flipped` CSS 類別來觸發翻轉動畫。
 * CSS 中的翻轉動畫會將卡牌從背面（顯示問號）翻轉到正面（顯示卡牌值）。
 * 
 * 翻轉動畫由 CSS 的 `transform: rotateY(180deg)` 實現，創造出 3D 翻轉效果。
 * 
 * @param {HTMLElement} card - 需要翻轉的卡牌 DOM 元素
 * 
 * @returns {void} 此函數不返回任何值
 */
function flipCard(card) {
    card.classList.add('flipped');
}

/**
 * 檢查兩張已翻轉的卡牌是否匹配
 * 
 * @description 此函數比較當前已翻轉的兩張卡牌的值，判斷它們是否匹配：
 * 
 * 如果匹配成功：
 * - 為兩張卡牌添加 `matched` 類別（標記為已匹配，禁用點擊）
 * - 增加已匹配對數計數器
 * - 檢查是否完成所有配對，如果完成則結束遊戲
 * - 清空已翻轉卡牌陣列，允許繼續翻轉其他卡牌
 * 
 * 如果匹配失敗：
 * - 移除兩張卡牌的 `flipped` 類別，讓它們翻回背面
 * - 延遲 500ms 後清空已翻轉卡牌陣列，允許玩家繼續遊戲
 * 
 * 此函數會在玩家翻轉第二張卡牌後延遲 800ms 被調用，讓玩家有時間看清卡牌內容。
 * 
 * @returns {void} 此函數不返回任何值
 */
function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.dataset.value === card2.dataset.value) {
        // 匹配成功
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        
        // 檢查是否完成遊戲
        const config = DIFFICULTY_CONFIG[currentDifficulty];
        if (matchedPairs === config.pairs) {
            endGame();
        } else {
            // 繼續遊戲
            flippedCards = [];
            canFlip = true;
        }
    } else {
        // 不匹配，翻回背面
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        
        // 延遲後允許繼續翻轉
        setTimeout(() => {
            flippedCards = [];
            canFlip = true;
        }, 500);
    }
}

/**
 * 啟動遊戲計時器
 * 
 * @description 此函數啟動一個間隔計時器，每秒執行一次，用於追蹤遊戲進行時間。
 * 計時器會：
 * 1. 每秒將 timer 變數加 1
 * 2. 更新計時器在頁面上的顯示
 * 
 * 計時器使用 setInterval 實現，計數器 ID 會保存在全局變數 timerInterval 中，
 * 以便後續可以停止計時器。
 * 
 * 注意：此函數只會在玩家第一次點擊卡牌時被調用，避免在發牌動畫期間計時。
 * 
 * @returns {void} 此函數不返回任何值
 */
function startTimer() {
    timerInterval = setInterval(() => {
        timer++;
        updateTimer();
    }, 1000);
}

/**
 * 更新頁面上計時器的顯示文字
 * 
 * @description 此函數將內部計時器變數（以秒為單位）轉換為 MM:SS 格式的字符串，
 * 並更新頁面上計時器元素的顯示內容。
 * 
 * 時間格式：
 * - 分鐘和秒數都會補零到兩位數（例如：05:03 而不是 5:3）
 * - 使用 padStart 方法確保格式一致
 * 
 * @returns {void} 此函數不返回任何值，直接更新 DOM 元素
 */
function updateTimer() {
    const minutes = Math.floor(timer / 60).toString().padStart(2, '0');
    const seconds = (timer % 60).toString().padStart(2, '0');
    timerElement.textContent = `${minutes}:${seconds}`;
}

/**
 * 更新頁面上移動次數的顯示
 * 
 * @description 此函數將全局變數 moves（記錄玩家翻轉卡牌的次數）更新到頁面上
 * 對應的 DOM 元素中。每次玩家翻轉兩張卡牌進行匹配嘗試時，移動次數會增加。
 * 
 * 移動次數的計算：每次翻轉兩張卡牌算作一次移動，無論匹配成功與否。
 * 
 * @returns {void} 此函數不返回任何值，直接更新 DOM 元素
 */
function updateMoves() {
    movesElement.textContent = moves;
}

/**
 * 結束遊戲並顯示勝利彈窗
 * 
 * @description 當玩家完成所有卡牌配對時，此函數會被調用來結束遊戲。
 * 函數執行以下操作：
 * 1. 停止計時器（清除 setInterval）
 * 2. 計算並格式化遊戲時間（MM:SS 格式）
 * 3. 更新勝利彈窗中的最終時間和移動次數
 * 4. 延遲 500ms 後顯示勝利彈窗，讓玩家看到最後一對卡牌匹配的動畫
 * 
 * 勝利彈窗會顯示：
 * - 完成遊戲所用的時間
 * - 總共的移動次數
 * - "再玩一次" 按鈕
 * 
 * @returns {void} 此函數不返回任何值
 */
function endGame() {
    // 停止計時器
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    // 顯示勝利彈窗
    const minutes = Math.floor(timer / 60).toString().padStart(2, '0');
    const seconds = (timer % 60).toString().padStart(2, '0');
    finalTimeElement.textContent = `${minutes}:${seconds}`;
    finalMovesElement.textContent = moves;
    
    setTimeout(() => {
        winModal.classList.add('show');
    }, 500);
}

/**
 * 切換遊戲難度等級並重新初始化遊戲
 * 
 * @description 此函數允許玩家在遊戲進行中或開始前切換難度等級。
 * 函數執行以下操作：
 * 1. 檢查新難度是否與當前難度相同，如果相同則直接返回
 * 2. 更新全局變數 currentDifficulty
 * 3. 更新所有難度選擇按鈕的視覺狀態（高亮當前選擇的難度）
 * 4. 調用 initGame() 重新初始化遊戲，使用新的難度設置
 * 
 * 難度選項：
 * - 'easy': 易模式，4×2 網格，4對卡牌（8張）
 * - 'medium': 中模式，4×4 網格，8對卡牌（16張）
 * - 'hard': 難模式，6×6 網格，18對卡牌（36張）
 * 
 * @param {string} difficulty - 要切換到的難度等級，必須是 'easy'、'medium' 或 'hard' 之一
 * 
 * @returns {void} 此函數不返回任何值
 * 
 * @example
 * // 切換到中等難度
 * changeDifficulty('medium');
 */
function changeDifficulty(difficulty) {
    if (difficulty === currentDifficulty) return;
    
    currentDifficulty = difficulty;
    
    // 更新按鈕狀態
    difficultyButtons.forEach(btn => {
        if (btn.dataset.difficulty === difficulty) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // 重新初始化遊戲
    initGame();
}

// 事件監聽器
restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', () => {
    winModal.classList.remove('show');
    initGame();
});

// 難度選擇按鈕事件
difficultyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        changeDifficulty(btn.dataset.difficulty);
    });
});

// 初始化遊戲
initGame();


// --- 【第 5, 6, 7 課單字庫】 ---
const vocabulary = [
    { kana: "いきます", kanji: "行きます", zh: "去", cat: "第5課 動詞" },
    { kana: "きます", kanji: "来ます", zh: "來", cat: "第5課 動詞" },
    { kana: "かえります", kanji: "帰ります", zh: "回家、回去", cat: "第5課 動詞" },
    { kana: "がっこう", kanji: "学校", zh: "學校", cat: "第5課 場所" },
    { kana: "スーパー", kanji: "", zh: "超市", cat: "第5課 場所" },
    { kana: "えき", kanji: "駅", zh: "車站", cat: "第5課 場所" },
    { kana: "ひこうき", kanji: "飛行機", zh: "飛機", cat: "第5課 交通" },
    { kana: "ふね", kanji: "船", zh: "船", cat: "第5課 交通" },
    { kana: "でんしゃ", kanji: "電車", zh: "電車", cat: "第5課 交通" },
    { kana: "ちかてつ", kanji: "地下鉄", zh: "地下鐵", cat: "第5課 交通" },
    { kana: "しんかんせん", kanji: "新幹線", zh: "新幹線", cat: "第5課 交通" },
    { kana: "バス", kanji: "", zh: "公車", cat: "第5課 交通" },
    { kana: "タクシー", kanji: "", zh: "計程車", cat: "第5課 交通" },
    { kana: "じてんしゃ", kanji: "自転車", zh: "腳踏車", cat: "第5課 交通" },
    { kana: "あるいて", kanji: "歩いて", zh: "步行", cat: "第5課 交通" },
    { kana: "ともだち", kanji: "友達", zh: "朋友", cat: "第5課 名詞" },
    { kana: "かぞく", kanji: "家族", zh: "家人", cat: "第5課 名詞" },
    { kana: "せんしゅう", kanji: "先週", zh: "上週", cat: "第5課 時間" },
    { kana: "らいしゅう", kanji: "来週", zh: "下週", cat: "第5課 時間" },
    { kana: "せんげつ", kanji: "先月", zh: "上個月", cat: "第5課 時間" },
    { kana: "らいげつ", kanji: "来月", zh: "下個月", cat: "第5課 時間" },
    { kana: "きょねん", kanji: "去年", zh: "去年", cat: "第5課 時間" },
    { kana: "らいねん", kanji: "来年", zh: "明年", cat: "第5課 時間" },
    { kana: "たんじょうび", kanji: "誕生日", zh: "生日", cat: "第5課 名詞" },

    // 6課
    { kana: "たべます", kanji: "食べます", zh: "吃", cat: "第6課 動詞" },
    { kana: "のみます", kanji: "飲みます", zh: "喝", cat: "第6課 動詞" },
    { kana: "みます", kanji: "見ます", zh: "看", cat: "第6課 動詞" },
    { kana: "ききます", kanji: "聞きます", zh: "聽", cat: "第6課 動詞" },
    { kana: "よみます", kanji: "読みます", zh: "閱讀", cat: "第6課 動詞" },
    { kana: "かきます", kanji: "書きます", zh: "寫", cat: "第6課 動詞" },
    { kana: "かいます", kanji: "買います", zh: "購買", cat: "第6課 動詞" },
    { kana: "とります", kanji: "撮ります", zh: "拍攝(照片)", cat: "第6課 動詞" },
    { kana: "あいます", kanji: "会います", zh: "見面", cat: "第6課 動詞" },
    { kana: "ごはん", kanji: "", zh: "白飯、飯", cat: "第6課 飲食" },
    { kana: "パン", kanji: "", zh: "麵包", cat: "第6課 飲食" },
    { kana: "たまご", kanji: "卵", zh: "蛋", cat: "第6課 飲食" },
    { kana: "にく", kanji: "肉", zh: "肉", cat: "第6課 飲食" },
    { kana: "さかな", kanji: "魚", zh: "魚", cat: "第6課 飲食" },
    { kana: "やさい", kanji: "野菜", zh: "蔬菜", cat: "第6課 飲食" },
    { kana: "くだもの", kanji: "果物", zh: "水果", cat: "第6課 飲食" },
    { kana: "おちゃ", kanji: "お茶", zh: "茶", cat: "第6課 飲食" },

    // 7課
    { kana: "きります", kanji: "切ります", zh: "切、剪", cat: "第7課 動詞" },
    { kana: "おくります", kanji: "送ります", zh: "寄、送", cat: "第7課 動詞" },
    { kana: "あげます", kanji: "", zh: "給予", cat: "第7課 動詞" },
    { kana: "もらいます", kanji: "", zh: "得到、收到", cat: "第7課 動詞" },
    { kana: "かします", kanji: "貸します", zh: "借出", cat: "第7課 動詞" },
    { kana: "かります", kanji: "借ります", zh: "借入", cat: "第7課 動詞" },
    { kana: "おしえます", kanji: "教えます", zh: "教、告訴", cat: "第7課 動詞" },
    { kana: "ならいます", kanji: "習います", zh: "學習", cat: "第7課 動詞" },
    { kana: "はし", kanji: "", zh: "筷子", cat: "第7課 用具" },
    { kana: "スプーン", kanji: "", zh: "湯匙", cat: "第7課 用具" },
    { kana: "はさみ", kanji: "", zh: "剪刀", cat: "第7課 文具" },
    { kana: "パソコン", kanji: "", zh: "個人電腦", cat: "第7課 用品" },
    { kana: "ケータイ", kanji: "", zh: "手機", cat: "第7課 用品" },
    { kana: "メール", kanji: "", zh: "電子郵件", cat: "第7課 用品" },
    { kana: "プレゼント", kanji: "", zh: "禮物", cat: "第7課 物品" },
    { kana: "きっぷ", kanji: "切符", zh: "車票", cat: "第7課 物品" }
];

// --- N3 模擬短文閱讀題庫 ---
const readingQuestions = [
    {
        article: "先週の土曜日に、田中さんは新幹線で大阪へ行きました。大阪のデパートで友達と会いました。友達に素敵なシャツをもらいました。それから、二人でスプーンとフォークで美味しいカレーを食べました。夕方、田中さんは一人で電車で帰りました。",
        q: "質問：田中さんは大阪で何をしましたか。",
        options: [
            "友達にシャツをあげました。",
            "友達からシャツをもらって、カレーを食べました。",
            "一人で新幹線に乗って帰りました。",
            "はしで カレーを 食べました。"
        ],
        ans: 1,
        exp: "文章提到「友達に素敵なシャツをもらいました (收到朋友送的襯衫)」以及「二人で...カレーを食べました (兩人一起吃咖哩)」。"
    },
    {
        article: "私は毎朝、７時に起きます。パンと卵を食べて、牛乳を飲みます。それから、自転車で駅まで行きます。駅から学校まで電車で行きます。学校で友達と日本語を勉強します。",
        q: "質問：この人はどうやって駅まで行きますか。",
        options: [
            "歩いて行きます。",
            "電車で行きます。",
            "自転車で行きます。",
            "バスで行きます。"
        ],
        ans: 2,
        exp: "文章明確寫道：「自転車で駅まで行きます（騎腳踏車去車站）」。"
    },
    {
        article: "今日は母の誕生日です。私は昨日、ケータイでメールを書いて、友達に相談しました。今日、ハサミで綺麗な紙を切って、カードを作りました。夜、母にこのカードとプレゼントをあげます。",
        q: "質問：この人は今日、何でカードを作りましたか。",
        options: [
            "パソコンと メールで 作りました。",
            "ハサミと 紙で 作りました。",
            "ケータイで 作りました。",
            "プレゼントで 作りました。"
        ],
        ans: 1,
        exp: "文章指出「ハサミで綺麗な紙を切って、カードを作りました（用剪刀剪漂亮的紙做成了卡片）」。"
    }
];

// --- N3 語彙與文法選擇題庫 ---
const n3Questions = [
    {
        type: "【N3 漢字讀音】",
        q: "明日の朝、早めに<u>駅</u>へ行きます。",
        options: ["えき", "はし", "まち", "うみ"],
        ans: 0,
        exp: "「駅」的正確讀音為「えき」。"
    },
    {
        type: "【N3 漢字選字】",
        q: "きのう、ともだちに<u>あいました</u>。",
        options: ["会いました", "見ました", "行きました", "貸しました"],
        ans: 0,
        exp: "「あいます（見面）」對應的漢字為「会いました」。"
    },
    {
        type: "【N3 詞彙類義】",
        q: "明日、デパートへ<u>買物に行きます</u>。",
        options: ["物を買います", "散歩します", "写真を撮ります", "勉強します"],
        ans: 0,
        exp: "「買物に行きます」就是「買東西（物を買います）」。"
    },
    {
        type: "【N3 句子重組】",
        q: "請重組句子，並選出填入 <b>★</b> 位置的選項：<br>わたしは ＿＿ ＿＿ <b>★</b> ＿＿ 行きます。",
        options: ["自転車で", "へ", "学校", "毎日"],
        ans: 0,
        exp: "完整句子為：「わたしは <u>毎日</u> <u>学校</u> <b>★<u>自転車で</u></b> <u>へ</u> 行きます。」"
    }
];

// --- 動詞變化庫 ---
const verbs = [
    { masu: "いきます", kanji: "行きます", dict: "いく", nai: "いかない", group: " I 類動詞", zh: "去" },
    { masu: "きます", kanji: "来ます", dict: "くる", nai: "こない", group: " III 類動詞", zh: "來" },
    { masu: "かえります", kanji: "帰ります", dict: "かえる", nai: "かえらない", group: " I 類動詞", zh: "回家" },
    { masu: "たべます", kanji: "食べます", dict: "たべる", nai: "たべない", group: " II 類動詞", zh: "吃" },
    { masu: "のみます", kanji: "飲みます", dict: "のむ", nai: "のまない", group: " I 類動詞", zh: "喝" },
    { masu: "きります", kanji: "切ります", dict: "きる", nai: "きらない", group: " I 類動詞", zh: "切/剪" },
    { masu: "あげます", kanji: "", dict: "あげる", nai: "あげない", group: " II 類動詞", zh: "給予" }
];

// 全域狀態
let vocabMode = 'jp-zh';
let currentVocabIdx = 0;
let currentReadingIdx = 0;
let currentN3Idx = 0;
let currentVerbIdx = 0;

let hwMissedQuestions = [];
let hwCurrentItem = null;
let spkMissedQuestions = [];
let spkCurrentItem = null;

let recognition = null;
let isRecording = false;

function speakText(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ja-JP';
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
    }
}

function switchTab(e, tabId) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    e.target.classList.add('active');
    document.getElementById(`${tabId}-section`).classList.add('active');
}

function normalizeText(text) {
    if (!text) return "";
    return text.toString().trim().toLowerCase()
        .replace(/[\s\(\)\[\]（）「」\.\…\。\、\！\？\!\?ー\-]/g, '')
        .replace(/[Ａ-Ｚａ-ｚ０-９]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xFEE0));
}

/* --- 1. 單字卡 --- */
function setVocabMode(mode) {
    vocabMode = mode;
    nextVocabQuestion();
}

function nextVocabQuestion() {
    currentVocabIdx = Math.floor(Math.random() * vocabulary.length);
    const item = vocabulary[currentVocabIdx];
    
    document.getElementById("vocab-category").innerText = item.cat;
    document.getElementById("vocab-answer-container").classList.add("hidden");

    if (vocabMode === 'jp-zh') {
        document.getElementById("vocab-prompt-label").innerText = "請猜出中文意思是：";
        document.getElementById("vocab-question-text").innerText = item.kana;
        document.getElementById("vocab-answer-text").innerText = item.zh;
        document.getElementById("vocab-extra-text").innerText = item.kanji ? `漢字：${item.kanji}` : '';
    } else {
        document.getElementById("vocab-prompt-label").innerText = "請猜出日文唸法是：";
        document.getElementById("vocab-question-text").innerText = item.zh;
        document.getElementById("vocab-answer-text").innerText = item.kana;
        document.getElementById("vocab-extra-text").innerText = item.kanji ? `漢字：${item.kanji}` : '';
    }
}

function toggleVocabAnswer() {
    document.getElementById("vocab-answer-container").classList.toggle("hidden");
}

function speakVocab() {
    speakText(vocabulary[currentVocabIdx].kana);
}

/* --- 2. N3 閱讀理解邏輯 --- */
function nextReadingQuestion() {
    currentReadingIdx = Math.floor(Math.random() * readingQuestions.length);
    const item = readingQuestions[currentReadingIdx];

    document.getElementById("reading-article-box").innerText = item.article;
    document.getElementById("reading-question-text").innerText = item.q;
    document.getElementById("reading-feedback-container").className = "feedback-box hidden";

    const container = document.getElementById("reading-options-container");
    container.innerHTML = "";

    item.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "btn-option";
        btn.innerText = `${idx + 1}. ${opt}`;
        btn.onclick = () => checkReadingAnswer(idx);
        container.appendChild(btn);
    });
}

function checkReadingAnswer(userChoice) {
    const item = readingQuestions[currentReadingIdx];
    const feedbackBox = document.getElementById("reading-feedback-container");
    feedbackBox.classList.remove("hidden");

    if (userChoice === item.ans) {
        feedbackBox.className = "feedback-box correct";
        document.getElementById("reading-feedback-status").innerText = "🎉 答對了！閱讀理解非常優秀！";
        document.getElementById("reading-feedback-detail").innerText = `解析：${item.exp}`;
    } else {
        feedbackBox.className = "feedback-box wrong";
        document.getElementById("reading-feedback-status").innerText = "❌ 答錯囉！請再重新對照文章內容。";
        document.getElementById("reading-feedback-detail").innerText = `正確答案：${item.options[item.ans]}。解析：${item.exp}`;
    }
}

function speakReadingArticle() {
    speakText(readingQuestions[currentReadingIdx].article);
}

/* --- 3. N3 語彙文法邏輯 --- */
function nextN3Question() {
    currentN3Idx = Math.floor(Math.random() * n3Questions.length);
    const q = n3Questions[currentN3Idx];

    document.getElementById("n3-type-badge").innerText = q.type;
    document.getElementById("n3-question-text").innerHTML = q.q;
    document.getElementById("n3-feedback-container").className = "feedback-box hidden";

    const container = document.getElementById("n3-options-container");
    container.innerHTML = "";

    q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "btn-option";
        btn.innerText = `${idx + 1}. ${opt}`;
        btn.onclick = () => checkN3Answer(idx);
        container.appendChild(btn);
    });
}

function checkN3Answer(userChoice) {
    const q = n3Questions[currentN3Idx];
    const feedbackBox = document.getElementById("n3-feedback-container");
    feedbackBox.classList.remove("hidden");

    if (userChoice === q.ans) {
        feedbackBox.className = "feedback-box correct";
        document.getElementById("n3-feedback-status").innerText = "🎉 正確！(正解)";
        document.getElementById("n3-feedback-detail").innerText = `解析：${q.exp}`;
    } else {
        feedbackBox.className = "feedback-box wrong";
        document.getElementById("n3-feedback-status").innerText = "❌ 不正確！";
        document.getElementById("n3-feedback-detail").innerText = `正解：${q.options[q.ans]}。解析：${q.exp}`;
    }
}

/* --- 4. 手寫測驗 --- */
function updateHwBadge() {
    document.getElementById("hw-review-badge").innerText = `待複習錯題：${hwMissedQuestions.length}`;
}

function nextHandwritingQuestion() {
    document.getElementById("hw-user-input").value = "";
    document.getElementById("hw-feedback-container").className = "feedback-box hidden";

    if (hwMissedQuestions.length > 0 && Math.random() < 0.6) {
        hwCurrentItem = hwMissedQuestions[0];
    } else {
        hwCurrentItem = vocabulary[Math.floor(Math.random() * vocabulary.length)];
    }

    document.getElementById("hw-category").innerText = hwCurrentItem.cat;
    document.getElementById("hw-question").innerText = hwCurrentItem.zh;
    updateHwBadge();
}

function checkHandwritingAnswer() {
    const userInput = document.getElementById("hw-user-input").value;
    if (!userInput) return alert("請先輸入答案！");

    const feedbackBox = document.getElementById("hw-feedback-container");
    feedbackBox.classList.remove("hidden");

    const cleanUser = normalizeText(userInput);
    const cleanKana = normalizeText(hwCurrentItem.kana);
    const cleanKanji = hwCurrentItem.kanji ? normalizeText(hwCurrentItem.kanji) : "";

    const isCorrect = (cleanUser === cleanKana || (cleanKanji && cleanUser === cleanKanji));

    if (isCorrect) {
        feedbackBox.className = "feedback-box correct";
        document.getElementById("hw-feedback-status").innerText = "🎉 比對正確！";
        document.getElementById("hw-feedback-detail").innerHTML = `標準答案：<strong>${hwCurrentItem.kana}</strong> ${hwCurrentItem.kanji ? '(' + hwCurrentItem.kanji + ')' : ''}`;
        
        const existIdx = hwMissedQuestions.findIndex(q => q.kana === hwCurrentItem.kana);
        if (existIdx !== -1) hwMissedQuestions.splice(existIdx, 1);
        speakText(hwCurrentItem.kana);
    } else {
        feedbackBox.className = "feedback-box wrong";
        document.getElementById("hw-feedback-status").innerText = "❌ 答錯了！已加入錯題佇列";
        document.getElementById("hw-feedback-detail").innerHTML = `標準答案：<strong>${hwCurrentItem.kana}</strong> ${hwCurrentItem.kanji ? '(' + hwCurrentItem.kanji + ')' : ''}`;

        const existIdx = hwMissedQuestions.findIndex(q => q.kana === hwCurrentItem.kana);
        if (existIdx === -1) hwMissedQuestions.push(hwCurrentItem);
    }
    updateHwBadge();
}

/* --- 5. 口說測驗 --- */
function updateSpkBadge() {
    document.getElementById("spk-review-badge").innerText = `待複習錯題：${spkMissedQuestions.length}`;
}

function nextSpeakingQuestion() {
    document.getElementById("spk-feedback-container").className = "feedback-box hidden";
    document.getElementById("speech-result").innerText = "語音識別結果：尚未錄音";

    if (spkMissedQuestions.length > 0 && Math.random() < 0.6) {
        spkCurrentItem = spkMissedQuestions[0];
    } else {
        spkCurrentItem = vocabulary[Math.floor(Math.random() * vocabulary.length)];
    }

    document.getElementById("spk-category").innerText = spkCurrentItem.cat;
    document.getElementById("spk-question").innerText = spkCurrentItem.zh;
    updateSpkBadge();
}

function speakCurrentSpeakingAnswer() {
    if (spkCurrentItem && spkCurrentItem.kana) speakText(spkCurrentItem.kana);
}

function startSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("您的瀏覽器尚不支援語音辨識！");

    if (isRecording) return recognition.stop();

    recognition = new SpeechRecognition();
    recognition.lang = 'ja-JP';

    const micBtn = document.getElementById("mic-btn");
    const speechResultText = document.getElementById("speech-result");

    recognition.onstart = function() {
        isRecording = true;
        micBtn.classList.add("recording");
        micBtn.innerText = "🛑 正在聆聽中...";
    };

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        speechResultText.innerText = `辨識到的聲音：${transcript}`;
        
        const feedbackBox = document.getElementById("spk-feedback-container");
        feedbackBox.classList.remove("hidden");

        const cleanUser = normalizeText(transcript);
        const cleanKana = normalizeText(spkCurrentItem.kana);
        const cleanKanji = spkCurrentItem.kanji ? normalizeText(spkCurrentItem.kanji) : "";

        const isCorrect = (cleanUser === cleanKana || (cleanKanji && cleanUser === cleanKanji));

        if (isCorrect) {
            feedbackBox.className = "feedback-box correct";
            document.getElementById("spk-feedback-status").innerText = "🎉 發音精準！";
            document.getElementById("spk-feedback-detail").innerHTML = `標準答案：<strong>${spkCurrentItem.kana}</strong><br><button class="btn-sound mt-10" onclick="speakCurrentSpeakingAnswer()">🔊 再聽一次</button>`;
            
            const existIdx = spkMissedQuestions.findIndex(q => q.kana === spkCurrentItem.kana);
            if (existIdx !== -1) spkMissedQuestions.splice(existIdx, 1);
            speakText(spkCurrentItem.kana);
        } else {
            feedbackBox.className = "feedback-box wrong";
            document.getElementById("spk-feedback-status").innerText = "❌ 語音不相符，已加入錯題";
            document.getElementById("spk-feedback-detail").innerHTML = `標準答案：<strong>${spkCurrentItem.kana}</strong><br><button class="btn-sound mt-10" onclick="speakCurrentSpeakingAnswer()">🔊 聽正確發音</button>`;

            const existIdx = spkMissedQuestions.findIndex(q => q.kana === spkCurrentItem.kana);
            if (existIdx === -1) spkMissedQuestions.push(spkCurrentItem);
        }
        updateSpkBadge();
    };

    recognition.onend = function() {
        isRecording = false;
        micBtn.classList.remove("recording");
        micBtn.innerText = "🎤 開始口說比對";
    };

    recognition.start();
}

/* --- 6. 動詞練習 --- */
function nextVerbQuestion() {
    currentVerbIdx = Math.floor(Math.random() * verbs.length);
    const item = verbs[currentVerbIdx];
    
    document.getElementById("verb-group").innerText = item.group;
    document.getElementById("verb-masu").innerText = `${item.masu} ${item.kanji ? '(' + item.kanji + ')' : ''}`;
    document.getElementById("verb-meaning").innerText = `中文意思：${item.zh}`;
    
    document.getElementById("verb-ans-masu").innerText = item.masu;
    document.getElementById("verb-ans-dict").innerText = item.dict;
    document.getElementById("verb-ans-nai").innerText = item.nai;
    
    document.getElementById("verb-answer-container").classList.add("hidden");
}

function toggleVerbAnswer() {
    document.getElementById("verb-answer-container").classList.toggle("hidden");
}

/* --- 7. 單字列表與搜尋 --- */
function renderTable(data) {
    const tbody = document.getElementById("word-table-body");
    tbody.innerHTML = "";
    data.forEach(item => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><button class="btn-sound" onclick="speakText('${item.kana}')">🔊</button></td>
            <td><strong>${item.kana}</strong></td>
            <td>${item.kanji || '-'}</td>
            <td>${item.zh}</td>
        `;
        tbody.appendChild(tr);
    });
}

function filterWords() {
    const query = document.getElementById("search-input").value.toLowerCase();
    const filtered = vocabulary.filter(item => 
        item.kana.toLowerCase().includes(query) || 
        item.kanji.toLowerCase().includes(query) || 
        item.zh.includes(query)
    );
    renderTable(filtered);
}

// 初始化
window.onload = function() {
    nextVocabQuestion();
    nextReadingQuestion();
    nextN3Question();
    nextHandwritingQuestion();
    nextSpeakingQuestion();
    nextVerbQuestion();
    renderTable(vocabulary);
};
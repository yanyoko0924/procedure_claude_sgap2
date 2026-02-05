// 手続き設定（制度改正時はここを編集）
const PROCEDURES = {
    first: [
        { id: '手続き①', label: '手続き①', days: -30, baseDate: 'entry' },
        { id: '手続き②', label: '手続き②', days: -10, baseDate: 'entry' },
        { id: '手続き③', label: '手続き③', days: 7, baseDate: 'assignment' },
        { id: '手続き④', label: '手続き④', days: -90, baseDate: 'entry' },
        { id: '手続き⑤', label: '手続き⑤', days: 365, baseDate: 'entry', adjustDay: -1 }
    ],
    second: [
        { id: '手続き⑥', label: '手続き⑥', days: -30, baseDate: 'entry' },
        { id: '手続き⑦', label: '手続き⑦', days: -10, baseDate: 'entry' },
        { id: '手続き⑧', label: '手続き⑧', days: 7, baseDate: 'assignment' },
        { id: '手続き⑨', label: '手続き⑨', days: -90, baseDate: 'entry' },
        { id: '手続き⑩', label: '手続き⑩', days: 365, baseDate: 'entry', adjustDay: -1 }
    ]
};

// グローバル変数
let traineeCount = 1;
const MAX_TRAINEES = 10;

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    initializeTraineeInputs();
    attachEventListeners();
    initializeAnimations();
});

// 初期アニメーション
function initializeAnimations() {
    // タイトルのアニメーション
    gsap.to('.main-title', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    // 入力セクションのアニメーション
    gsap.to('.input-section', {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
    });
}

// 技能実習生入力欄の初期化
function initializeTraineeInputs() {
    const container = document.getElementById('trainee-inputs');
    container.innerHTML = '';
    traineeCount = 1;
    addTraineeInput();
    updateTraineeCount();
}

// イベントリスナーの設定
function attachEventListeners() {
    document.getElementById('add-trainee-btn').addEventListener('click', addTraineeInput);
    document.getElementById('process-btn').addEventListener('click', processData);
}

// 技能実習生入力欄を追加（GSAPアニメーション付き）
function addTraineeInput() {
    if (traineeCount >= MAX_TRAINEES) {
        showError('最大10名まで登録できます。');
        return;
    }

    traineeCount++;
    const container = document.getElementById('trainee-inputs');
    
    const traineeDiv = document.createElement('div');
    traineeDiv.className = 'trainee-item';
    traineeDiv.id = `trainee-${traineeCount}`;
    traineeDiv.style.opacity = '0';
    traineeDiv.style.transform = 'translateX(-50px)';
    
    traineeDiv.innerHTML = `
        <h3>技能実習生 ${traineeCount}</h3>
        ${traineeCount > 1 ? `<button class="remove-btn" onclick="removeTrainee(${traineeCount})">削除</button>` : ''}
        
        <div class="form-row">
            <div class="form-group">
                <label for="name-${traineeCount}">名前：</label>
                <input type="text" id="name-${traineeCount}" placeholder="例：田中太郎">
            </div>
            
            <div class="form-group">
                <label for="entry-date-${traineeCount}">入国日：</label>
                <input type="date" id="entry-date-${traineeCount}">
            </div>
            
            <div class="form-group">
                <label for="assignment-date-${traineeCount}">配属日：</label>
                <input type="date" id="assignment-date-${traineeCount}">
            </div>
        </div>
        
        <div class="form-group">
            <label>区分：</label>
            <div class="radio-group">
                <label>
                    <input type="radio" name="type-${traineeCount}" value="first" checked>
                    1号/2号実習生
                </label>
                <label>
                    <input type="radio" name="type-${traineeCount}" value="second">
                    3号実習生
                </label>
            </div>
        </div>
    `;
    
    container.appendChild(traineeDiv);
    
    // GSAPアニメーション：スライドインと回転
    gsap.to(traineeDiv, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: 'back.out(1.2)',
        onComplete: () => {
            // 追加後に軽くバウンス
            gsap.to(traineeDiv, {
                scale: 1.02,
                duration: 0.2,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut'
            });
        }
    });
    
    updateTraineeCount();
}

// 技能実習生入力欄を削除（GSAPアニメーション付き）
function removeTrainee(id) {
    const element = document.getElementById(`trainee-${id}`);
    if (element) {
        // GSAPアニメーション：フェードアウトとスライドアウト
        gsap.to(element, {
            opacity: 0,
            x: 100,
            height: 0,
            marginBottom: 0,
            padding: 0,
            duration: 0.5,
            ease: 'power2.in',
            onComplete: () => {
                element.remove();
                traineeCount--;
                updateTraineeCount();
                renumberTrainees();
            }
        });
    }
}

// 技能実習生番号を振り直す
function renumberTrainees() {
    const items = document.querySelectorAll('.trainee-item');
    items.forEach((item, index) => {
        const number = index + 1;
        const h3 = item.querySelector('h3');
        
        // 番号変更をアニメーション
        gsap.to(h3, {
            scale: 1.1,
            color: '#FF9600',
            duration: 0.3,
            yoyo: true,
            repeat: 1,
            onComplete: () => {
                h3.textContent = `技能実習生 ${number}`;
            }
        });
    });
}

// 技能実習生カウント表示を更新
function updateTraineeCount() {
    const countElement = document.getElementById('trainee-count');
    const oldText = countElement.textContent;
    const newText = `(${traineeCount}/${MAX_TRAINEES})`;
    
    if (oldText !== newText) {
        gsap.to(countElement, {
            scale: 1.3,
            color: '#FF9600',
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            onComplete: () => {
                countElement.textContent = newText;
            }
        });
    } else {
        countElement.textContent = newText;
    }
    
    const addBtn = document.getElementById('add-trainee-btn');
    if (traineeCount >= MAX_TRAINEES) {
        gsap.to(addBtn, {
            opacity: 0.5,
            duration: 0.3
        });
        addBtn.disabled = true;
        addBtn.style.cursor = 'not-allowed';
    } else {
        gsap.to(addBtn, {
            opacity: 1,
            duration: 0.3
        });
        addBtn.disabled = false;
        addBtn.style.cursor = 'pointer';
    }
}

// データ処理（GSAPアニメーション付き）
function processData() {
    const processBtn = document.getElementById('process-btn');
    const btnText = processBtn.querySelector('.btn-text');
    const originalText = btnText.textContent;
    
    // ボタンをローディング状態に
    gsap.to(processBtn, {
        scale: 0.95,
        duration: 0.1,
        onComplete: () => {
            btnText.innerHTML = '<span class="loading-spinner"></span> 処理中...';
        }
    });
    
    const groupName = document.getElementById('group-name').value.trim();
    const trainees = collectTraineeData();
    
    // バリデーション
    if (!validateInput(trainees)) {
        // エラー時はボタンを元に戻す
        gsap.to(processBtn, {
            scale: 1,
            duration: 0.2
        });
        btnText.textContent = originalText;
        return;
    }
    
    // 処理をシミュレート（実際の処理時間を体感させる）
    setTimeout(() => {
        // 手続き計算
        const allProcedures = [];
        trainees.forEach(trainee => {
            const procedures = calculateProcedures(trainee);
            allProcedures.push(...procedures);
        });
        
        // 日付順でソート
        allProcedures.sort((a, b) => a.date - b.date);
        
        // ボタンを元に戻す
        gsap.to(processBtn, {
            scale: 1,
            duration: 0.2,
            onComplete: () => {
                btnText.textContent = originalText;
            }
        });
        
        // 結果表示
        displayResults(allProcedures);
    }, 800);
}

// 技能実習生データを収集
function collectTraineeData() {
    const trainees = [];
    const items = document.querySelectorAll('.trainee-item');
    
    items.forEach((item) => {
        const h3 = item.querySelector('h3');
        const number = h3.textContent.match(/\d+/)[0];
        
        const name = document.getElementById(`name-${number}`)?.value.trim() || '';
        const entryDate = document.getElementById(`entry-date-${number}`)?.value || '';
        const assignmentDate = document.getElementById(`assignment-date-${number}`)?.value || '';
        const type = document.querySelector(`input[name="type-${number}"]:checked`)?.value || 'first';
        
        trainees.push({
            number: parseInt(number),
            name,
            entryDate,
            assignmentDate,
            type
        });
    });
    
    return trainees;
}

// 入力バリデーション
function validateInput(trainees) {
    // 全て空欄チェック
    const allEmpty = trainees.every(t => 
        !t.name && !t.entryDate && !t.assignmentDate
    );
    
    if (allEmpty) {
        showError('入力内容が空欄です。<br>少なくとも1名分の情報を入力してください。');
        return false;
    }
    
    // 部分的入力チェック
    for (let trainee of trainees) {
        const hasAnyInput = trainee.name || trainee.entryDate || trainee.assignmentDate;
        const hasAllInput = trainee.name && trainee.entryDate && trainee.assignmentDate;
        
        if (hasAnyInput && !hasAllInput) {
            showError(`技能実習生 ${trainee.number} の入力が不完全です。<br>名前、入国日、配属日をすべて入力してください。`);
            return false;
        }
        
        // 日付の妥当性チェック
        if (hasAllInput) {
            const entry = new Date(trainee.entryDate);
            const assignment = new Date(trainee.assignmentDate);
            
            if (assignment < entry) {
                showError(`技能実習生 ${trainee.number} の配属日が入国日より前になっています。<br>日付を確認してください。`);
                return false;
            }
        }
    }
    
    return true;
}

// 手続き日付を計算
function calculateProcedures(trainee) {
    if (!trainee.name || !trainee.entryDate || !trainee.assignmentDate) {
        return [];
    }
    
    const procedures = [];
    const procedureList = PROCEDURES[trainee.type];
    
    procedureList.forEach(proc => {
        const baseDate = proc.baseDate === 'entry' 
            ? new Date(trainee.entryDate) 
            : new Date(trainee.assignmentDate);
        
        const procedureDate = new Date(baseDate);
        procedureDate.setDate(procedureDate.getDate() + proc.days);
        
        // adjustDayがある場合の調整
        if (proc.adjustDay) {
            procedureDate.setDate(procedureDate.getDate() + proc.adjustDay);
        }
        
        procedures.push({
            date: procedureDate,
            label: proc.label,
            traineeName: trainee.name
        });
    });
    
    return procedures;
}

// 結果を表示（GSAPアニメーション付き）
function displayResults(procedures) {
    const resultSection = document.getElementById('result-section');
    const resultContent = document.getElementById('result-content');
    
    let html = '';
    procedures.forEach(proc => {
        const dateStr = formatDate(proc.date);
        html += `
            <div class="procedure-item">
                <span class="procedure-date">${dateStr}</span>：
                ${proc.label}
                （<span class="procedure-name">${proc.traineeName}</span>）
            </div>
        `;
    });
    
    resultContent.innerHTML = html;
    
    // 出力日時を表示
    const now = new Date();
    const outputDateStr = `出力日時：${formatDateTime(now)}`;
    document.getElementById('output-date').textContent = outputDateStr;
    
    // 結果セクションを表示
    resultSection.style.display = 'block';
    
    // GSAPアニメーション：結果セクションのフェードイン＆スライドイン
    gsap.to(resultSection, {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
    });
    
    // スムーズスクロール（GSAPのScrollToPluginを使用）
    gsap.to(window, {
        duration: 1.2,
        scrollTo: {
            y: resultSection,
            offsetY: 20
        },
        ease: 'power3.inOut'
    });
    
    // 各手続きアイテムを順番にアニメーション
    const items = resultContent.querySelectorAll('.procedure-item');
    gsap.to(items, {
        opacity: 1,
        x: 0,
        duration: 0.5,
        stagger: 0.08, // 各要素を0.08秒ずつずらして表示
        ease: 'power2.out',
        delay: 0.3
    });
    
    // 出力日時のアニメーション
    gsap.to('#output-date', {
        opacity: 1,
        duration: 0.5,
        delay: 0.5 + (items.length * 0.08)
    });
}

// 日付フォーマット（YYYY年MM月DD日）
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}年${month}月${day}日`;
}

// 日時フォーマット（YYYY年MM月DD日 HH:MM）
function formatDateTime(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}年${month}月${day}日 ${hours}:${minutes}`;
}

// エラーメッセージ表示（GSAPアニメーション付き）
function showError(message) {
    // オーバーレイ作成
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.style.opacity = '0';
    
    // エラーポップアップ作成
    const popup = document.createElement('div');
    popup.className = 'error-popup';
    popup.innerHTML = `
        <h3>⚠ エラー</h3>
        <p>${message}</p>
        <button onclick="closeError()">閉じる</button>
    `;
    
    document.body.appendChild(overlay);
    document.body.appendChild(popup);
    
    // GSAPアニメーション：オーバーレイとポップアップ
    const tl = gsap.timeline();
    
    tl.to(overlay, {
        opacity: 0.5,
        duration: 0.3
    })
    .to(popup, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: 'back.out(1.7)'
    }, '-=0.2');
    
    // ポップアップを揺らす（注意を引く）
    gsap.to(popup, {
        x: -5,
        duration: 0.1,
        repeat: 5,
        yoyo: true,
        delay: 0.5
    });
    
    // オーバーレイクリックで閉じる
    overlay.addEventListener('click', closeError);
}

// エラーポップアップを閉じる（GSAPアニメーション付き）
function closeError() {
    const overlay = document.querySelector('.overlay');
    const popup = document.querySelector('.error-popup');
    
    if (overlay && popup) {
        const tl = gsap.timeline({
            onComplete: () => {
                overlay.remove();
                popup.remove();
            }
        });
        
        tl.to(popup, {
            opacity: 0,
            scale: 0.8,
            duration: 0.3,
            ease: 'back.in(1.7)'
        })
        .to(overlay, {
            opacity: 0,
            duration: 0.2
        }, '-=0.1');
    }
}

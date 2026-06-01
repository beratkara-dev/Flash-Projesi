const flashData = [
{
    category: "Pervane",
    desc: "1. Buton: Pervaneyi yavaş hızda (frameRate=6) döndürür.",
    code: `vanti.stop();\nn1.addEventListener(MouseEvent.MOUSE_DOWN,k1)\nfunction k1(event:MouseEvent)\n{\n    stage.frameRate=6;\n    vanti.play();\n}`
},
{
    category: "Pervane",
    desc: "2. Buton: Pervaneyi orta hızda (frameRate=12) döndürür.",
    code: `n2.addEventListener(MouseEvent.MOUSE_DOWN,k2)\nfunction k2(event:MouseEvent)\n{\n    stage.frameRate=12;\n    vanti.play();\n}`
},
{
    category: "Pervane",
    desc: "Durdur Butonu: Pervaneyi durdurur.",
    code: `kapat.addEventListener(MouseEvent.MOUSE_DOWN,kapatma)\nfunction kapatma(event:MouseEvent)\n{\n    vanti.stop();\n}`
},
{
    category: "Navigasyon",
    desc: "Farklı karelere (sayfalara) geçiş yapmayı sağlar.",
    code: `stage.addEventListener(MouseEvent.CLICK,a1);\nfunction a1(event:MouseEvent):void\n{\n    if(event.target==d1)\n    {\n        gotoAndStop(1);\n    }\n    if(event.target==d2)\n    {\n        gotoAndStop(2);\n    }\n}`
},
{
    category: "Sayı Tahmin",
    desc: "Rastgele sayı üretme ve değişken tanımlama.",
    code: `var tutulan:Number=Math.ceil(Math.random()*100);\nvar tahmin,hak:Number;\nhak=5;\nhaktxt.text=hak.toString();\ntahmin=parseInt(tahmintxt.text);`
},
{
    category: "Sayı Tahmin",
    desc: "Tahmin kontrolü: Sayı doğruysa tebrikler yazar.",
    code: `tahmin_btn.addEventListener(MouseEvent.CLICK, tahminEt);\nfunction tahminEt(event:MouseEvent) {\n    tahmin=parseInt(tahmintxt.text);\n    if (tahmin==tutulan) {\n        kututxt.text="tebrikler";\n    }\n}`
},
{
    category: "Sayı Tahmin",
    desc: "Tahmin kontrolü: Yanlışsa yönlendirme yapar ve hakkı azaltır.",
    code: `else if (tahmin>tutulan) {\n    kututxt.text="değerinizi düşürün";\n    hak--;\n    haktxt.text=hak.toString();\n}`
},
{
    category: "Sayı Tahmin",
    desc: "Hak bittiğinde butonu devre dışı bırakır.",
    code: `if (hak<=0) {\n    tahmin_btn.mouseEnabled=false;\n}`
},
{
    category: "Zar Atma",
    desc: "Zarları atar ve animasyonlarını başlatır.",
    code: `zar.stop();\nzar2.stop();\nvar deger:int,toplam:int;\n\nat.addEventListener(MouseEvent.CLICK, atis);\nfunction atis(event:MouseEvent):void\n{\n    zar.play();\n    zar2.play();\n}`
},
{
    category: "Zar Atma",
    desc: "Zarları durdurup rastgele değer atayarak toplamı hesaplar.",
    code: `dur.addEventListener(MouseEvent.CLICK, durdur);\nfunction durdur(event:MouseEvent):void\n{\n    toplam=0;\n    deger=Math.ceil(Math.random()*6);\n    toplam+=deger;\n    zar.gotoAndStop(deger);\n}`
},
{
    category: "Sürükle Bırak",
    desc: "Üzerine gelince saydamlığı (alpha) değiştirir.",
    code: `kare_mc.addEventListener(MouseEvent.MOUSE_OVER,alfa);\nfunction alfa(event:MouseEvent)\n{\n    kare_mc.alpha=.4;\n}`
},
{
    category: "Sürükle Bırak",
    desc: "Tıklandığında sürükleme işlemini başlatır.",
    code: `kare_mc.addEventListener(MouseEvent.MOUSE_DOWN,tasi);\nfunction tasi(event:MouseEvent)\n{\n    kare_mc.startDrag();\n}`
},
{
    category: "Sürükle Bırak",
    desc: "Tıklama bırakıldığında sürükleme işlemini bitirir.",
    code: `kare_mc.addEventListener(MouseEvent.MOUSE_UP,birak);\nfunction birak(event:MouseEvent)\n{\n    kare_mc.stopDrag();\n}`
},
{
    category: "Sürükle Bırak",
    desc: "Nesnenin genişlik ve yüksekliğini ayarlar.",
    code: `import flash.events.MouseEvent;\n\nkare_mc.width=120;\nkare_mc.height=120;`
}
];

const textDisplay = document.getElementById('text-display');
const hiddenInput = document.getElementById('hidden-input');
const typingArea = document.getElementById('typing-area');
const restartBtn = document.getElementById('restart-btn');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const categorySelect = document.getElementById('category-select');
const memoryModeToggle = document.getElementById('memory-mode-toggle');
const codeDescription = document.getElementById('code-description');
const hintBtn = document.getElementById('hint-btn');

// Modal Elements
const cheatModal = document.getElementById('cheat-modal');
const cheatBtn = document.getElementById('cheat-sheet-btn');
const closeModalBtn = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');

const designModal = document.getElementById('design-modal');
const designBtn = document.getElementById('design-guide-btn');
const closeDesignModalBtn = document.getElementById('close-design-modal');

let currentCodeObj = null;
let characters = [];
let charIndex = 0;
let mistakes = 0;
let isTyping = false;
let timeStarted = null;
let interval = null;
let activeCodes = [];

function populateCheatSheet() {
    modalBody.innerHTML = "";
    
    // Group by category
    const grouped = {};
    flashData.forEach(item => {
        if (!grouped[item.category]) grouped[item.category] = [];
        grouped[item.category].push(item);
    });

    for (let cat in grouped) {
        let sectionHTML = `<div class="cheat-item"><h3>${cat} Kodları</h3>`;
        grouped[cat].forEach(item => {
            sectionHTML += `
                <p><strong>Açıklama:</strong> ${item.desc}</p>
                <pre>${item.code}</pre>
                <hr style="border: 0; border-bottom: 1px solid rgba(255,255,255,0.05); margin: 15px 0;">
            `;
        });
        sectionHTML += `</div>`;
        modalBody.innerHTML += sectionHTML;
    }
}

function getRandomCode() {
    let randomIndex = Math.floor(Math.random() * activeCodes.length);
    while (activeCodes[randomIndex] === currentCodeObj && activeCodes.length > 1) {
        randomIndex = Math.floor(Math.random() * activeCodes.length);
    }
    return activeCodes[randomIndex];
}

function initGame() {
    // Filter codes based on selection
    const selectedCat = categorySelect.value;
    if (selectedCat === "Tümü") {
        activeCodes = flashData;
    } else {
        activeCodes = flashData.filter(item => item.category === selectedCat);
    }

    currentCodeObj = getRandomCode();
    const currentCode = currentCodeObj.code;

    textDisplay.innerHTML = "";
    charIndex = 0;
    mistakes = 0;
    isTyping = false;
    timeStarted = null;
    hiddenInput.value = "";
    clearInterval(interval);
    wpmDisplay.innerText = "0";
    accuracyDisplay.innerText = "100%";
    
    // Set Memory Mode Description
    codeDescription.innerHTML = `<strong>Bu Kod Ne Yapıyor?</strong><br> ${currentCodeObj.desc}`;

    // Render characters
    currentCode.split('').forEach(char => {
        let span = document.createElement('span');
        span.innerText = char;
        textDisplay.appendChild(span);
    });

    characters = textDisplay.querySelectorAll('span');
    characters[0].classList.add('active');
    
    hiddenInput.focus();
}

function calcStats() {
    if (!timeStarted) return;
    const timeElapsed = (new Date() - timeStarted) / 1000 / 60;
    if (timeElapsed <= 0) return;
    
    const wordsTyped = (charIndex - mistakes) / 5;
    const wpm = Math.max(0, Math.round(wordsTyped / timeElapsed));
    const accuracy = charIndex > 0 ? Math.round(((charIndex - mistakes) / charIndex) * 100) : 100;

    wpmDisplay.innerText = wpm;
    accuracyDisplay.innerText = `${Math.max(0, accuracy)}%`;
}

function processTyping() {
    const typedText = hiddenInput.value;
    const currentCode = currentCodeObj.code;
    
    if (!isTyping && typedText.length > 0) {
        isTyping = true;
        timeStarted = new Date();
        interval = setInterval(calcStats, 1000);
    }

    if (typedText.length > currentCode.length) {
        hiddenInput.value = typedText.slice(0, currentCode.length);
        return;
    }

    characters.forEach(span => span.className = '');
    let currentMistakes = 0;

    typedText.split('').forEach((char, index) => {
        if (char === characters[index].innerText) {
            characters[index].classList.add('correct');
        } else {
            characters[index].classList.add('incorrect');
            currentMistakes++;
        }
    });

    mistakes = currentMistakes;
    charIndex = typedText.length;

    if (charIndex < characters.length) {
        characters[charIndex].classList.add('active');
    } else {
        clearInterval(interval);
        calcStats();
    }
}

function toggleMemoryMode() {
    if (memoryModeToggle.checked) {
        typingArea.classList.add('memory-mode-active');
        hintBtn.style.display = 'block';
    } else {
        typingArea.classList.remove('memory-mode-active');
        hintBtn.style.display = 'none';
        textDisplay.classList.remove('hint-active');
    }
    hiddenInput.focus();
}

function showHint() {
    textDisplay.classList.add('hint-active');
    setTimeout(() => {
        textDisplay.classList.remove('hint-active');
    }, 2000); // Hint visible for 2 seconds
    hiddenInput.focus();
}

// Event Listeners
typingArea.addEventListener('click', () => hiddenInput.focus());
hiddenInput.addEventListener('input', processTyping);
restartBtn.addEventListener('click', initGame);
categorySelect.addEventListener('change', () => {
    initGame();
    hiddenInput.focus();
});

memoryModeToggle.addEventListener('change', toggleMemoryMode);
hintBtn.addEventListener('click', showHint);

// Modals
cheatBtn.addEventListener('click', () => cheatModal.classList.add('active'));
closeModalBtn.addEventListener('click', () => cheatModal.classList.remove('active'));
cheatModal.addEventListener('click', (e) => {
    if(e.target === cheatModal) cheatModal.classList.remove('active');
});

designBtn.addEventListener('click', () => designModal.classList.add('active'));
closeDesignModalBtn.addEventListener('click', () => designModal.classList.remove('active'));
designModal.addEventListener('click', (e) => {
    if(e.target === designModal) designModal.classList.remove('active');
});

// Start
populateCheatSheet();
initGame();

// script.js
const TOTAL_PAGES = 604;
let pages = [];
let currentPage = 1;
let surahList = [];
let bookmarks = JSON.parse(localStorage.getItem('quranBookmarks')) || [];
// let ayahSelections = JSON.parse(localStorage.getItem('ayahSelections')) || [];
let selectionMode = false;
let rangeStart = null;
let rangeEnd = null;
let swipeDirection = 'horizontal';
let isAnimating = false;

// عناصر DOM
const elements = {
    surahSelect: document.getElementById('surahSelect'),
    juzSelect: document.getElementById('juzSelect'),
    hizbSelect: document.getElementById('hizbSelect'),
    quarterSelect: document.getElementById('quarterSelect'),
    ayahContainer: document.getElementById('ayahContainer'),
    prevPageBtn: document.getElementById('prevPage'),
    nextPageBtn: document.getElementById('nextPage'),
    pageNumberSpan: document.getElementById('pageNumber'),
    showBookmarksBtn: document.getElementById('showBookmarks'),
    bookmarksList: document.getElementById('bookmarksList'),
    bookmarksContainer: document.getElementById('bookmarksContainer'),
    closeBookmarksBtn: document.getElementById('closeBookmarks'),
    bookmarkNotification: document.getElementById('bookmarkNotification'),
    swipeDirectionSelect: document.getElementById('swipeDirection'),
    rangeSelectBtn: document.getElementById('rangeSelectBtn'),
    rangeSelectMsg: document.getElementById('rangeSelectMsg'),
    selectionMenu: document.getElementById('selectionMenu'),
    cards: {
        memorizeDone: document.getElementById('card-memorize-done'),
        memorizeRequired: document.getElementById('card-memorize-required'),
        reciteDone: document.getElementById('card-recite-done'),
        reciteRequired: document.getElementById('card-recite-required')
    }
};

// بيانات الأجزاء والأحزاب والأرباع
const juzData = [
    {start:1,end:21},{start:22,end:41},{start:42,end:61},{start:62,end:81},
    {start:82,end:101},{start:102,end:120},{start:121,end:141},{start:142,end:161},
    {start:162,end:181},{start:182,end:200},{start:201,end:221},{start:222,end:241},
    {start:242,end:261},{start:262,end:281},{start:282,end:301},{start:302,end:321},
    {start:322,end:341},{start:342,end:361},{start:362,end:381},{start:382,end:401},
    {start:402,end:421},{start:422,end:441},{start:442,end:461},{start:462,end:481},
    {start:482,end:501},{start:502,end:521},{start:522,end:541},{start:542,end:561},
    {start:562,end:581},{start:582,end:604}
].map((juz, i) => ({...juz, number: i + 1}));

const hizbData = [
    {start:1,end:10},{start:11,end:21},{start:22,end:31},{start:32,end:41},
    {start:42,end:50},{start:51,end:61},{start:62,end:71},{start:72,end:81},
    {start:82,end:91},{start:92,end:101},{start:102,end:111},{start:112,end:120},
    {start:121,end:131},{start:132,end:141},{start:142,end:150},{start:151,end:161},
    {start:162,end:172},{start:173,end:181},{start:182,end:191},{start:192,end:200},
    {start:201,end:211},{start:212,end:221},{start:222,end:230},{start:231,end:241},
    {start:242,end:251},{start:252,end:261},{start:262,end:271},{start:272,end:281},
    {start:282,end:291},{start:292,end:301},{start:302,end:320},{start:321,end:331},
    {start:332,end:341},{start:342,end:351},{start:352,end:361},{start:362,end:370},
    {start:371,end:381},{start:382,end:391},{start:392,end:401},{start:402,end:412},
    {start:413,end:421},{start:422,end:432},{start:433,end:441},{start:442,end:450},
    {start:451,end:461},{start:462,end:471},{start:472,end:481},{start:482,end:492},
    {start:493,end:501},{start:502,end:512},{start:513,end:521},{start:522,end:530},
    {start:531,end:541},{start:542,end:552},{start:553,end:561},{start:562,end:571},
    {start:572,end:581},{start:582,end:590},{start:591,end:604}
].map((hizb, i) => ({...hizb, number: i + 1}));

const quarterData = [
    {page:1,hizb:1,quarter:1},{page:5,hizb:1,quarter:2},{page:7,hizb:1,quarter:3},
    {page:9,hizb:1,quarter:4},{page:11,hizb:2,quarter:1},{page:14,hizb:2,quarter:2},
    {page:17,hizb:2,quarter:3},{page:19,hizb:2,quarter:4},{page:22,hizb:3,quarter:1},
    {page:24,hizb:3,quarter:2},{page:27,hizb:3,quarter:3},{page:29,hizb:3,quarter:4},
    {page:32,hizb:4,quarter:1},{page:34,hizb:4,quarter:2},{page:37,hizb:4,quarter:3},
    {page:39,hizb:4,quarter:4},{page:42,hizb:5,quarter:1},{page:44,hizb:5,quarter:2},
    {page:46,hizb:5,quarter:3},{page:49,hizb:5,quarter:4},{page:51,hizb:6,quarter:1},
    {page:54,hizb:6,quarter:2},{page:56,hizb:6,quarter:3},{page:59,hizb:6,quarter:4},
    {page:62,hizb:7,quarter:1},{page:64,hizb:7,quarter:2},{page:67,hizb:7,quarter:3},
    {page:69,hizb:7,quarter:4},{page:72,hizb:8,quarter:1},{page:74,hizb:8,quarter:2},
    {page:77,hizb:8,quarter:3},{page:79,hizb:8,quarter:4},{page:82,hizb:9,quarter:1},
    {page:84,hizb:9,quarter:2},{page:87,hizb:9,quarter:3},{page:89,hizb:9,quarter:4},
    {page:92,hizb:10,quarter:1},{page:94,hizb:10,quarter:2},{page:97,hizb:10,quarter:3},
    {page:100,hizb:10,quarter:4},{page:102,hizb:11,quarter:1},{page:104,hizb:11,quarter:2},
    {page:106,hizb:11,quarter:3},{page:109,hizb:11,quarter:4},{page:112,hizb:12,quarter:1},
    {page:114,hizb:12,quarter:2},{page:117,hizb:12,quarter:3},{page:119,hizb:12,quarter:4},
    {page:121,hizb:13,quarter:1},{page:124,hizb:13,quarter:2},{page:126,hizb:13,quarter:3},
    {page:129,hizb:13,quarter:4},{page:132,hizb:14,quarter:1},{page:134,hizb:14,quarter:2},
    {page:137,hizb:14,quarter:3},{page:140,hizb:14,quarter:4},{page:142,hizb:15,quarter:1},
    {page:144,hizb:15,quarter:2},{page:146,hizb:15,quarter:3},{page:148,hizb:15,quarter:4},
    {page:151,hizb:16,quarter:1},{page:154,hizb:16,quarter:2},{page:156,hizb:16,quarter:3},
    {page:158,hizb:16,quarter:4},{page:162,hizb:17,quarter:1},{page:164,hizb:17,quarter:2},
    {page:167,hizb:17,quarter:3},{page:170,hizb:17,quarter:4},{page:173,hizb:18,quarter:1},
    {page:175,hizb:18,quarter:2},{page:177,hizb:18,quarter:3},{page:179,hizb:18,quarter:4},
    {page:182,hizb:19,quarter:1},{page:184,hizb:19,quarter:2},{page:187,hizb:19,quarter:3},
    {page:189,hizb:19,quarter:4},{page:192,hizb:20,quarter:1},{page:194,hizb:20,quarter:2},
    {page:196,hizb:20,quarter:3},{page:199,hizb:20,quarter:4},{page:201,hizb:21,quarter:1},
    {page:204,hizb:21,quarter:2},{page:206,hizb:21,quarter:3},{page:209,hizb:21,quarter:4},
    {page:212,hizb:22,quarter:1},{page:214,hizb:22,quarter:2},{page:217,hizb:22,quarter:3},
    {page:219,hizb:22,quarter:4},{page:222,hizb:23,quarter:1},{page:224,hizb:23,quarter:2},
    {page:226,hizb:23,quarter:3},{page:228,hizb:23,quarter:4},{page:231,hizb:24,quarter:1},
    {page:233,hizb:24,quarter:2},{page:236,hizb:24,quarter:3},{page:238,hizb:24,quarter:4},
    {page:242,hizb:25,quarter:1},{page:244,hizb:25,quarter:2},{page:247,hizb:25,quarter:3},
    {page:249,hizb:25,quarter:4},{page:252,hizb:26,quarter:1},{page:254,hizb:26,quarter:2},
    {page:256,hizb:26,quarter:3},{page:259,hizb:26,quarter:4},{page:262,hizb:27,quarter:1},
    {page:264,hizb:27,quarter:2},{page:267,hizb:27,quarter:3},{page:270,hizb:27,quarter:4},
    {page:272,hizb:28,quarter:1},{page:275,hizb:28,quarter:2},{page:277,hizb:28,quarter:3},
    {page:280,hizb:28,quarter:4},{page:282,hizb:29,quarter:1},{page:284,hizb:29,quarter:2},
    {page:287,hizb:29,quarter:3},{page:289,hizb:29,quarter:4},{page:292,hizb:30,quarter:1},
    {page:295,hizb:30,quarter:2},{page:297,hizb:30,quarter:3},{page:299,hizb:30,quarter:4},
    {page:302,hizb:31,quarter:1},{page:304,hizb:31,quarter:2},{page:306,hizb:31,quarter:3},
    {page:309,hizb:31,quarter:4},{page:312,hizb:32,quarter:1},{page:315,hizb:32,quarter:2},
    {page:317,hizb:32,quarter:3},{page:319,hizb:32,quarter:4},{page:322,hizb:33,quarter:1},
    {page:324,hizb:33,quarter:2},{page:326,hizb:33,quarter:3},{page:329,hizb:33,quarter:4},
    {page:332,hizb:34,quarter:1},{page:334,hizb:34,quarter:2},{page:336,hizb:34,quarter:3},
    {page:339,hizb:34,quarter:4},{page:342,hizb:35,quarter:1},{page:344,hizb:35,quarter:2},
    {page:347,hizb:35,quarter:3},{page:350,hizb:35,quarter:4},{page:352,hizb:36,quarter:1},
    {page:354,hizb:36,quarter:2},{page:356,hizb:36,quarter:3},{page:359,hizb:36,quarter:4},
    {page:362,hizb:37,quarter:1},{page:364,hizb:37,quarter:2},{page:367,hizb:37,quarter:3},
    {page:369,hizb:37,quarter:4},{page:371,hizb:38,quarter:1},{page:374,hizb:38,quarter:2},
    {page:377,hizb:38,quarter:3},{page:379,hizb:38,quarter:4},{page:382,hizb:39,quarter:1},
    {page:384,hizb:39,quarter:2},{page:386,hizb:39,quarter:3},{page:389,hizb:39,quarter:4},
    {page:392,hizb:40,quarter:1},{page:394,hizb:40,quarter:2},{page:396,hizb:40,quarter:3},
    {page:399,hizb:40,quarter:4},{page:402,hizb:41,quarter:1},{page:404,hizb:41,quarter:2},
    {page:407,hizb:41,quarter:3},{page:410,hizb:41,quarter:4},{page:413,hizb:42,quarter:1},
    {page:415,hizb:42,quarter:2},{page:418,hizb:42,quarter:3},{page:420,hizb:42,quarter:4},
    {page:422,hizb:43,quarter:1},{page:425,hizb:43,quarter:2},{page:426,hizb:43,quarter:3},
    {page:429,hizb:43,quarter:4},{page:431,hizb:44,quarter:1},{page:433,hizb:44,quarter:2},
    {page:436,hizb:44,quarter:3},{page:439,hizb:44,quarter:4},{page:442,hizb:45,quarter:1},
    {page:444,hizb:45,quarter:2},{page:446,hizb:45,quarter:3},{page:449,hizb:45,quarter:4},
    {page:451,hizb:46,quarter:1},{page:454,hizb:46,quarter:2},{page:456,hizb:46,quarter:3},
    {page:459,hizb:46,quarter:4},{page:462,hizb:47,quarter:1},{page:464,hizb:47,quarter:2},
    {page:467,hizb:47,quarter:3},{page:469,hizb:47,quarter:4},{page:472,hizb:48,quarter:1},
    {page:474,hizb:48,quarter:2},{page:477,hizb:48,quarter:3},{page:479,hizb:48,quarter:4},
    {page:482,hizb:49,quarter:1},{page:484,hizb:49,quarter:2},{page:486,hizb:49,quarter:3},
    {page:488,hizb:49,quarter:4},{page:491,hizb:50,quarter:1},{page:493,hizb:50,quarter:2},
    {page:496,hizb:50,quarter:3},{page:499,hizb:50,quarter:4},{page:500,hizb:51,quarter:1},
    {page:502,hizb:51,quarter:2},{page:505,hizb:51,quarter:3},{page:507,hizb:51,quarter:4},
    {page:510,hizb:52,quarter:1},{page:513,hizb:52,quarter:2},{page:515,hizb:52,quarter:3},
    {page:517,hizb:52,quarter:4},{page:519,hizb:53,quarter:1},{page:522,hizb:53,quarter:2},
    {page:524,hizb:53,quarter:3},{page:526,hizb:53,quarter:4},{page:529,hizb:54,quarter:1},
    {page:531,hizb:54,quarter:2},{page:534,hizb:54,quarter:3},{page:536,hizb:54,quarter:4},
    {page:539,hizb:55,quarter:1},{page:542,hizb:55,quarter:2},{page:544,hizb:55,quarter:3},
    {page:547,hizb:55,quarter:4},{page:550,hizb:56,quarter:1},{page:553,hizb:56,quarter:2},
    {page:554,hizb:56,quarter:3},{page:558,hizb:56,quarter:4},{page:560,hizb:57,quarter:1},
    {page:562,hizb:57,quarter:2},{page:564,hizb:57,quarter:3},{page:566,hizb:57,quarter:4},
    {page:569,hizb:58,quarter:1},{page:572,hizb:58,quarter:2},{page:575,hizb:58,quarter:3},
    {page:577,hizb:58,quarter:4},{page:579,hizb:59,quarter:1},{page:582,hizb:59,quarter:2},
    {page:585,hizb:59,quarter:3},{page:587,hizb:59,quarter:4},{page:589,hizb:60,quarter:1},
    {page:591,hizb:60,quarter:2},{page:594,hizb:60,quarter:3},{page:596,hizb:60,quarter:4},
    {page:599,hizb:60,quarter:5}
].map(q => ({...q, label: `الربع ${q.quarter} من الحزب ${q.hizb}`}));

// خيارات التحديد
const selectionOptions = [
    { type: 'memorize', status: 'done', label: ' تم الحفظ' },
    { type: 'memorize', status: 'required', label: ' مطلوب الحفظ' },
    { type: 'recite', status: 'done', label: ' تم التسميع' },
    { type: 'recite', status: 'required', label: ' مطلوب التسميع' },
    { type: 'remove', status: '', label: '❌ إزالة التحديد' }
];

// تهيئة التطبيق
function initApp() {
    if (!elements.surahSelect || !elements.ayahContainer) {
        console.error('عناصر DOM الأساسية غير موجودة');
        return;
    }
    
    setupEventListeners();
    loadSurahList();
    loadQuranPages();
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    elements.prevPageBtn.addEventListener('click', () => navigatePage(-1));
    elements.nextPageBtn.addEventListener('click', () => navigatePage(1));
    elements.surahSelect.addEventListener('change', handleSurahChange);
    elements.showBookmarksBtn.addEventListener('click', showBookmarks);
    elements.closeBookmarksBtn.addEventListener('click', hideBookmarks);
    elements.swipeDirectionSelect.addEventListener('change', (e) => {
        swipeDirection = e.target.value;
    });
    elements.rangeSelectBtn.addEventListener('click', toggleSelectionMode);
}

// تحميل قائمة السور
function loadSurahList() {
    fetch('https://api.quran.com/api/v4/chapters?language=ar')
        .then(res => res.json())
        .then(data => {
            surahList = data.chapters;
            surahList.forEach(surah => {
                const option = document.createElement('option');
                option.value = surah.id;
                option.textContent = `${surah.id} - ${surah.name_arabic}`;
                elements.surahSelect.appendChild(option);
            });
        });
}

// تحميل صفحات القرآن
function loadQuranPages() {
    fetch('madani-muhsaf.json')
        .then(res => {
            if (!res.ok) throw new Error('لم يتم العثور على ملف madani-muhsaf.json');
            return res.json();
        })
        .then(data => {
            pages = Array.isArray(data) && data.length > 0 && Object.keys(data[0]).length === 0 ? data.slice(1) : data;
            initSelectionControls();
            const lastSavedPage = parseInt(localStorage.getItem('lastQuranPage'));
            currentPage = isValidPage(lastSavedPage) ? lastSavedPage : 1;
            showPage(currentPage);
        })
        .catch(err => {
            elements.ayahContainer.innerHTML = `<div class="error-message">${err.message}</div>`;
        });
}

// تهيئة عناصر التحكم
function initSelectionControls() {
    // تهيئة قائمة الأجزاء
    juzData.forEach(juz => {
        const option = document.createElement('option');
        option.value = juz.start;
        option.textContent = `الجزء ${juz.number} (ص ${juz.start}-${juz.end})`;
        elements.juzSelect.appendChild(option);
    });

    // تهيئة قائمة الأحزاب
    hizbData.forEach(hizb => {
        const option = document.createElement('option');
        option.value = hizb.start;
        option.textContent = `الحزب ${hizb.number} (ص ${hizb.start}-${hizb.end})`;
        elements.hizbSelect.appendChild(option);
    });

    // تهيئة قائمة الأرباع
    quarterData.forEach(quarter => {
        const option = document.createElement('option');
        option.value = quarter.page;
        option.textContent = `${quarter.label} (ص ${quarter.page})`;
        elements.quarterSelect.appendChild(option);
    });

    // أحداث التغيير
    elements.juzSelect.addEventListener('change', (e) => {
        currentPage = parseInt(e.target.value);
        showPage(currentPage);
    });

    elements.hizbSelect.addEventListener('change', (e) => {
        currentPage = parseInt(e.target.value);
        showPage(currentPage);
    });

    elements.quarterSelect.addEventListener('change', (e) => {
        currentPage = parseInt(e.target.value);
        showPage(currentPage);
    });
}

// التنقل بين الصفحات
function navigatePage(direction) {
    let newPage = currentPage + direction;
    if (newPage < 1) newPage = TOTAL_PAGES;
    if (newPage > TOTAL_PAGES) newPage = 1;
    showPage(newPage);
}

// عرض الصفحة
function showPage(pageNum) {
    if (!isValidPage(pageNum)) return;
    
    currentPage = pageNum;
    elements.pageNumberSpan.textContent = `${pageNum} / ${TOTAL_PAGES}`;
    localStorage.setItem('lastQuranPage', pageNum);
    elements.ayahContainer.innerHTML = '';
    
    updateSelectedControls(pageNum);
    renderBookmarkButton(pageNum);
    renderSectionMarkers(pageNum);
    renderPageContent(pageNum);
    
    attachSwipeListeners();
    updateAyahSelections(pageNum);
    renderSelectionsCards();
}

// التحقق من صحة رقم الصفحة
function isValidPage(pageNum) {
    return !isNaN(pageNum) && pageNum >= 1 && pageNum <= TOTAL_PAGES;
}

// تحديث عناصر التحكم المحددة
function updateSelectedControls(pageNum) {
    // تحديث الجزء المحدد
    const selectedJuz = juzData.findIndex(juz => pageNum >= juz.start && pageNum <= juz.end) + 1;
    if (selectedJuz > 0) {
        elements.juzSelect.value = juzData[selectedJuz - 1].start;
    }

    // تحديث الحزب المحدد
    const selectedHizb = hizbData.findIndex(hizb => pageNum >= hizb.start && pageNum <= hizb.end) + 1;
    if (selectedHizb > 0) {
        elements.hizbSelect.value = hizbData[selectedHizb - 1].start;
    }

    // تحديث الربع المحدد
    let selectedQuarter = 0;
    let minDiff = Infinity;
    quarterData.forEach((quarter, index) => {
        const diff = Math.abs(pageNum - quarter.page);
        if (diff < minDiff) {
            minDiff = diff;
            selectedQuarter = index;
        }
    });
    elements.quarterSelect.value = quarterData[selectedQuarter].page;

    // إضافة تأثير للعنصر المحدد
    [elements.juzSelect, elements.hizbSelect, elements.quarterSelect].forEach(select => {
        select.classList.remove('current-selection');
    });

    // تحديد أي من العناصر يتطابق تمامًا مع الصفحة الحالية
    const isJuzStart = juzData.some(juz => juz.start === pageNum);
    const isHizbStart = hizbData.some(hizb => hizb.start === pageNum);
    const isQuarterStart = quarterData.some(quarter => quarter.page === pageNum);

    if (isJuzStart) elements.juzSelect.classList.add('current-selection');
    if (isHizbStart) elements.hizbSelect.classList.add('current-selection');
    if (isQuarterStart) elements.quarterSelect.classList.add('current-selection');

    // تحديث السورة في السلكت تلقائيًا عند بداية سورة جديدة
    const page = pages[pageNum - 1];
    if (page && Object.keys(page).length > 0) {
        const firstSurahId = Object.keys(page)[0];
        elements.surahSelect.value = firstSurahId;
    }
}

// عرض زر العلامة
function renderBookmarkButton(pageNum) {
    const isBookmarked = bookmarks.some(b => b.page === pageNum);
    const bookmarkBtn = document.createElement('button');
    bookmarkBtn.className = 'bookmark-icon' + (isBookmarked ? ' active' : '');
    bookmarkBtn.innerHTML = isBookmarked ? 'إزالة العلامة ✕' : 'حفظ علامة ★';
    bookmarkBtn.title = isBookmarked ? 'إزالة العلامة' : 'حفظ علامة';
    bookmarkBtn.addEventListener('click', toggleBookmark);
    elements.ayahContainer.appendChild(bookmarkBtn);
}

// عرض علامات الأقسام
function renderSectionMarkers(pageNum) {
    const sectionMarkers = [];
    
    // علامة الجزء
    const juzInfo = juzData.find(juz => pageNum >= juz.start && pageNum <= juz.end);
    if (juzInfo && juzInfo.start === pageNum) {
        const juzMarker = document.createElement('div');
        juzMarker.className = 'section-marker';
        juzMarker.textContent = `بداية الجزء ${juzInfo.number}`;
        sectionMarkers.push(juzMarker);
    }
    
    // علامة الحزب
    const hizbInfo = hizbData.find(hizb => pageNum >= hizb.start && pageNum <= hizb.end);
    if (hizbInfo && hizbInfo.start === pageNum) {
        const hizbMarker = document.createElement('div');
        hizbMarker.className = 'section-marker';
        hizbMarker.textContent = `بداية الحزب ${hizbInfo.number}`;
        sectionMarkers.push(hizbMarker);
    }
    
    // علامة الربع
    const quarterInfo = quarterData.find(q => q.page === pageNum);
    if (quarterInfo) {
        const quarterMarker = document.createElement('div');
        quarterMarker.className = 'section-marker';
        quarterMarker.textContent = quarterInfo.label;
        sectionMarkers.push(quarterMarker);
    }
    
    if (sectionMarkers.length > 0) {
        const row = document.createElement('div');
        row.className = 'section-markers-row';
        sectionMarkers.forEach(m => row.appendChild(m));
        elements.ayahContainer.appendChild(row);
    }
}

// عرض محتوى الصفحة
function renderPageContent(pageNum) {
    const page = pages[pageNum - 1];
    if (!page) return;

    Object.entries(page).forEach(([surahId, surahObj]) => {
        const surahName = surahObj.titleAr ? surahObj.titleAr.trim() : surahId;
        if (Array.isArray(surahObj.text) && surahObj.text.length > 0) {
            renderSurahHeader(surahObj);
            renderAyahs(surahObj, pageNum, surahName);
        }
    });
}

// عرض عنوان السورة
function renderSurahHeader(surahObj) {
    const surahName = surahObj.titleAr ? surahObj.titleAr.trim() : 'سورة غير معروفة';
    const surahDecor = document.createElement('div');
    surahDecor.className = 'surah-decor';
    surahDecor.innerHTML = `<b>${surahName}</b>`;
    elements.ayahContainer.appendChild(surahDecor);
}

// عرض الآيات
function renderAyahs(surahObj, pageNum, surahName) {
    const isTawbah = surahName === 'التوبة';
    const isFatiha = surahName === 'الفاتحة';
    const bismillah = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ';
    const firstAyahNum = surahObj.text[0]?.verseNumber || surahObj.text[0]?.verse_number || 
                         surahObj.text[0]?.number || surahObj.text[0]?.ayah_number;
    let bismillahShown = false;

    // عرض البسملة إذا لزم الأمر
    if (!isTawbah && firstAyahNum == 1) {
        const firstAyahText = surahObj.text[0]?.text?.replace(/\s/g, '');
        if (firstAyahText !== bismillah.replace(/\s/g, '')) {
            const bismDiv = document.createElement('div');
            bismDiv.className = 'bismillah';
            if (isFatiha) {
                bismDiv.innerHTML = `${bismillah} <span class='ayah-number'>1</span>`;
            } else {
                bismDiv.innerHTML = `${bismillah}`;
            }
            elements.ayahContainer.appendChild(bismDiv);
            bismillahShown = true;
        }
    }

    // عرض الآيات في سطر واحد
    const ayahLine = document.createElement('div');
    ayahLine.className = 'ayah-line';
    
    surahObj.text.forEach((ayah, idx) => {
        let ayahNum = ayah.verseNumber || ayah.verse_number || ayah.number || ayah.ayah_number || '';
        
        if (isFatiha && bismillahShown && ayahNum) {
            ayahNum = (parseInt(ayahNum, 10) + 1).toString();
        }
        
        if (!isFatiha && bismillahShown && idx === 0 && 
            ayah.text.replace(/\s/g, '') === bismillah.replace(/\s/g, '')) {
            return;
        }
        
        if (ayah.text && ayahNum) {
            renderAyah(ayahLine, ayah.text, ayahNum, pageNum, surahName);
        }
    });
    
    if (ayahLine.childNodes.length > 0) {
        elements.ayahContainer.appendChild(ayahLine);
    }
}

// عرض آية واحدة
function renderAyah(container, text, ayahNum, pageNum, surahName) {
    if (!surahName) {
        // حاول الحصول على اسم السورة من بيانات الصفحة
        const page = pages[pageNum - 1];
        const surahId = Object.keys(page)[0];
        surahName = getSurahName(surahId);
    }
    
    const span = document.createElement('span');
    span.className = 'ayah-span';
    span.setAttribute('data-ayah', ayahNum);
    span.setAttribute('data-page', pageNum);
    span.setAttribute('data-surah', surahName);
    
    // رقم الآية
    const ayahNumSpan = document.createElement('span');
    ayahNumSpan.className = 'ayah-number';
    ayahNumSpan.textContent = ayahNum;
    ayahNumSpan.style.marginLeft = '2px';
    
    // نص الآية
    const textSpan = document.createElement('span');
    textSpan.innerHTML = text + ' ';
    
    span.appendChild(ayahNumSpan);
    span.appendChild(textSpan);
    container.appendChild(span);
    
    // حدث النقر على الآية
    span.addEventListener('click', handleAyahClick);
}

// التعامل مع النقر على الآية
function handleAyahClick(e) {
    const span = e.currentTarget;
    const ayahNum = parseInt(span.getAttribute('data-ayah'));
    const pageNum = parseInt(span.getAttribute('data-page'));
    const surahName = span.getAttribute('data-surah');
    
    if (!selectionMode) return;
    
    if (!rangeStart) {
        rangeStart = { page: pageNum, ayah: ayahNum, surah: surahName };
        elements.rangeSelectMsg.textContent = 'اختر آخر آية';
        elements.rangeSelectMsg.style.display = 'inline';
        span.classList.add('ayah-range-temp');
    } else if (!rangeEnd) {
        rangeEnd = { page: pageNum, ayah: ayahNum, surah: surahName };
        handleRangeSelection();
    }
}

// التعامل مع تحديد النطاق
function handleRangeSelection() {
    // حساب النطاق بين البداية والنهاية
    let from = (rangeStart.page < rangeEnd.page || 
               (rangeStart.page === rangeEnd.page && rangeStart.ayah <= rangeEnd.ayah)) ? 
               rangeStart : rangeEnd;
    let to = (from === rangeStart) ? rangeEnd : rangeStart;
    
    // جمع كل الآيات في النطاق
    let ayahSpansInRange = [];
    for (let p = from.page; p <= to.page; p++) {
        const pageSpans = Array.from(document.querySelectorAll(`.ayah-span[data-page="${p}"]`));
        pageSpans.forEach(s => {
            const n = parseInt(s.getAttribute('data-ayah'));
            if (
                (p === from.page && p === to.page && n >= from.ayah && n <= to.ayah) ||
                (p === from.page && p !== to.page && n >= from.ayah) ||
                (p === to.page && p !== from.page && n <= to.ayah) ||
                (p !== from.page && p !== to.page)
            ) {
                s.classList.add('ayah-range-temp');
                ayahSpansInRange.push(s);
            }
        });
    }
    
    showSelectionMenu(ayahSpansInRange, from, to);
}

// عرض قائمة اختيارات النطاق
function showSelectionMenu(spans, from, to) {
    elements.selectionMenu.innerHTML = '';
    elements.selectionMenu.style.display = 'block';
    
    // تحديد موقع القائمة
    const lastSpan = spans[spans.length - 1];
    const rect = lastSpan.getBoundingClientRect();
    elements.selectionMenu.style.top = (window.scrollY + rect.top - elements.selectionMenu.offsetHeight - 6) + 'px';
    elements.selectionMenu.style.right = (window.innerWidth - rect.right) + 'px';
    
    // إضافة خيارات القائمة
    selectionOptions.forEach(opt => {
        const btn = document.createElement('button');
        btn.textContent = opt.label;
        btn.addEventListener('click', () => {
            handleSelectionOption(opt, from, to);
            elements.selectionMenu.style.display = 'none';
        });
        elements.selectionMenu.appendChild(btn);
    });
}

// التعامل مع اختيار خيار من القائمة
function handleSelectionOption(opt, from, to) {
    if (opt.type === 'remove') {
        removeSelectionsInRange(from, to);
    } else {
        addSelectionsInRange(from, to, opt);
    }
    // إعادة تعيين وضع التحديد
    resetSelectionMode();
    // تحديث التحديدات
    updateAyahSelections(currentPage);
    renderSelectionsCards();
}

// إضافة تحديدات في نطاق معين
function addSelectionsInRange(from, to, opt) {
    // ترتيب البداية والنهاية
    let start = { ...from };
    let end = { ...to };
    if (
        start.page > end.page ||
        (start.page === end.page && start.surah > end.surah) ||
        (start.page === end.page && start.surah === end.surah && start.ayah > end.ayah)
    ) {
        [start, end] = [end, start];
    }
    // حذف أي تحديد متداخل تماماً مع نفس النطاق
    ayahSelections = ayahSelections.filter(sel =>
        !(
            sel.type === opt.type &&
            sel.status === opt.status &&
            sel.fromPage === start.page && sel.fromSurah === start.surah && sel.fromAyah === start.ayah &&
            sel.toPage === end.page && sel.toSurah === end.surah && sel.toAyah === end.ayah
        )
    );
    ayahSelections.push({
        fromPage: start.page,
        fromSurah: start.surah,
        fromAyah: start.ayah,
        toPage: end.page,
        toSurah: end.surah,
        toAyah: end.ayah,
        type: opt.type,
        status: opt.status,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('ayahSelections', JSON.stringify(ayahSelections));
    updateAyahSelections(currentPage);
    renderSelectionsCards();
}

// إزالة تحديدات في نطاق معين
function removeSelectionsInRange(from, to) {
    ayahSelections = ayahSelections.filter(s => !(
        s.fromPage === from.page && s.fromSurah === from.surah && s.fromAyah === from.ayah &&
        s.toPage === to.page && s.toSurah === to.surah && s.toAyah === to.ayah
    ));
    localStorage.setItem('ayahSelections', JSON.stringify(ayahSelections));
}

// إعادة تعيين وضع التحديد
function resetSelectionMode() {
    selectionMode = false;
    rangeStart = null;
    rangeEnd = null;
    elements.rangeSelectMsg.style.display = 'none';
    elements.rangeSelectBtn.disabled = false;
    
    // إزالة التحديد المؤقت من جميع الآيات
    document.querySelectorAll('.ayah-range-temp').forEach(el => {
        el.classList.remove('ayah-range-temp');
    });
}

// تبديل وضع التحديد
function toggleSelectionMode() {
    if (!selectionMode) {
        selectionMode = true;
        rangeStart = null;
        rangeEnd = null;
        elements.rangeSelectMsg.textContent = 'اختر أول آية';
        elements.rangeSelectMsg.style.display = 'inline';
        elements.rangeSelectBtn.disabled = true;
    } else {
        resetSelectionMode();
    }
}

// تحديث تلوين الآيات
function updateAyahSelections(pageNum) {
    document.querySelectorAll('.ayah-span').forEach(span => {
        const ayah = parseInt(span.getAttribute('data-ayah'));
        const surahName = span.getAttribute('data-surah');
        const page = parseInt(span.getAttribute('data-page'));
        if (!surahName) return;
        let found = null;
        for (const sel of ayahSelections) {
            // تحقق إذا الآية ضمن النطاق
            if (
                (page > sel.fromPage || (page === sel.fromPage && (surahName > sel.fromSurah || (surahName === sel.fromSurah && ayah >= sel.fromAyah)))) &&
                (page < sel.toPage || (page === sel.toPage && (surahName < sel.toSurah || (surahName === sel.toSurah && ayah <= sel.toAyah))))
            ) {
                found = sel;
                break;
            }
        }
        span.className = 'ayah-span';
        if (found) {
            span.classList.add(`ayah-${found.type}-${found.status}`);
        }
    });
}

// تلوين الآية حسب النوع والحالة
function colorAyahSpan(span, type, status) {
    span.classList.remove(
        'ayah-memorize-done', 'ayah-memorize-required', 
        'ayah-recite-done', 'ayah-recite-required', 'ayah-range-temp'
    );
    
    if (type === 'memorize' && status === 'done') span.classList.add('ayah-memorize-done');
    if (type === 'memorize' && status === 'required') span.classList.add('ayah-memorize-required');
    if (type === 'recite' && status === 'done') span.classList.add('ayah-recite-done');
    if (type === 'recite' && status === 'required') span.classList.add('ayah-recite-required');
}

// إعادة تعيين تلوين الآية
function resetAyahSpan(span) {
    span.classList.remove(
        'ayah-memorize-done', 'ayah-memorize-required', 
        'ayah-recite-done', 'ayah-recite-required', 'ayah-range-temp'
    );
    span.removeAttribute('data-type');
    span.removeAttribute('data-status');
    span.removeAttribute('data-from');
    span.removeAttribute('data-to');
    span.removeAttribute('data-surah');
}

// عرض الكروت العلوية (الأصلية)
function renderSelectionsCards() {
    const types = [
        { type: 'memorize', status: 'done', bodyId: 'card-memorize-done' },
        { type: 'memorize', status: 'required', bodyId: 'card-memorize-required' },
        { type: 'recite', status: 'done', bodyId: 'card-recite-done' },
        { type: 'recite', status: 'required', bodyId: 'card-recite-required' },
    ];
    types.forEach(cardType => {
        const body = document.getElementById(cardType.bodyId);
        if (!body) return;
        body.innerHTML = '';
        ayahSelections
            .filter(s => s.type === cardType.type && s.status === cardType.status)
            .forEach(sel => {
                renderSelectionCardItem(body, sel);
            });
    });
}

// عرض عنصر في كارت التحديدات (الأصلي)
function renderSelectionCardItem(container, selection) {
    const fromText = `من <b>${selection.fromSurah} ${selection.fromAyah}</b>`;
    const toText = `إلى <b>${selection.toSurah} ${selection.toAyah}</b>`;
    const rangeText = document.createElement('span');
    rangeText.className = 'selection-range-text';
    rangeText.innerHTML = `${fromText} ${toText}`;
    rangeText.onclick = () => navigateToSelection(selection);
    const delBtn = document.createElement('button');
    delBtn.innerHTML = '✕';
    delBtn.title = 'حذف هذا النطاق';
    delBtn.onclick = (e) => {
        e.stopPropagation();
        removeSelection(selection);
    };
    const rangeRow = document.createElement('div');
    rangeRow.className = 'selection-range-row';
    rangeRow.setAttribute('data-from-surah', selection.fromSurah);
    rangeRow.setAttribute('data-from-ayah', selection.fromAyah);
    rangeRow.setAttribute('data-to-surah', selection.toSurah);
    rangeRow.setAttribute('data-to-ayah', selection.toAyah);
    rangeRow.setAttribute('data-type', selection.type);
    rangeRow.setAttribute('data-status', selection.status);
    rangeRow.appendChild(rangeText);
    rangeRow.appendChild(delBtn);
    container.appendChild(rangeRow);
}

// الانتقال إلى التحديد المحدد (الأصلي)
function navigateToSelection(selection) {
    // انتقل لأول صفحة في النطاق
    currentPage = selection.fromPage;
    showPage(currentPage);
    setTimeout(() => {
        const targetAyah = document.querySelector(
            `.ayah-span[data-page="${selection.fromPage}"][data-ayah="${selection.fromAyah}"][data-surah="${selection.fromSurah}"]`
        );
        if (targetAyah) targetAyah.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
}

// إزالة تحديد معين (بدون حفظ في localStorage)
function removeSelection(selection) {
    ayahSelections = ayahSelections.filter(s =>
        !(
            s.fromPage === selection.fromPage &&
            s.fromSurah === selection.fromSurah &&
            s.fromAyah === selection.fromAyah &&
            s.toPage === selection.toPage &&
            s.toSurah === selection.toSurah &&
            s.toAyah === selection.toAyah &&
            s.type === selection.type &&
            s.status === selection.status
        )
    );
    // هنا يمكنك إرسال التحديث للـ API إذا أردت
    renderSelectionsCards();
    updateAyahSelections(currentPage);
}

// التحديدات (هنجيبها من السيرفر)
let ayahSelections = [];

// جلب التحديدات من API فقط
function fetchSelectionsFromAPI() {
    fetch("https://jsonplaceholder.typicode.com/posts/1") // API وهمي
        .then(res => res.json())
        .then(data => {
            ayahSelections = data.selections || [];
            renderSelectionsCards();
            updateAyahSelections(currentPage);
        })
        .catch(err => {
            console.error("فشل تحميل التحديدات:", err);
        });
}

// عرض الكروت العلوية الأصلية
function renderSelectionsCards() {
    const types = [
        { type: 'memorize', status: 'done', bodyId: 'card-memorize-done' },
        { type: 'memorize', status: 'required', bodyId: 'card-memorize-required' },
        { type: 'recite', status: 'done', bodyId: 'card-recite-done' },
        { type: 'recite', status: 'required', bodyId: 'card-recite-required' },
    ];
    types.forEach(cardType => {
        const body = document.getElementById(cardType.bodyId);
        if (!body) return;
        body.innerHTML = '';
        ayahSelections
            .filter(s => s.type === cardType.type && s.status === cardType.status)
            .forEach(sel => {
                renderSelectionCardItem(body, sel);
            });
    });
}

// عرض عنصر في كارت التحديدات
function renderSelectionCardItem(container, selection) {
    const fromText = `من <b>${selection.fromSurah} ${selection.fromAyah}</b>`;
    const toText = `إلى <b>${selection.toSurah} ${selection.toAyah}</b>`;
    const rangeText = document.createElement('span');
    rangeText.className = 'selection-range-text';
    rangeText.innerHTML = `${fromText} ${toText}`;
    rangeText.onclick = () => navigateToSelection(selection);
    const delBtn = document.createElement('button');
    delBtn.innerHTML = '✕';
    delBtn.title = 'حذف هذا النطاق';
    delBtn.onclick = (e) => {
        e.stopPropagation();
        removeSelection(selection);
    };
    const rangeRow = document.createElement('div');
    rangeRow.className = 'selection-range-row';
    rangeRow.setAttribute('data-from-surah', selection.fromSurah);
    rangeRow.setAttribute('data-from-ayah', selection.fromAyah);
    rangeRow.setAttribute('data-to-surah', selection.toSurah);
    rangeRow.setAttribute('data-to-ayah', selection.toAyah);
    rangeRow.setAttribute('data-type', selection.type);
    rangeRow.setAttribute('data-status', selection.status);
    rangeRow.appendChild(rangeText);
    rangeRow.appendChild(delBtn);
    container.appendChild(rangeRow);
}

// الانتقال إلى التحديد المحدد
function navigateToSelection(selection) {
    currentPage = selection.fromPage;
    showPage(currentPage);
    setTimeout(() => {
        const targetAyah = document.querySelector(
            `.ayah-span[data-page="${selection.fromPage}"][data-ayah="${selection.fromAyah}"][data-surah="${selection.fromSurah}"]`
        );
        if (targetAyah) targetAyah.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
}

// إزالة تحديد معين (بدون حفظ في localStorage)
function removeSelection(selection) {
    ayahSelections = ayahSelections.filter(s =>
        !(
            s.fromPage === selection.fromPage &&
            s.fromSurah === selection.fromSurah &&
            s.fromAyah === selection.fromAyah &&
            s.toPage === selection.toPage &&
            s.toSurah === selection.toSurah &&
            s.toAyah === selection.toAyah &&
            s.type === selection.type &&
            s.status === selection.status
        )
    );
    // يمكنك هنا إرسال حذف للـ API إذا أردت
    renderSelectionsCards();
    updateAyahSelections(currentPage);
}

// استدعاء أولي للتحديدات عند تحميل الصفحة
fetchSelectionsFromAPI();

// الحصول على اسم السورة
function getSurahName(surahId) {
    if (!surahList || surahList.length === 0) {
        console.error('قائمة السور غير محملة');
        return `سورة ${surahId}`;
    }
    const surah = surahList.find(s => s.id == surahId);
    return surah ? surah.name_arabic : `سورة ${surahId}`;
}

// إدارة العلامات
function toggleBookmark() {
    const existingIndex = bookmarks.findIndex(b => b.page === currentPage);
    const bookmarkBtn = document.querySelector('.bookmark-icon');
    
    if (existingIndex >= 0) {
        bookmarks.splice(existingIndex, 1);
        showNotification('تمت إزالة العلامة بنجاح');
        if (bookmarkBtn) {
            bookmarkBtn.classList.remove('active');
            bookmarkBtn.innerHTML = 'حفظ علامة ★';
            bookmarkBtn.title = 'حفظ علامة';
        }
    } else {
        const page = pages[currentPage - 1];
        const firstSurah = page ? page[Object.keys(page)[0]] : null;
        const surahName = firstSurah ? firstSurah.titleAr : '';
        
        bookmarks.push({
            page: currentPage,
            date: new Date().toLocaleString(),
            surah: surahName
        });
        
        showNotification('تم حفظ العلامة بنجاح');
        if (bookmarkBtn) {
            bookmarkBtn.classList.add('active');
            bookmarkBtn.innerHTML = 'إزالة العلامة ✕';
            bookmarkBtn.title = 'إزالة العلامة';
        }
    }
    
    localStorage.setItem('quranBookmarks', JSON.stringify(bookmarks));
    renderBookmarks();
}

// عرض الإشعار
function showNotification(message) {
    elements.bookmarkNotification.textContent = message;
    elements.bookmarkNotification.style.display = 'block';
    
    setTimeout(() => {
        elements.bookmarkNotification.style.display = 'none';
    }, 1200);
}

// عرض العلامات
function renderBookmarks() {
    elements.bookmarksContainer.innerHTML = '';
    
    if (bookmarks.length === 0) {
        elements.bookmarksContainer.innerHTML = '<p>لا توجد علامات محفوظة</p>';
        return;
    }
    
    // عرض العلامات من الأحدث إلى الأقدم
    [...bookmarks].reverse().forEach((bookmark, index) => {
        const item = document.createElement('div');
        item.className = 'bookmark-item';
        item.innerHTML = `
            <strong>الصفحة ${bookmark.page}</strong>
            ${bookmark.surah ? '<br>' + bookmark.surah : ''}
            <small>${bookmark.date}</small>
            <button class="delete-bookmark">✕</button>
        `;
        
        item.addEventListener('click', () => {
            currentPage = bookmark.page;
            showPage(currentPage);
            hideBookmarks();
        });
        
        item.querySelector('.delete-bookmark').addEventListener('click', (e) => {
            e.stopPropagation();
            removeBookmark(bookmarks.length - 1 - index);
        });
        
        elements.bookmarksContainer.appendChild(item);
    });
}

// إزالة علامة
function removeBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem('quranBookmarks', JSON.stringify(bookmarks));
    renderBookmarks();
}

// عرض قائمة العلامات
function showBookmarks() {
    elements.bookmarksList.style.display = 'block';
    renderBookmarks();
}

// إخفاء قائمة العلامات
function hideBookmarks() {
    elements.bookmarksList.style.display = 'none';
}

// إعداد مستمعي السحب
function attachSwipeListeners() {
    document.querySelectorAll('.ayah-line').forEach(ayahLine => {
        ayahLine.addEventListener('touchstart', handleTouchStart);
        ayahLine.addEventListener('touchend', handleTouchEnd);
        ayahLine.addEventListener('mousedown', handleMouseDown);
        ayahLine.addEventListener('mouseup', handleMouseUp);
        ayahLine.addEventListener('mouseleave', handleMouseLeave);
    });
}

// التعامل مع بدء اللمس
function handleTouchStart(e) {
    if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }
}

// التعامل مع نهاية اللمس
function handleTouchEnd(e) {
    if (touchStartX === null || touchStartY === null) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const dx = touchEndX - touchStartX;
    const dy = touchEndY - touchStartY;
    
    handleSwipe(dx, dy);
    touchStartX = null;
    touchStartY = null;
}

// التعامل مع بدء النقر بالماوس
function handleMouseDown(e) {
    if (e.button !== 0) return;
    mouseDownX = e.clientX;
    mouseDownY = e.clientY;
    mouseDragging = true;
}

// التعامل مع نهاية النقر بالماوس
function handleMouseUp(e) {
    if (!mouseDragging || mouseDownX === null || mouseDownY === null) return;
    
    const mouseUpX = e.clientX;
    const mouseUpY = e.clientY;
    const dx = mouseUpX - mouseDownX;
    const dy = mouseUpY - mouseDownY;
    
    handleSwipe(dx, dy);
    mouseDownX = null;
    mouseDownY = null;
    mouseDragging = false;
}

// التعامل مع مغادرة الماوس
function handleMouseLeave() {
    mouseDragging = false;
    mouseDownX = null;
    mouseDownY = null;
}

// التعامل مع حركة السحب
function handleSwipe(dx, dy) {
    if (isAnimating) return;
    const SWIPE_THRESHOLD = 60;
    let direction = null;
    if (swipeDirection === 'horizontal') {
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_THRESHOLD) {
            // عكس الاتجاه: يمين = السابق، يسار = التالي
            if (dx < 0) {
                direction = 'prev';
            } else if (dx > 0) {
                direction = 'next';
            }
        }
    } else if (swipeDirection === 'vertical') {
        if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > SWIPE_THRESHOLD) {
            // عكس الاتجاه: تحت = السابق، فوق = التالي
            if (dy > 0) {
                direction = 'prev';
            } else if (dy < 0) {
                direction = 'next';
            }
        }
    }
    if (direction) animatePageTransition(direction);
}

function animatePageTransition(direction) {
    if (isAnimating) return;
    isAnimating = true;
    const container = elements.ayahContainer;
    const oldPage = container.cloneNode(true);
    oldPage.classList.add('page-transition');
    let newPageNum = direction === 'next' ? currentPage + 1 : currentPage - 1;
    if (newPageNum < 1) newPageNum = TOTAL_PAGES;
    if (newPageNum > TOTAL_PAGES) newPageNum = 1;
    // عكس نوع الحركة
    let outClass = '', inClass = '';
    if (swipeDirection === 'horizontal') {
        outClass = direction === 'next' ? 'slide-out-right' : 'slide-out-left';
        inClass = direction === 'next' ? 'slide-in-left' : 'slide-in-right';
    } else {
        outClass = direction === 'next' ? 'slide-out-down' : 'slide-out-up';
        inClass = direction === 'next' ? 'slide-in-up' : 'slide-in-down';
    }
    // اعرض الصفحة الجديدة مؤقتًا
    showPage(newPageNum);
    const newPage = container.cloneNode(true);
    newPage.classList.add('page-transition', inClass);
    // أعد الصفحة القديمة
    container.parentNode.insertBefore(oldPage, container);
    // أضف الصفحة الجديدة فوقها
    container.parentNode.insertBefore(newPage, container);
    // أخفِ الصفحة الحقيقية
    container.style.visibility = 'hidden';
    // أضف حركة للقديمة
    oldPage.classList.add(outClass);
    // بعد الأنيميشن
    setTimeout(() => {
        // أزل الصفحات المؤقتة
        if (oldPage.parentNode) oldPage.parentNode.removeChild(oldPage);
        if (newPage.parentNode) newPage.parentNode.removeChild(newPage);
        // أظهر الصفحة الحقيقية
        container.style.visibility = '';
        // أعد تفعيل مستمعات السحب
        attachSwipeListeners();
        isAnimating = false;
    }, 500);
}

// تغيير السورة
function handleSurahChange(e) {
    const surahId = e.target.value;
    for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        if (Object.keys(page).includes(surahId)) {
            currentPage = i + 1;
            showPage(currentPage);
            break;
        }
    }
}

// دالة مساعدة: جعل الحرف الأول كبير
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// تهيئة التطبيق عند تحميل الصفحة
// تأكد من تحديث الكروت والتلوين مباشرة بعد التحميل

document.addEventListener('DOMContentLoaded', () => {
    initApp();
    renderSelectionsCards();
    updateAyahSelections(currentPage);
});






// الكلاس اهو 
// public class AyahSelection
// {
//     public int FromPage { get; set; }
//     public int FromSurah { get; set; }
//     public int FromAyah { get; set; }
//     public int ToPage { get; set; }
//     public int ToSurah { get; set; }
//     public int ToAyah { get; set; }
//     public string Type { get; set; }
//     public string Status { get; set; }
// }
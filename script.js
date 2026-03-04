let passcode = "";
const CORRECT_PASS = "0803"; 

// --- 1. HỆ THỐNG MÃ KHÓA ---
function pressKey(num) {
    if (passcode.length < 4) {
        passcode += num;
        updateDots();
        const heart = document.getElementById('heart-status');
        if(heart) {
            heart.classList.add('heart-jump');
            setTimeout(() => heart.classList.remove('heart-jump'), 200);
        }
        if (passcode.length === 4) setTimeout(checkPass, 300);
    }
}

function backspace() { 
    passcode = passcode.slice(0, -1); 
    updateDots(); 
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => dot.classList.toggle('active', i < passcode.length));
}

function checkPass() {
    if (passcode === CORRECT_PASS) {
        document.getElementById('passcode-screen').classList.add('hidden');
        document.getElementById('main-menu').classList.remove('hidden');
        startSakura();
    } else { 
        alert("Sai mã rồi!"); 
        passcode = ""; 
        updateDots(); 
    }
}

// --- 2. HỆ THỐNG NHẠC ---
const audio = document.getElementById('myAudio');
const playBtn = document.getElementById('play-btn');
const disk = document.getElementById('player-img');

const songs = [
    { file: 'Lửa Gần Rơm.mp3', title: 'Lửa Gần Rơm', artist: 'Quân A.P', img: 'tho1.jpg' },
    { file: 'Track 06 x Nơi Này Có Anh.mp3', title: 'Track 06 x Nơi Này Có Anh', artist: 'DJ', img: 'tho2.jpg' },
    { file: 'Từng Ngày Yêu Em.mp3', title: 'Từng Ngày Yêu Em', artist: 'buitruonglinh', img: 'tho3.jpg' },
    { file: 'Từ Ngày Hôm Nay.mp3', title: 'Từ Ngày Hôm Nay', artist: 'Atus', img: 'tho4.jpg'},
    { file: 'In Love.mp3', title: 'In Love', artist: 'Low G', img: 'tho5.jpg'}
];
let currentIndex = 0;

function toggleMusic() { 
    document.getElementById('music-modal').classList.remove('hidden'); 
}

function closeMusic() { 
    document.getElementById('music-modal').classList.add('hidden'); 
    stopMusicSystem();
}

function stopMusicSystem() {
    if(audio) audio.pause();
    if(playBtn) playBtn.innerText = "▶";
    if(disk) disk.classList.remove('rotating');
}

function changeSong(f, t, a, i) {
    currentIndex = songs.findIndex(s => s.file === f);
    audio.src = encodeURI(f);
    document.getElementById('player-title').innerText = t;
    document.getElementById('player-artist').innerText = a;
    if(disk) disk.src = i;
    audio.play().then(() => {
        if(playBtn) playBtn.innerText = "⏸";
        if(disk) disk.classList.add('rotating');
    }).catch(e => console.log("Lỗi file nhạc hoặc trình duyệt chặn tự động phát"));
}

function togglePlayMusic() {
    if (!audio.src || audio.src === "" || audio.src.includes('undefined')) { 
        changeSong(songs[currentIndex].file, songs[currentIndex].title, songs[currentIndex].artist, songs[currentIndex].img);
        return; 
    }
    if (audio.paused) {
        audio.play(); 
        if(playBtn) playBtn.innerText = "⏸"; 
        if(disk) disk.classList.add('rotating');
    } else {
        audio.pause(); 
        if(playBtn) playBtn.innerText = "▶"; 
        if(disk) disk.classList.remove('rotating');
    }
}

function nextSong() { currentIndex = (currentIndex + 1) % songs.length; updateUI(); }
function prevSong() { currentIndex = (currentIndex - 1 + songs.length) % songs.length; updateUI(); }

function updateUI() {
    let s = songs[currentIndex];
    changeSong(s.file, s.title, s.artist, s.img);
}

if(audio) {
    audio.addEventListener('timeupdate', () => {
        const progressFill = document.querySelector('.progress-fill');
        const curTxt = document.getElementById('current-time');
        const durTxt = document.getElementById('duration-time');
        if (audio.duration && progressFill) {
            progressFill.style.width = (audio.currentTime / audio.duration) * 100 + "%";
            const fmt = (t) => {
                let m = Math.floor(t / 60), s = Math.floor(t % 60);
                return m + ":" + (s < 10 ? "0" + s : s);
            };
            if(curTxt) curTxt.innerText = fmt(audio.currentTime);
            if(durTxt) durTxt.innerText = fmt(audio.duration);
        }
    });
    audio.onended = nextSong;
}

// --- 3. HỆ THỐNG THƯ (ĐÃ FIX LỖI RESET) ---
const letterMsg = `Gửi cô gái bé nhỏ của anh,\n\nCó thể anh không ở gần nhưng tình cảm thì vẫn ở đây, không xa chút nào cả.\nCảm ơn em vì đã xuất hiện và quan tâm đến anh.\n\nAnh muốn trở thành một người tử tế, một người đầy bao dung và ấm áp nhất em gặp được. Một người luôn quan tâm đến em và cố gắng hiểu em thật nhiều.\n\nAnh biết cuộc sống này khắc nghiệt lắm nên anh muốn dùng sự dịu dàng mà anh có, yêu thương và chăm sóc em.\n\nChúc em luôn rạng rỡ như ánh mặt trời ❤️`;

let typingIndex = 0;
let typingTimeout; 

function openLetter() { 
    document.getElementById('letter-modal').classList.remove('hidden'); 
}

function openEnvelope() {
    const wrapper = document.querySelector('.envelope-wrapper');
    const typingText = document.getElementById("typing-text");
    
    if (!wrapper.classList.contains('open')) {
        wrapper.classList.add('open');
        
        // Reset trạng thái trước khi gõ mới
        typingText.innerHTML = "";
        typingIndex = 0;
        clearTimeout(typingTimeout);

        // Chờ hiệu ứng mở bao thư 1s rồi mới gõ
        typingTimeout = setTimeout(startTypingEffect, 1000);
    }
}

function startTypingEffect() {
    const typingText = document.getElementById("typing-text");
    const letterBody = document.querySelector('.letter');

    if (typingIndex < letterMsg.length) {
        typingText.innerHTML += letterMsg.charAt(typingIndex);
        typingIndex++;
        
        // Tự động cuộn xuống cuối thư
        if (letterBody) {
            letterBody.scrollTop = letterBody.scrollHeight;
        }

        typingTimeout = setTimeout(startTypingEffect, 50); 
    }
}

function closeLetter() {
    document.getElementById('letter-modal').classList.add('hidden');
    
    // Dừng tiến trình gõ ngay lập tức
    clearTimeout(typingTimeout);
    
    // Đưa phong bì về trạng thái đóng
    const wrapper = document.querySelector('.envelope-wrapper');
    if (wrapper) wrapper.classList.remove('open');
    
    // Xóa sạch chữ cũ
    const typingText = document.getElementById("typing-text");
    if (typingText) typingText.innerHTML = "";
    typingIndex = 0;
}

// --- 4. HỆ THỐNG QUÀ TẶNG (TRÁI TIM BLING BLING) ---
let canvas, ctx, particles = [], backParticles = [], heartPoints = [];
let animationId;

function showGift() {
    const overlay = document.getElementById('gift-overlay');
    overlay.classList.remove('hidden');

    canvas = document.getElementById('heartCanvas');
    ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    initHeartPoints();
    createParticles();
    animate();
}

function initHeartPoints() {
    heartPoints = [];
    for (let i = 0; i < Math.PI * 2; i += 0.04) {
        const x = 16 * Math.pow(Math.sin(i), 3);
        const y = -(13 * Math.cos(i) - 5 * Math.cos(2 * i) - 2 * Math.cos(3 * i) - Math.cos(4 * i));
        heartPoints.push({ x: x * 15, y: y * 15 });
    }
}

function createParticles() {
    particles = [];
    backParticles = [];
    for (let i = 0; i < 100; i++) {
        backParticles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random()
        });
    }
    for (let i = 0; i < 1200; i++) {
        const target = heartPoints[i % heartPoints.length];
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            tx: target.x + canvas.width / 2,
            ty: target.y + canvas.height / 2,
            size: Math.random() * 2 + 1,
            color: `hsla(${330 + Math.random() * 30}, 100%, 75%, ${0.6 + Math.random() * 0.4})`,
            speed: Math.random() * 0.03 + 0.01,
            offset: Math.random() * Math.PI,
            isBling: Math.random() > 0.8
        });
    }
}

function animate() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    backParticles.forEach(bp => {
        bp.x += bp.speedX; bp.y += bp.speedY;
        if (bp.x < 0) bp.x = canvas.width;
        if (bp.x > canvas.width) bp.x = 0;
        if (bp.y < 0) bp.y = canvas.height;
        if (bp.y > canvas.height) bp.y = 0;
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, bp.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(Math.sin(Date.now() * 0.001 + bp.opacity * 10)) * 0.5})`;
        ctx.fill();
    });

    particles.forEach(p => {
        p.x += (p.tx - p.x) * p.speed;
        p.y += (p.ty - p.y) * p.speed;
        let blink = Math.abs(Math.sin(Date.now() * 0.002 + p.offset));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * blink, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 15 * blink;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
    });
    animationId = requestAnimationFrame(animate);
}

function closeGift() {
    document.getElementById('gift-overlay').classList.add('hidden');
    cancelAnimationFrame(animationId);
}

// --- 5. TIỆN ÍCH CHUNG ---
function goBack() {
    document.getElementById('main-menu').classList.add('hidden');
    document.getElementById('passcode-screen').classList.remove('hidden');
    stopMusicSystem();
    passcode = ""; 
    updateDots();
}

function startSakura() {
    setInterval(() => {
        const leaf = document.createElement('div');
        leaf.className = 'sakura';
        leaf.style.left = Math.random() * 100 + 'vw';
        document.body.appendChild(leaf);
        setTimeout(() => leaf.remove(), 4000);
    }, 300);
}
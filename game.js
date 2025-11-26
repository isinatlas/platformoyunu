// Oyun Sınıfları ve Değişkenleri
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Canvas boyutlandırma
function resizeCanvas() {
    canvas.width = Math.min(800, window.innerWidth - 40);
    canvas.height = 400;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Oyun Durumları
const GameState = {
    MENU: 'menu',
    PLAYING: 'playing',
    PAUSED: 'paused',
    GAME_OVER: 'gameOver'
};

// Kaplan Sınıfı
class Tiger {
    constructor() {
        this.x = 80;
        this.y = 0;
        this.width = 60;
        this.height = 50;
        this.velocityY = 0;
        this.jumping = false;
        this.jumpPower = -12;
        this.gravity = 0.6;
        this.grounded = false;
        this.animationFrame = 0;
        this.animationSpeed = 0.1;
        this.isRunning = false;
    }

    update() {
        // Yerçekimi
        this.velocityY += this.gravity;
        this.y += this.velocityY;

        // Zemine değdiyse
        const groundLevel = canvas.height - this.height - 20;
        if (this.y >= groundLevel) {
            this.y = groundLevel;
            this.velocityY = 0;
            this.grounded = true;
            this.jumping = false;
            this.isRunning = true;
        } else {
            this.grounded = false;
            this.isRunning = false;
        }

        // Sınırlar
        if (this.y < 0) {
            this.y = 0;
            this.velocityY = 0;
        }

        // Animasyon güncellemesi
        if (this.isRunning) {
            this.animationFrame += this.animationSpeed;
            if (this.animationFrame > 4) {
                this.animationFrame = 0;
            }
        }
    }

    jump() {
        if (this.grounded) {
            this.velocityY = this.jumpPower;
            this.jumping = true;
            this.grounded = false;
            this.isRunning = false;
        }
    }

    draw() {
        const baseX = this.x;
        const baseY = this.y;
        
        // Animasyon için bacak açıları (gerçekçi koşma hareketi)
        const legPhase = this.animationFrame * Math.PI * 2;
        
        // Arka bacak: sin dalgası
        const backLegY = Math.sin(legPhase) * 6;
        const backLegAngle = Math.sin(legPhase) * 0.3;
        
        // Ön bacak: arka bacaktan 180 derece kaydırılmış
        const frontLegY = Math.sin(legPhase + Math.PI) * 6;
        const frontLegAngle = Math.sin(legPhase + Math.PI) * 0.3;
        
        const bodyBounce = Math.abs(Math.sin(this.animationFrame * Math.PI * 0.5)) * 1.5;

        // ARKA BACAK - Gerçekçi açı ve hareket
        ctx.save();
        ctx.translate(baseX + 15, baseY + 34 + backLegY);
        ctx.rotate(backLegAngle);
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(0, 0, 6, 18);
        ctx.fillStyle = '#991B1B';
        ctx.fillRect(0, 18, 6, 3);
        
        // Bacak çizgileri - arka bacak
        ctx.strokeStyle = '#8B1515';
        ctx.lineWidth = 0.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(2, 3);
        ctx.lineTo(2, 15);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(4, 3);
        ctx.lineTo(4, 15);
        ctx.stroke();
        
        ctx.restore();

        // ÖN BACAK - Gerçekçi açı ve hareket
        ctx.save();
        ctx.translate(baseX + 45, baseY + 34 + frontLegY);
        ctx.rotate(frontLegAngle);
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(0, 0, 6, 18);
        ctx.fillStyle = '#991B1B';
        ctx.fillRect(0, 18, 6, 3);
        
        // Bacak çizgileri - ön bacak
        ctx.strokeStyle = '#8B1515';
        ctx.lineWidth = 0.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(2, 3);
        ctx.lineTo(2, 15);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(4, 3);
        ctx.lineTo(4, 15);
        ctx.stroke();
        
        ctx.restore();

        // GÖVDE - Şekil olarak daha iyi
        const bodyGradient = ctx.createLinearGradient(baseX + 8, baseY + 18, baseX + 52, baseY + 40);
        bodyGradient.addColorStop(0, '#DC2626');
        bodyGradient.addColorStop(0.5, '#EF4444');
        bodyGradient.addColorStop(1, '#991B1B');
        ctx.fillStyle = bodyGradient;
        
        ctx.beginPath();
        ctx.ellipse(baseX + 30, baseY + 28 - bodyBounce, 22, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Gövde kenarı
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 1;
        ctx.stroke();

        // KAPLAN ÇİZGİLERİ (siyah çizgili desen) - sadece gövdede
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1.2;
        ctx.lineCap = 'round';
        
        // Gövdede dikey çizgiler (sadece gövde alanında)
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.moveTo(baseX + 16 + i * 6, baseY + 22 - bodyBounce);
            ctx.lineTo(baseX + 16 + i * 6, baseY + 34 - bodyBounce);
            ctx.stroke();
        }

        // BOYUN
        const neckGradient = ctx.createLinearGradient(baseX + 35, baseY + 14, baseX + 50, baseY + 20);
        neckGradient.addColorStop(0, '#EF4444');
        neckGradient.addColorStop(1, '#DC2626');
        ctx.fillStyle = neckGradient;
        ctx.beginPath();
        ctx.moveTo(baseX + 48, baseY + 16 - bodyBounce);
        ctx.lineTo(baseX + 55, baseY + 14);
        ctx.lineTo(baseX + 58, baseY + 22);
        ctx.lineTo(baseX + 50, baseY + 24 - bodyBounce);
        ctx.closePath();
        ctx.fill();

        // KAFA - Çok daha detaylı
        // Ana kafa şekli
        const headGradient = ctx.createLinearGradient(baseX + 55, baseY + 5, baseX + 75, baseY + 20);
        headGradient.addColorStop(0, '#EF4444');
        headGradient.addColorStop(0.5, '#DC2626');
        headGradient.addColorStop(1, '#991B1B');
        ctx.fillStyle = headGradient;
        
        ctx.beginPath();
        ctx.ellipse(baseX + 67, baseY + 12, 13, 11, -0.2, 0, Math.PI * 2);
        ctx.fill();

        // Çeneler/Ağız bölgesi
        ctx.fillStyle = '#FECACA';
        ctx.beginPath();
        ctx.ellipse(baseX + 74, baseY + 15, 9, 7, -0.1, 0, Math.PI * 2);
        ctx.fill();

        // Ağız çizgisi
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(baseX + 75, baseY + 18);
        ctx.lineTo(baseX + 82, baseY + 18);
        ctx.stroke();

        // BURUN - Daha büyük ve detaylı
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.ellipse(baseX + 81, baseY + 13, 4, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Burun deliği
        ctx.fillStyle = '#333';
        ctx.beginPath();
        ctx.arc(baseX + 80, baseY + 12, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(baseX + 82, baseY + 12, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // KULAKLAR - Daha büyük ve detaylı
        // Sol kulak
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.moveTo(baseX + 56, baseY + 0);
        ctx.lineTo(baseX + 50, baseY - 12);
        ctx.lineTo(baseX + 62, baseY + 2);
        ctx.closePath();
        ctx.fill();

        // Sol kulak iç kısım
        ctx.fillStyle = '#FECACA';
        ctx.beginPath();
        ctx.moveTo(baseX + 56, baseY + 0);
        ctx.lineTo(baseX + 52, baseY - 8);
        ctx.lineTo(baseX + 60, baseY + 1);
        ctx.closePath();
        ctx.fill();

        // Sağ kulak
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.moveTo(baseX + 72, baseY + 0);
        ctx.lineTo(baseX + 78, baseY - 12);
        ctx.lineTo(baseX + 66, baseY + 2);
        ctx.closePath();
        ctx.fill();

        // Sağ kulak iç kısım
        ctx.fillStyle = '#FECACA';
        ctx.beginPath();
        ctx.moveTo(baseX + 72, baseY + 0);
        ctx.lineTo(baseX + 76, baseY - 8);
        ctx.lineTo(baseX + 68, baseY + 1);
        ctx.closePath();
        ctx.fill();

        // GÖZLER - Çok detaylı
        // Sol göz
        ctx.fillStyle = '#1F2937';
        ctx.beginPath();
        ctx.ellipse(baseX + 60, baseY + 9, 3, 4, -0.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(baseX + 61, baseY + 8, 1.2, 0, Math.PI * 2);
        ctx.fill();

        // Sağ göz
        ctx.fillStyle = '#1F2937';
        ctx.beginPath();
        ctx.ellipse(baseX + 72, baseY + 9, 3, 4, 0.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(baseX + 71, baseY + 8, 1.2, 0, Math.PI * 2);
        ctx.fill();

        // KUYRUK - Çok hareketli ve dinamik
        const tailWave = Math.sin(this.animationFrame * Math.PI * 0.5) * 4;
        const tailCurve = Math.cos(this.animationFrame * Math.PI) * 2;
        
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(baseX + 10, baseY + 28);
        ctx.quadraticCurveTo(baseX - 8, baseY + 25 + tailWave, baseX - 18, baseY + 32 + tailWave + tailCurve);
        ctx.stroke();

        // Kuyruk çizgili desen - daha temiz
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        
        // Kuyruk üzerinde eşit aralıklı çizgiler
        for (let i = 0; i < 5; i++) {
            const progress = i / 4; // 0 dan 1'e
            const x = baseX + 10 + (progress * -28);
            const curveY = progress * (tailWave + tailCurve) * 0.8;
            const y = baseY + 28 + curveY;
            
            ctx.beginPath();
            ctx.moveTo(x - 2, y - 1);
            ctx.lineTo(x + 2, y + 1);
            ctx.stroke();
        }

        // PENÇELER - Daha belirgin ve temiz
        ctx.strokeStyle = '#5A1C1C';
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';

        // Ön sağ pençeler (ön bacakla hareket)
        const frontPawBaseY = baseY + 52 + frontLegY;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(baseX + 41 + i * 2.5, frontPawBaseY);
            ctx.lineTo(baseX + 41 + i * 2.5, frontPawBaseY + 3.5);
            ctx.stroke();
        }

        // Ön sol pençeler (arka bacakla hareket)
        const backPawBaseY = baseY + 52 + backLegY;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(baseX + 12 + i * 2.5, backPawBaseY);
            ctx.lineTo(baseX + 12 + i * 2.5, backPawBaseY + 3.5);
            ctx.stroke();
        }
    }
}

// Kaya Engeli Sınıfı
class Rock {
    constructor(x = canvas.width, velocity = -8) {
        this.x = x;
        this.y = canvas.height - 50;
        this.width = 35;
        this.height = 50;
        this.velocity = velocity;
        this.rotation = Math.random() * Math.PI;
    }

    update() {
        this.x += this.velocity;
        this.rotation += 0.02;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.rotation);

        // Ana gövde - daha detaylı ve 3D görünüm
        const gradient = ctx.createLinearGradient(-this.width / 2, -this.height / 2, this.width / 2, this.height / 2);
        gradient.addColorStop(0, '#6B6B5B');
        gradient.addColorStop(0.5, '#8B8B7B');
        gradient.addColorStop(1, '#5B5B4B');
        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, -this.height / 2);
        ctx.lineTo(this.width / 2, -this.height / 2 + 5);
        ctx.lineTo(this.width / 2 - 5, this.height / 2);
        ctx.lineTo(-this.width / 2 + 5, this.height / 2 - 5);
        ctx.closePath();
        ctx.fill();

        // Kenar çizgileri
        ctx.strokeStyle = '#4A4A3A';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Doku detayları
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        for (let i = 0; i < 8; i++) {
            const px = (Math.random() - 0.5) * this.width;
            const py = (Math.random() - 0.5) * this.height;
            const size = Math.random() * 3 + 1;
            ctx.fillRect(px, py, size, size);
        }

        // Çatlaklar
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(-this.width / 2 + Math.random() * this.width, -this.height / 2);
            ctx.lineTo(Math.random() * this.width - this.width / 2, this.height / 2);
            ctx.stroke();
        }

        ctx.restore();
    }

    isOffScreen() {
        return this.x + this.width < 0;
    }
}

// Oyun Sınıfı
class Game {
    constructor() {
        this.tiger = new Tiger();
        this.rocks = [];
        this.score = 0;
        this.highScore = this.loadHighScore();
        this.gameState = GameState.MENU;
        this.rockSpawnRate = 110;
        this.rockSpawnCounter = 0;
        this.difficulty = 1;
        this.gameSpeed = 1;
        this.level = 0;
        this.baseRockVelocity = -8;
        this.time = 0;
        this.difficultyThresholds = [0, 80, 150, 250, 380, 550, 750];
        this.difficultyMultipliers = [1, 1.3, 1.6, 2.0, 2.4, 2.8, 3.2];

        this.setupEventListeners();
    }

    setupEventListeners() {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        document.getElementById('startBtn').addEventListener('click', () => this.start());
        document.getElementById('pauseBtn').addEventListener('click', () => this.pause());
        document.getElementById('resumeBtn').addEventListener('click', () => this.resume());
        document.getElementById('restartBtn').addEventListener('click', () => this.restart());
    }

    handleKeyPress(e) {
        if (e.code === 'Space' || e.code === 'ArrowUp') {
            e.preventDefault();
            if (this.gameState === GameState.PLAYING) {
                this.tiger.jump();
            }
        }
    }

    start() {
        this.gameState = GameState.PLAYING;
        document.getElementById('startBtn').disabled = true;
        document.getElementById('pauseBtn').disabled = false;
        document.getElementById('gameOverScreen').classList.add('hidden');
        this.gameLoop();
    }

    pause() {
        this.gameState = GameState.PAUSED;
        document.getElementById('pauseBtn').disabled = true;
        document.getElementById('resumeBtn').disabled = false;
    }

    resume() {
        this.gameState = GameState.PLAYING;
        document.getElementById('pauseBtn').disabled = false;
        document.getElementById('resumeBtn').disabled = true;
        this.gameLoop();
    }

    restart() {
        this.tiger = new Tiger();
        this.rocks = [];
        this.score = 0;
        this.difficulty = 1;
        this.gameSpeed = 1;
        this.level = 0;
        this.rockSpawnCounter = 0;
        this.time = 0;
        this.baseRockVelocity = -8;
        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
        document.getElementById('resumeBtn').disabled = true;
        document.getElementById('gameOverScreen').classList.add('hidden');
        this.gameState = GameState.MENU;
        this.updateScore();
        this.draw();
        this.start();
    }

    update() {
        if (this.gameState !== GameState.PLAYING) return;

        this.time++;
        this.tiger.update();

        // Zorluk seviyesi güncelle
        this.updateDifficultyLevel();

        // Kayaları güncelle
        for (let i = this.rocks.length - 1; i >= 0; i--) {
            this.rocks[i].update();
            if (this.rocks[i].isOffScreen()) {
                this.rocks.splice(i, 1);
                this.score += Math.floor(10 * this.difficulty);
                this.updateScore();
            }
        }

        // Yeni kaya spawn et - rastgele aralıklarda
        this.rockSpawnCounter++;
        if (this.rockSpawnCounter > this.rockSpawnRate) {
            const rockVelocity = this.baseRockVelocity * this.difficulty;
            this.rocks.push(new Rock(canvas.width, rockVelocity));
            this.rockSpawnCounter = 0;
            
            // Sonraki spawn için rastgele aralık hesapla
            // %70 ile %130 arasında rastgele
            const randomVariation = 0.7 + Math.random() * 0.6;
            this.rockSpawnRate = Math.max(40, (110 - this.level * 20) * randomVariation);
        }

        // Çarpışma kontrolü
        this.checkCollisions();

        this.updateScore();
    }

    updateDifficultyLevel() {
        // Skor tabanlı zorluk
        let newLevel = 0;
        for (let i = this.difficultyThresholds.length - 1; i >= 0; i--) {
            if (this.score >= this.difficultyThresholds[i]) {
                newLevel = i;
                break;
            }
        }

        if (newLevel !== this.level) {
            this.level = newLevel;
            this.difficulty = this.difficultyMultipliers[newLevel];
            this.updateRockProperties();
        }

        // Zaman tabanlı hafif zorluk artışı
        const timeDifficulty = 1 + (this.time / 10000) * 0.5; // Her 10000 frame'de +0.5
        this.gameSpeed = Math.min(1 + this.difficulty * 0.3, 2.5);
    }

    updateRockProperties() {
        // Mevcut kayaların hızını güncelle
        for (let rock of this.rocks) {
            rock.velocity = this.baseRockVelocity * this.difficulty;
        }

        // Spawn oranını rastgele varyasyonla güncelle
        // %70 ile %130 arasında rastgele
        const randomVariation = 0.7 + Math.random() * 0.6;
        this.rockSpawnRate = Math.max(40, (110 - this.level * 20) * randomVariation);
    }

    checkCollisions() {
        for (let rock of this.rocks) {
            if (this.isColliding(this.tiger, rock)) {
                this.gameOver();
                return;
            }
        }
    }

    isColliding(tiger, rock) {
        return tiger.x < rock.x + rock.width &&
               tiger.x + tiger.width > rock.x &&
               tiger.y < rock.y + rock.height &&
               tiger.y + tiger.height > rock.y;
    }

    gameOver() {
        this.gameState = GameState.GAME_OVER;
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }
        this.showGameOverScreen();
    }

    draw() {
        // Arka plan - İyileştirilmiş orman
        this.drawEnhancedForestBackground();

        // Zemin
        ctx.fillStyle = '#22863E';
        ctx.fillRect(0, canvas.height - 20, canvas.width, 20);

        // Zemin deseni
        ctx.strokeStyle = '#1a5a2e';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.width; i += 25) {
            ctx.beginPath();
            ctx.moveTo(i, canvas.height - 20);
            ctx.lineTo(i + 12, canvas.height);
            ctx.stroke();
        }

        // Kaplan çiz
        this.tiger.draw();

        // Kayaları çiz
        for (let rock of this.rocks) {
            rock.draw();
        }

        // Zorluk göstergesi
        this.drawDifficultyIndicator();

        // Oyun durumu göster
        if (this.gameState === GameState.PAUSED) {
            this.drawPausedOverlay();
        }
    }

    drawEnhancedForestBackground() {
        // Gök gradyent - çok daha güzel
        const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        skyGradient.addColorStop(0, '#87CEEB');
        skyGradient.addColorStop(0.5, '#B0E0E6');
        skyGradient.addColorStop(1, '#E0F6FF');
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Güneş
        const sunGradient = ctx.createRadialGradient(canvas.width - 80, 60, 5, canvas.width - 80, 60, 40);
        sunGradient.addColorStop(0, '#FFD700');
        sunGradient.addColorStop(0.5, '#FFA500');
        sunGradient.addColorStop(1, 'rgba(255, 165, 0, 0)');
        ctx.fillStyle = sunGradient;
        ctx.beginPath();
        ctx.arc(canvas.width - 80, 60, 40, 0, Math.PI * 2);
        ctx.fill();

        // Güneş çekirdek
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(canvas.width - 80, 60, 25, 0, Math.PI * 2);
        ctx.fill();

        // Dağlar - 3 katmanlı
        // Arka dağlar (en açık)
        ctx.fillStyle = '#A4B8A8';
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 0.65);
        ctx.quadraticCurveTo(canvas.width * 0.2, canvas.height * 0.45, canvas.width * 0.4, canvas.height * 0.55);
        ctx.quadraticCurveTo(canvas.width * 0.6, canvas.height * 0.4, canvas.width * 0.8, canvas.height * 0.50);
        ctx.quadraticCurveTo(canvas.width * 0.9, canvas.height * 0.45, canvas.width, canvas.height * 0.55);
        ctx.lineTo(canvas.width, canvas.height * 0.65);
        ctx.closePath();
        ctx.fill();

        // Arka dağ gölgesi
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fill();

        // Orta dağlar
        ctx.fillStyle = '#6B8E7F';
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 0.65);
        ctx.quadraticCurveTo(canvas.width * 0.15, canvas.height * 0.50, canvas.width * 0.35, canvas.height * 0.60);
        ctx.quadraticCurveTo(canvas.width * 0.55, canvas.height * 0.45, canvas.width * 0.75, canvas.height * 0.58);
        ctx.quadraticCurveTo(canvas.width * 0.9, canvas.height * 0.48, canvas.width, canvas.height * 0.60);
        ctx.lineTo(canvas.width, canvas.height * 0.65);
        ctx.closePath();
        ctx.fill();

        // Ön dağlar (en koyu)
        ctx.fillStyle = '#2D5016';
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 0.65);
        ctx.quadraticCurveTo(canvas.width * 0.25, canvas.height * 0.50, canvas.width * 0.5, canvas.height * 0.62);
        ctx.quadraticCurveTo(canvas.width * 0.75, canvas.height * 0.48, canvas.width, canvas.height * 0.60);
        ctx.lineTo(canvas.width, canvas.height * 0.65);
        ctx.closePath();
        ctx.fill();

        // Ağaçlar
        this.drawDetailedTree(40, 200, 1.3, '#5C3D2E', '#2D5016');
        this.drawDetailedTree(140, 170, 1.0, '#4A311C', '#1F4D2B');
        this.drawDetailedTree(280, 185, 1.2, '#5C3D2E', '#2D5016');
        this.drawDetailedTree(420, 165, 0.9, '#4A311C', '#1F4D2B');
        this.drawDetailedTree(560, 190, 1.25, '#5C3D2E', '#2D5016');
        this.drawDetailedTree(680, 175, 1.05, '#4A311C', '#1F4D2B');
        this.drawDetailedTree(780, 185, 1.15, '#5C3D2E', '#2D5016');

        // Bulutlar - çok daha detaylı
        this.drawDetailedCloud(80, 40, 2.5);
        this.drawDetailedCloud(350, 70, 2.8);
        this.drawDetailedCloud(650, 50, 2.2);
    }

    drawDetailedTree(x, y, scale, trunkColor, foliageColor) {
        // Gövde - gradient
        const trunkGradient = ctx.createLinearGradient(x - 5 * scale, y, x + 5 * scale, y);
        trunkGradient.addColorStop(0, '#3D2817');
        trunkGradient.addColorStop(0.5, trunkColor);
        trunkGradient.addColorStop(1, '#2A1810');
        ctx.fillStyle = trunkGradient;
        ctx.fillRect(x - 4 * scale, y, 8 * scale, 60 * scale);

        // Gövde çatlakları ve dokusu
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 60 * scale; i += 8) {
            ctx.beginPath();
            ctx.moveTo(x - 2 * scale, y + i);
            ctx.lineTo(x + 2 * scale, y + i);
            ctx.stroke();
        }

        // Ana yapraklar - 3 katlı
        // En alttan başla (en büyük)
        const leafGradient1 = ctx.createLinearGradient(x - 25 * scale, y, x + 25 * scale, y + 30 * scale);
        leafGradient1.addColorStop(0, '#3D7C2B');
        leafGradient1.addColorStop(1, foliageColor);
        ctx.fillStyle = leafGradient1;
        
        ctx.beginPath();
        ctx.moveTo(x, y - 35 * scale);
        ctx.lineTo(x - 28 * scale, y + 8 * scale);
        ctx.lineTo(x + 28 * scale, y + 8 * scale);
        ctx.closePath();
        ctx.fill();

        // Kenar çizgisi
        ctx.strokeStyle = '#1a3a0a';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Orta yapraklar
        const leafGradient2 = ctx.createLinearGradient(x - 20 * scale, y, x + 20 * scale, y + 25 * scale);
        leafGradient2.addColorStop(0, '#4A8E3C');
        leafGradient2.addColorStop(1, '#3D7C2B');
        ctx.fillStyle = leafGradient2;
        
        ctx.beginPath();
        ctx.moveTo(x, y + 5 * scale);
        ctx.lineTo(x - 22 * scale, y + 30 * scale);
        ctx.lineTo(x + 22 * scale, y + 30 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Üst yapraklar (en küçük)
        const leafGradient3 = ctx.createLinearGradient(x - 15 * scale, y, x + 15 * scale, y + 20 * scale);
        leafGradient3.addColorStop(0, '#5AA34D');
        leafGradient3.addColorStop(1, '#4A8E3C');
        ctx.fillStyle = leafGradient3;
        
        ctx.beginPath();
        ctx.moveTo(x, y + 22 * scale);
        ctx.lineTo(x - 16 * scale, y + 42 * scale);
        ctx.lineTo(x + 16 * scale, y + 42 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Gölge efekti (sol taraf)
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.beginPath();
        ctx.moveTo(x, y - 35 * scale);
        ctx.lineTo(x - 28 * scale, y + 8 * scale);
        ctx.quadraticCurveTo(x - 15 * scale, y - 10 * scale, x, y - 35 * scale);
        ctx.closePath();
        ctx.fill();

        // İşık efekti (sağ taraf)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.beginPath();
        ctx.moveTo(x, y - 35 * scale);
        ctx.lineTo(x + 28 * scale, y + 8 * scale);
        ctx.quadraticCurveTo(x + 15 * scale, y - 10 * scale, x, y - 35 * scale);
        ctx.closePath();
        ctx.fill();
    }

    drawDetailedCloud(x, y, size) {
        // Bulut gövdesi - gradient
        const cloudGradient = ctx.createLinearGradient(x - 40 * size, y, x + 40 * size, y);
        cloudGradient.addColorStop(0, 'rgba(220, 220, 220, 0.5)');
        cloudGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
        cloudGradient.addColorStop(1, 'rgba(220, 220, 220, 0.5)');

        ctx.fillStyle = cloudGradient;
        ctx.beginPath();
        ctx.arc(x - 15 * size, y, 18 * size, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 0 * size, y - 5 * size, 22 * size, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 20 * size, y, 18 * size, 0, Math.PI * 2);
        ctx.fill();

        // Bulut altı dolgu
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillRect(x - 35 * size, y - 5 * size, 70 * size, 10 * size);

        // Bulut gölgesi
        ctx.fillStyle = 'rgba(100, 100, 100, 0.15)';
        ctx.beginPath();
        ctx.arc(x, y + 8 * size, 25 * size, 0, Math.PI * 2);
        ctx.fill();
    }

    drawDifficultyIndicator() {
        // Zorluk seviyesi göster
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(canvas.width - 200, 10, 190, 60);

        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`Level: ${this.level}`, canvas.width - 190, 30);
        ctx.fillText(`Speed: ${this.difficulty.toFixed(1)}x`, canvas.width - 190, 50);
        ctx.fillText(`Time: ${Math.floor(this.time / 60)}s`, canvas.width - 190, 65);
    }

    drawPausedOverlay() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('DURAKLATILDI', canvas.width / 2, canvas.height / 2);

        ctx.font = 'bold 20px Arial';
        ctx.fillText('Devam etmek için "Devam Et" butonuna tıkla', canvas.width / 2, canvas.height / 2 + 40);
    }

    updateScore() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('highScore').textContent = this.highScore;
    }

    showGameOverScreen() {
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('finalHighScore').textContent = this.highScore;
        document.getElementById('gameOverScreen').classList.remove('hidden');
    }

    saveHighScore() {
        localStorage.setItem('tigerGameHighScore', this.highScore);
    }

    loadHighScore() {
        const saved = localStorage.getItem('tigerGameHighScore');
        return saved ? parseInt(saved) : 0;
    }

    gameLoop() {
        this.update();
        this.draw();

        if (this.gameState !== GameState.GAME_OVER) {
            requestAnimationFrame(() => this.gameLoop());
        }
    }
}

// Oyunu başlat
const game = new Game();
game.updateScore();
game.draw();

// Global variables
let currentUser = null;
let currentTeam = null;
let projects = [];
let careerQuizResults = null;

// Sample data for demonstration
const sampleProjects = [
    {
        id: 1,
        title: "미래 도시의 하루",
        description: "AI가 그린 2050년 서울의 모습을 담은 스토리",
        category: "storytelling",
        team: "드림팀",
        date: "2024-01-15",
        image: "📚"
    },
    {
        id: 2,
        title: "로봇 친구 캐릭터",
        description: "Midjourney로 만든 귀여운 AI 로봇 캐릭터",
        category: "art",
        team: "아트팀",
        date: "2024-01-14",
        image: "🎨"
    },
    {
        id: 3,
        title: "간단한 퀴즈 게임",
        description: "GitHub Copilot과 함께 만든 웹 퀴즈 게임",
        category: "coding",
        team: "코드팀",
        date: "2024-01-13",
        image: "💻"
    },
    {
        id: 4,
        title: "모험 테마 음악",
        description: "AI 작곡 도구로 만든 게임 배경음악",
        category: "music",
        team: "뮤직팀",
        date: "2024-01-12",
        image: "🎵"
    }
];

// Career quiz questions
const careerQuestions = [
    {
        question: "새로운 기술을 배우는 것이 즐거우신가요?",
        options: ["매우 그렇다", "그렇다", "보통이다", "그렇지 않다"],
        weights: { engineer: [4, 3, 2, 1], artist: [3, 2, 2, 1], creator: [3, 3, 2, 1], ethics: [2, 2, 2, 1] }
    },
    {
        question: "창작 활동을 좋아하시나요?",
        options: ["매우 좋아한다", "좋아한다", "보통이다", "좋아하지 않는다"],
        weights: { engineer: [2, 2, 2, 1], artist: [4, 3, 2, 1], creator: [4, 3, 2, 1], ethics: [2, 2, 2, 1] }
    },
    {
        question: "복잡한 문제를 해결하는 것을 즐기시나요?",
        options: ["매우 즐긴다", "즐긴다", "보통이다", "즐기지 않는다"],
        weights: { engineer: [4, 3, 2, 1], artist: [2, 2, 2, 1], creator: [3, 2, 2, 1], ethics: [3, 3, 2, 1] }
    },
    {
        question: "다른 사람들과 협업하는 것을 좋아하시나요?",
        options: ["매우 좋아한다", "좋아한다", "보통이다", "좋아하지 않는다"],
        weights: { engineer: [3, 3, 2, 1], artist: [2, 2, 2, 1], creator: [4, 3, 2, 1], ethics: [3, 3, 2, 1] }
    },
    {
        question: "윤리적 문제에 대해 생각하는 것이 중요하다고 생각하시나요?",
        options: ["매우 중요하다", "중요하다", "보통이다", "중요하지 않다"],
        weights: { engineer: [2, 2, 2, 1], artist: [2, 2, 2, 1], creator: [3, 2, 2, 1], ethics: [4, 3, 2, 1] }
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadProjects();
});

function initializeApp() {
    // Smooth scrolling for navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Project tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            filterProjects(category);
            
            // Update active tab
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Add scroll animation
    window.addEventListener('scroll', handleScroll);
}

function setupEventListeners() {
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('experienceModal');
        if (event.target === modal) {
            closeModal();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}

function handleScroll() {
    const cards = document.querySelectorAll('.experience-card, .career-card, .project-card');
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const cardVisible = 150;
        
        if (cardTop < window.innerHeight - cardVisible) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

// Experience functions
function startExperience() {
    document.getElementById('experience').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function openExperience(type) {
    const modal = document.getElementById('experienceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    let title, content;
    
    switch(type) {
        case 'storytelling':
            title = '�📚 AI 스토리텔링 체험';
            content = createStorytellingExperience();
            break;
        case 'art':
            title = '🎨 AI 아트 갤러리 체험';
            content = createArtExperience();
            break;
        case 'coding':
            title = '💻 AI 코딩 챌린지 체험';
            content = createCodingExperience();
            break;
        case 'music':
            title = '🎵 AI 음악 작곡 체험';
            content = createMusicExperience();
            break;
        default:
            return;
    }
    
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modal.style.display = 'block';
    
    // Initialize experience-specific functionality
    initializeExperience(type);
}

function createStorytellingExperience() {
    return `
        <div class="experience-content">
            <h3>AI와 함께 이야기를 만들어보세요!</h3>
            <p>주제를 선택하고 ChatGPT와 함께 창의적인 스토리를 완성해보세요.</p>
            
            <div class="story-themes">
                <h4>스토리 주제 선택:</h4>
                <div class="theme-buttons">
                    <button class="theme-btn" onclick="selectTheme('adventure')">🏔️ 모험</button>
                    <button class="theme-btn" onclick="selectTheme('friendship')">👫 우정</button>
                    <button class="theme-btn" onclick="selectTheme('future')">🚀 미래</button>
                    <button class="theme-btn" onclick="selectTheme('mystery')">🔍 미스터리</button>
                </div>
            </div>
            
            <div class="story-workspace">
                <div class="story-input">
                    <h4>스토리 시작하기:</h4>
                    <textarea id="storyInput" placeholder="이야기의 시작을 적어보세요... (예: 어느 날 신비로운 문을 발견했다)"></textarea>
                    <button class="generate-btn" onclick="generateStory()">
                        <i class="fas fa-magic"></i> AI와 함께 이야기 만들기
                    </button>
                </div>
                
                <div class="story-output">
                    <h4>AI가 만든 이야기:</h4>
                    <div id="storyResult" class="story-result">
                        여기에 AI가 생성한 이야기가 나타납니다...
                    </div>
                    <button class="save-btn" onclick="saveStory()" style="display: none;">
                        <i class="fas fa-save"></i> 이야기 저장하기
                    </button>
                </div>
            </div>
        </div>
    `;
}

function createArtExperience() {
    return `
        <div class="experience-content">
            <h3>AI 아티스트가 되어보세요!</h3>
            <p>텍스트 프롬프트를 입력하여 AI가 그림을 그려보도록 해보세요.</p>
            
            <div class="art-prompts">
                <h4>아트 스타일 선택:</h4>
                <div class="style-buttons">
                    <button class="style-btn" onclick="selectStyle('cartoon')">🎭 만화</button>
                    <button class="style-btn" onclick="selectStyle('realistic')">📷 사실적</button>
                    <button class="style-btn" onclick="selectStyle('fantasy')">✨ 판타지</button>
                    <button class="style-btn" onclick="selectStyle('pixel')">🎮 픽셀아트</button>
                </div>
            </div>
            
            <div class="art-workspace">
                <div class="prompt-input">
                    <h4>그림 설명하기:</h4>
                    <textarea id="artPrompt" placeholder="그리고 싶은 그림을 설명해보세요... (예: 무지개색 털을 가진 유니콘이 구름 위에서 춤추는 모습)"></textarea>
                    <button class="generate-btn" onclick="generateArt()">
                        <i class="fas fa-palette"></i> AI 아트 생성하기
                    </button>
                </div>
                
                <div class="art-gallery">
                    <h4>AI가 그린 작품:</h4>
                    <div id="artResult" class="art-result">
                        <div class="placeholder-art">
                            <i class="fas fa-image"></i>
                            <p>여기에 AI가 생성한 이미지가 나타납니다</p>
                        </div>
                    </div>
                    <button class="save-btn" onclick="saveArt()" style="display: none;">
                        <i class="fas fa-download"></i> 작품 저장하기
                    </button>
                </div>
            </div>
        </div>
    `;
}

function createCodingExperience() {
    return `
        <div class="experience-content">
            <h3>AI와 함께 코딩해보세요!</h3>
            <p>GitHub Copilot과 함께 간단한 프로그램을 만들어보세요.</p>
            
            <div class="coding-projects">
                <h4>프로젝트 선택:</h4>
                <div class="project-buttons">
                    <button class="project-btn" onclick="selectProject('calculator')">🧮 계산기</button>
                    <button class="project-btn" onclick="selectProject('quiz')">❓ 퀴즈 게임</button>
                    <button class="project-btn" onclick="selectProject('todo')">📝 할일 목록</button>
                    <button class="project-btn" onclick="selectProject('drawing')">🎨 그림판</button>
                </div>
            </div>
            
            <div class="coding-workspace">
                <div class="code-editor">
                    <h4>코드 작성:</h4>
                    <textarea id="codeInput" placeholder="// 여기에 코드를 작성하거나 AI에게 도움을 요청하세요
// 예: '간단한 계산기를 만들어줘'"></textarea>
                    <button class="generate-btn" onclick="generateCode()">
                        <i class="fas fa-code"></i> AI 코드 생성
                    </button>
                </div>
                
                <div class="code-preview">
                    <h4>실행 결과:</h4>
                    <div id="codeResult" class="code-result">
                        <div class="placeholder-code">
                            <i class="fas fa-play"></i>
                            <p>여기에 코드 실행 결과가 나타납니다</p>
                        </div>
                    </div>
                    <button class="run-btn" onclick="runCode()" style="display: none;">
                        <i class="fas fa-play"></i> 코드 실행
                    </button>
                </div>
            </div>
        </div>
    `;
}

function createMusicExperience() {
    return `
        <div class="experience-content">
            <h3>AI 작곡가가 되어보세요!</h3>
            <p>AI 음악 도구로 나만의 멜로디를 만들어보세요.</p>
            
            <div class="music-genres">
                <h4>음악 장르 선택:</h4>
                <div class="genre-buttons">
                    <button class="genre-btn" onclick="selectGenre('pop')">🎤 팝</button>
                    <button class="genre-btn" onclick="selectGenre('classical')">🎼 클래식</button>
                    <button class="genre-btn" onclick="selectGenre('electronic')">🎛️ 일렉트로닉</button>
                    <button class="genre-btn" onclick="selectGenre('jazz')">🎷 재즈</button>
                </div>
            </div>
            
            <div class="music-workspace">
                <div class="music-input">
                    <h4>음악 설명:</h4>
                    <textarea id="musicPrompt" placeholder="만들고 싶은 음악을 설명해보세요... (예: 신나고 경쾌한 모험 테마 음악)"></textarea>
                    <button class="generate-btn" onclick="generateMusic()">
                        <i class="fas fa-music"></i> AI 음악 생성
                    </button>
                </div>
                
                <div class="music-player">
                    <h4>AI가 만든 음악:</h4>
                    <div id="musicResult" class="music-result">
                        <div class="placeholder-music">
                            <i class="fas fa-headphones"></i>
                            <p>여기에 AI가 생성한 음악이 나타납니다</p>
                        </div>
                    </div>
                    <div class="music-controls" style="display: none;">
                        <button class="play-btn" onclick="playMusic()">
                            <i class="fas fa-play"></i> 재생
                        </button>
                        <button class="save-btn" onclick="saveMusic()">
                            <i class="fas fa-download"></i> 음악 저장
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function initializeExperience(type) {
    // Add specific initialization for each experience type
    switch(type) {
        case 'storytelling':
            // Initialize storytelling experience
            break;
        case 'art':
            // Initialize art experience
            break;
        case 'coding':
            // Initialize coding experience
            break;
        case 'music':
            // Initialize music experience
            break;
    }
}

// Experience interaction functions
function selectTheme(theme) {
    const buttons = document.querySelectorAll('.theme-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    event.target.classList.add('selected');
    
    const input = document.getElementById('storyInput');
    const prompts = {
        adventure: '어느 날 신비로운 동굴을 발견했다...',
        friendship: '새 학교에서 만난 특별한 친구가 있었다...',
        future: '2050년, 로봇과 함께 살아가는 세상에서...',
        mystery: '이상한 편지가 도착했고, 그 안에는...'
    };
    input.placeholder = prompts[theme];
}

function generateStory() {
    const input = document.getElementById('storyInput').value;
    const resultDiv = document.getElementById('storyResult');
    const saveBtn = document.querySelector('.story-output .save-btn');
    
    if (!input.trim()) {
        alert('이야기의 시작을 입력해주세요!');
        return;
    }
    
    // Simulate AI story generation
    resultDiv.innerHTML = '<div class="loading">AI가 이야기를 만들고 있습니다... <i class="fas fa-spinner fa-spin"></i></div>';
    
    setTimeout(() => {
        const generatedStory = `
            <div class="generated-story">
                <h5>AI가 완성한 이야기:</h5>
                <p><strong>시작:</strong> ${input}</p>
                <p><strong>전개:</strong> 그 순간 갑자기 반짝이는 빛이 나타나며 신비로운 목소리가 들려왔다. "용감한 모험가여, 당신을 기다리고 있었습니다." 빛 속에서 작은 요정이 나타났고, 손에는 빛나는 지도를 들고 있었다.</p>
                <p><strong>절정:</strong> 지도를 따라가다 보니 숨겨진 보물이 있는 곳에 도착했다. 하지만 그곳에는 무서운 용이 지키고 있었다. 용과 대화를 나누며 용이 외로워했다는 것을 알게 되었다.</p>
                <p><strong>결말:</strong> 용과 친구가 되어 함께 보물을 나누어 가졌고, 그 후로 둘은 평생의 친구가 되었다. 진정한 보물은 우정이었다는 것을 깨달았다.</p>
            </div>
        `;
        resultDiv.innerHTML = generatedStory;
        saveBtn.style.display = 'inline-block';
    }, 2000);
}

function selectStyle(style) {
    const buttons = document.querySelectorAll('.style-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    event.target.classList.add('selected');
}

function generateArt() {
    const prompt = document.getElementById('artPrompt').value;
    const resultDiv = document.getElementById('artResult');
    const saveBtn = document.querySelector('.art-gallery .save-btn');
    
    if (!prompt.trim()) {
        alert('그림에 대한 설명을 입력해주세요!');
        return;
    }
    
    // Simulate AI art generation
    resultDiv.innerHTML = '<div class="loading">AI가 그림을 그리고 있습니다... <i class="fas fa-spinner fa-spin"></i></div>';
    
    setTimeout(() => {
        const generatedArt = `
            <div class="generated-art">
                <div class="art-placeholder" style="background: linear-gradient(135deg, #FF6B6B, #4ECDC4, #45B7D1, #96CEB4); height: 300px; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem;">
                    🎨
                </div>
                <p><strong>프롬프트:</strong> ${prompt}</p>
                <p><strong>스타일:</strong> AI 생성 아트</p>
                <div class="art-info">
                    <span>해상도: 512x512</span>
                    <span>생성 시간: 2.3초</span>
                    <span>품질: 고품질</span>
                </div>
            </div>
        `;
        resultDiv.innerHTML = generatedArt;
        saveBtn.style.display = 'inline-block';
    }, 2500);
}

function selectProject(project) {
    const buttons = document.querySelectorAll('.project-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    event.target.classList.add('selected');
    
    const input = document.getElementById('codeInput');
    const templates = {
        calculator: '// 간단한 계산기 만들기\nfunction calculator() {\n    // 여기에 계산기 코드를 작성하세요\n}',
        quiz: '// 퀴즈 게임 만들기\nconst questions = [\n    // 여기에 퀴즈 질문들을 추가하세요\n];',
        todo: '// 할일 목록 앱 만들기\nlet todos = [];\nfunction addTodo(task) {\n    // 할일 추가 기능\n}',
        drawing: '// 간단한 그림판 만들기\nconst canvas = document.getElementById("canvas");\n// 그림판 기능 구현'
    };
    input.value = templates[project];
}

function generateCode() {
    const input = document.getElementById('codeInput').value;
    const resultDiv = document.getElementById('codeResult');
    const runBtn = document.querySelector('.code-preview .run-btn');
    
    if (!input.trim()) {
        alert('코드를 입력하거나 AI에게 요청해주세요!');
        return;
    }
    
    // Simulate AI code generation
    resultDiv.innerHTML = '<div class="loading">AI가 코드를 생성하고 있습니다... <i class="fas fa-spinner fa-spin"></i></div>';
    
    setTimeout(() => {
        const generatedCode = `
            <div class="generated-code">
                <h5>AI가 생성한 코드:</h5>
                <pre><code>// AI가 개선한 코드
function simpleCalculator() {
    const num1 = parseFloat(prompt("첫 번째 숫자를 입력하세요:"));
    const operator = prompt("연산자를 입력하세요 (+, -, *, /):");
    const num2 = parseFloat(prompt("두 번째 숫자를 입력하세요:"));
    
    let result;
    switch(operator) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '*': result = num1 * num2; break;
        case '/': result = num2 !== 0 ? num1 / num2 : "0으로 나눌 수 없습니다"; break;
        default: result = "잘못된 연산자입니다";
    }
    
    alert(\`결과: \${result}\`);
}

// 계산기 실행
simpleCalculator();</code></pre>
                <div class="code-info">
                    <span>언어: JavaScript</span>
                    <span>라인 수: 15</span>
                    <span>복잡도: 초급</span>
                </div>
            </div>
        `;
        resultDiv.innerHTML = generatedCode;
        runBtn.style.display = 'inline-block';
    }, 3000);
}

function selectGenre(genre) {
    const buttons = document.querySelectorAll('.genre-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    event.target.classList.add('selected');
}

function generateMusic() {
    const prompt = document.getElementById('musicPrompt').value;
    const resultDiv = document.getElementById('musicResult');
    const controls = document.querySelector('.music-controls');
    
    if (!prompt.trim()) {
        alert('음악에 대한 설명을 입력해주세요!');
        return;
    }
    
    // Simulate AI music generation
    resultDiv.innerHTML = '<div class="loading">AI가 음악을 작곡하고 있습니다... <i class="fas fa-spinner fa-spin"></i></div>';
    
    setTimeout(() => {
        const generatedMusic = `
            <div class="generated-music">
                <div class="music-visualizer">
                    <div class="waveform">
                        <div class="bar" style="height: 20px; background: #667eea;"></div>
                        <div class="bar" style="height: 40px; background: #764ba2;"></div>
                        <div class="bar" style="height: 30px; background: #667eea;"></div>
                        <div class="bar" style="height: 50px; background: #764ba2;"></div>
                        <div class="bar" style="height: 35px; background: #667eea;"></div>
                        <div class="bar" style="height: 45px; background: #764ba2;"></div>
                        <div class="bar" style="height: 25px; background: #667eea;"></div>
                        <div class="bar" style="height: 55px; background: #764ba2;"></div>
                    </div>
                </div>
                <div class="music-info">
                    <h5>🎵 AI 작곡 완료!</h5>
                    <p><strong>설명:</strong> ${prompt}</p>
                    <p><strong>길이:</strong> 1분 30초</p>
                    <p><strong>템포:</strong> 120 BPM</p>
                    <p><strong>키:</strong> C Major</p>
                </div>
            </div>
        `;
        resultDiv.innerHTML = generatedMusic;
        controls.style.display = 'flex';
    }, 2800);
}

// Save functions
function saveStory() {
    alert('이야기가 저장되었습니다! 프로젝트 갤러리에서 확인할 수 있습니다.');
}

function saveArt() {
    alert('작품이 저장되었습니다! 프로젝트 갤러리에서 확인할 수 있습니다.');
}

function runCode() {
    alert('코드가 실행되었습니다! (시뮬레이션)');
}

function saveMusic() {
    alert('음악이 저장되었습니다! 프로젝트 갤러리에서 확인할 수 있습니다.');
}

function playMusic() {
    const btn = event.target;
    if (btn.innerHTML.includes('play')) {
        btn.innerHTML = '<i class="fas fa-pause"></i> 일시정지';
        // Simulate music playing
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-play"></i> 재생';
        }, 5000);
    } else {
        btn.innerHTML = '<i class="fas fa-play"></i> 재생';
    }
}

function closeModal() {
    const modal = document.getElementById('experienceModal');
    modal.style.display = 'none';
}

// Project functions
function loadProjects() {
    projects = [...sampleProjects];
    displayProjects(projects);
}

function displayProjects(projectsToShow) {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = '';
    
    projectsToShow.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `
            <div class="project-image">${project.image}</div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-meta">
                    <span>팀: ${project.team}</span>
                    <span>${project.date}</span>
                </div>
            </div>
        `;
        grid.appendChild(projectCard);
    });
}

function filterProjects(category) {
    if (category === 'all') {
        displayProjects(projects);
    } else {
        const filtered = projects.filter(project => project.category === category);
        displayProjects(filtered);
    }
}

function createTeam() {
    const teamName = prompt('팀 이름을 입력하세요:');
    if (teamName) {
        alert(`"${teamName}" 팀이 생성되었습니다! 팀원들을 초대해보세요.`);
        currentTeam = teamName;
    }
}

// Career quiz functions
function startCareerQuiz() {
    const modal = document.getElementById('experienceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = '🎯 AI 시대 진로 탐색 퀴즈';
    modalBody.innerHTML = createCareerQuiz();
    modal.style.display = 'block';
    
    initializeCareerQuiz();
}

function createCareerQuiz() {
    return `
        <div class="career-quiz-content">
            <h3>나에게 맞는 AI 직업을 찾아보세요!</h3>
            <p>각 질문에 솔직하게 답변해주세요. 총 ${careerQuestions.length}개의 질문이 있습니다.</p>
            
            <div class="quiz-progress">
                <div class="progress-bar">
                    <div class="progress-fill" id="progressFill"></div>
                </div>
                <span class="progress-text">질문 <span id="currentQuestion">1</span> / ${careerQuestions.length}</span>
            </div>
            
            <div class="quiz-container" id="quizContainer">
                <!-- Quiz questions will be loaded here -->
            </div>
            
            <div class="quiz-navigation">
                <button class="quiz-nav-btn" id="prevBtn" onclick="previousQuestion()" disabled>이전</button>
                <button class="quiz-nav-btn" id="nextBtn" onclick="nextQuestion()" disabled>다음</button>
                <button class="quiz-submit-btn" id="submitBtn" onclick="submitQuiz()" style="display: none;">결과 보기</button>
            </div>
        </div>
    `;
}

let currentQuestionIndex = 0;
let quizAnswers = [];

function initializeCareerQuiz() {
    currentQuestionIndex = 0;
    quizAnswers = [];
    displayQuestion(0);
}

function displayQuestion(index) {
    const container = document.getElementById('quizContainer');
    const question = careerQuestions[index];
    
    container.innerHTML = `
        <div class="quiz-question">
            <h4>${question.question}</h4>
            <div class="quiz-options">
                ${question.options.map((option, i) => `
                    <label class="quiz-option">
                        <input type="radio" name="question${index}" value="${i}" onchange="selectAnswer(${index}, ${i})">
                        <span class="option-text">${option}</span>
                    </label>
                `).join('')}
            </div>
        </div>
    `;
    
    // Update progress
    const progressFill = document.getElementById('progressFill');
    const currentQuestionSpan = document.getElementById('currentQuestion');
    const progress = ((index + 1) / careerQuestions.length) * 100;
    
    progressFill.style.width = `${progress}%`;
    currentQuestionSpan.textContent = index + 1;
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    prevBtn.disabled = index === 0;
    nextBtn.disabled = !quizAnswers[index];
    nextBtn.style.display = index === careerQuestions.length - 1 ? 'none' : 'inline-block';
    submitBtn.style.display = index === careerQuestions.length - 1 && quizAnswers[index] ? 'inline-block' : 'none';
}

function selectAnswer(questionIndex, answerIndex) {
    quizAnswers[questionIndex] = answerIndex;
    
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (questionIndex === careerQuestions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
        submitBtn.disabled = false;
    } else {
        nextBtn.disabled = false;
    }
}

function nextQuestion() {
    if (currentQuestionIndex < careerQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion(currentQuestionIndex);
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion(currentQuestionIndex);
    }
}

function submitQuiz() {
    // Calculate career scores
    const scores = { engineer: 0, artist: 0, creator: 0, ethics: 0 };
    
    quizAnswers.forEach((answer, index) => {
        const weights = careerQuestions[index].weights;
        Object.keys(weights).forEach(career => {
            scores[career] += weights[career][answer];
        });
    });
    
    // Find the best match
    const maxScore = Math.max(...Object.values(scores));
    const bestCareer = Object.keys(scores).find(career => scores[career] === maxScore);
    
    displayQuizResult(bestCareer, scores);
}

function displayQuizResult(bestCareer, scores) {
    const container = document.getElementById('quizContainer');
    const navigation = document.querySelector('.quiz-navigation');
    
    const careerInfo = {
        engineer: {
            title: 'AI 엔지니어',
            description: '복잡한 AI 시스템을 설계하고 개발하는 것을 좋아하는 당신! 논리적 사고와 문제 해결 능력이 뛰어납니다.',
            skills: ['Python 프로그래밍', '머신러닝', '딥러닝', '수학/통계'],
            icon: '🤖'
        },
        artist: {
            title: 'AI 아티스트',
            description: '창의적인 표현을 통해 AI 기술을 예술로 승화시키는 당신! 예술적 감각과 기술적 이해가 조화를 이룹니다.',
            skills: ['디지털 아트', '창의적 사고', 'AI 도구 활용', '미적 감각'],
            icon: '🎨'
        },
        creator: {
            title: 'AI 콘텐츠 크리에이터',
            description: 'AI를 활용하여 사람들에게 가치 있는 콘텐츠를 전달하는 당신! 소통 능력과 기획력이 뛰어납니다.',
            skills: ['스토리텔링', '콘텐츠 기획', '마케팅', '소통 능력'],
            icon: '📝'
        },
        ethics: {
            title: 'AI 윤리 전문가',
            description: 'AI 기술이 올바르게 사용되도록 가이드하는 당신! 윤리적 사고와 사회적 책임감이 강합니다.',
            skills: ['윤리학', '정책 이해', '법률 지식', '비판적 사고'],
            icon: '⚖️'
        }
    };
    
    const career = careerInfo[bestCareer];
    
    container.innerHTML = `
        <div class="quiz-result">
            <div class="result-header">
                <div class="result-icon">${career.icon}</div>
                <h3>당신에게 추천하는 직업</h3>
                <h2>${career.title}</h2>
            </div>
            
            <div class="result-description">
                <p>${career.description}</p>
            </div>
            
            <div class="result-skills">
                <h4>필요한 핵심 역량:</h4>
                <div class="skills-list">
                    ${career.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            
            <div class="result-scores">
                <h4>분야별 적성 점수:</h4>
                <div class="scores-chart">
                    ${Object.entries(scores).map(([key, score]) => `
                        <div class="score-bar">
                            <span class="score-label">${careerInfo[key].title}</span>
                            <div class="score-track">
                                <div class="score-fill" style="width: ${(score / 20) * 100}%"></div>
                            </div>
                            <span class="score-value">${score}/20</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="result-actions">
                <button class="result-btn" onclick="retakeQuiz()">다시 테스트하기</button>
                <button class="result-btn primary" onclick="exploreCareer('${bestCareer}')">더 자세히 알아보기</button>
            </div>
        </div>
    `;
    
    navigation.style.display = 'none';
    careerQuizResults = { career: bestCareer, scores };
}

function retakeQuiz() {
    initializeCareerQuiz();
    document.querySelector('.quiz-navigation').style.display = 'flex';
}

function exploreCareer(career) {
    alert(`${careerInfo[career].title}에 대한 더 자세한 정보를 제공하는 페이지로 이동합니다!`);
    closeModal();
}

// Add CSS for quiz styles
const quizStyles = `
<style>
.career-quiz-content {
    max-width: 600px;
    margin: 0 auto;
}

.quiz-progress {
    margin-bottom: 2rem;
}

.progress-bar {
    width: 100%;
    height: 8px;
    background: #e0e0e0;
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 0.5rem;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(135deg, #667eea, #764ba2);
    transition: width 0.3s ease;
}

.progress-text {
    font-size: 0.9rem;
    color: #666;
}

.quiz-question h4 {
    font-size: 1.3rem;
    margin-bottom: 1.5rem;
    color: #333;
}

.quiz-options {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.quiz-option {
    display: flex;
    align-items: center;
    padding: 1rem;
    background: #f8f9ff;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 2px solid transparent;
}

.quiz-option:hover {
    background: #e8eaff;
}

.quiz-option input[type="radio"] {
    margin-right: 1rem;
    transform: scale(1.2);
}

.quiz-option input[type="radio"]:checked + .option-text {
    font-weight: 600;
    color: #667eea;
}

.quiz-option:has(input[type="radio"]:checked) {
    border-color: #667eea;
    background: #e8eaff;
}

.quiz-navigation {
    display: flex;
    justify-content: space-between;
    margin-top: 2rem;
    gap: 1rem;
}

.quiz-nav-btn, .quiz-submit-btn {
    padding: 0.8rem 2rem;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
}

.quiz-nav-btn {
    background: #f0f0f0;
    color: #666;
}

.quiz-nav-btn:not(:disabled):hover {
    background: #e0e0e0;
}

.quiz-nav-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.quiz-submit-btn {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
}

.quiz-submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.quiz-result {
    text-align: center;
}

.result-header {
    margin-bottom: 2rem;
}

.result-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
}

.result-header h3 {
    color: #666;
    margin-bottom: 0.5rem;
}

.result-header h2 {
    color: #333;
    font-size: 2rem;
    margin-bottom: 1rem;
}

.result-description {
    background: #f8f9ff;
    padding: 1.5rem;
    border-radius: 15px;
    margin-bottom: 2rem;
}

.result-skills {
    margin-bottom: 2rem;
}

.skills-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    justify-content: center;
    margin-top: 1rem;
}

.skill-tag {
    background: #667eea;
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 500;
}

.result-scores {
    margin-bottom: 2rem;
}

.scores-chart {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 1rem;
}

.score-bar {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.score-label {
    min-width: 120px;
    text-align: left;
    font-size: 0.9rem;
    color: #666;
}

.score-track {
    flex: 1;
    height: 8px;
    background: #e0e0e0;
    border-radius: 4px;
    overflow: hidden;
}

.score-fill {
    height: 100%;
    background: linear-gradient(135deg, #667eea, #764ba2);
    transition: width 0.8s ease;
}

.score-value {
    min-width: 40px;
    text-align: right;
    font-weight: 600;
    color: #333;
}

.result-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
}

.result-btn {
    padding: 1rem 2rem;
    border: 2px solid #667eea;
    background: transparent;
    color: #667eea;
    border-radius: 25px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
}

.result-btn.primary {
    background: #667eea;
    color: white;
}

.result-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
}

.result-btn.primary:hover {
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.5);
}

@media (max-width: 768px) {
    .quiz-navigation {
        flex-direction: column;
    }
    
    .score-bar {
        flex-direction: column;
        align-items: stretch;
        gap: 0.5rem;
    }
    
    .score-label {
        min-width: auto;
        text-align: center;
    }
    
    .score-value {
        text-align: center;
    }
    
    .result-actions {
        flex-direction: column;
    }
}
</style>
`;

// Add styles to head
document.head.insertAdjacentHTML('beforeend', quizStyles);

// Add some interactive animations
function addInteractiveAnimations() {
    // Floating animation for hero elements
    const floatingElements = document.querySelectorAll('.ai-animation, .hero-stats');
    floatingElements.forEach((element, index) => {
        element.style.animation = `float 6s ease-in-out infinite ${index * 0.5}s`;
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', addInteractiveAnimations);
// Experience Modal Content
const experienceContent = {
    storytelling: {
        title: 'AI 스토리텔링',
        icon: 'fas fa-feather-alt',
        gradient: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
        content: `
            <div class="modal-header" style="background: linear-gradient(135deg, #ff6b6b, #ee5a24); color: white; padding: 2rem; border-radius: 24px 24px 0 0;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="font-size: 2rem;"><i class="fas fa-feather-alt"></i></div>
                    <div>
                        <h2 style="margin: 0; font-size: 1.8rem;">AI 스토리텔링</h2>
                        <p style="margin: 0.5rem 0 0; opacity: 0.9;">ChatGPT와 함께 창작하는 이야기의 세계</p>
                    </div>
                </div>
            </div>
            <div class="modal-body" style="padding: 2rem;">
                <div class="experience-demo">
                    <h3 style="color: #2d3748; margin-bottom: 1rem;">📚 체험해보기</h3>
                    <div class="story-generator">
                        <div class="input-group" style="margin-bottom: 1rem;">
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">장르 선택:</label>
                            <select id="storyGenre" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                                <option value="fantasy">판타지</option>
                                <option value="scifi">SF</option>
                                <option value="romance">로맨스</option>
                                <option value="mystery">미스터리</option>
                                <option value="adventure">모험</option>
                            </select>
                        </div>
                        <div class="input-group" style="margin-bottom: 1rem;">
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">주인공 이름:</label>
                            <input type="text" id="heroName" placeholder="예: 아리아" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                        </div>
                        <div class="input-group" style="margin-bottom: 1.5rem;">
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">키워드:</label>
                            <input type="text" id="storyKeywords" placeholder="예: 마법, 용, 모험" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                        </div>
                        <button onclick="generateStory()" style="width: 100%; background: linear-gradient(135deg, #ff6b6b, #ee5a24); color: white; border: none; padding: 1rem; border-radius: 12px; font-size: 1rem; font-weight: 500; cursor: pointer; transition: all 0.3s ease;">
                            ✨ AI와 함께 이야기 만들기
                        </button>
                    </div>
                    <div id="storyResult" style="margin-top: 2rem; padding: 1.5rem; background: #f7fafc; border-radius: 12px; border-left: 4px solid #ff6b6b; display: none;">
                        <h4 style="color: #2d3748; margin-bottom: 1rem;">📖 생성된 이야기</h4>
                        <div id="storyText" style="line-height: 1.8; color: #4a5568;"></div>
                        <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #e2e8f0;">
                            <button onclick="continueStory()" style="background: #667eea; color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 8px; cursor: pointer; margin-right: 1rem;">이야기 계속하기</button>
                            <button onclick="shareStory()" style="background: #48bb78; color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 8px; cursor: pointer;">공유하기</button>
                        </div>
                    </div>
                </div>
                <div class="features-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 2rem;">
                    <div class="feature-item" style="text-align: center; padding: 1rem; background: #fff5f5; border-radius: 12px; border: 1px solid #fed7d7;">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">📚</div>
                        <h4 style="color: #2d3748; margin-bottom: 0.5rem;">동화 창작</h4>
                        <p style="color: #718096; font-size: 0.9rem;">아이들을 위한 따뜻한 동화를 AI와 함께 만들어보세요</p>
                    </div>
                    <div class="feature-item" style="text-align: center; padding: 1rem; background: #fff5f5; border-radius: 12px; border: 1px solid #fed7d7;">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🎭</div>
                        <h4 style="color: #2d3748; margin-bottom: 0.5rem;">웹툰 시나리오</h4>
                        <p style="color: #718096; font-size: 0.9rem;">웹툰용 스토리보드와 대사를 구성해보세요</p>
                    </div>
                    <div class="feature-item" style="text-align: center; padding: 1rem; background: #fff5f5; border-radius: 12px; border: 1px solid #fed7d7;">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🎮</div>
                        <h4 style="color: #2d3748; margin-bottom: 0.5rem;">게임 스토리</h4>
                        <p style="color: #718096; font-size: 0.9rem;">인터랙티브한 게임 스토리라인을 제작해보세요</p>
                    </div>
                </div>
            </div>
        `
    },
    art: {
        title: 'AI 아트 갤러리',
        icon: 'fas fa-paint-brush',
        gradient: 'linear-gradient(135deg, #4ecdc4, #44a08d)',
        content: `
            <div class="modal-header" style="background: linear-gradient(135deg, #4ecdc4, #44a08d); color: white; padding: 2rem; border-radius: 24px 24px 0 0;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="font-size: 2rem;"><i class="fas fa-paint-brush"></i></div>
                    <div>
                        <h2 style="margin: 0; font-size: 1.8rem;">AI 아트 갤러리</h2>
                        <p style="margin: 0.5rem 0 0; opacity: 0.9;">AI와 함께 만드는 디지털 아트의 세계</p>
                    </div>
                </div>
            </div>
            <div class="modal-body" style="padding: 2rem;">
                <div class="art-generator">
                    <h3 style="color: #2d3748; margin-bottom: 1rem;">🎨 아트 생성하기</h3>
                    <div class="input-group" style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">아트 스타일:</label>
                        <select id="artStyle" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                            <option value="anime">애니메이션</option>
                            <option value="realistic">사실적</option>
                            <option value="cartoon">카툰</option>
                            <option value="cyberpunk">사이버펑크</option>
                            <option value="fantasy">판타지</option>
                        </select>
                    </div>
                    <div class="input-group" style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">주제:</label>
                        <input type="text" id="artSubject" placeholder="예: 마법사, 용, 미래 도시" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                    </div>
                    <div class="input-group" style="margin-bottom: 1.5rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">색상 톤:</label>
                        <select id="colorTone" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                            <option value="vibrant">선명한</option>
                            <option value="pastel">파스텔</option>
                            <option value="dark">다크</option>
                            <option value="warm">따뜻한</option>
                            <option value="cool">차가운</option>
                        </select>
                    </div>
                    <button onclick="generateArt()" style="width: 100%; background: linear-gradient(135deg, #4ecdc4, #44a08d); color: white; border: none; padding: 1rem; border-radius: 12px; font-size: 1rem; font-weight: 500; cursor: pointer; transition: all 0.3s ease;">
                        🎨 AI 아트 생성하기
                    </button>
                </div>
                <div id="artResult" style="margin-top: 2rem; display: none;">
                    <div id="artPreview" style="width: 100%; height: 300px; background: linear-gradient(45deg, #f0f0f0 25%, transparent 25%), linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f0f0f0 75%), linear-gradient(-45deg, transparent 75%, #f0f0f0 75%); background-size: 20px 20px; background-position: 0 0, 0 10px, 10px -10px, -10px 0px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #718096; font-size: 1.2rem; margin-bottom: 1rem;">
                        <div style="text-align: center;">
                            <i class="fas fa-image" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
                            생성된 아트워크가 여기에 표시됩니다
                        </div>
                    </div>
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <button onclick="downloadArt()" style="flex: 1; background: #667eea; color: white; border: none; padding: 0.8rem 1rem; border-radius: 8px; cursor: pointer;">다운로드</button>
                        <button onclick="shareArt()" style="flex: 1; background: #48bb78; color: white; border: none; padding: 0.8rem 1rem; border-radius: 8px; cursor: pointer;">갤러리에 공유</button>
                        <button onclick="generateVariation()" style="flex: 1; background: #ed8936; color: white; border: none; padding: 0.8rem 1rem; border-radius: 8px; cursor: pointer;">변형 생성</button>
                    </div>
                </div>
                <div class="gallery-showcase" style="margin-top: 2rem;">
                    <h4 style="color: #2d3748; margin-bottom: 1rem;">🖼️ 커뮤니티 갤러리</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;">
                        <div class="gallery-item" style="aspect-ratio: 1; background: linear-gradient(135deg, #667eea, #764ba2); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; cursor: pointer;">
                            <i class="fas fa-dragon" style="font-size: 2rem;"></i>
                        </div>
                        <div class="gallery-item" style="aspect-ratio: 1; background: linear-gradient(135deg, #f093fb, #f5576c); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; cursor: pointer;">
                            <i class="fas fa-city" style="font-size: 2rem;"></i>
                        </div>
                        <div class="gallery-item" style="aspect-ratio: 1; background: linear-gradient(135deg, #4facfe, #00f2fe); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; cursor: pointer;">
                            <i class="fas fa-tree" style="font-size: 2rem;"></i>
                        </div>
                        <div class="gallery-item" style="aspect-ratio: 1; background: linear-gradient(135deg, #43e97b, #38f9d7); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; cursor: pointer;">
                            <i class="fas fa-robot" style="font-size: 2rem;"></i>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    coding: {
        title: 'AI 코딩 챌린지',
        icon: 'fas fa-laptop-code',
        gradient: 'linear-gradient(135deg, #45b7d1, #2980b9)',
        content: `
            <div class="modal-header" style="background: linear-gradient(135deg, #45b7d1, #2980b9); color: white; padding: 2rem; border-radius: 24px 24px 0 0;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="font-size: 2rem;"><i class="fas fa-laptop-code"></i></div>
                    <div>
                        <h2 style="margin: 0; font-size: 1.8rem;">AI 코딩 챌린지</h2>
                        <p style="margin: 0.5rem 0 0; opacity: 0.9;">GitHub Copilot과 함께하는 프로그래밍 여행</p>
                    </div>
                </div>
            </div>
            <div class="modal-body" style="padding: 2rem;">
                <div class="coding-challenge">
                    <h3 style="color: #2d3748; margin-bottom: 1rem;">💻 코딩 프로젝트 시작하기</h3>
                    <div class="input-group" style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">프로젝트 유형:</label>
                        <select id="projectType" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                            <option value="game">간단한 게임</option>
                            <option value="website">웹사이트</option>
                            <option value="automation">자동화 스크립트</option>
                            <option value="calculator">계산기</option>
                            <option value="todo">할일 관리 앱</option>
                        </select>
                    </div>
                    <div class="input-group" style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">프로그래밍 언어:</label>
                        <select id="language" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                            <option value="javascript">JavaScript</option>
                            <option value="python">Python</option>
                            <option value="html">HTML/CSS</option>
                            <option value="java">Java</option>
                            <option value="cpp">C++</option>
                        </select>
                    </div>
                    <div class="input-group" style="margin-bottom: 1.5rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">난이도:</label>
                        <select id="difficulty" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                            <option value="beginner">초급</option>
                            <option value="intermediate">중급</option>
                            <option value="advanced">고급</option>
                        </select>
                    </div>
                    <button onclick="generateCode()" style="width: 100%; background: linear-gradient(135deg, #45b7d1, #2980b9); color: white; border: none; padding: 1rem; border-radius: 12px; font-size: 1rem; font-weight: 500; cursor: pointer; transition: all 0.3s ease;">
                        🚀 AI와 함께 코딩 시작하기
                    </button>
                </div>
                <div id="codeResult" style="margin-top: 2rem; display: none;">
                    <h4 style="color: #2d3748; margin-bottom: 1rem;">📝 생성된 코드</h4>
                    <div id="codeEditor" style="background: #1a1a1a; color: #f8f8f2; padding: 1.5rem; border-radius: 12px; font-family: 'Courier New', monospace; overflow-x: auto; margin-bottom: 1rem;">
                        <pre id="codeContent" style="margin: 0; white-space: pre-wrap;"></pre>
                    </div>
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <button onclick="runCode()" style="background: #48bb78; color: white; border: none; padding: 0.8rem 1rem; border-radius: 8px; cursor: pointer;">▶️ 실행하기</button>
                        <button onclick="explainCode()" style="background: #667eea; color: white; border: none; padding: 0.8rem 1rem; border-radius: 8px; cursor: pointer;">💡 코드 설명</button>
                        <button onclick="improveCode()" style="background: #ed8936; color: white; border: none; padding: 0.8rem 1rem; border-radius: 8px; cursor: pointer;">⚡ 개선하기</button>
                        <button onclick="shareCode()" style="background: #9f7aea; color: white; border: none; padding: 0.8rem 1rem; border-radius: 8px; cursor: pointer;">📤 공유하기</button>
                    </div>
                </div>
                <div class="coding-tips" style="margin-top: 2rem; background: #f7fafc; padding: 1.5rem; border-radius: 12px; border-left: 4px solid #45b7d1;">
                    <h4 style="color: #2d3748; margin-bottom: 1rem;">💡 코딩 팁</h4>
                    <ul style="color: #4a5568; line-height: 1.6; padding-left: 1.5rem;">
                        <li>AI가 제안하는 코드를 이해하고 수정해보세요</li>
                        <li>에러가 발생하면 AI에게 도움을 요청하세요</li>
                        <li>다양한 접근 방식을 시도해보세요</li>
                        <li>코드에 주석을 달아 이해도를 높이세요</li>
                    </ul>
                </div>
            </div>
        `
    },
    music: {
        title: 'AI 음악 작곡',
        icon: 'fas fa-music',
        gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
        content: `
            <div class="modal-header" style="background: linear-gradient(135deg, #f093fb, #f5576c); color: white; padding: 2rem; border-radius: 24px 24px 0 0;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="font-size: 2rem;"><i class="fas fa-music"></i></div>
                    <div>
                        <h2 style="margin: 0; font-size: 1.8rem;">AI 음악 작곡</h2>
                        <p style="margin: 0.5rem 0 0; opacity: 0.9;">AI와 함께 만드는 나만의 멜로디</p>
                    </div>
                </div>
            </div>
            <div class="modal-body" style="padding: 2rem;">
                <div class="music-composer">
                    <h3 style="color: #2d3748; margin-bottom: 1rem;">🎵 음악 생성하기</h3>
                    <div class="input-group" style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">음악 장르:</label>
                        <select id="musicGenre" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                            <option value="pop">팝</option>
                            <option value="classical">클래식</option>
                            <option value="jazz">재즈</option>
                            <option value="electronic">일렉트로닉</option>
                            <option value="ambient">앰비언트</option>
                        </select>
                    </div>
                    <div class="input-group" style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">분위기:</label>
                        <select id="musicMood" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                            <option value="happy">즐거운</option>
                            <option value="sad">슬픈</option>
                            <option value="energetic">활기찬</option>
                            <option value="calm">차분한</option>
                            <option value="mysterious">신비로운</option>
                        </select>
                    </div>
                    <div class="input-group" style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">악기:</label>
                        <select id="instruments" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                            <option value="piano">피아노</option>
                            <option value="guitar">기타</option>
                            <option value="violin">바이올린</option>
                            <option value="synthesizer">신시사이저</option>
                            <option value="orchestra">오케스트라</option>
                        </select>
                    </div>
                    <div class="input-group" style="margin-bottom: 1.5rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">곡 길이:</label>
                        <select id="duration" style="width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem;">
                            <option value="30">30초</option>
                            <option value="60">1분</option>
                            <option value="120">2분</option>
                            <option value="180">3분</option>
                        </select>
                    </div>
                    <button onclick="generateMusic()" style="width: 100%; background: linear-gradient(135deg, #f093fb, #f5576c); color: white; border: none; padding: 1rem; border-radius: 12px; font-size: 1rem; font-weight: 500; cursor: pointer; transition: all 0.3s ease;">
                        🎼 AI 음악 생성하기
                    </button>
                </div>
                <div id="musicResult" style="margin-top: 2rem; display: none;">
                    <h4 style="color: #2d3748; margin-bottom: 1rem;">🎧 생성된 음악</h4>
                    <div class="music-player" style="background: #f7fafc; padding: 2rem; border-radius: 12px; text-align: center; margin-bottom: 1rem;">
                        <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #f093fb, #f5576c); border-radius: 50%; margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                            <i class="fas fa-music"></i>
                        </div>
                        <h5 style="color: #2d3748; margin-bottom: 0.5rem;" id="musicTitle">나만의 AI 작곡</h5>
                        <p style="color: #718096; margin-bottom: 1rem;">AI가 생성한 멜로디</p>
                        <div class="player-controls" style="display: flex; align-items: center; justify-content: center; gap: 1rem;">
                            <button onclick="playPause()" style="width: 50px; height: 50px; border-radius: 50%; background: linear-gradient(135deg, #f093fb, #f5576c); color: white; border: none; cursor: pointer; font-size: 1.2rem;">
                                <i class="fas fa-play" id="playIcon"></i>
                            </button>
                        </div>
                        <div class="progress-bar" style="width: 100%; height: 4px; background: #e2e8f0; border-radius: 2px; margin: 1rem 0; overflow: hidden;">
                            <div class="progress" style="width: 0%; height: 100%; background: linear-gradient(135deg, #f093fb, #f5576c); transition: width 0.3s ease;"></div>
                        </div>
                    </div>
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <button onclick="downloadMusic()" style="flex: 1; background: #667eea; color: white; border: none; padding: 0.8rem 1rem; border-radius: 8px; cursor: pointer;">💾 다운로드</button>
                        <button onclick="shareMusic()" style="flex: 1; background: #48bb78; color: white; border: none; padding: 0.8rem 1rem; border-radius: 8px; cursor: pointer;">📤 공유하기</button>
                        <button onclick="remixMusic()" style="flex: 1; background: #ed8936; color: white; border: none; padding: 0.8rem 1rem; border-radius: 8px; cursor: pointer;">🔄 리믹스</button>
                    </div>
                </div>
                <div class="music-library" style="margin-top: 2rem;">
                    <h4 style="color: #2d3748; margin-bottom: 1rem;">🎶 음악 라이브러리</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                        <div class="music-item" style="background: white; padding: 1rem; border-radius: 12px; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.3s ease;">
                            <div style="display: flex; align-items: center; gap: 1rem;">
                                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #667eea, #764ba2); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white;">
                                    <i class="fas fa-music"></i>
                                </div>
                                <div>
                                    <h6 style="margin: 0; color: #2d3748;">여름날의 멜로디</h6>
                                    <p style="margin: 0; color: #718096; font-size: 0.8rem;">앰비언트 • 2분</p>
                                </div>
                            </div>
                        </div>
                        <div class="music-item" style="background: white; padding: 1rem; border-radius: 12px; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.3s ease;">
                            <div style="display: flex; align-items: center; gap: 1rem;">
                                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #4ecdc4, #44a08d); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white;">
                                    <i class="fas fa-music"></i>
                                </div>
                                <div>
                                    <h6 style="margin: 0; color: #2d3748;">도시의 리듬</h6>
                                    <p style="margin: 0; color: #718096; font-size: 0.8rem;">일렉트로닉 • 3분</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    }
};

// Modal functions
function openExperience(type) {
    const modal = document.getElementById('experienceModal');
    const modalContent = document.getElementById('modalContent');
    
    if (experienceContent[type]) {
        modalContent.innerHTML = experienceContent[type].content;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add animation
        const content = modal.querySelector('.modal-content');
        content.style.animation = 'modalSlideIn 0.3s ease';
    }
}

function closeModal() {
    const modal = document.getElementById('experienceModal');
    const content = modal.querySelector('.modal-content');
    
    content.style.animation = 'modalSlideOut 0.3s ease';
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('experienceModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Storytelling functions
function generateStory() {
    const genre = document.getElementById('storyGenre').value;
    const heroName = document.getElementById('heroName').value || '주인공';
    const keywords = document.getElementById('storyKeywords').value || '모험';
    
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> 이야기 생성 중...';
    button.disabled = true;
    
    // Simulate AI generation
    setTimeout(() => {
        const stories = {
            fantasy: `옛날 옛적, ${heroName}은 마법의 숲에서 살고 있었습니다. 어느 날 ${keywords}와 관련된 신비로운 모험이 시작되었습니다. 빛나는 크리스털을 발견한 ${heroName}은 그것이 세상을 구할 수 있는 열쇠임을 깨달았습니다...`,
            scifi: `2150년, ${heroName}은 우주 정거장에서 근무하는 과학자였습니다. ${keywords}에 대한 연구를 하던 중, 놀라운 발견을 하게 됩니다. 이 발견은 인류의 미래를 바꿀 수 있는 혁신적인 기술이었습니다...`,
            romance: `봄날, ${heroName}은 우연히 작은 카페에서 특별한 사람을 만났습니다. ${keywords}라는 공통의 관심사로 대화를 나누며, 두 사람 사이에는 특별한 감정이 싹트기 시작했습니다...`,
            mystery: `어두운 밤, ${heroName}은 이상한 편지를 받았습니다. ${keywords}와 관련된 단서들이 하나씩 나타나기 시작했고, 숨겨진 진실을 찾아가는 스릴 넘치는 여정이 시작되었습니다...`,
            adventure: `${heroName}은 오래된 지도를 발견했습니다. ${keywords}로 가득한 미지의 땅으로 떠나는 모험이 시작되었습니다. 위험과 도전이 기다리고 있었지만, 용기를 잃지 않았습니다...`
        };
        
        document.getElementById('storyText').innerHTML = stories[genre];
        document.getElementById('storyResult').style.display = 'block';
        
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

function continueStory() {
    const storyText = document.getElementById('storyText');
    const continuations = [
        " 그때 갑자기 신비로운 존재가 나타났습니다. 그는 오래전부터 이 순간을 기다려왔다고 말했습니다...",
        " 하지만 예상치 못한 위험이 기다리고 있었습니다. 용기를 내어 앞으로 나아가야 했습니다...",
        " 그 순간, 모든 것이 달라지기 시작했습니다. 새로운 세계가 눈앞에 펼쳐졌습니다..."
    ];
    
    const randomContinuation = continuations[Math.floor(Math.random() * continuations.length)];
    storyText.innerHTML += randomContinuation;
}

function shareStory() {
    showNotification('스토리가 커뮤니티에 공유되었습니다! 🎉');
}

// Art generation functions
function generateArt() {
    const style = document.getElementById('artStyle').value;
    const subject = document.getElementById('artSubject').value || '풍경';
    const colorTone = document.getElementById('colorTone').value;
    
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> 아트 생성 중...';
    button.disabled = true;
    
    setTimeout(() => {
        const preview = document.getElementById('artPreview');
        preview.innerHTML = `
            <div style="text-align: center; color: white;">
                <i class="fas fa-image" style="font-size: 4rem; margin-bottom: 1rem; display: block;"></i>
                <h4>${subject} - ${style} 스타일</h4>
                <p>${colorTone} 톤으로 생성된 AI 아트</p>
            </div>
        `;
        preview.style.background = getArtGradient(style);
        
        document.getElementById('artResult').style.display = 'block';
        
        button.innerHTML = originalText;
        button.disabled = false;
    }, 3000);
}

function getArtGradient(style) {
    const gradients = {
        anime: 'linear-gradient(135deg, #ff9a9e, #fecfef)',
        realistic: 'linear-gradient(135deg, #667eea, #764ba2)',
        cartoon: 'linear-gradient(135deg, #ffecd2, #fcb69f)',
        cyberpunk: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
        fantasy: 'linear-gradient(135deg, #fa709a, #fee140)'
    };
    return gradients[style] || 'linear-gradient(135deg, #667eea, #764ba2)';
}

function downloadArt() {
    showNotification('아트워크가 다운로드되었습니다! 💾');
}

function shareArt() {
    showNotification('아트워크가 갤러리에 공유되었습니다! 🎨');
}

function generateVariation() {
    showNotification('새로운 변형이 생성되고 있습니다... ✨');
}

// Coding functions
function generateCode() {
    const projectType = document.getElementById('projectType').value;
    const language = document.getElementById('language').value;
    const difficulty = document.getElementById('difficulty').value;
    
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> 코드 생성 중...';
    button.disabled = true;
    
    setTimeout(() => {
        const codes = {
            game: {
                javascript: `// 간단한 숫자 맞추기 게임
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function guessNumber() {
    const guess = parseInt(prompt("1부터 100 사이의 숫자를 맞춰보세요!"));
    attempts++;
    
    if (guess === randomNumber) {
        alert(\`정답입니다! \${attempts}번 만에 맞추셨네요!\`);
    } else if (guess < randomNumber) {
        alert("더 큰 숫자입니다!");
        guessNumber();
    } else {
        alert("더 작은 숫자입니다!");
        guessNumber();
    }
}

guessNumber();`,
                python: `# 간단한 가위바위보 게임
import random

def play_game():
    choices = ['가위', '바위', '보']
    computer = random.choice(choices)
    
    user = input("가위, 바위, 보 중 하나를 선택하세요: ")
    
    print(f"컴퓨터: {computer}")
    print(f"사용자: {user}")
    
    if user == computer:
        print("무승부!")
    elif (user == '가위' and computer == '보') or \\
         (user == '바위' and computer == '가위') or \\
         (user == '보' and computer == '바위'):
        print("승리!")
    else:
        print("패배!")

play_game()`
            },
            website: {
                html: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>나의 포트폴리오</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
        }
        .profile {
            background: rgba(255,255,255,0.1);
            padding: 2rem;
            border-radius: 20px;
            margin: 2rem 0;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>안녕하세요! 저는 개발자입니다</h1>
        <div class="profile">
            <h2>About Me</h2>
            <p>AI와 함께 멋진 웹사이트를 만들어가고 있습니다.</p>
        </div>
    </div>
</body>
</html>`
            }
        };
        
        const codeContent = codes[projectType]?.[language] || 
            `// ${projectType} 프로젝트 (${language})\n// AI가 생성한 기본 구조입니다.\n\nconsole.log("Hello, AI World!");`;
        
        document.getElementById('codeContent').textContent = codeContent;
        document.getElementById('codeResult').style.display = 'block';
        
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2500);
}

function runCode() {
    showNotification('코드가 실행되었습니다! ▶️');
}

function explainCode() {
    showNotification('코드 설명이 생성되었습니다! 💡');
}

function improveCode() {
    showNotification('코드가 개선되었습니다! ⚡');
}

function shareCode() {
    showNotification('코드가 커뮤니티에 공유되었습니다! 📤');
}

// Music functions
let isPlaying = false;

function generateMusic() {
    const genre = document.getElementById('musicGenre').value;
    const mood = document.getElementById('musicMood').value;
    const instruments = document.getElementById('instruments').value;
    const duration = document.getElementById('duration').value;
    
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> 음악 생성 중...';
    button.disabled = true;
    
    setTimeout(() => {
        const title = `${mood} ${genre} (${instruments})`;
        document.getElementById('musicTitle').textContent = title;
        document.getElementById('musicResult').style.display = 'block';
        
        button.innerHTML = originalText;
        button.disabled = false;
        
        showNotification('음악이 생성되었습니다! 🎵');
    }, 4000);
}

function playPause() {
    const playIcon = document.getElementById('playIcon');
    const progress = document.querySelector('.progress');
    
    if (!isPlaying) {
        playIcon.className = 'fas fa-pause';
        isPlaying = true;
        
        // Simulate playing
        let width = 0;
        const interval = setInterval(() => {
            width += 2;
            progress.style.width = width + '%';
            
            if (width >= 100) {
                clearInterval(interval);
                playIcon.className = 'fas fa-play';
                isPlaying = false;
                progress.style.width = '0%';
            }
        }, 100);
    } else {
        playIcon.className = 'fas fa-play';
        isPlaying = false;
        progress.style.width = '0%';
    }
}

function downloadMusic() {
    showNotification('음악이 다운로드되었습니다! 💾');
}

function shareMusic() {
    showNotification('음악이 공유되었습니다! 📤');
}

function remixMusic() {
    showNotification('리믹스 버전이 생성되고 있습니다! 🔄');
}

// Utility functions
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Smooth scrolling for navigation
document.addEventListener('DOMContentLoaded', function() {
    // Add scroll event listener for hero animations
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero::before');
        const floatingCards = document.querySelectorAll('.floating-card');
        
        // Parallax effect for hero background
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
        
        // Floating cards animation on scroll
        floatingCards.forEach((card, index) => {
            const speed = scrolled * (0.1 + index * 0.05);
            card.style.transform = `translateY(${speed}px)`;
        });
    });
    
    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animateElements = document.querySelectorAll('.experience-card, .project-item, .section-header');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add click event listeners to gallery items
    document.addEventListener('click', function(e) {
        if (e.target.closest('.gallery-item')) {
            showNotification('갤러리 아이템을 클릭했습니다! 🖼️');
        }
        
        if (e.target.closest('.music-item')) {
            showNotification('음악을 재생합니다! 🎵');
        }
    });
});

// Add CSS animation for modal slide out
const additionalCSS = `
@keyframes modalSlideOut {
    from {
        opacity: 1;
        transform: translateY(0);
    }
    to {
        opacity: 0;
        transform: translateY(-50px);
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalCSS;
document.head.appendChild(styleSheet);
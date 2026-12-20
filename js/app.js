// ==================== 版本常量 ====================
        const APP_VERSION = '0.8.63';
        const APP_NAME = '单词通';
        const APP_AUTHOR = 'Miller Hua ';

        // 更新页面版本显示
        document.addEventListener('DOMContentLoaded', () => {
            document.title = APP_NAME + ' v' + APP_VERSION + ' - by ' + APP_AUTHOR;
            const versionEl = document.querySelector('.version-info');
            if (versionEl) versionEl.textContent = 'v' + APP_VERSION + ' | by ' + APP_AUTHOR;
        });

        // 应用状态
        let appState = {
            currentLevel: 'primary',
            dailyCount: 10,
            currentWordIndex: 0,
            learnedToday: 0,
            reviewedToday: 0,
            errorWords: [],
            learnedWords: {},
            dictHistory: [],
            lastReviewDate: null,
            settings: {
                autoPlay: true,
                showPhonetic: true,
                showRoot: true,
                forceReview: true,
                forceReviewCount: 10,
                randomOrder: false,
                independentStudy: true,
                stepCooldown: 1,
                speechRate: 0.7,
                debugMode: false,
                testCount: 10,
                testScope: 'lastSession' // 'lastSession' 或 'allLearned'
            }
        };

        // 从localStorage加载状态
        function loadState() {
            const saved = localStorage.getItem('wordLearningApp');
            if (saved) {
                const parsed = JSON.parse(saved);
                appState = { ...appState, ...parsed };
                // 确保新设置项有默认值
                if (appState.settings.stepCooldown === undefined) {
                    appState.settings.stepCooldown = 1;
                }
                if (appState.settings.debugMode === undefined) {
                    appState.settings.debugMode = false;
                }
                if (appState.settings.testScope === undefined) {
                    appState.settings.testScope = 'lastSession';
                }
            }
            
            // 加载学习进度（保留未完成的学习，不按天清除）
            const savedProgress = localStorage.getItem('wordLearningProgress');
            if (savedProgress) {
                const progress = JSON.parse(savedProgress);
                if (progress.phase !== 'chooser') {
                    // 保存未完成的进度信息，供"继续学习"按钮使用
                    appState.pendingProgress = progress;
                }
            }
            
            // 检查是否是新的一天
            const today = new Date().toDateString();
            if (appState.lastReviewDate !== today) {
                appState.learnedToday = 0;
                appState.reviewedToday = 0;
                
                // 如果是新的一天且设置了强制复习，显示复习提醒
                if (appState.settings.forceReview && appState.lastReviewDate) {
                    showReviewModal();
                }
            }
            
            // 同步设置到UI        const APP_VERSION = '0.8.60';

            syncSettingsToUI();
        }

        // 保存状态到localStorage
        function saveState() {
            localStorage.setItem('wordLearningApp', JSON.stringify(appState));
        }

        // 同步设置到UI
        function syncSettingsToUI() {
            document.getElementById('defaultLevel').value = appState.currentLevel;
            document.getElementById('dailyGoal').value = appState.dailyCount;
            document.getElementById('autoPlay').checked = appState.settings.autoPlay;
            document.getElementById('showPhonetic').checked = appState.settings.showPhonetic;
            document.getElementById('showRoot').checked = appState.settings.showRoot;
            document.getElementById('forceReview').checked = appState.settings.forceReview;
            document.getElementById('forceReviewCount').value = appState.settings.forceReviewCount || 10;
            toggleForceReviewCount();
            document.getElementById('randomOrder').checked = appState.settings.randomOrder;
            document.getElementById('independentStudy').checked = appState.settings.independentStudy || false;
            document.getElementById('stepCooldown').value = appState.settings.stepCooldown || 1;
            document.getElementById('testCount').value = appState.settings.testCount || 10;
            document.getElementById('testScope').value = appState.settings.testScope || 'lastSession';
            
            // 调试模式
            document.getElementById('debugMode').checked = appState.settings.debugMode;
            updateDebugTriggerVisibility();

            // 语速设置
            const speechRate = appState.settings.speechRate || 0.7;
            document.getElementById('speechRate').value = speechRate;
            document.getElementById('speedDisplay').textContent = speechRate.toFixed(1) + 'x';
            
            // 更新学习进度显示
            updateProgressDisplay();

            // 添加设置变更监听器
            setupSettingsChangeListeners();
        }

        // 设置页面输入元素变更监听
        function setupSettingsChangeListeners() {
            // 所有需要监听的设置元素
            const settingElements = [
                'defaultLevel', 'dailyGoal', 'autoPlay', 'showPhonetic', 'showRoot',
                'forceReview', 'forceReviewCount', 'randomOrder', 'independentStudy',
                'stepCooldown', 'speechRate', 'debugMode', 'testCount', 'testScope'
            ];

            settingElements.forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;

                if (el.type === 'checkbox') {
                    el.addEventListener('change', markSettingsChanged);
                } else {
                    el.addEventListener('input', markSettingsChanged);
                    el.addEventListener('change', markSettingsChanged);
                }
            });
        }

        // 更新学习进度显示
        function updateProgressDisplay() {
            const levelNames = { primary: '小学', junior: '初中', senior: '高中', college: '大学' };
            const currentLevel = appState.currentLevel;
            let words = wordDatabase[currentLevel] || [];
            // 独立词库学习：只显示当前级别的单词数量
            if (appState.settings.independentStudy) {
                words = baseWordData[currentLevel] || [];
            }
            const totalWords = words.length;
            // 当前词典进度 = 当前词库中已学会的单词数量
            const learnedCount = words.filter(w => appState.learnedWords[w.word]).length;
            
            const levelName = levelNames[currentLevel] || currentLevel;
            const displayEl = document.getElementById('progressDisplay');
            const totalEl = document.getElementById('progressTotal');
            const inputEl = document.getElementById('manualProgress');
            
            if (displayEl) {
                displayEl.innerHTML = `<strong>${levelName}</strong>: ${learnedCount} / ${totalWords} 个单词`;
            }
            if (totalEl) {
                totalEl.textContent = totalWords;
            }
            if (inputEl) {
                inputEl.max = totalWords;
                inputEl.placeholder = learnedCount;
            }
        }

        // 恢复学习进度
        function restoreProgress() {
            const inputEl = document.getElementById('manualProgress');
            const newProgress = parseInt(inputEl.value);
            
            if (isNaN(newProgress) || newProgress < 0) {
                alert('请输入有效的数字（0 或更大的整数）');
                return;
            }
            
            const currentLevel = appState.currentLevel;
            const words = wordDatabase[currentLevel] || [];
            const totalWords = words.length;
            
            if (newProgress > totalWords) {
                alert(`进度不能超过词典总数 ${totalWords}`);
                return;
            }
            
            // 当前已学会的单词数量
            const currentLearned = words.filter(w => appState.learnedWords[w.word]).length;
            
            if (newProgress > currentLearned) {
                // 增加：把当前词库中尚未学会的前若干个单词标记为已学
                let need = newProgress - currentLearned;
                for (const w of words) {
                    if (need <= 0) break;
                    if (!appState.learnedWords[w.word]) {
                        appState.learnedWords[w.word] = {
                            date: new Date().toISOString(),
                            level: currentLevel
                        };
                        need--;
                    }
                }
            } else if (newProgress < currentLearned) {
                // 减少：从当前词库末尾移除若干个已学单词
                let need = currentLearned - newProgress;
                for (const w of [...words].reverse()) {
                    if (need <= 0) break;
                    if (appState.learnedWords[w.word]) {
                        delete appState.learnedWords[w.word];
                        need--;
                    }
                }
            }
            
            appState.pendingProgress = null;
            saveState();
            
            // 清除进行中的学习进度，避免下次打开时加载旧进度
            localStorage.removeItem('wordLearningProgress');
            
            // 更新显示
            updateProgressDisplay();
            inputEl.value = '';
            
            // 显示成功提示
            const msg = document.getElementById('saveSettingsMsg');
            msg.style.display = 'block';
            setTimeout(() => {
                msg.style.display = 'none';
            }, 2000);
        }

        // 清空所有学习进度
        function clearAllProgress() {
            if (!confirm('确定要清空所有学习进度和缓存数据吗？此操作不可撤销。')) {
                return;
            }
            
            // 清除所有localStorage数据
            localStorage.clear();
            
            // 重置appState为默认值
            appState.currentLevel = 'primary';
            appState.currentWordIndex = 0;
            appState.dailyCount = 10;
            appState.learnedWords = {};
            appState.learnedToday = 0;
            appState.reviewedToday = 0;
            appState.errorWords = [];
            appState.pendingProgress = null;
            appState.lastReviewDate = null;
            appState.dictHistory = [];
            appState.settings = {
                autoPlay: true,
                showPhonetic: true,
                showRoot: true,
                forceReview: true,
                forceReviewCount: 10,
                randomOrder: false,
                independentStudy: true,
                stepCooldown: 1,
                speechRate: 0.7,
                debugMode: false,
                testCount: 10,
                testScope: 'lastSession'
            };
            
            saveState();
            
            // 重新同步设置到UI
            syncSettingsToUI();
            
            // 更新显示
            updateProgressDisplay();
            updateChooserInfo();
            updateHomeProgress();
            
            // 清空字典搜索历史显示
            const dictResult = document.getElementById('dictResult');
            if (dictResult) {
                dictResult.innerHTML = '<div class="dict-placeholder">输入单词开始搜索</div>';
            }
            
            // 显示成功提示
            const msg = document.getElementById('saveSettingsMsg');
            msg.textContent = '✅ 所有数据已清空！';
            msg.style.display = 'block';
            setTimeout(() => {
                msg.style.display = 'none';
                msg.textContent = '✅ 设置已保存';
            }, 2000);
        }

        // 保存所有设置
        // 切换强制复习数量输入框的显示/隐藏
        function toggleForceReviewCount() {
            const forceReview = document.getElementById('forceReview').checked;
            const countGroup = document.getElementById('forceReviewCountGroup');
            if (countGroup) {
                countGroup.style.display = forceReview ? 'block' : 'none';
            }
        }

        function saveAllSettings() {
            appState.currentLevel = document.getElementById('defaultLevel').value;
            appState.dailyCount = parseInt(document.getElementById('dailyGoal').value) || 10;
            appState.settings.autoPlay = document.getElementById('autoPlay').checked;
            appState.settings.showPhonetic = document.getElementById('showPhonetic').checked;
            appState.settings.showRoot = document.getElementById('showRoot').checked;
            appState.settings.forceReview = document.getElementById('forceReview').checked;
            appState.settings.forceReviewCount = parseInt(document.getElementById('forceReviewCount').value) || 10;
            appState.settings.randomOrder = document.getElementById('randomOrder').checked;
            appState.settings.independentStudy = document.getElementById('independentStudy').checked;
            appState.settings.stepCooldown = parseInt(document.getElementById('stepCooldown').value) || 0;
            appState.settings.speechRate = parseFloat(document.getElementById('speechRate').value) || 0.7;
            appState.settings.debugMode = document.getElementById('debugMode').checked;
            appState.settings.testCount = parseInt(document.getElementById('testCount').value) || 10;
            appState.settings.testScope = document.getElementById('testScope').value || 'lastSession';
            
            saveState();
            updateDebugTriggerVisibility();
            // 保存设置后只更新首页信息，不重置正在进行的学习
            updateChooserInfo();
            updateHomeProgress();
            
            // 重置设置修改标志
            settingsChanged = false;
            
            // 显示保存成功提示
            const msg = document.getElementById('saveSettingsMsg');
            msg.style.display = 'block';
            setTimeout(() => {
                msg.style.display = 'none';
            }, 2000);
        }

        // 保存学习进度
        function saveLearningProgress() {
            const progress = {
                savedDate: new Date().toDateString(),
                phase: learningState.currentPhase,
                learningState: {
                    wordList: learningState.wordList,
                    currentWordIndex: learningState.currentWordIndex,
                    readCounts: learningState.readCounts,
                    en2cnResults: learningState.en2cnResults,
                    cn2enResults: learningState.cn2enResults,
                    spellResults: learningState.spellResults,
                    errorWords: learningState.errorWords,
                    isReviewMode: learningState.isReviewMode
                }
            };
            localStorage.setItem('wordLearningProgress', JSON.stringify(progress));
            
            // 同步错词到 appState，防止中途退出丢失错词
            if (learningState.errorWords && learningState.errorWords.length > 0) {
                let changed = false;
                learningState.errorWords.forEach(errWord => {
                    if (!appState.errorWords.find(e => e.word === errWord)) {
                        const wordObj = learningState.wordList.find(w => w.word === errWord);
                        appState.errorWords.push({
                            word: errWord,
                            phonetic: wordObj ? wordObj.phonetic : '',
                            meaning: wordObj ? wordObj.meaning : '',
                            date: new Date().toISOString(),
                            level: appState.currentLevel
                        });
                        changed = true;
                    }
                });
                if (changed) saveState();
            }
        }

        // 在按钮上启动倒计时
        function startButtonCooldown(button, callback) {
            const cooldown = appState.settings.stepCooldown || 0;
            if (cooldown <= 0) {
                if (callback) callback();
                return;
            }
            
            // 禁用按钮
            button.disabled = true;
            const originalText = button.textContent;
            let remaining = cooldown;
            
            button.textContent = `${originalText} (${remaining}s)`;
            
            const timer = setInterval(() => {
                remaining--;
                button.textContent = `${originalText} (${remaining}s)`;
                
                if (remaining <= 0) {
                    clearInterval(timer);
                    button.disabled = false;
                    button.textContent = originalText;
                    if (callback) callback();
                }
            }, 1000);
        }

        // 显示/隐藏调试按钮
        function updateDebugTriggerVisibility() {
            const btn = document.getElementById('debugTrigger');
            if (!btn) return;
            const show = appState.settings.debugMode;
            btn.style.display = show ? 'flex' : 'none';
            if (!show) {
                document.getElementById('speechDebugPanel').style.display = 'none';
            }
        }

        // ==================== 语音调试面板 ====================
        function debugLog(msg) {
            const el = document.getElementById('debugLog');
            if (!el) return;
            const time = new Date().toLocaleTimeString();
            el.innerHTML += `<span style="color:#666">[${time}]</span> ${msg}\n`;
            el.scrollTop = el.scrollHeight;
        }

        function toggleSpeechDebug() {
            const panel = document.getElementById('speechDebugPanel');
            if (!panel) return;
            const show = panel.style.display === 'none';
            panel.style.display = show ? 'block' : 'none';
            if (show) initSpeechDebug();
        }

        function initSpeechDebug() {
            debugLog('--- Speech 引擎诊断 ---');
            debugLog('UA: ' + navigator.userAgent);
            debugLog('speechSynthesis 支持: ' + _hasSpeechSynthesis);
            debugLog('当前语音方案: ' + (_hasSpeechSynthesis ? 'Web Speech API' : '有道 TTS'));
            if (!_hasSpeechSynthesis) {
                debugLog('提示: 浏览器不支持 speechSynthesis，使用有道词典语音');
                debugLog('--- 诊断完成 ---');
                return;
            }

            debugLog('speaking: ' + speechSynthesis.speaking + ', pending: ' + speechSynthesis.pending + ', paused: ' + speechSynthesis.paused);

            const voices = speechSynthesis.getVoices();
            debugLog('语音列表 (' + voices.length + '):');
            voices.forEach((v, i) => {
                const marker = (v.lang && v.lang.toLowerCase().startsWith('en')) ? ' <-- 英文' : '';
                debugLog(`  [${i}] ${v.name} | lang=${v.lang} | default=${v.default}${marker}`);
            });

            if (!voices.length) {
                debugLog('⚠️ 语音列表为空！可能 voices 异步加载中...');
                speechSynthesis.onvoiceschanged = () => {
                    debugLog('voiceschanged 触发! 重新获取...');
                    const v2 = speechSynthesis.getVoices();
                    debugLog('语音列表 (' + v2.length + '):');
                    v2.forEach((w, i) => debugLog(`  [${i}] ${w.name} | lang=${w.lang}`));
                };
            }
        }

        // 语音测试按钮：点击分别测试不同发音方式
        function testSpeech(type) {
            const panel = document.getElementById('speechDebugPanel');
            if (!panel || panel.style.display === 'none') {
                document.getElementById('speechDebugPanel').style.display = 'block';
                initSpeechDebug();
            }

            debugLog('--- 测试发音: ' + type + ' ---');

            // speechSynthesis 不可用时，所有测试走有道 TTS
            if (!_hasSpeechSynthesis) {
                debugLog('speechSynthesis 不可用，使用有道 TTS 测试');
                const testTexts = {
                    'direct': 'Hello world, this is a test.',
                    'cancel_then_speak': 'Cancel then speak test.',
                    'with_voice': 'Voice selection test.',
                    'delayed': 'Delayed speak test.',
                    'force_resume': 'Resume speak test.'
                };
                speakWithTTS(testTexts[type] || 'Hello world', () => {
                    debugLog('✅ 有道 TTS 播放完成!');
                });
                return;
            }

            debugLog('当前状态: speaking=' + speechSynthesis.speaking + ', pending=' + speechSynthesis.pending);

            if (type === 'direct') {
                debugLog('方式: 直接 speak (无 cancel)');
                const u = new SpeechSynthesisUtterance('Hello world');
                u.lang = 'en-US';
                u.onstart = () => debugLog('✅ onstart 触发!');
                u.onend = () => debugLog('✅ onend 触发!');
                u.onerror = (e) => debugLog('❌ onerror: ' + JSON.stringify(e));
                speechSynthesis.speak(u);
                debugLog('speak() 已调用, speaking=' + speechSynthesis.speaking);
            } else if (type === 'cancel_then_speak') {
                debugLog('方式: cancel → speak');
                try { speechSynthesis.cancel(); } catch(e) {}
                const u = new SpeechSynthesisUtterance('Cancel then speak test');
                u.lang = 'en-US';
                u.onstart = () => debugLog('✅ onstart 触发!');
                u.onend = () => debugLog('✅ onend 触发!');
                u.onerror = (e) => debugLog('❌ onerror: ' + JSON.stringify(e));
                speechSynthesis.speak(u);
                debugLog('speak() 已调用, speaking=' + speechSynthesis.speaking);
            } else if (type === 'with_voice') {
                debugLog('方式: 指定 voice');
                const voices = speechSynthesis.getVoices();
                const enVoice = voices.find(v => v.lang === 'en-US') || voices.find(v => v.lang && v.lang.startsWith('en'));
                debugLog('使用语音: ' + (enVoice ? enVoice.name : '无（系统默认）'));
                const u = new SpeechSynthesisUtterance('Voice test');
                u.lang = 'en-US';
                if (enVoice) u.voice = enVoice;
                u.onstart = () => debugLog('✅ onstart 触发!');
                u.onend = () => debugLog('✅ onend 触发!');
                u.onerror = (e) => debugLog('❌ onerror: ' + JSON.stringify(e));
                speechSynthesis.speak(u);
                debugLog('speak() 已调用, speaking=' + speechSynthesis.speaking);
            } else if (type === 'delayed') {
                debugLog('方式: cancel → 等200ms → speak');
                try { speechSynthesis.cancel(); } catch(e) {}
                setTimeout(() => {
                    const u = new SpeechSynthesisUtterance('Delayed speak test');
                    u.lang = 'en-US';
                    u.onstart = () => debugLog('✅ onstart 触发!');
                    u.onend = () => debugLog('✅ onend 触发!');
                    u.onerror = (e) => debugLog('❌ onerror: ' + JSON.stringify(e));
                    speechSynthesis.speak(u);
                    debugLog('speak() 已调用, speaking=' + speechSynthesis.speaking);
                }, 200);
            } else if (type === 'force_resume') {
                debugLog('方式: resume + speak');
                try { speechSynthesis.resume(); } catch(e) {}
                const u = new SpeechSynthesisUtterance('Resume test');
                u.lang = 'en-US';
                u.onstart = () => debugLog('✅ onstart 触发!');
                u.onend = () => debugLog('✅ onend 触发!');
                u.onerror = (e) => debugLog('❌ onerror: ' + JSON.stringify(e));
                speechSynthesis.speak(u);
                debugLog('speak() 已调用, speaking=' + speechSynthesis.speaking);
            }
        }

        // 初始化应用
        function init() {
            // 预热语音引擎，减少首次/后续发音延迟，并缓存英文语音（移动端 voices 异步加载）
            if ('speechSynthesis' in window) {
                const warmVoices = () => {
                    try { getEnglishVoice(); } catch (e) {}
                };
                warmVoices();
                speechSynthesis.onvoiceschanged = warmVoices;
                // 提前预热语音引擎，避免首次跟读卡顿
                setTimeout(warmUpSpeech, 500);
                setTimeout(warmUpSpeech, 2000);
            }

            // speechSynthesis 不可用时显示提示（如 Vivo Browser 等）
            if (!('speechSynthesis' in window)) {
                const hint = document.getElementById('chromeHint');
                if (hint) hint.style.display = 'block';
            }
            
            loadState();
            setupEventListeners();
            updateDebugTriggerVisibility();
            
            // 确保词库级别有效
            if (!wordDatabase[appState.currentLevel]) {
                appState.currentLevel = 'primary';
                saveState();
            }
            
            // 检查是否有未完成的学习进度
            const savedProgress = localStorage.getItem('wordLearningProgress');
            if (savedProgress) {
                const progress = JSON.parse(savedProgress);
                if (progress.phase && progress.phase !== 'chooser') {
                    // 显示"继续学习"按钮
                    showPhase('chooser');
                    document.getElementById('continueBtn').style.display = 'block';
                    document.getElementById('continueBtn').innerHTML = `▶️ 继续上次学习 (${getPhaseName(progress.phase)})`;
                    updateChooserInfo();
                    updateHomeProgress();
                    return;
                }
            }
            
            // 显示选择界面
            initLearning();
        }

        // 获取阶段中文名称
        function getPhaseName(phase) {
            const phaseNames = {
                'read': '跟读中',
                'en2cn': '英文猜中文',
                'cn2en': '中文猜英文',
                'spell': '拼写中',
                'result': '评估中'
            };
            return phaseNames[phase] || phase;
        }

        // 加载保存的学习进度
        function loadSavedProgress(progress) {
            learningState.currentPhase = progress.phase;
            learningState.wordList = progress.learningState.wordList;
            learningState.currentWordIndex = progress.learningState.currentWordIndex;
            learningState.readCounts = progress.learningState.readCounts;
            learningState.en2cnResults = progress.learningState.en2cnResults;
            learningState.cn2enResults = progress.learningState.cn2enResults;
            learningState.spellResults = progress.learningState.spellResults;
            learningState.errorWords = progress.learningState.errorWords;
            learningState.isReviewMode = progress.learningState.isReviewMode;
            
            // 恢复对应阶段的UI
            showPhase(learningState.currentPhase);
            
            switch (learningState.currentPhase) {
                case 'read':
                    updateReadPhase();
                    break;
                case 'en2cn':
                    updateEn2CnPhase();
                    break;
                case 'cn2en':
                    updateCn2EnPhase();
                    break;
                case 'spell':
                    updateSpellPhase();
                    break;
                case 'result':
                    showResult();
                    break;
                default:
                    initLearning();
            }
        }

        // 继续上次未完成的学习
        function continueLearning() {
            const savedProgress = localStorage.getItem('wordLearningProgress');
            if (savedProgress) {
                const progress = JSON.parse(savedProgress);
                if (progress.phase && progress.phase !== 'chooser') {
                    loadSavedProgress(progress);
                } else {
                    // 进度无效，开始新学习
                    initLearning();
                }
            } else {
                initLearning();
            }
        }

        // 设置事件监听器
        function setupEventListeners() {
            // 标签切换
            document.querySelectorAll('.nav-tab').forEach(tab => {
                tab.addEventListener('click', function() {
                    const tabId = this.getAttribute('data-tab');
                    switchTab(tabId);
                });
            });

            // 语速滑块实时预览
            document.getElementById('speechRate').addEventListener('input', function() {
                const rate = parseFloat(this.value);
                document.getElementById('speedDisplay').textContent = rate.toFixed(1) + 'x';
            });
        }

        // 返回主页
        function backToHome() {
            if (learningState.wordList.length > 0) {
                if (!confirm('正在学习中，确定要返回主页吗？学习进度将保存。')) {
                    return;
                }
                saveLearningProgress();
            }
            showPhase('chooser');
            updateHomeProgress();
        }

        // 设置页面是否有未保存的更改
        let settingsChanged = false;

        // 标记设置已修改
        function markSettingsChanged() {
            settingsChanged = true;
        }

        // 切换标签页
        function switchTab(tabId) {
            // 如果从设置页面切换出去，检查是否有未保存的更改
            const currentActive = document.querySelector('.tab-content.active');
            if (currentActive && currentActive.id === 'settings' && settingsChanged) {
                if (confirm('设置已修改，是否保存？')) {
                    saveAllSettings();
                }
                settingsChanged = false;
            }

            // 隐藏所有标签内容
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // 移除所有标签的active类
            document.querySelectorAll('.nav-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // 显示选中的标签内容
            document.getElementById(tabId).classList.add('active');
            
            // 添加active类到对应的导航标签（如果存在）
            const navTab = document.querySelector(`[data-tab="${tabId}"]`);
            if (navTab) {
                navTab.classList.add('active');
            }
            
            // 如果切换到错题本，更新错题列表
            if (tabId === 'errors') {
                updateErrorList();
            }
            
            // 如果切换到词库，加载词库数据
            if (tabId === 'wordbank') {
                loadWordBank();
            }
            
            // 如果切换到设置页面，更新进度显示
            if (tabId === 'settings') {
                updateProgressDisplay();
            }

            // 如果切换到字典，重置为默认状态
            if (tabId === 'dictionary') {
                document.getElementById('dictInput').value = '';
                renderDictHistory(document.getElementById('dictResult'));
            }
        }

        // 更新UI
        function updateUI() {
            const currentWords = wordDatabase[appState.currentLevel];
            if (!currentWords || currentWords.length === 0) {
                document.getElementById('currentWord').textContent = '暂无单词';
                return;
            }

            const currentWord = currentWords[appState.currentWordIndex];
            
            // 更新单词卡片
            document.getElementById('currentWord').textContent = currentWord.word;
            document.getElementById('phonetic').textContent = appState.settings.showPhonetic ? currentWord.phonetic : '';
            document.getElementById('rootWord').textContent = appState.settings.showRoot ? `词根: ${currentWord.root}` : '';
            document.getElementById('rootWord').style.display = appState.settings.showRoot ? 'inline-block' : 'none';
            document.getElementById('meaning').textContent = currentWord.meaning;
            document.getElementById('example').textContent = `例句: ${currentWord.example}`;
            
            // 更新进度
            const progress = (appState.learnedToday / appState.dailyCount) * 100;
            document.getElementById('progressFill').style.width = `${progress}%`;
            document.getElementById('learnedCount').textContent = appState.learnedToday;
            document.getElementById('remainingCount').textContent = Math.max(0, appState.dailyCount - appState.learnedToday);
            
            // 计算正确率
            const totalAttempts = appState.learnedToday + appState.errorWords.filter(e => {
                const today = new Date().toDateString();
                return new Date(e.date).toDateString() === today;
            }).length;
            const accuracy = totalAttempts > 0 ? Math.round((appState.learnedToday / totalAttempts) * 100) : 0;
            document.getElementById('accuracyRate').textContent = `${accuracy}%`;
            
            // 自动播放发音
            if (appState.settings.autoPlay) {
                setTimeout(() => speakWord(), 500);
            }
        }

        // ==================== 新学习流程 ====================
        // 学习状态
        let learningState = {
            currentPhase: 'chooser', // chooser, read, en2cn, cn2en, spell, result
            wordList: [],
            currentWordIndex: 0,
            readCounts: {},
            en2cnResults: [],
            cn2enResults: [],
            spellResults: [],
            errorWords: [],
            isReviewMode: false,
            restudyWords: [],
            previewedWords: [],
            lastScore: 0 // 上一次学习得分（>90时可点"学习新单词"）
        };

        // 初始化学习流程
        // 更新首页选择界面的词库名和每日目标
        function updateChooserInfo() {
            const levelNames = { primary: '小学', junior: '初中', senior: '高中', college: '大学' };
            document.getElementById('currentLevelName').textContent = levelNames[appState.currentLevel] || '小学';
            document.getElementById('currentDailyCount').textContent = appState.dailyCount;
        }

        function initLearning() {
            // 清除未完成的进度标记，隐藏继续学习按钮
            appState.pendingProgress = null;
            localStorage.removeItem('wordLearningProgress');
            document.getElementById('continueBtn').style.display = 'none';
            
            // 显示选择界面
            showPhase('chooser');
            updateChooserInfo();
            updateHomeProgress();
        }

        // 更新首页「今日学习进度」显示
        function updateHomeProgress() {
            const learned = appState.learnedToday || 0;
            const total = appState.dailyCount || 10;
            const progress = total > 0 ? Math.min(100, Math.round((learned / total) * 100)) : 0;
            
            document.getElementById('progressFill').style.width = progress + '%';
            document.getElementById('learnedCount').textContent = learned;
            document.getElementById('remainingCount').textContent = Math.max(0, total - learned);
            
            // 计算正确率
            const today = new Date().toDateString();
            const errorToday = (appState.errorWords || []).filter(e => 
                new Date(e.date).toDateString() === today
            ).length;
            const totalAttempts = learned + errorToday;
            const accuracy = totalAttempts > 0 ? Math.round((learned / totalAttempts) * 100) : 0;
            document.getElementById('accuracyRate').textContent = accuracy + '%';
        }

        // 显示阶段
        function showPhase(phase) {
            document.querySelectorAll('.learn-phase').forEach(p => p.style.display = 'none');
            document.getElementById('phase-' + phase).style.display = 'block';
            learningState.currentPhase = phase;
            
            // 控制返回按钮的显示/隐藏
            const backHomeBtn = document.getElementById('backHomeBtn');
            if (backHomeBtn) {
                backHomeBtn.style.display = phase === 'chooser' ? 'none' : 'flex';
            }
        }

        // 准备学习模式（显示单词预览）
        function prepareLearnMode() {
            let words = wordDatabase[appState.currentLevel];
            
            // 独立词库学习：只包含当前级别的单词，不包含低级词库
            if (appState.settings.independentStudy) {
                words = baseWordData[appState.currentLevel].map(w => ({ ...w, level: appState.currentLevel }));
            }
            
            if (!words || words.length === 0) {
                alert('词库为空，请检查设置！');
                return;
            }
            
            // 按词表顺序选取未学单词，跳过已掌握的单词
            let candidates = words.filter(w => !appState.learnedWords[w.word]);
            if (candidates.length === 0) {
                alert('当前词库的单词已全部学完，可在设置中更换词库或重置数据。');
                return;
            }
            if (appState.settings.randomOrder) {
                candidates = [...candidates].sort(() => Math.random() - 0.5);
            }
            const count = Math.min(appState.dailyCount, candidates.length);
            learningState.wordList = candidates.slice(0, count);
            learningState.isReviewMode = false;
            // 清空已预览记录，开始新的预览轮次
            learningState.previewedWords = [];
            learningState.lastScore = 0;
            
            // 显示单词预览
            showWordPreview('📖 今日学习单词');
        }

        // 在预览页面加载新单词（替换当前列表）
        function loadNewWords() {
            let words = wordDatabase[appState.currentLevel];
            if (appState.settings.independentStudy) {
                words = baseWordData[appState.currentLevel].map(w => ({ ...w, level: appState.currentLevel }));
            }
            if (!words || words.length === 0) {
                alert('词库为空，请检查设置！');
                return;
            }
            // 排除已学单词和本轮已预览过的所有单词
            const shown = new Set(learningState.previewedWords);
            let candidates = words.filter(w => !appState.learnedWords[w.word] && !shown.has(w.word));
            if (candidates.length === 0) {
                alert('没有更多未学单词了！');
                return;
            }
            if (appState.settings.randomOrder) {
                candidates = [...candidates].sort(() => Math.random() - 0.5);
            }
            const count = Math.min(appState.dailyCount, candidates.length);
            learningState.wordList = candidates.slice(0, count);
            learningState.isReviewMode = false;
            learningState.restudyWords = [];
            showWordPreview('📖 今日学习单词');
        }

        // 准备复习模式（显示单词预览）
        function prepareReviewMode() {
            // 获取昨天学习的单词
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toDateString();
            
            const reviewWords = [];
            for (const word in appState.learnedWords) {
                const wordDate = new Date(appState.learnedWords[word].date).toDateString();
                if (wordDate === yesterdayStr || wordDate === new Date().toDateString()) {
                    // 从词库中找到完整单词信息
                    for (const level in wordDatabase) {
                        const found = wordDatabase[level].find(w => w.word === word);
                        if (found) {
                            reviewWords.push(found);
                            break;
                        }
                    }
                }
            }
            
            if (reviewWords.length === 0) {
                alert('没有找到需要复习的单词！请先学习一些新单词。');
                return;
            }
            
            // 默认按学习顺序复习，开启随机顺序时打乱
            let selected = [...reviewWords];
            if (appState.settings.randomOrder) {
                selected = [...selected].sort(() => Math.random() - 0.5);
            }
            const reviewCount = appState.dailyCount || 10;
            learningState.wordList = selected.slice(0, Math.min(reviewCount, selected.length));
            learningState.isReviewMode = true;
            
            // 显示单词预览
            showWordPreview('🔄 今日复习单词');
        }

        // 显示单词预览界面
        function showWordPreview(title) {
            document.getElementById('previewTitle').textContent = title;
            document.getElementById('previewCount').textContent = `共${learningState.wordList.length}个`;
            
            // "学习新单词"按钮：仅在非重学模式且上次得分>90时显示
            const loadNewBtn = document.getElementById('loadNewWordsBtn');
            const isRestudy = learningState.restudyWords && learningState.restudyWords.length > 0;
            loadNewBtn.style.display = (!isRestudy && learningState.lastScore >= 90) ? 'inline-flex' : 'none';
            
            // 记录本轮展示过的单词，防止"学习新单词"时重复
            learningState.wordList.forEach(w => {
                if (!learningState.previewedWords.includes(w.word)) {
                    learningState.previewedWords.push(w.word);
                }
            });

            const grid = document.getElementById('previewGrid');
            grid.innerHTML = learningState.wordList.map(word => `
                <div class="preview-card" onclick="speakWordDirect('${word.word}')">
                    <div class="preview-word-row">
                        <span class="preview-word">${word.word}</span>
                        <span class="preview-phonetic">${word.phonetic}</span>
                    </div>
                    <div class="preview-meaning">${word.meaning}</div>
                </div>
            `).join('');
            
            showPhase('preview');
        }

        // 确认开始学习
        function confirmStartLearning() {
            // 如果是重学模式，走重学流程
            if (learningState.restudyWords && learningState.restudyWords.length > 0) {
                confirmRestudyStart();
                return;
            }
            // 初始化学习状态
            learningState.currentWordIndex = 0;
            learningState.readCounts = {};
            learningState.en2cnResults = [];
            learningState.cn2enResults = [];
            learningState.spellResults = [];
            learningState.errorWords = [];
            
            // 初始化跟读计数
            learningState.wordList.forEach(w => {
                learningState.readCounts[w.word] = 0;
            });
            
            learningState.currentPhase = 'read';
            showPhase('read');
            updateReadPhase();
            saveLearningProgress();
        }

        // 开始学习模式（直接进入，用于重学等）
        function startLearnMode() {
            let words = wordDatabase[appState.currentLevel];
            
            // 独立词库学习：只包含当前级别的单词，不包含低级词库
            if (appState.settings.independentStudy) {
                words = baseWordData[appState.currentLevel].map(w => ({ ...w, level: appState.currentLevel }));
            }
            
            if (!words || words.length === 0) {
                alert('词库为空，请检查设置！');
                return;
            }
            
            // 按词表顺序选取未学单词，跳过已掌握的单词
            let candidates = words.filter(w => !appState.learnedWords[w.word]);
            if (candidates.length === 0) {
                alert('当前词库的单词已全部学完，可在设置中更换词库或重置数据。');
                return;
            }
            if (appState.settings.randomOrder) {
                candidates = [...candidates].sort(() => Math.random() - 0.5);
            }
            const count = Math.min(appState.dailyCount, candidates.length);
            learningState.wordList = candidates.slice(0, count);
            learningState.currentWordIndex = 0;
            learningState.readCounts = {};
            learningState.en2cnResults = [];
            learningState.cn2enResults = [];
            learningState.spellResults = [];
            learningState.errorWords = [];
            learningState.isReviewMode = false;
            
            // 初始化跟读计数
            learningState.wordList.forEach(w => {
                learningState.readCounts[w.word] = 0;
            });
            
            learningState.currentPhase = 'read';
            showPhase('read');
            updateReadPhase();
            saveLearningProgress();
        }

        // 开始复习模式（直接进入）
        function startReviewMode() {
            // 获取昨天学习的单词
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toDateString();
            
            const reviewWords = [];
            for (const word in appState.learnedWords) {
                const wordDate = new Date(appState.learnedWords[word].date).toDateString();
                if (wordDate === yesterdayStr || wordDate === new Date().toDateString()) {
                    // 从词库中找到完整单词信息
                    for (const level in wordDatabase) {
                        const found = wordDatabase[level].find(w => w.word === word);
                        if (found) {
                            reviewWords.push(found);
                            break;
                        }
                    }
                }
            }
            
            if (reviewWords.length === 0) {
                alert('没有找到需要复习的单词！请先学习一些新单词。');
                return;
            }
            
            // 默认按学习顺序复习，开启随机顺序时打乱
            let selected = [...reviewWords];
            if (appState.settings.randomOrder) {
                selected = [...selected].sort(() => Math.random() - 0.5);
            }
            const reviewCount = appState.settings.forceReviewCount || 10;
            learningState.wordList = selected.slice(0, Math.min(reviewCount, selected.length));
            learningState.currentWordIndex = 0;
            learningState.readCounts = {};
            learningState.en2cnResults = [];
            learningState.cn2enResults = [];
            learningState.spellResults = [];
            learningState.errorWords = [];
            learningState.isReviewMode = true;
            
            // 初始化跟读计数
            learningState.wordList.forEach(w => {
                learningState.readCounts[w.word] = 0;
            });
            
            learningState.currentPhase = 'read';
            showPhase('read');
            updateReadPhase();
            saveLearningProgress();
        }

        // 更新跟读阶段
        function updateReadPhase() {
            console.log('updateReadPhase: currentWordIndex =', learningState.currentWordIndex, 'wordList.length =', learningState.wordList.length);
            
            if (learningState.currentWordIndex >= learningState.wordList.length) {
                // 进入英文识别中文阶段
                console.log('跟读完成，进入英文识别中文阶段');
                learningState.currentWordIndex = 0;
                learningState.currentPhase = 'en2cn';
                showPhase('en2cn');
                updateEn2CnPhase();
                saveLearningProgress();
                return;
            }
            
            const word = learningState.wordList[learningState.currentWordIndex];
            document.getElementById('currentWord').textContent = word.word;
            document.getElementById('phonetic').textContent = word.phonetic;
            document.getElementById('rootWord').textContent = '词根: ' + word.root;
            document.getElementById('meaning').textContent = word.meaning;
            document.getElementById('example').textContent = '例句: ' + word.example;
            document.getElementById('readCount').textContent = learningState.readCounts[word.word] || 0;
            document.getElementById('readProgress').textContent = 
                (learningState.currentWordIndex + 1) + '/' + learningState.wordList.length;
            
            // 更新跟读按钮状态
            const speakBtn = document.getElementById('speakBtn');
            speakBtn.disabled = false;
            speakBtn.textContent = '🔊 跟读';
            
            // 更新进度
            updateProgress();
        }

        // 互锁：语音播放期间锁定/解锁跟读按钮和例句点击
        function setSpeakLocked(locked) {
            const speakBtn = document.getElementById('speakBtn');
            const exampleEl = document.getElementById('example');
            if (locked) {
                speakBtn.disabled = true;
                if (exampleEl) { exampleEl.style.pointerEvents = 'none'; exampleEl.style.opacity = '0.5'; }
            } else {
                if (exampleEl) { exampleEl.style.pointerEvents = ''; exampleEl.style.opacity = ''; }
            }
        }

        // 跟读计数 - 点击一次发音一次，5次后自动下一个
        function speakAndCount() {
            // 在用户手势内预热语音引擎，确保后续倒计时后的异步发音能生效（iOS 限制）
            warmUpSpeech();
            
            const speakBtn = document.getElementById('speakBtn');
            
            const word = learningState.wordList[learningState.currentWordIndex];
            learningState.readCounts[word.word] = (learningState.readCounts[word.word] || 0) + 1;
            document.getElementById('readCount').textContent = learningState.readCounts[word.word];

            // 发音完成后的处理
            const onSpeechComplete = () => {
                if (learningState.readCounts[word.word] >= 5) {
                    speakBtn.disabled = true;
                    speakBtn.textContent = '✅ 完成，下一个...';
                    document.getElementById('example').style.pointerEvents = '';
                    document.getElementById('example').style.opacity = '';
                    
                    setTimeout(() => {
                        learningState.currentWordIndex++;
                        saveLearningProgress();
                        updateReadPhase();
                    }, 1000);
                } else {
                    // 恢复按钮状态，允许再次点击
                    speakBtn.disabled = false;
                    speakBtn.textContent = '🔊 跟读';
                    setSpeakLocked(false);
                }
            };

            // 点击后立即发音，锁定例句点击
            speakBtn.disabled = true;
            speakBtn.textContent = '🔊 跟读中...';
            setSpeakLocked(true);
            speakFollowAlong(word.word, onSpeechComplete);
        }

        // 更新学习进度
        function updateProgress() {
            const total = learningState.wordList.length;
            
            // 计算已完成的单词数（跟读阶段用currentWordIndex，其他阶段用结果数组长度）
            let completedCount = 0;
            let correctCount = 0;
            
            // 根据当前阶段计算进度
            switch (learningState.currentPhase) {
                case 'read':
                    completedCount = learningState.currentWordIndex;
                    // 跟读阶段：已跟读5次的算正确
                    correctCount = learningState.wordList.filter(w => 
                        (learningState.readCounts[w.word] || 0) >= 5
                    ).length;
                    break;
                case 'en2cn':
                    completedCount = learningState.en2cnResults.length;
                    correctCount = learningState.en2cnResults.filter(r => r.correct).length;
                    break;
                case 'cn2en':
                    completedCount = learningState.cn2enResults.length;
                    correctCount = learningState.cn2enResults.filter(r => r.correct).length;
                    break;
                case 'spell':
                    completedCount = learningState.spellResults.length;
                    correctCount = learningState.spellResults.filter(r => r.correct).length;
                    break;
                default:
                    completedCount = learningState.currentWordIndex;
            }
            
            const progressPercentage = Math.round((completedCount / total) * 100);
            const accuracyPercentage = completedCount > 0 ? Math.round((correctCount / completedCount) * 100) : 0;
            
            document.getElementById('progressFill').style.width = progressPercentage + '%';
            document.getElementById('learnedCount').textContent = completedCount;
            document.getElementById('remainingCount').textContent = Math.max(0, total - completedCount);
            document.getElementById('accuracyRate').textContent = accuracyPercentage + '%';
            
            // 保存学习进度
            saveLearningProgress();
        }

        // 更新英文识别中文阶段
        function updateEn2CnPhase() {
            console.log('updateEn2CnPhase: currentWordIndex =', learningState.currentWordIndex, 'wordList.length =', learningState.wordList.length);
            
            if (learningState.currentWordIndex >= learningState.wordList.length) {
                // 进入中文识别英文阶段
                console.log('英文识别中文完成，进入中文识别英文阶段');
                learningState.currentWordIndex = 0;
                learningState.currentPhase = 'cn2en';
                showPhase('cn2en');
                updateCn2EnPhase();
                saveLearningProgress();
                return;
            }
            
            const word = learningState.wordList[learningState.currentWordIndex];
            document.getElementById('quizEnWord').textContent = word.word;
            document.getElementById('quizEnPhonetic').textContent = word.phonetic;
            document.getElementById('en2cnProgress').textContent = 
                (learningState.currentWordIndex + 1) + '/' + learningState.wordList.length;
            
            // 生成选项
            const options = generateCnOptions(word.meaning, 4);
            const optionsDiv = document.getElementById('en2cnOptions');
            optionsDiv.innerHTML = options.map(opt => 
                `<div class="quiz-option" onclick="checkEn2Cn(this, '${opt}', '${word.meaning}')">${opt}</div>`
            ).join('');
            
            document.getElementById('en2cnFeedback').innerHTML = '';
            document.getElementById('en2cnFeedback').className = 'quiz-feedback';
        }

        // 生成中文选项
        function generateCnOptions(correctMeaning, count) {
            const allMeanings = [...new Set(learningState.wordList.map(w => w.meaning))];
            const options = [correctMeaning];
            
            // 打乱所有释义
            const shuffledMeanings = allMeanings.sort(() => Math.random() - 0.5);
            
            for (const meaning of shuffledMeanings) {
                if (options.length >= count) break;
                if (meaning !== correctMeaning && !options.includes(meaning)) {
                    options.push(meaning);
                }
            }
            
            // 如果选项不够，用默认选项填充
            const defaultOptions = ['选项A', '选项B', '选项C', '选项D'];
            while (options.length < count) {
                const defaultOpt = defaultOptions[options.length - 1] || '未知';
                if (!options.includes(defaultOpt)) {
                    options.push(defaultOpt);
                } else {
                    options.push('其他' + options.length);
                }
            }
            
            return options.sort(() => Math.random() - 0.5);
        }

        // 生成英文选项
        function generateEnOptions(correctWord, count) {
            const allWords = [...new Set(learningState.wordList.map(w => w.word))];
            const options = [correctWord];
            
            // 打乱所有单词
            const shuffledWords = allWords.sort(() => Math.random() - 0.5);
            
            for (const word of shuffledWords) {
                if (options.length >= count) break;
                if (word !== correctWord && !options.includes(word)) {
                    options.push(word);
                }
            }
            
            // 如果选项不够，用默认选项填充
            const defaultOptions = ['wordA', 'wordB', 'wordC', 'wordD'];
            while (options.length < count) {
                const defaultOpt = defaultOptions[options.length - 1] || 'unknown';
                if (!options.includes(defaultOpt)) {
                    options.push(defaultOpt);
                } else {
                    options.push('word' + options.length);
                }
            }
            
            return options.sort(() => Math.random() - 0.5);
        }

        // 检查英文识别中文
        function checkEn2Cn(element, selected, correct) {
            const options = document.querySelectorAll('#en2cnOptions .quiz-option');
            options.forEach(opt => opt.classList.add('disabled'));
            
            const isCorrect = selected === correct;
            element.classList.add(isCorrect ? 'correct' : 'wrong');
            
            // 显示正确答案
            options.forEach(opt => {
                if (opt.textContent === correct) {
                    opt.classList.add('correct');
                }
            });
            
            learningState.en2cnResults.push({
                word: learningState.wordList[learningState.currentWordIndex].word,
                correct: isCorrect
            });
            
            // 实时记录错误单词到错题本
            if (!isCorrect && !learningState.errorWords.includes(learningState.wordList[learningState.currentWordIndex].word)) {
                learningState.errorWords.push(learningState.wordList[learningState.currentWordIndex].word);
            }
            
            const feedback = document.getElementById('en2cnFeedback');
            feedback.textContent = isCorrect ? '✓ 正确！' : '✗ 错误！正确答案是: ' + correct;
            feedback.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'wrong');
            
            // 更新底部进度
            updateProgress();
        }

        // 发音（英文识别中文阶段）
        function speakEnWord() {
            const word = document.getElementById('quizEnWord').textContent;
            speakWordDirect(word);
        }

        // 下一个（英文识别中文阶段）
        function nextEn2Cn() {
            learningState.currentWordIndex++;
            updateEn2CnPhase();
            saveLearningProgress();
        }

        // 更新中文识别英文阶段
        function updateCn2EnPhase() {
            console.log('updateCn2EnPhase: currentWordIndex =', learningState.currentWordIndex, 'wordList.length =', learningState.wordList.length);
            
            if (learningState.currentWordIndex >= learningState.wordList.length) {
                // 进入拼写阶段
                console.log('中文识别英文完成，进入拼写阶段');
                learningState.currentWordIndex = 0;
                learningState.currentPhase = 'spell';
                showPhase('spell');
                updateSpellPhase();
                saveLearningProgress();
                return;
            }
            
            const word = learningState.wordList[learningState.currentWordIndex];
            document.getElementById('quizCnMeaning').textContent = word.meaning;
            document.getElementById('cn2enProgress').textContent = 
                (learningState.currentWordIndex + 1) + '/' + learningState.wordList.length;
            
            // 生成选项
            const options = generateEnOptions(word.word, 4);
            const optionsDiv = document.getElementById('cn2enOptions');
            optionsDiv.innerHTML = options.map(opt => 
                `<div class="quiz-option" onclick="checkCn2En(this, '${opt}', '${word.word}')">${opt}</div>`
            ).join('');
            
            document.getElementById('cn2enFeedback').innerHTML = '';
            document.getElementById('cn2enFeedback').className = 'quiz-feedback';
        }

        // 检查中文识别英文
        function checkCn2En(element, selected, correct) {
            const options = document.querySelectorAll('#cn2enOptions .quiz-option');
            options.forEach(opt => opt.classList.add('disabled'));
            
            const isCorrect = selected === correct;
            element.classList.add(isCorrect ? 'correct' : 'wrong');
            
            // 显示正确答案
            options.forEach(opt => {
                if (opt.textContent === correct) {
                    opt.classList.add('correct');
                }
            });
            
            learningState.cn2enResults.push({
                word: learningState.wordList[learningState.currentWordIndex].word,
                correct: isCorrect
            });
            
            // 实时记录错误单词到错题本
            if (!isCorrect && !learningState.errorWords.includes(learningState.wordList[learningState.currentWordIndex].word)) {
                learningState.errorWords.push(learningState.wordList[learningState.currentWordIndex].word);
            }
            
            const feedback = document.getElementById('cn2enFeedback');
            feedback.textContent = isCorrect ? '✓ 正确！' : '✗ 错误！正确答案是: ' + correct;
            feedback.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'wrong');
            
            // 更新底部进度
            updateProgress();
        }

        // 下一个（中文识别英文阶段）
        function nextCn2En() {
            learningState.currentWordIndex++;
            updateCn2EnPhase();
            saveLearningProgress();
        }

        // 更新拼写阶段
        function updateSpellPhase() {
            console.log('updateSpellPhase: currentWordIndex =', learningState.currentWordIndex, 'wordList.length =', learningState.wordList.length);
            
            if (learningState.currentWordIndex >= learningState.wordList.length) {
                // 进入评估阶段
                console.log('拼写完成，进入评估阶段');
                learningState.currentPhase = 'result';
                showPhase('result');
                showResult();
                return;
            }
            
            const word = learningState.wordList[learningState.currentWordIndex];
            document.getElementById('spellMeaning').textContent = word.meaning;
            
            // 恢复输入框和按钮状态
            const spellInput = document.getElementById('spellInput');
            spellInput.value = '';
            spellInput.disabled = false;
            document.getElementById('spellCheckBtn').disabled = false;
            document.getElementById('spellNextBtn').disabled = true;
            
            document.getElementById('spellProgress').textContent = 
                (learningState.currentWordIndex + 1) + '/' + learningState.wordList.length;
            
            document.getElementById('spellFeedback').innerHTML = '';
            document.getElementById('spellFeedback').className = 'spell-feedback';
            
            // 自动播放发音
            setTimeout(() => speakWordDirect(word.word), 500);
        }

        // 发音（拼写阶段）
        function speakSpellWord() {
            const word = learningState.wordList[learningState.currentWordIndex];
            speakWordDirect(word.word);
        }

        // 检查拼写
        function checkSpelling() {
            const input = document.getElementById('spellInput');
            const value = input.value.trim().toLowerCase();
            
            // 未填写内容不允许确认
            if (!value) {
                return;
            }
            
            const word = learningState.wordList[learningState.currentWordIndex];
            const correct = word.word.toLowerCase();
            
            const isCorrect = value === correct;
            learningState.spellResults.push({
                word: word.word,
                correct: isCorrect
            });
            
            // 实时记录错误单词到错题本
            if (!isCorrect && !learningState.errorWords.includes(word.word)) {
                learningState.errorWords.push(word.word);
            }
            
            const feedback = document.getElementById('spellFeedback');
            feedback.textContent = isCorrect ? '✓ 拼写正确！' : '✗ 拼写错误！正确答案是: ' + word.word;
            feedback.className = 'spell-feedback ' + (isCorrect ? 'correct' : 'wrong');
            
            // 禁用输入框和确认按钮，启用下一个按钮
            input.disabled = true;
            document.getElementById('spellCheckBtn').disabled = true;
            document.getElementById('spellNextBtn').disabled = false;
            input.value = value; // 保留输入内容显示
            
            // 更新底部进度
            updateProgress();
        }

        // 处理拼写输入框的回车键
        function handleSpellKeypress(event) {
            if (event.key === 'Enter') {
                const spellInput = document.getElementById('spellInput');
                const spellNextBtn = document.getElementById('spellNextBtn');
                
                // 如果下一个按钮可用，则进入下一个
                if (!spellNextBtn.disabled) {
                    nextSpell();
                } else if (!spellInput.disabled && spellInput.value.trim()) {
                    // 如果输入框可用且有内容，则确认
                    checkSpelling();
                }
            }
        }

        // 下一个（拼写阶段）
        function nextSpell() {
            learningState.currentWordIndex++;
            updateSpellPhase();
            saveLearningProgress();
        }

        // 显示评估结果
        function showResult() {
            const total = learningState.wordList.length;
            
            // 计算各阶段正确率
            const en2cnCorrect = learningState.en2cnResults.filter(r => r.correct).length;
            const cn2enCorrect = learningState.cn2enResults.filter(r => r.correct).length;
            const spellCorrect = learningState.spellResults.filter(r => r.correct).length;
            const readCorrect = learningState.wordList.filter(w => (learningState.readCounts[w.word] || 0) >= 3).length;
            
            const en2cnAcc = Math.round((en2cnCorrect / total) * 100);
            const cn2enAcc = Math.round((cn2enCorrect / total) * 100);
            const spellAcc = Math.round((spellCorrect / total) * 100);
            const readAcc = Math.round((readCorrect / total) * 100);
            
            // 计算总分
            const totalScore = Math.round((en2cnAcc + cn2enAcc + spellAcc + readAcc) / 4);
            learningState.lastScore = totalScore;
            
            document.getElementById('readAccuracy').textContent = readAcc + '%';
            document.getElementById('en2cnAccuracy').textContent = en2cnAcc + '%';
            document.getElementById('cn2enAccuracy').textContent = cn2enAcc + '%';
            document.getElementById('spellAccuracy').textContent = spellAcc + '%';
            document.getElementById('totalScore').textContent = totalScore;
            
            // 找出错误单词
            learningState.errorWords = [];
            // 跟读阶段：跟读次数不足3次的单词
            learningState.wordList.forEach(w => {
                if ((learningState.readCounts[w.word] || 0) < 3 && !learningState.errorWords.includes(w.word)) {
                    learningState.errorWords.push(w.word);
                }
            });
            learningState.en2cnResults.forEach(r => {
                if (!r.correct && !learningState.errorWords.includes(r.word)) {
                    learningState.errorWords.push(r.word);
                }
            });
            learningState.cn2enResults.forEach(r => {
                if (!r.correct && !learningState.errorWords.includes(r.word)) {
                    learningState.errorWords.push(r.word);
                }
            });
            learningState.spellResults.forEach(r => {
                if (!r.correct && !learningState.errorWords.includes(r.word)) {
                    learningState.errorWords.push(r.word);
                }
            });
            
            // 显示错误单词列表
            const errorWordsSection = document.getElementById('errorWordsSection');
            const errorWordsList = document.getElementById('errorWordsList');
            errorWordsList.innerHTML = '';
            
            if (learningState.errorWords.length > 0) {
                errorWordsSection.style.display = 'block';
                learningState.errorWords.forEach(errWord => {
                    const wordObj = learningState.wordList.find(w => w.word === errWord);
                    const li = document.createElement('li');
                    li.style.cssText = 'padding: 10px; margin-bottom: 8px; background: #fff5f5; border-radius: 8px; border-left: 4px solid #e74c3c;';
                    li.innerHTML = `
                        <div style="font-weight: 600; color: #e74c3c; font-size: 1.1em;">${errWord}</div>
                        ${wordObj ? `<div style="color: #666; font-size: 0.9em; margin-top: 4px;">${wordObj.phonetic || ''} - ${wordObj.meaning || ''}</div>` : ''}
                    `;
                    errorWordsList.appendChild(li);
                });
            } else {
                errorWordsSection.style.display = 'none';
            }
            
            // 清除学习进度
            localStorage.removeItem('wordLearningProgress');
            
            // 显示消息和重学按钮
            const message = document.getElementById('resultMessage');
            const relearnBtn = document.getElementById('relearnBtn');
            
            if (totalScore >= 90) {
                message.textContent = '🎉 太棒了！你已经掌握了这些单词！';
                message.style.background = '#d4edda';
                message.style.color = '#155724';
                relearnBtn.style.display = 'none';
                
                // 记录已学习
                learningState.wordList.forEach(w => {
                    appState.learnedWords[w.word] = {
                        date: new Date().toISOString(),
                        level: appState.currentLevel
                    };
                });
            } else {
                message.textContent = '💪 还需要继续努力！错误单词: ' + learningState.errorWords.length + '个';
                message.style.background = '#fff3cd';
                message.style.color = '#856404';
                relearnBtn.style.display = 'inline-block';
                
                // 记录部分已学习
                learningState.wordList.forEach(w => {
                    if (!learningState.errorWords.includes(w.word)) {
                        appState.learnedWords[w.word] = {
                            date: new Date().toISOString(),
                            level: appState.currentLevel
                        };
                    }
                });
            }
            
            // 更新今日已学习数量并刷新首页进度
            const masteredCount = learningState.wordList.filter(w => !learningState.errorWords.includes(w.word)).length;
            appState.learnedToday = (appState.learnedToday || 0) + masteredCount;
            updateHomeProgress();
            
            // 同步错题本
            const isRestudy = learningState.restudyWords && learningState.restudyWords.length > 0;
            
            if (isRestudy) {
                // 重学模式：不删除错词，由 markRestudyComplete 处理标记
                // 只需确保重学中新增的错词被加入
                learningState.errorWords.forEach(errWord => {
                    const exists = appState.errorWords.find(e => e.word === errWord);
                    if (!exists) {
                        const wordObj = learningState.wordList.find(w => w.word === errWord);
                        appState.errorWords.push({
                            word: errWord,
                            phonetic: wordObj ? wordObj.phonetic : '',
                            meaning: wordObj ? wordObj.meaning : '',
                            date: new Date().toISOString(),
                            reStudied: null
                        });
                    }
                });
                markRestudyComplete();
            } else {
                // 普通模式：学对的从错词本移除，错误的加入
                learningState.wordList.forEach(w => {
                    if (!learningState.errorWords.includes(w.word)) {
                        appState.errorWords = appState.errorWords.filter(e => e.word !== w.word);
                    }
                });
                learningState.errorWords.forEach(errWord => {
                    const exists = appState.errorWords.find(e => e.word === errWord);
                    if (!exists) {
                        const wordObj = learningState.wordList.find(w => w.word === errWord);
                        appState.errorWords.push({
                            word: errWord,
                            phonetic: wordObj ? wordObj.phonetic : '',
                            meaning: wordObj ? wordObj.meaning : '',
                            date: new Date().toISOString(),
                            level: appState.currentLevel
                        });
                    }
                });
            }
            
            saveState();
        }

        // 开始新一轮
        function startNewRound() {
            const btn = event.target;
            startButtonCooldown(btn, () => {
                localStorage.removeItem('wordLearningProgress');
                initLearning();
            });
        }

        // 重学错误单词
        function relearnErrors() {
            if (learningState.errorWords.length === 0) {
                localStorage.removeItem('wordLearningProgress');
                initLearning();
                return;
            }
            
            // 从词库中找出错误单词
            const words = wordDatabase[appState.currentLevel] || [];
            const errorWordObjects = words.filter(w => learningState.errorWords.includes(w.word));
            
            learningState.wordList = errorWordObjects;
            learningState.currentWordIndex = 0;
            learningState.readCounts = {};
            learningState.en2cnResults = [];
            learningState.cn2enResults = [];
            learningState.spellResults = [];
            learningState.errorWords = [];
            
            // 初始化跟读计数
            learningState.wordList.forEach(w => {
                learningState.readCounts[w.word] = 0;
            });
            
            learningState.currentPhase = 'read';
            showPhase('read');
            updateReadPhase();
            saveLearningProgress();
        }

        // ==================== 测试相关功能 ====================
        // 测试状态
        let testState = {
            phase: 'dictation', // 'dictation' 或 'enQuiz'
            wordList: [],
            currentIndex: 0,
            dictationResults: [],
            enQuizResults: [],
            errorWords: []
        };

        // 获取已学习的单词列表（按学习时间排序）
        function getLearnedWords() {
            const words = wordDatabase[appState.currentLevel] || [];
            return words.filter(w => appState.learnedWords[w.word]);
        }

        // 获取最近学习的单词（按学习时间倒序，取最后count个，然后随机打乱）
        function getRecentLearnedWords(count) {
            const learned = getLearnedWords();
            if (learned.length === 0) return [];
            
            // 按学习时间排序（最新的在前）
            const sorted = [...learned].sort((a, b) => {
                const dateA = appState.learnedWords[a.word]?.date || '';
                const dateB = appState.learnedWords[b.word]?.date || '';
                return dateB.localeCompare(dateA);
            });
            
            // 取最近学习的count个单词，然后随机打乱
            const recent = sorted.slice(0, Math.min(count, sorted.length));
            return recent.sort(() => Math.random() - 0.5);
        }

        // 获取测试单词（根据设置选择范围）
        function getTestWords(count) {
            const testScope = appState.settings.testScope || 'lastSession';
            let words = [];
            
            if (testScope === 'lastSession') {
                // 上一次学习内容：获取最近学习的单词（按顺序）
                words = getRecentLearnedWords(count);
            } else {
                // 全部学习内容：从所有已学单词中随机选择
                const allLearned = getLearnedWords();
                const shuffled = [...allLearned].sort(() => Math.random() - 0.5);
                words = shuffled.slice(0, Math.min(count, shuffled.length));
            }
            
            if (words.length === 0) {
                alert('暂无已学习的单词，请先学习一些单词！');
                return [];
            }
            
            return words;
        }

        // 开始综合测试（先听写，再翻译）
        function startMixedTest() {
            const testCount = appState.settings.testCount || 10;
            const words = getTestWords(testCount);
            
            if (words.length === 0) return;
            
            testState = {
                phase: 'dictation',
                wordList: words,
                currentIndex: 0,
                dictationResults: [],
                enQuizResults: [],
                errorWords: []
            };
            
            showPhase('dictation');
            updateDictationPhase();
            
            // 自动播放第一个单词
            setTimeout(() => speakDictationWord(), 500);
        }

        // 更新听写测试界面
        function updateDictationPhase() {
            if (testState.currentIndex >= testState.wordList.length) {
                // 听写完成，进入英译中测试
                startEnQuizPhase();
                return;
            }
            
            const word = testState.wordList[testState.currentIndex];
            document.getElementById('dictationProgress').textContent = 
                (testState.currentIndex + 1) + '/' + testState.wordList.length;
            document.getElementById('dictationInput').value = '';
            document.getElementById('dictationInput').disabled = false;
            document.getElementById('dictationFeedback').textContent = '';
            document.getElementById('dictationFeedback').className = 'spell-feedback';
            document.getElementById('dictationCheckBtn').disabled = false;
            document.getElementById('dictationNextBtn').disabled = true;
        }

        // 播放听写单词发音
        function speakDictationWord() {
            if (testState.currentIndex >= testState.wordList.length) return;
            const word = testState.wordList[testState.currentIndex];
            speakWordDirect(word.word);
        }

        // 检查听写答案
        function checkDictation() {
            const input = document.getElementById('dictationInput');
            const value = input.value.trim().toLowerCase();
            
            if (!value) return;
            
            const word = testState.wordList[testState.currentIndex];
            const isCorrect = value === word.word.toLowerCase();
            
            testState.dictationResults.push({
                word: word.word,
                correct: isCorrect,
                userAnswer: value
            });
            
            if (!isCorrect && !testState.errorWords.find(e => e.word === word.word)) {
                testState.errorWords.push(word);
            }
            
            const feedback = document.getElementById('dictationFeedback');
            feedback.textContent = '已作答';
            feedback.className = 'spell-feedback';
            
            input.disabled = true;
            document.getElementById('dictationCheckBtn').disabled = true;
            document.getElementById('dictationNextBtn').disabled = false;
        }

        // 处理听写输入框的回车键
        function handleDictationKeypress(event) {
            if (event.key === 'Enter') {
                const dictationInput = document.getElementById('dictationInput');
                const dictationNextBtn = document.getElementById('dictationNextBtn');
                
                if (!dictationNextBtn.disabled) {
                    nextDictation();
                } else if (!dictationInput.disabled) {
                    checkDictation();
                }
            }
        }

        // 下一个听写单词
        function nextDictation() {
            testState.currentIndex++;
            updateDictationPhase();
        }

        // 开始英译中测试阶段
        function startEnQuizPhase() {
            testState.phase = 'enQuiz';
            testState.currentIndex = 0;
            showPhase('en-quiz');
            updateEnQuizPhase();
        }

        // 为测试生成选项（从整个词库中随机选择干扰项）
        function generateTestCnOptions(correctMeaning, count) {
            const words = wordDatabase[appState.currentLevel] || [];
            const allMeanings = [...new Set(words.map(w => w.meaning))];
            const options = [correctMeaning];
            
            // 打乱所有释义
            const shuffledMeanings = allMeanings.sort(() => Math.random() - 0.5);
            
            for (const meaning of shuffledMeanings) {
                if (options.length >= count) break;
                if (meaning !== correctMeaning && !options.includes(meaning)) {
                    options.push(meaning);
                }
            }
            
            // 如果选项不够，用默认选项填充
            const defaultOptions = ['选项A', '选项B', '选项C', '选项D'];
            while (options.length < count) {
                const defaultOpt = defaultOptions[options.length - 1] || '未知';
                if (!options.includes(defaultOpt)) {
                    options.push(defaultOpt);
                } else {
                    break;
                }
            }
            
            return options.sort(() => Math.random() - 0.5);
        }

        // 更新英译中测试界面
        function updateEnQuizPhase() {
            if (testState.currentIndex >= testState.wordList.length) {
                showTestResult();
                return;
            }
            
            const word = testState.wordList[testState.currentIndex];
            document.getElementById('enQuizProgress').textContent = 
                (testState.currentIndex + 1) + '/' + testState.wordList.length;
            document.getElementById('enQuizWord').textContent = word.word;
            document.getElementById('enQuizPhonetic').textContent = word.phonetic || '';
            document.getElementById('enQuizFeedback').textContent = '';
            document.getElementById('enQuizFeedback').className = 'quiz-feedback';
            
            // 从整个词库生成选项
            const options = generateTestCnOptions(word.meaning, 4);
            const optionsDiv = document.getElementById('enQuizOptions');
            optionsDiv.innerHTML = options.map(opt => 
                `<div class="quiz-option" onclick="checkEnQuiz(this, '${opt}', '${word.meaning}')">${opt}</div>`
            ).join('');
            
            // 自动播放发音
            setTimeout(() => speakEnQuizWord(), 300);
        }

        // 播放英译中测试单词发音
        function speakEnQuizWord() {
            if (testState.currentIndex >= testState.wordList.length) return;
            const word = testState.wordList[testState.currentIndex];
            speakWordDirect(word.word);
        }

        // 检查英译中答案
        function checkEnQuiz(element, selected, correct) {
            const options = document.querySelectorAll('#enQuizOptions .quiz-option');
            options.forEach(opt => opt.classList.add('disabled'));
            
            const isCorrect = selected === correct;
            element.classList.add('selected');
            
            const word = testState.wordList[testState.currentIndex];
            testState.enQuizResults.push({
                word: word.word,
                correct: isCorrect,
                userAnswer: selected
            });
            
            if (!isCorrect && !testState.errorWords.find(e => e.word === word.word)) {
                testState.errorWords.push(word);
            }
            
            const feedback = document.getElementById('enQuizFeedback');
            feedback.textContent = '已作答';
            feedback.className = 'quiz-feedback';
        }

        // 下一个英译中测试单词
        function nextEnQuiz() {
            testState.currentIndex++;
            updateEnQuizPhase();
        }

        // 显示测试结果
        function showTestResult() {
            const total = testState.wordList.length;
            
            // 计算听写正确率
            const dictationCorrect = testState.dictationResults.filter(r => r.correct).length;
            const dictationAcc = Math.round((dictationCorrect / total) * 100);
            
            // 计算英译中正确率
            const enQuizCorrect = testState.enQuizResults.filter(r => r.correct).length;
            const enQuizAcc = Math.round((enQuizCorrect / total) * 100);
            
            // 计算总分
            const score = Math.round((dictationAcc + enQuizAcc) / 2);
            
            document.getElementById('testScore').textContent = score;
            document.getElementById('dictationAccuracy').textContent = dictationAcc + '%';
            document.getElementById('quizAccuracy').textContent = enQuizAcc + '%';
            
            const message = document.getElementById('testMessage');
            if (score >= 90) {
                message.textContent = '🎉 太棒了！你已经掌握了这些单词！';
                message.style.background = '#d4edda';
                message.style.color = '#155724';
            } else if (score >= 70) {
                message.textContent = '👍 不错！继续努力！';
                message.style.background = '#d1ecf1';
                message.style.color = '#0c5460';
            } else {
                message.textContent = '💪 还需要多加练习！';
                message.style.background = '#fff3cd';
                message.style.color = '#856404';
            }
            
            // 显示听写测试详情
            const dictationSection = document.getElementById('dictationDetailSection');
            const dictationList = document.getElementById('dictationDetailList');
            dictationList.innerHTML = '';
            
            if (testState.dictationResults.length > 0) {
                dictationSection.style.display = 'block';
                
                testState.dictationResults.forEach(result => {
                    const li = document.createElement('li');
                    const bgColor = result.correct ? '#f0fff4' : '#fff5f5';
                    const borderColor = result.correct ? '#27ae60' : '#e74c3c';
                    li.style.cssText = `padding: 10px; margin-bottom: 8px; background: ${bgColor}; border-radius: 8px; border-left: 4px solid ${borderColor};`;
                    
                    let detailHtml = `<div style="font-weight: 600; color: ${borderColor}; font-size: 1.05em;">${result.word}</div>`;
                    
                    if (result.correct) {
                        detailHtml += `<div style="color: #27ae60; font-size: 0.85em; margin-top: 4px;">✓ 正确</div>`;
                    } else {
                        detailHtml += `<div style="color: #666; font-size: 0.85em; margin-top: 4px;">
                            你写: <span style="color: #e74c3c">${result.userAnswer}</span>
                        </div>`;
                    }
                    
                    li.innerHTML = detailHtml;
                    dictationList.appendChild(li);
                });
            } else {
                dictationSection.style.display = 'none';
            }
            
            // 显示英译中测试详情
            const enQuizSection = document.getElementById('enQuizDetailSection');
            const enQuizList = document.getElementById('enQuizDetailList');
            enQuizList.innerHTML = '';
            
            if (testState.enQuizResults.length > 0) {
                enQuizSection.style.display = 'block';
                
                testState.enQuizResults.forEach(result => {
                    const word = testState.wordList.find(w => w.word === result.word);
                    const li = document.createElement('li');
                    const bgColor = result.correct ? '#f0fff4' : '#fff5f5';
                    const borderColor = result.correct ? '#27ae60' : '#e74c3c';
                    li.style.cssText = `padding: 10px; margin-bottom: 8px; background: ${bgColor}; border-radius: 8px; border-left: 4px solid ${borderColor};`;
                    
                    let detailHtml = `<div style="font-weight: 600; color: ${borderColor}; font-size: 1.05em;">${result.word} <span style="color: #666; font-size: 0.85em;">${word ? word.meaning : ''}</span></div>`;
                    
                    if (result.correct) {
                        detailHtml += `<div style="color: #27ae60; font-size: 0.85em; margin-top: 4px;">✓ 正确</div>`;
                    } else {
                        detailHtml += `<div style="color: #666; font-size: 0.85em; margin-top: 4px;">
                            你选: <span style="color: #e74c3c">${result.userAnswer}</span>
                        </div>`;
                    }
                    
                    li.innerHTML = detailHtml;
                    enQuizList.appendChild(li);
                });
            } else {
                enQuizSection.style.display = 'none';
            }
            
            // 同步错误单词到错题本
            testState.errorWords.forEach(errWord => {
                const exists = appState.errorWords.find(e => e.word === errWord.word);
                if (!exists) {
                    appState.errorWords.push({
                        word: errWord.word,
                        phonetic: errWord.phonetic || '',
                        meaning: errWord.meaning || '',
                        date: new Date().toISOString(),
                        level: appState.currentLevel
                    });
                }
            });
            saveState();
            
            showPhase('test-result');
        }

        // 重试测试
        function retryTest() {
            startMixedTest();
        }

        // 复习发音
        function speakReviewWord() {
            const word = document.getElementById('reviewWord').textContent;
            speakWordDirect(word);
        }

        // 标记为已学会
        function markAsLearned() {
            const currentWords = wordDatabase[appState.currentLevel];
            const currentWord = currentWords[appState.currentWordIndex];
            
            // 记录已学会
            appState.learnedWords[currentWord.word] = {
                date: new Date().toISOString(),
                level: appState.currentLevel
            };
            
            appState.learnedToday++;
            
            // 移除错题记录（如果存在）
            appState.errorWords = appState.errorWords.filter(e => e.word !== currentWord.word);
            
            // 移动到下一个单词
            nextWord();
            saveState();
        }

        // 标记为未掌握
        function markAsDifficult() {
            const currentWords = wordDatabase[appState.currentLevel];
            const currentWord = currentWords[appState.currentWordIndex];
            
            // 添加到错题本
            const existingError = appState.errorWords.find(e => e.word === currentWord.word);
            if (!existingError) {
                appState.errorWords.push({
                    word: currentWord.word,
                    phonetic: currentWord.phonetic,
                    meaning: currentWord.meaning,
                    date: new Date().toISOString(),
                    level: appState.currentLevel
                });
            }
            
            // 移动到下一个单词
            nextWord();
            saveState();
        }

        // 显示复习提醒
        function showReviewModal() {
            document.getElementById('reviewModal').style.display = 'flex';
        }

        // 开始复习
        function startReview() {
            document.getElementById('reviewModal').style.display = 'none';
            switchTab('review');
            appState.lastReviewDate = new Date().toDateString();
            saveState();
        }

        // 跳过复习
        function skipReview() {
            document.getElementById('reviewModal').style.display = 'none';
            appState.lastReviewDate = new Date().toDateString();
            saveState();
        }

        // 复习功能
        function reviewCorrect() {
            appState.reviewedToday++;
            nextReviewWord();
            saveState();
        }

        function reviewWrong() {
            // 添加到错题本
            const currentWord = document.getElementById('reviewWord').textContent;
            const existingError = appState.errorWords.find(e => e.word === currentWord);
            if (!existingError) {
                appState.errorWords.push({
                    word: currentWord,
                    phonetic: document.getElementById('reviewPhonetic').textContent,
                    meaning: document.getElementById('reviewMeaning').textContent,
                    date: new Date().toISOString(),
                    level: 'review'
                });
            }
            
            nextReviewWord();
            saveState();
        }

        function nextReviewWord() {
            // 复习逻辑：获取已学单词
            const learnedWords = Object.keys(appState.learnedWords);
            if (learnedWords.length > 0) {
                const randomIndex = Math.floor(Math.random() * learnedWords.length);
                const word = learnedWords[randomIndex];
                
                // 查找单词详情
                for (const level in wordDatabase) {
                    const found = wordDatabase[level].find(w => w.word === word);
                    if (found) {
                        document.getElementById('reviewWord').textContent = found.word;
                        document.getElementById('reviewPhonetic').textContent = found.phonetic;
                        document.getElementById('reviewRoot').textContent = `词根: ${found.root}`;
                        document.getElementById('reviewMeaning').textContent = found.meaning;
                        document.getElementById('reviewExample').textContent = `例句: ${found.example}`;
                        break;
                    }
                }
            }
            
            // 更新复习进度
            const reviewTotal = parseInt(document.getElementById('reviewCount').value) || 20;
            const reviewed = appState.reviewedToday;
            document.getElementById('reviewProgressFill').style.width = `${Math.min(100, (reviewed / reviewTotal) * 100)}%`;
            document.getElementById('reviewedCount').textContent = reviewed;
            document.getElementById('reviewRemainingCount').textContent = Math.max(0, reviewTotal - reviewed);
        }

        // 更新错题列表
        function updateErrorList() {
            const errorList = document.getElementById('errorList');
            errorList.innerHTML = '';
            
            const filter = document.getElementById('errorFilter').value;
            const today = new Date().toDateString();
            
            let filteredErrors = appState.errorWords;
            
            if (filter === 'today') {
                filteredErrors = appState.errorWords.filter(e => 
                    new Date(e.date).toDateString() === today
                );
            } else if (filter === 'week') {
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                filteredErrors = appState.errorWords.filter(e => 
                    new Date(e.date) >= weekAgo
                );
            }
            
            filteredErrors.forEach(error => {
                const li = document.createElement('li');
                li.className = 'error-item';
                li.innerHTML = `
                    <div>
                        <div class="error-word">${error.word}</div>
                        <div class="error-meaning">${error.meaning}</div>
                        <div class="error-date">${new Date(error.date).toLocaleDateString()}</div>
                    </div>
                    <div class="error-actions">
                        <button class="btn btn-primary" onclick="speakErrorWord('${error.word}')">🔊</button>
                        <button class="btn btn-success" onclick="markErrorAsLearned('${error.word}')">✅</button>
                        <button class="btn btn-danger" onclick="removeError('${error.word}')">🗑️</button>
                    </div>
                `;
                errorList.appendChild(li);
            });
        }

        // 平台检测
        const _isAndroid = /Android/i.test(navigator.userAgent);
        const _isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
        const _hasSpeechSynthesis = 'speechSynthesis' in window;

        // 缓存的英文语音（移动端 voices 异步加载，缓存避免每次查找）
        let cachedEnglishVoice = null;

        // 获取英文语音
        function getEnglishVoice() {
            if (!_hasSpeechSynthesis) return null;
            if (cachedEnglishVoice) return cachedEnglishVoice;
            try {
                const voices = speechSynthesis.getVoices();
                if (voices && voices.length) {
                    cachedEnglishVoice = voices.find(v => v.lang === 'en-US')
                        || voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'))
                        || voices.find(v => v.lang && v.lang.toLowerCase().includes('en'))
                        || null;
                    console.log('[Speech] 已选择语音:', cachedEnglishVoice ? cachedEnglishVoice.name : 'null',
                        '| 语音总数:', voices.length, '| Android:', _isAndroid);
                }
            } catch (e) { console.warn('[Speech] getVoices 异常:', e); }
            return cachedEnglishVoice;
        }

        // 预热语音引擎
        function warmUpSpeech() {
            if (!_hasSpeechSynthesis) return;
            try {
                const voice = getEnglishVoice();
                const u = new SpeechSynthesisUtterance('OK');
                u.volume = 0.01;
                u.lang = 'en-US';
                if (voice) u.voice = voice;
                speechSynthesis.speak(u);
                console.log('[Speech] warmUp 完成, Android:', _isAndroid);
            } catch (e) { console.warn('[Speech] warmUp 异常:', e); }
        }

        // ========== 有道 TTS 兜底方案（speechSynthesis 不可用时） ==========
        // 通过 WebSocket 连接微软 Bing TTS 服务，免费、音质好、支持整句
        const _edgeTts = {
            VOICE: 'en-US-AriaNeural',       // 美式女声，音质稳定
            TOKEN: '6A5AA1D4EAFF4E9FB37E23D68491D6F4',
            WIN_EPOCH: 11644473600,
            S_TO_NS: 1e9,
            BASE: 'speech.platform.bing.com',
            audio: null,           // 复用 Audio 对象
            speaking: false,       // 是否正在播放
            queue: [],             // 排队的文本
            resolveSpeak: null,    // 当前 speak Promise 的 resolve
        };

        // UUID 生成（crypto.randomUUID 在非安全上下文下不可用）
        function _uuid() {
            return 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'.replace(/x/g, () =>
                ((Math.random() * 16) | 0).toString(16)
            );
        }

        // 纯 JS SHA-256（crypto.subtle 在 file:// 下不可用）
        function _sha256(msg) {
            const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
                0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
                0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
                0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
                0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
                0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
                0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
                0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
            const L = msg.length;
            const bitLen = L * 8;
            msg = new Uint8Array([...new TextEncoder().encode(msg), 0x80]);
            while (msg.length % 64 !== 56) msg = new Uint8Array([...msg, 0]);
            const lenArr = new DataView(new ArrayBuffer(8));
            lenArr.setBigUint64(0, BigInt(bitLen));
            msg = new Uint8Array([...msg, ...new Uint8Array(lenArr.buffer)]);
            let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
            for (let i = 0; i < msg.length; i += 64) {
                const W = new Array(64);
                for (let j = 0; j < 16; j++) W[j] = (msg[i+j*4]<<24)|(msg[i+j*4+1]<<16)|(msg[i+j*4+2]<<8)|msg[i+j*4+3];
                for (let j = 16; j < 64; j++) {
                    let s0 = ((W[j-15]>>>7)|(W[j-15]<<25))^((W[j-15]>>>18)|(W[j-15]<<14))^(W[j-15]>>>3);
                    let s1 = ((W[j-2]>>>17)|(W[j-2]<<15))^((W[j-2]>>>19)|(W[j-2]<<13))^(W[j-2]>>>10);
                    W[j] = (W[j-16]+s0+W[j-7]+s1)|0;
                }
                let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
                for (let j = 0; j < 64; j++) {
                    let S1 = ((e>>>6)|(e<<26))^((e>>>11)|(e<<21))^((e>>>25)|(e<<7));
                    let ch = (e&f)^(~e&g);
                    let t1 = (h+S1+ch+K[j]+W[j])|0;
                    let S0 = ((a>>>2)|(a<<30))^((a>>>13)|(a<<19))^((a>>>22)|(a<<10));
                    let maj = (a&b)^(a&c)^(b&c);
                    let t2 = (S0+maj)|0;
                    h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;
                }
                h0=(h0+a)|0;h1=(h1+b)|0;h2=(h2+c)|0;h3=(h3+d)|0;h4=(h4+e)|0;h5=(h5+f)|0;h6=(h6+g)|0;h7=(h7+h)|0;
            }
            return [h0,h1,h2,h3,h4,h5,h6,h7].map(v=>((v>>>24)&0xff).toString(16).padStart(2,'0')+((v>>>16)&0xff).toString(16).padStart(2,'0')+((v>>>8)&0xff).toString(16).padStart(2,'0')+(v&0xff).toString(16).padStart(2,'0')).join('').toUpperCase();
        }

        // 生成 Sec-MS-GEC 认证令牌
        async function _edgeTtsGec() {
            let ticks = Math.floor(Date.now() / 1000) + _edgeTts.WIN_EPOCH;
            ticks -= ticks % 300;
            ticks *= _edgeTts.S_TO_NS / 100;
            const str = `${ticks}${_edgeTts.TOKEN}`;
            // 优先用 Web Crypto API，file:// 下不可用则用纯 JS 实现
            if (typeof crypto !== 'undefined' && crypto.subtle) {
                const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
                return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
            }
            return _sha256(str);
        }

        // 有道 TTS：逐词播放，预加载实现连续播放效果
        // 有道 dictvoice 只支持单词，长句需要拆词后快速连续播放
        function speakWithTTS(text, onEnd) {
            const finishOnce = (() => {
                let done = false;
                return () => { if (!done) { done = true; if (onEnd) onEnd(); } };
            })();

            // 停止上一次
            if (_edgeTts.audio) {
                try { _edgeTts.audio.onended = null; _edgeTts.audio.onerror = null; _edgeTts.audio.pause(); } catch(e) {}
                _edgeTts.audio = null;
            }
            _edgeTts.speaking = false;

            if (!text || !text.trim()) { finishOnce(); return; }

            // 按单词拆分（保留连字符单词如 pencil-case）
            const words = text.split(/[\s,.;!?]+/).filter(w => w.trim());
            if (!words.length) { finishOnce(); return; }

            debugLog('[TTS] 播放 ' + words.length + ' 词: ' + text.substring(0, 40));

            const audio = new Audio();
            _edgeTts.audio = audio;
            _edgeTts.speaking = true;

            // 预加载缓存（提前加载下一个词的音频）
            const cache = new Map();
            const preload = (idx) => {
                if (idx >= words.length) return;
                const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(words[idx])}&type=2`;
                const a = new Audio();
                a.preload = 'auto';
                a.src = url;
                cache.set(idx, { audio: a, url: url });
            };

            let idx = 0;
            const playNext = () => {
                if (idx >= words.length) {
                    _edgeTts.speaking = false;
                    cache.clear();
                    finishOnce();
                    return;
                }
                const entry = cache.get(idx);
                cache.delete(idx);
                // 立即预加载后续 2 个词
                preload(idx + 1);
                preload(idx + 2);

                if (entry) {
                    // 使用预加载的音频
                    audio.src = entry.url;
                } else {
                    audio.src = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(words[idx])}&type=2`;
                }
                idx++;
                audio.play().catch(() => {
                    debugLog('[TTS] ❌ ' + words[idx - 1] + ' 失败');
                    playNext();
                });
            };

            audio.onended = () => {
                // 词间间隔 30ms，人耳几乎感知不到断句
                setTimeout(playNext, 30);
            };
            audio.onerror = () => {
                debugLog('[TTS] ❌ 加载失败');
                playNext();
            };

            // 开始播放并预加载前 3 个词
            preload(0);
            preload(1);
            preload(2);
            // 等第一个预加载完成再播放
            setTimeout(() => { if (_edgeTts.speaking) playNext(); }, 100);
        }

        // 统一发音封装（自动选择 speechSynthesis 或 有道 TTS 兜底）
        function speakUtterance(text, onEnd) {
            if (!text || !text.trim()) {
                if (onEnd) onEnd();
                return;
            }

            const finishOnce = (() => {
                let done = false;
                return () => { if (!done) { done = true; if (onEnd) onEnd(); } };
            })();

            // speechSynthesis 不可用 → 使用有道 TTS 兜底
            if (!_hasSpeechSynthesis) {
                console.log('[Speech] speechSynthesis 不可用，使用有道 TTS 兜底');
                debugLog('[Speech] ⚠️ speechSynthesis 不可用，切换有道 TTS');
                speakWithTTS(text, finishOnce);
                return;
            }

            if (_isAndroid) {
                try {
                    if (speechSynthesis.speaking || speechSynthesis.pending) {
                        speechSynthesis.pause();
                        speechSynthesis.cancel();
                    }
                } catch (e) {}

                const u = new SpeechSynthesisUtterance(text);
                u.lang = 'en-US';
                u.rate = appState.settings.speechRate || 0.7;
                const voice = getEnglishVoice();
                if (voice) u.voice = voice;
                u.onend = finishOnce;
                u.onerror = finishOnce;

                setTimeout(() => {
                    try { speechSynthesis.speak(u); } catch (e) { finishOnce(); }
                    setTimeout(finishOnce, Math.max(8000, text.length * 350));
                }, 60);
            } else {
                try { speechSynthesis.cancel(); } catch (e) {}

                const u = new SpeechSynthesisUtterance(text);
                u.lang = 'en-US';
                u.rate = appState.settings.speechRate || 0.7;
                u.onend = finishOnce;
                u.onerror = finishOnce;
                speechSynthesis.speak(u);
            }
        }

        // 通用发音函数
        function speakWordDirect(word) {
            speakUtterance(word);
        }

        // 高亮朗读：朗读时逐字母/逐词高亮
        function speakWithHighlight(element, text, mode, onComplete) {
            if (!_hasSpeechSynthesis || !element) {
                if (onComplete) onComplete();
                return;
            }

            // 保存原始内容
            const originalHTML = element.innerHTML;
            const originalText = text;

            // 准备文本：拆分成可高亮的单元
            let words;
            let wrappedHTML;

            if (mode === 'letter') {
                // 逐字母模式：将每个字母用span包裹
                words = originalText.split('').map((ch, i) => ({
                    text: ch,
                    index: i
                }));
                wrappedHTML = originalText.split('').map((ch, i) => {
                    if (/[a-zA-Z]/.test(ch)) {
                        return `<span class="highlight-letter" data-index="${i}">${ch}</span>`;
                    }
                    return ch;
                }).join('');
            } else {
                // 逐词模式：将每个单词用span包裹
                words = originalText.split(/(\s+)/).filter(Boolean).map((w, i) => ({
                    text: w,
                    index: i
                }));
                wrappedHTML = originalText.split(/(\s+)/).filter(Boolean).map((w, i) => {
                    if (/\S/.test(w)) {
                        return `<span class="highlight-word" data-index="${i}">${w}</span>`;
                    }
                    return w;
                }).join('');
            }

            // 设置高亮HTML
            element.innerHTML = wrappedHTML;

            // 准备朗读
            try { speechSynthesis.cancel(); } catch(e) {}

            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'en-US';
            u.rate = appState.settings.speechRate || 0.7;
            if (_isAndroid) {
                const voice = getEnglishVoice();
                if (voice) u.voice = voice;
            }

            let done = false;
            const finishOnce = () => {
                if (!done) {
                    done = true;
                    element.innerHTML = originalHTML;
                    if (onComplete) onComplete();
                }
            };

            u.onend = finishOnce;
            u.onerror = finishOnce;

            // 边界事件：高亮当前朗读的位置
            u.onboundary = (event) => {
                // 移除所有高亮
                element.querySelectorAll('.highlight-letter, .highlight-word').forEach(el => {
                    el.classList.remove('active');
                });

                // 根据边界类型找到对应的高亮元素
                let targetEl;
                if (mode === 'letter' && event.name === 'character') {
                    targetEl = element.querySelector(`.highlight-letter[data-index="${event.charIndex}"]`);
                } else if (mode === 'word' && event.name === 'word') {
                    // 找到对应的单词span
                    const allSpans = element.querySelectorAll('.highlight-word');
                    let charCount = 0;
                    for (const span of allSpans) {
                        charCount += span.textContent.length;
                        if (event.charIndex < charCount || event.charIndex === charCount) {
                            targetEl = span;
                            break;
                        }
                    }
                }

                if (targetEl) {
                    targetEl.classList.add('active');
                    // 滚动到可见区域
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            };

            setTimeout(() => {
                try { speechSynthesis.speak(u); } catch(e) { finishOnce(); }
            }, 60);

            // 超时保护
            setTimeout(finishOnce, Math.max(10000, text.length * 400));
        }

        // 跟读发音：逐字母拼读 → 单词（如 P... E... N... → PEN）
        function speakFollowAlong(word, onComplete) {
            const spokenWord = word.replace(/-/g, ' ');
            const wordEl = document.getElementById('currentWord');

            let finished = false;
            const finish = () => {
                if (!finished) {
                    finished = true;
                    if (wordEl) wordEl.textContent = word;
                    if (onComplete) onComplete();
                }
            };

            if (_hasSpeechSynthesis) {
                // 提取字母并构建高亮HTML
                const letters = word.split('').filter(ch => /[a-zA-Z]/.test(ch));
                const html = word.split('').map((ch, i) => {
                    if (/[a-zA-Z]/.test(ch)) {
                        return `<span class="spell-letter" data-index="${i}">${ch}</span>`;
                    }
                    return ch;
                }).join('');
                if (wordEl) wordEl.innerHTML = html;

                try { speechSynthesis.cancel(); } catch(e) {}

                const allSpans = wordEl.querySelectorAll('.spell-letter');
                const rate = appState.settings.speechRate || 0.7;

                // 分段播放：先拼写字母，停顿后再读完整单词
                const spellLetters = letters.join(', ');
                
                // 第一段：播放字母拼读
                const u1 = new SpeechSynthesisUtterance(spellLetters);
                u1.lang = 'en-US';
                u1.rate = rate;

                // 通过 boundary 事件实现逐字母高亮
                u1.onboundary = (e) => {
                    if (e.name === 'word' || e.name === 'character') {
                        const charIndex = e.charIndex;
                        const letterPos = Math.floor(charIndex / 3);
                        allSpans.forEach((span, i) => {
                            span.classList.remove('active', 'passed');
                            if (i < letterPos) span.classList.add('passed');
                            if (i === letterPos) span.classList.add('active');
                        });
                    }
                };

                u1.onend = () => {
                    // 所有字母高亮完成
                    allSpans.forEach(span => {
                        span.classList.remove('passed');
                        span.classList.add('active');
                    });
                    
                    // 停顿1秒后播放完整单词
                    setTimeout(() => {
                        if (finished) return;
                        
                        // 第二段：播放完整单词
                        const u2 = new SpeechSynthesisUtterance(spokenWord);
                        u2.lang = 'en-US';
                        u2.rate = rate;
                        
                        u2.onend = () => {
                            allSpans.forEach(span => span.classList.remove('active', 'passed'));
                            finish();
                        };
                        u2.onerror = () => {
                            allSpans.forEach(span => span.classList.remove('active', 'passed'));
                            finish();
                        };
                        
                        try { speechSynthesis.speak(u2); } catch(e) { finish(); }
                    }, 1000);
                };

                u1.onerror = () => {
                    allSpans.forEach(span => span.classList.remove('active', 'passed'));
                    finish();
                };

                try { speechSynthesis.speak(u1); } catch(e) { finish(); }
                // 超时保护
                setTimeout(() => { if (!finished) { try { speechSynthesis.cancel(); } catch(e){} finish(); } }, 15000);
            } else {
                // TTS 兜底：直接读单词
                speakWithTTS(spokenWord, finish);
                setTimeout(() => { if (!finished) finish(); }, 8000);
            }
        }

        // 朗读例句（按元素 id 读取并朗读其中的英文例句，带逐词高亮）
        function speakExampleText(id) {
            const el = document.getElementById(id);
            if (!el) return;
            const text = el.textContent.replace(/^例句[:：]\s*/, '').trim();
            if (!text) return;
            // 朗读例句期间锁定跟读按钮
            const speakBtn = document.getElementById('speakBtn');
            speakBtn.disabled = true;
            speakBtn.textContent = '🔊 朗读中...';
            el.style.pointerEvents = 'none';
            el.style.opacity = '0.7';
            
            // 使用高亮朗读
            speakWithHighlight(el, text, 'word', () => {
                speakBtn.disabled = false;
                speakBtn.textContent = '🔊 跟读';
                el.style.pointerEvents = '';
                el.style.opacity = '';
            });
        }

        // ============ 错词复习功能 ============

        // 朗读错词
        function speakErrorWord(word) {
            speakWordDirect(word);
        }

        // 更新错词列表显示
        function updateErrorList() {
            const errorList = document.getElementById('errorList');
            const statsEl = document.getElementById('errorStats');
            errorList.innerHTML = '';

            const filter = document.getElementById('errorFilter').value;
            const today = new Date().toDateString();
            let filteredErrors = appState.errorWords;

            if (filter === 'today') {
                filteredErrors = appState.errorWords.filter(e =>
                    new Date(e.date).toDateString() === today
                );
            } else if (filter === 'week') {
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                filteredErrors = appState.errorWords.filter(e =>
                    new Date(e.date) >= weekAgo
                );
            } else if (filter === 'unrestudied') {
                filteredErrors = appState.errorWords.filter(e => !e.reStudied);
            } else if (filter === 'restudied') {
                filteredErrors = appState.errorWords.filter(e => e.reStudied);
            }

            // 统计信息
            const total = appState.errorWords.length;
            const restudied = appState.errorWords.filter(e => e.reStudied).length;
            const unrestudied = total - restudied;
            statsEl.innerHTML = `<span class="stat-item">错词数 <b>${total}</b></span>` +
                `<span class="stat-item stat-restudied">已重学 <b>${restudied}</b></span>` +
                `<span class="stat-item stat-unrestudied">待重学 <b>${unrestudied}</b></span>` +
                (filteredErrors.length !== total ? `<span class="stat-item">筛选 <b>${filteredErrors.length}</b></span>` : '');

            if (filteredErrors.length === 0) {
                errorList.innerHTML = '<li class="error-empty">暂无错词</li>';
                return;
            }

            filteredErrors.forEach(error => {
                const li = document.createElement('li');
                li.className = 'error-item' + (error.reStudied ? ' error-item-restudied' : '');
                const restudiedBadge = error.reStudied
                    ? `<span class="restudied-badge">✅ 已重学 ${new Date(error.reStudied).toLocaleDateString()}</span>`
                    : '';
                li.innerHTML = `
                    <div class="error-info">
                        <div class="error-word">${error.word} ${restudiedBadge}</div>
                        <div class="error-meaning">${error.meaning}</div>
                        <div class="error-date">错词日期: ${new Date(error.date).toLocaleDateString()}</div>
                    </div>
                    <div class="error-actions">
                        <button class="btn btn-primary btn-sm" onclick="speakErrorWord('${error.word}')">🔊</button>
                    </div>
                `;
                errorList.appendChild(li);
            });
        }

        // 全部重学
        function startRestudyAll() {
            try {
                const unrestudied = appState.errorWords.filter(e => !e.reStudied);
                if (unrestudied.length === 0) {
                    alert('当前没有需要重学的错词！');
                    return;
                }
                startRestudy(unrestudied);
            } catch (err) {
                console.error('[重学] startRestudyAll 异常:', err);
                alert('重学功能出错: ' + err.message);
            }
        }

        // 显示部分重学弹窗
        function showRestudyModal() {
            try {
            const unrestudied = appState.errorWords.filter(e => !e.reStudied);
            if (unrestudied.length === 0) {
                alert('当前没有需要重学的错词！');
                return;
            }

            let modal = document.getElementById('restudyModal');
            if (!modal) {
                modal = document.createElement('div');
                modal.id = 'restudyModal';
                modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);display:flex;justify-content:center;align-items:center;z-index:9999;';
                document.body.appendChild(modal);
            }

            const presets = [5, 10, 15, 20].filter(n => n <= unrestudied.length);
            const presetBtns = presets.map(n =>
                `<button class="btn btn-primary" onclick="startRestudyPartial(${n})" style="width:100%;padding:10px;">重学 ${n} 个</button>`
            ).join('');

            modal.innerHTML = `
                <div style="background:#fff;border-radius:16px;padding:24px;width:320px;box-shadow:0 8px 30px rgba(0,0,0,0.2);">
                    <h3 style="margin-bottom:6px;font-size:1.1em;">🎯 部分重学</h3>
                    <p style="color:#888;font-size:0.85em;margin-bottom:16px;">共有 ${unrestudied.length} 个未重学错词，请选择重学数量：</p>
                    <div style="display:flex;flex-direction:column;gap:10px;">
                        ${presetBtns}
                        <div style="display:flex;gap:8px;align-items:center;">
                            <input type="number" id="restudyCustomCount" min="1" max="${unrestudied.length}" value="${Math.min(10, unrestudied.length)}"
                                style="flex:1;padding:8px 12px;border:1px solid #ddd;border-radius:8px;font-size:0.95em;">
                            <button class="btn btn-primary" onclick="startRestudyPartial(parseInt(document.getElementById('restudyCustomCount').value))">确定</button>
                        </div>
                    </div>
                    <button onclick="document.getElementById('restudyModal').style.display='none'"
                        style="margin-top:14px;width:100%;padding:8px;border:1px solid #ddd;border-radius:8px;background:#fff;cursor:pointer;font-size:0.9em;">取消</button>
                </div>`;
            modal.style.display = 'flex';
            } catch (err) {
                console.error('[重学] showRestudyModal 异常:', err);
                alert('重学功能出错: ' + err.message);
            }
        }

        // 部分重学
        function startRestudyPartial(count) {
            const unrestudied = appState.errorWords.filter(e => !e.reStudied);
            const selected = unrestudied.slice(0, count);
            if (selected.length === 0) {
                alert('没有可重学的错词！');
                return;
            }
            document.getElementById('restudyModal').style.display = 'none';
            startRestudy(selected);
        }

        // 启动重学流程（展示重学内容，等用户确认后开始）
        function startRestudy(wordErrors) {
            // 将错词对象转为学习用的单词对象，从词库中查找完整信息
            const words = [];
            wordErrors.forEach(err => {
                for (const level in wordDatabase) {
                    const found = wordDatabase[level].find(w => w.word === err.word);
                    if (found) { words.push(found); break; }
                }
                if (!words.find(w => w.word === err.word)) {
                    words.push({ word: err.word, phonetic: err.phonetic || '', meaning: err.meaning || '', root: '', example: '' });
                }
            });

            // 保存待重学的错词列表，用于完成后标记
            learningState.restudyWords = wordErrors.map(e => e.word);
            learningState.wordList = words;
            learningState.isReviewMode = true;

            // 切换到学习标签页，再展示重学内容预览
            switchTab('learn');
            showWordPreview('🔁 错词重学');
        }

        // 确认开始重学（进入学习流程）
        function confirmRestudyStart() {
            learningState.currentWordIndex = 0;
            learningState.readCounts = {};
            learningState.en2cnResults = [];
            learningState.cn2enResults = [];
            learningState.spellResults = [];
            learningState.errorWords = [];

            learningState.wordList.forEach(w => {
                learningState.readCounts[w.word] = 0;
            });

            learningState.currentPhase = 'read';
            showPhase('read');
            updateReadPhase();
            saveLearningProgress();
        }

        // 重学完成后，标记为已重学（而不是从错词列表删除）
        function markRestudyComplete() {
            const restudyWords = learningState.restudyWords || [];
            const now = new Date().toISOString();

            restudyWords.forEach(word => {
                const errEntry = appState.errorWords.find(e => e.word === word);
                if (errEntry) {
                    errEntry.reStudied = now;
                }
            });

            // 如果重学过程中仍有错误，更新错词记录的日期和重学标记
            learningState.errorWords.forEach(errWord => {
                const existing = appState.errorWords.find(e => e.word === errWord);
                if (existing) {
                    // 重学又错了，更新日期但保留重学标记
                    existing.date = now;
                    existing.reStudied = null;
                } else {
                    // 新增的错词
                    const wordObj = learningState.wordList.find(w => w.word === errWord);
                    appState.errorWords.push({
                        word: errWord,
                        phonetic: wordObj ? wordObj.phonetic : '',
                        meaning: wordObj ? wordObj.meaning : '',
                        date: now,
                        reStudied: null
                    });
                }
            });

            learningState.restudyWords = [];
            saveState();
        }

        // 导出错词（参考导出词库的 HTML 表格格式）
        function exportErrors() {
            const errors = appState.errorWords;
            if (errors.length === 0) {
                alert('当前没有错词可导出！');
                return;
            }

            const today = new Date().toLocaleDateString();
            const ROWS_PER_PAGE = 30;
            const totalPages = Math.ceil(errors.length / ROWS_PER_PAGE);

            function buildPageRows(pageIndex) {
                const start = pageIndex * ROWS_PER_PAGE;
                const end = Math.min(start + ROWS_PER_PAGE, errors.length);
                let rows = '';
                for (let i = start; i < end; i++) {
                    const e = errors[i];
                    const status = e.reStudied ? '✅ 已重学' : '❌ 待重学';
                    rows += `<tr>
                        <td>${i + 1}</td>
                        <td class="word">${e.word}</td>
                        <td class="phonetic">${e.phonetic || '-'}</td>
                        <td>${e.meaning || '-'}</td>
                        <td>${new Date(e.date).toLocaleDateString()}</td>
                        <td>${status}</td>
                    </tr>\n`;
                }
                return rows;
            }

            let pagesHtml = '';
            for (let p = 0; p < totalPages; p++) {
                const isLast = p === totalPages - 1;
                const pageBreak = isLast ? '' : 'page-break-after:always;';
                const pageStart = p * ROWS_PER_PAGE + 1;
                const pageEnd = Math.min((p + 1) * ROWS_PER_PAGE, errors.length);
                pagesHtml += `
                <div class="page" style="${pageBreak}">
                    <div class="page-header">
                        <span class="title">📕 错词复习表</span>
                        <span class="page-info">第 ${p + 1}/${totalPages} 页（${pageStart}-${pageEnd} / ${errors.length}）</span>
                    </div>
                    <table>
                        <thead>
                            <tr><th style="width:5%">#</th><th style="width:12%">单词</th><th style="width:12%">音标</th><th style="width:25%">意思</th><th style="width:13%">日期</th><th style="width:13%">状态</th></tr>
                        </thead>
                        <tbody>
                            ${buildPageRows(p)}
                        </tbody>
                    </table>
                    <div class="page-footer">单词通 - Miller Hua | 错词复习表 | ${today} | 第 ${p + 1} 页</div>
                </div>`;
            }

            const printContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>错词复习表 - 单词通</title>
    <style>
        @page { size: A4; margin: 15mm 12mm 15mm 12mm; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'PingFang SC', 'Microsoft YaHei', 'Segoe UI', sans-serif; font-size: 11pt; color: #333; }
        .page { width: 100%; padding-top: 5mm; }
        .page-header {
            display: flex; justify-content: space-between; align-items: baseline;
            border-bottom: 2px solid #333; padding-bottom: 4px; margin-bottom: 6px;
        }
        .page-header .title { font-size: 14pt; font-weight: 700; }
        .page-header .page-info { font-size: 9pt; color: #666; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #666; padding: 4px 6px; text-align: left; vertical-align: top; }
        th { background: #e5e7eb; font-weight: 600; font-size: 10pt; }
        td { font-size: 10pt; line-height: 1.4; }
        td.word { font-weight: 600; }
        td.phonetic { color: #555; font-size: 9.5pt; }
        tr:nth-child(even) { background: #f9fafb; }
        .page-footer {
            text-align: center; font-size: 8pt; color: #999;
            margin-top: 6px; border-top: 1px solid #ddd; padding-top: 3px;
        }
        @media print { body { margin: 0; } .page { page-break-inside: avoid; } }
    </style>
</head>
<body>
${pagesHtml}
</body>
</html>`;

            const blob = new Blob([printContent], { type: 'text/html;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '错词复习表.html';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        // 清空错词（二次确认）
        function clearErrors() {
            if (!appState.errorWords || appState.errorWords.length === 0) {
                alert('当前没有错词可清空！');
                return;
            }
            if (confirm('确定要清空所有错词吗？此操作不可恢复！')) {
                if (confirm('再次确认：真的要清空全部 ' + appState.errorWords.length + ' 个错词吗？')) {
                    appState.errorWords = [];
                    updateErrorList();
                    saveState();
                }
            }
        }

        // 数据管理功能
        function exportData() {
            const data = {
                appState: appState,
                exportDate: new Date().toISOString()
            };
            
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = '学习数据_' + new Date().toLocaleDateString() + '.json';
            a.click();
            URL.revokeObjectURL(url);
        }

        // 导出词汇表（用于打印）
        function exportVocab() {
            const levelNames = { primary: '小学', junior: '初中', senior: '高中', college: '大学' };
            
            // 弹出等级选择弹窗
            let modal = document.getElementById('exportVocabModal');
            if (!modal) {
                modal = document.createElement('div');
                modal.id = 'exportVocabModal';
                modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);display:flex;justify-content:center;align-items:center;z-index:9999;';
                modal.innerHTML = `
                    <div style="background:#fff;border-radius:16px;padding:24px;width:320px;box-shadow:0 8px 30px rgba(0,0,0,0.2);">
                        <h3 style="margin-bottom:6px;font-size:1.1em;">选择词库等级</h3>
                        <p style="color:#888;font-size:0.85em;margin-bottom:16px;">请选择要导出的词汇表：</p>
                        <div style="display:flex;flex-direction:column;gap:10px;" id="vocabLevelList"></div>
                        <button onclick="document.getElementById('exportVocabModal').style.display='none'" 
                            style="margin-top:14px;width:100%;padding:8px;border:1px solid #ddd;border-radius:8px;background:#fff;cursor:pointer;font-size:0.9em;">取消</button>
                    </div>`;
                document.body.appendChild(modal);
            }

            // 填充等级按钮
            const listEl = document.getElementById('vocabLevelList');
            listEl.innerHTML = levelOrder.map(level => {
                const name = levelNames[level] || level;
                const count = baseWordData[level] ? baseWordData[level].length : 0;
                return `<button onclick="doExportVocab('${level}')" 
                    style="padding:10px 14px;border:1px solid #e0e0e0;border-radius:10px;background:#f9fafb;cursor:pointer;text-align:left;font-size:0.95em;display:flex;justify-content:space-between;align-items:center;"
                    onmouseover="this.style.background='#eef2ff';this.style.borderColor='#6366f1'" 
                    onmouseout="this.style.background='#f9fafb';this.style.borderColor='#e0e0e0'">
                    <span>${name}</span><span style="color:#888;font-size:0.85em;">${count} 个单词</span>
                </button>`;
            }).join('');
            modal.style.display = 'flex';
        }

        function doExportVocab(level) {
            document.getElementById('exportVocabModal').style.display = 'none';
            const levelNames = { primary: '小学', junior: '初中', senior: '高中', college: '大学' };
            const levelName = levelNames[level] || level;
            const words = baseWordData[level] || [];
            if (words.length === 0) {
                alert('该词库暂无单词！');
                return;
            }

            // A4 每页约可放 30 行，按页分组
            const ROWS_PER_PAGE = 30;
            const totalPages = Math.ceil(words.length / ROWS_PER_PAGE);

            // 按页生成表格行
            function buildPageRows(pageIndex) {
                const start = pageIndex * ROWS_PER_PAGE;
                const end = Math.min(start + ROWS_PER_PAGE, words.length);
                let rows = '';
                for (let i = start; i < end; i++) {
                    const w = words[i];
                    rows += `<tr>
                        <td>${i + 1}</td>
                        <td class="word">${w.word}</td>
                        <td class="phonetic">${w.phonetic || '-'}</td>
                        <td>${w.meaning || '-'}</td>
                        <td>${w.root || '-'}</td>
                        <td>${w.example || '-'}</td>
                    </tr>\n`;
                }
                return rows;
            }

            // 按页生成 HTML 块
            let pagesHtml = '';
            for (let p = 0; p < totalPages; p++) {
                const isLast = p === totalPages - 1;
                const pageBreak = isLast ? '' : 'page-break-after:always;';
                const pageStart = p * ROWS_PER_PAGE + 1;
                const pageEnd = Math.min((p + 1) * ROWS_PER_PAGE, words.length);
                pagesHtml += `
                <div class="page" style="${pageBreak}">
                    <div class="page-header">
                        <span class="title">📋 ${levelName}词汇表</span>
                        <span class="page-info">第 ${p + 1}/${totalPages} 页（${pageStart}-${pageEnd} / ${words.length}）</span>
                    </div>
                    <table>
                        <thead>
                            <tr><th style="width:5%">#</th><th style="width:12%">单词</th><th style="width:13%">音标</th><th style="width:18%">意思</th><th style="width:22%">词根</th><th style="width:30%">例句</th></tr>
                        </thead>
                        <tbody>
                            ${buildPageRows(p)}
                        </tbody>
                    </table>
                    <div class="page-footer">单词通 - Miller Hua | ${levelName}词汇表 | 第 ${p + 1} 页</div>
                </div>`;
            }

            // 生成完整 HTML 文件
            const printContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>${levelName}词汇表 - 单词通</title>
    <style>
        @page { size: A4; margin: 15mm 12mm 15mm 12mm; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'PingFang SC', 'Microsoft YaHei', 'Segoe UI', sans-serif; font-size: 11pt; color: #333; }
        .page {
            width: 100%;
            padding-top: 5mm;
        }
        .page-header {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            border-bottom: 2px solid #333;
            padding-bottom: 4px;
            margin-bottom: 6px;
        }
        .page-header .title { font-size: 14pt; font-weight: 700; }
        .page-header .page-info { font-size: 9pt; color: #666; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #666; padding: 4px 6px; text-align: left; vertical-align: top; }
        th { background: #e5e7eb; font-weight: 600; font-size: 10pt; }
        td { font-size: 10pt; line-height: 1.4; }
        td.word { font-weight: 600; }
        td.phonetic { color: #555; font-size: 9.5pt; }
        tr:nth-child(even) { background: #f9fafb; }
        .page-footer {
            text-align: center;
            font-size: 8pt;
            color: #999;
            margin-top: 6px;
            border-top: 1px solid #ddd;
            padding-top: 3px;
        }
        @media print {
            body { margin: 0; }
            .page { page-break-inside: avoid; }
        }
    </style>
</head>
<body>
${pagesHtml}
</body>
</html>`;

            // 直接下载 HTML 文件
            const blob = new Blob([printContent], { type: 'text/html;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${levelName}词汇表.html`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        function importData() {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.json';
            input.onchange = function(e) {
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onload = function(event) {
                    try {
                        const data = JSON.parse(event.target.result);
                        if (data.appState) {
                            appState = { ...appState, ...data.appState };
                            saveState();
                            initLearning();
                            alert('数据导入成功！');
                        }
                    } catch (error) {
                        alert('导入失败：文件格式错误');
                    }
                };
                reader.readAsText(file);
            };
            input.click();
        }

        function resetData() {
            if (confirm('确定要重置所有数据吗？这将清除所有学习记录！')) {
                localStorage.removeItem('wordLearningApp');
                location.reload();
            }
        }

        // 页面加载完成后初始化
        document.addEventListener('DOMContentLoaded', init);

        // ========================================================================
        //                          📚 词库数据（底部方便增删修改）
        // ========================================================================
        // 
        // 【如何添加新单词】
        // 在对应等级的数组中添加新对象，格式如下：
        // { word: "英文", phonetic: "/音标/", root: "词根解释", meaning: "中文释义", example: "例句" }
        //
        // 示例：在小学词库中添加单词
        // { word: "pen", phonetic: "/pen/", root: "pen (笔)", meaning: "钢笔", example: "I have a pen." }
        //
        // 【如何添加新等级】
        // 1. 在 levelOrder 数组中添加新等级名称
        // 2. 在 baseWordData 中添加对应等级的单词数组
        // 3. 在设置页面的下拉选项中添加新等级
        //
        // 【单词字段说明】
        // - word: 英文单词（必填，小写）
        // - phonetic: 音标（必填）
        // - root: 词根/词缀解释（选填，可帮助记忆）
        // - meaning: 中文释义（必填）
        // - example: 英文例句（选填）
        //
        // ========================================================================

        // 词库等级顺序（如需添加新等级，请在此数组末尾添加）
        const levelOrder = ['primary', 'junior', 'senior', 'college'];

// 基础词库数据 - 每个等级独有的单词
// 词库数据从外部文件加载：words/primary.js, words/junior.js, words/senior.js, words/college.js
        // baseWordData 已在外部文件中定义
        if (typeof baseWordData === 'undefined') {
            var baseWordData = {};
        }
        // 合并外部词库数据
        if (typeof primaryWords !== 'undefined') baseWordData.primary = primaryWords;
        if (typeof juniorWords !== 'undefined') baseWordData.junior = juniorWords;
        if (typeof seniorWords !== 'undefined') baseWordData.senior = seniorWords;
        if (typeof collegeWords !== 'undefined') baseWordData.college = collegeWords;

        // ==================== 词库处理函数 ====================

        // 获取包含低级别的完整词库
        function getWordDatabase(level) {
            const levelIndex = levelOrder.indexOf(level);
            let words = [];
            for (let i = 0; i <= levelIndex; i++) {
                const currentLevel = levelOrder[i];
                const levelWords = baseWordData[currentLevel].map(w => ({ ...w, level: currentLevel }));
                words = words.concat(levelWords);
            }
            return words;
        }

        // 生成完整词库
        const wordDatabase = {};
        levelOrder.forEach(level => {
            wordDatabase[level] = getWordDatabase(level);
        });

        // ==================== 词库浏览功能 ====================
        function loadWordBank() {
            const level = document.getElementById('wordbankLevel').value;
            const words = wordDatabase[level] || [];
            const grid = document.getElementById('wordbankGrid');
            const stats = document.getElementById('wordbankStats');

            if (!words.length) {
                grid.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">暂无单词</p>';
                stats.innerHTML = '';
                return;
            }

            // 统计已学习的单词数量
            const learnedCount = words.filter(w => appState.learnedWords[w.word]).length;

            stats.innerHTML = `
                <div style="display: flex; justify-content: center; gap: 40px; flex-wrap: wrap;">
                    <div>📚 总计: <strong>${words.length}</strong> 个单词</div>
                    <div>✅ 已学: <strong>${learnedCount}</strong> 个</div>
                    <div>📝 待学: <strong>${words.length - learnedCount}</strong> 个</div>
                </div>
            `;

            grid.innerHTML = words.map(w => {
                const isLearned = appState.learnedWords[w.word];
                const statusClass = isLearned ? 'learned' : '';
                const statusIcon = isLearned ? '✅' : '📝';
                return `
                    <div class="wordbank-item ${statusClass}" onclick="speakWordDirect('${w.word.replace(/'/g, "\\'")}')">
                        <div class="wordbank-word">${w.word} ${statusIcon}</div>
                        <div class="wordbank-phonetic">${w.phonetic || ''}</div>
                        <div class="wordbank-meaning">${w.meaning}</div>
                    </div>
                `;
            }).join('');
        }

        // 搜索单词
        function searchWordBank() {
            const query = document.getElementById('wordbankSearch').value.trim().toLowerCase();
            const level = document.getElementById('wordbankLevel').value;
            const words = wordDatabase[level] || [];
            const grid = document.getElementById('wordbankGrid');

            if (!query) {
                loadWordBank();
                return;
            }

            const filtered = words.filter(w =>
                w.word.toLowerCase().includes(query) ||
                (w.meaning && w.meaning.includes(query))
            );

            grid.innerHTML = filtered.map(w => {
                const isLearned = appState.learnedWords[w.word];
                const statusClass = isLearned ? 'learned' : '';
                const statusIcon = isLearned ? '✅' : '📝';
                return `
                    <div class="wordbank-item ${statusClass}" onclick="speakWordDirect('${w.word.replace(/'/g, "\\'")}')">
                        <div class="wordbank-word">${w.word} ${statusIcon}</div>
                        <div class="wordbank-phonetic">${w.phonetic || ''}</div>
                        <div class="wordbank-meaning">${w.meaning}</div>
                    </div>
                `;
            }).join('');

            document.getElementById('wordbankStats').innerHTML = `
                <div>🔍 搜索 "${query}" 找到 <strong>${filtered.length}</strong> 个结果</div>
            `;
        }

        // ==================== 字典功能 ====================
        const levelNames = { primary: '小学', junior: '初中', senior: '高中', college: '大学' };

        // 在所有词库中搜索单词（完全匹配优先，按单词去重）
        function searchAllDatabases(query) {
            const exactResults = [];
            const fuzzyResults = [];
            const q = query.toLowerCase().trim();
            if (!q) return [];

            const levelOrder = ['college', 'senior', 'junior', 'primary'];
            const seenWords = {};

            // 第一轮：精确匹配（所有词库）
            for (const level of levelOrder) {
                const words = wordDatabase[level] || [];
                for (const w of words) {
                    if (w.word.toLowerCase() === q && !seenWords[w.word.toLowerCase()]) {
                        seenWords[w.word.toLowerCase()] = true;
                        exactResults.push({ ...w, level, exact: true });
                    }
                }
            }

            // 第二轮：前缀匹配（完全匹配之后）
            for (const level of levelOrder) {
                const words = wordDatabase[level] || [];
                for (const w of words) {
                    const wl = w.word.toLowerCase();
                    if (wl.startsWith(q) && wl !== q && !seenWords[wl]) {
                        seenWords[wl] = true;
                        fuzzyResults.push({ ...w, level, exact: false });
                    }
                }
            }

            // 第三轮：包含匹配（前缀匹配之后）
            for (const level of levelOrder) {
                const words = wordDatabase[level] || [];
                for (const w of words) {
                    const wl = w.word.toLowerCase();
                    if (wl.includes(q) && !wl.startsWith(q) && wl !== q && !seenWords[wl]) {
                        seenWords[wl] = true;
                        fuzzyResults.push({ ...w, level, exact: false });
                    }
                }
            }

            return [...exactResults, ...fuzzyResults];
        }

        // 获取联想词（完全匹配优先，然后前缀匹配）
        function getAutoComplete(query) {
            const q = query.toLowerCase().trim();
            if (!q || q.length < 1) return [];

            const exactMatches = [];
            const prefixMatches = [];
            const seen = {};

            for (const level of ['primary', 'junior', 'senior', 'college']) {
                const words = wordDatabase[level] || [];
                for (const w of words) {
                    const wl = w.word.toLowerCase();
                    if (seen[wl]) continue;

                    if (wl === q) {
                        seen[wl] = true;
                        exactMatches.push({ word: w.word, meaning: w.meaning, level });
                    } else if (wl.startsWith(q)) {
                        seen[wl] = true;
                        prefixMatches.push({ word: w.word, meaning: w.meaning, level });
                    }
                }
            }

            return [...exactMatches, ...prefixMatches].slice(0, 16);
        }

        // 字典搜索预览（带联想）
        function showDictPreview() {
            const input = document.getElementById('dictInput');
            const preview = document.getElementById('dictPreview');
            const dictMode = document.getElementById('dictMode').value;
            const query = input.value.trim();

            if (!query) {
                preview.style.display = 'none';
                return;
            }

            // 获取联想词
            const suggestions = dictMode === 'cn2en' ? getChineseAutoComplete(query) : getAutoComplete(query.toLowerCase());

            if (suggestions.length === 0) {
                preview.innerHTML = '<div class="dict-preview-item" style="color:#999;">未找到匹配单词</div>';
            } else {
                preview.innerHTML = suggestions.map(s => `
                    <div class="dict-preview-item" onmousedown="selectDictWord('${s.word.replace(/'/g, "\\'")}')">
                        <span class="dict-preview-word">${dictMode === 'cn2en' ? s.word : highlightMatch(s.word, query)}</span>
                        <span class="dict-preview-meaning">${dictMode === 'cn2en' ? highlightChineseMatch(s.meaning, query) : s.meaning}</span>
                        <span class="dict-preview-level">${levelNames[s.level] || s.level}</span>
                    </div>
                `).join('');
            }
            preview.style.display = 'block';
        }

        // 高亮匹配部分
        function highlightMatch(word, query) {
            const idx = word.toLowerCase().indexOf(query.toLowerCase());
            if (idx === -1) return word;
            return word.substring(0, idx) + '<strong style="color:#4facfe;">' + word.substring(idx, idx + query.length) + '</strong>' + word.substring(idx + query.length);
        }

        function hideDictPreview() {
            document.getElementById('dictPreview').style.display = 'none';
        }

        // 点击联想框外部时关闭联想框（替代 onblur，避免点联想项时提前消失）
        document.addEventListener('click', (e) => {
            const wrapper = document.querySelector('.dict-input-wrapper');
            if (wrapper && !wrapper.contains(e.target)) {
                hideDictPreview();
            }
        });

        function selectDictWord(word) {
            document.getElementById('dictInput').value = word;
            hideDictPreview();
            lookupWord();
        }

        // 查询单词详情
        function lookupWord() {
            const input = document.getElementById('dictInput');
            const result = document.getElementById('dictResult');
            const dictMode = document.getElementById('dictMode').value;
            const query = input.value.trim().toLowerCase();

            if (!query) {
                renderDictHistory(result);
                return;
            }

            const results = dictMode === 'cn2en' ? searchAllDatabasesByChinese(query) : searchAllDatabases(query);

            if (results.length === 0) {
                // 尝试模糊搜索显示建议
                const suggestions = getAutoComplete(query).slice(0, 6);
                let suggestionHtml = '';
                if (suggestions.length > 0) {
                    suggestionHtml = `
                        <div style="margin-top:20px;">
                            <div style="color:#666;margin-bottom:10px;">你是不是想找：</div>
                            <div style="display:flex;flex-wrap:wrap;gap:8px;">
                                ${suggestions.map(s => `
                                    <button class="btn" onclick="selectDictWord('${s.word.replace(/'/g, "\\'")}')"
                                        style="background:#f0f7ff;border:1px solid #4facfe;color:#4facfe;padding:6px 16px;border-radius:20px;cursor:pointer;">
                                        ${s.word}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                }
                result.innerHTML = `
                    <div class="dict-placeholder">
                        <div style="font-size:2em;margin-bottom:10px;">😢</div>
                        <div>未找到 "<strong>${query}</strong>"</div>
                        <div style="font-size:0.9em;color:#999;margin-top:5px;">请检查拼写或尝试其他单词</div>
                        ${suggestionHtml}
                    </div>
                ` + getDictHistoryHtml();
                return;
            }

            // 保存到搜索历史（去重，最多20条）
            const entry = { word: results[0].word, time: Date.now() };
            appState.dictHistory = appState.dictHistory.filter(h => h.word.toLowerCase() !== query);
            appState.dictHistory.unshift(entry);
            if (appState.dictHistory.length > 20) appState.dictHistory = appState.dictHistory.slice(0, 20);
            saveState();

            result.innerHTML = results.map(w => `
                <div class="dict-word-card">
                    <div class="dict-word-header">
                        <span class="dict-word-title" onclick="speakWordDirect('${w.word.replace(/'/g, "\\'")}')" style="cursor:pointer;">${w.word}</span>
                        <span class="dict-speak-icon" onclick="speakWordDirect('${w.word.replace(/'/g, "\\'")}')">🔊</span>
                        <span class="dict-word-level">${levelNames[w.level] || w.level}</span>
                    </div>
                    <div class="dict-word-info">
                        <span class="dict-word-phonetic">${w.phonetic || ''}</span>
                        <span class="dict-word-meaning">${w.meaning}</span>
                    </div>
                    ${w.root ? '<div class="dict-word-root">词根: ' + w.root + '</div>' : ''}
                    ${w.example ? '<div class="dict-word-example" style="cursor:pointer;" onclick="speakWordDirect(\'' + w.example.replace(/'/g, "\\'").replace(/\./g, '') + '\')">例句: ' + w.example + ' 🔊</div>' : ''}
                </div>
            `).join('') + getDictHistoryHtml();
        }

        // 获取搜索历史HTML（用于拼接在结果下方）
        function getDictHistoryHtml() {
            const history = appState.dictHistory || [];
            if (history.length === 0) return '';
            return `
                <div style="padding:15px 0 0 0;border-top:1px solid #eee;margin-top:15px;">
                    <div style="font-weight:600;color:#666;margin-bottom:10px;">📜 搜索历史</div>
                    <div style="display:flex;flex-direction:column;gap:6px;">
                        ${history.map(h => `
                            <div onclick="selectDictWord('${h.word.replace(/'/g, "\\'")}')"
                                style="padding:10px 14px;background:#f8f9ff;border:1px solid #e0e6ff;border-radius:8px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;"
                                onmouseover="this.style.background='#e3f2fd'" onmouseout="this.style.background='#f8f9ff'">
                                <span style="font-weight:500;color:#333;">${h.word}</span>
                                <span style="font-size:0.8em;color:#999;">${new Date(h.time).toLocaleDateString()}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // 渲染搜索历史（竖排列表）
        function renderDictHistory(container) {
            const history = appState.dictHistory || [];
            if (history.length === 0) {
                container.innerHTML = '<div class="dict-placeholder">输入单词开始查询，支持在本地词库中搜索</div>';
                return;
            }
            container.innerHTML = `
                <div style="padding:15px 20px;">
                    <div style="font-weight:600;color:#666;margin-bottom:10px;">📜 搜索历史</div>
                    <div style="display:flex;flex-direction:column;gap:6px;">
                        ${history.map(h => `
                            <div onclick="selectDictWord('${h.word.replace(/'/g, "\\'")}')"
                                style="padding:10px 14px;background:#f8f9ff;border:1px solid #e0e6ff;border-radius:8px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;"
                                onmouseover="this.style.background='#e3f2fd'" onmouseout="this.style.background='#f8f9ff'">
                                <span style="font-weight:500;color:#333;">${h.word}</span>
                                <span style="font-size:0.8em;color:#999;">${new Date(h.time).toLocaleDateString()}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // 清空搜索历史
        function clearDictHistory() {
            if (confirm('确定清空搜索历史？')) {
                appState.dictHistory = [];
                saveState();
                renderDictHistory(document.getElementById('dictResult'));
            }
        }

        // ==================== 中文查英文功能 ====================
        
        // 切换搜索模式
        function switchDictMode(mode) {
            const dictInput = document.getElementById('dictInput');
            if (mode === 'en2cn') {
                dictInput.placeholder = '输入英文单词搜索...';
            } else {
                dictInput.placeholder = '输入中文释义搜索...';
            }
            // 清空搜索结果
            document.getElementById('dictResult').innerHTML = '<div class="dict-placeholder">输入单词开始搜索</div>';
            document.getElementById('dictPreview').style.display = 'none';
        }

        // 高亮中文匹配部分
        function highlightChineseMatch(meaning, query) {
            const idx = meaning.toLowerCase().indexOf(query.toLowerCase());
            if (idx === -1) return meaning;
            return meaning.substring(0, idx) + '<strong style="color:var(--primary);">' + meaning.substring(idx, idx + query.length) + '</strong>' + meaning.substring(idx + query.length);
        }

        // 中文搜索自动联想
        function getChineseAutoComplete(query) {
            if (!query) return [];
            const q = query.toLowerCase().trim();
            const results = [];
            const seenWords = new Set();
            
            // 遍历所有词库
            for (const level in wordDatabase) {
                const words = wordDatabase[level] || [];
                for (const w of words) {
                    if (seenWords.has(w.word.toLowerCase())) continue;
                    
                    // 搜索中文释义
                    if (w.meaning && w.meaning.toLowerCase().includes(q)) {
                        seenWords.add(w.word.toLowerCase());
                        results.push({ ...w, level, matchType: 'meaning' });
                    }
                    
                    // 搜索词根（中文部分）
                    if (w.root && w.root.toLowerCase().includes(q)) {
                        seenWords.add(w.word.toLowerCase());
                        results.push({ ...w, level, matchType: 'root' });
                    }
                }
            }
            
            // 按匹配度排序：精确匹配 > 前缀匹配 > 包含匹配
            return results.sort((a, b) => {
                const aMeaning = a.meaning.toLowerCase();
                const bMeaning = b.meaning.toLowerCase();
                const aExact = aMeaning === q;
                const bExact = bMeaning === q;
                if (aExact && !bExact) return -1;
                if (!aExact && bExact) return 1;
                
                const aStartsWith = aMeaning.startsWith(q);
                const bStartsWith = bMeaning.startsWith(q);
                if (aStartsWith && !bStartsWith) return -1;
                if (!aStartsWith && bStartsWith) return 1;
                
                return 0;
            }).slice(0, 16);
        }

        // 在所有词库中按中文搜索（完全匹配优先，按单词去重）
        function searchAllDatabasesByChinese(query) {
            const exactResults = [];
            const containsResults = [];
            const q = query.toLowerCase().trim();
            if (!q) return [];
            
            const levelOrder = ['college', 'senior', 'junior', 'primary'];
            const seenWords = {};
            
            // 第一轮：精确匹配中文释义
            for (const level of levelOrder) {
                const words = wordDatabase[level] || [];
                for (const w of words) {
                    if (w.meaning && w.meaning.toLowerCase() === q && !seenWords[w.word.toLowerCase()]) {
                        seenWords[w.word.toLowerCase()] = true;
                        exactResults.push({ ...w, level, exact: true });
                    }
                }
            }
            
            // 第二轮：包含匹配中文释义
            for (const level of levelOrder) {
                const words = wordDatabase[level] || [];
                for (const w of words) {
                    if (w.meaning && w.meaning.toLowerCase().includes(q) && !seenWords[w.word.toLowerCase()]) {
                        seenWords[w.word.toLowerCase()] = true;
                        containsResults.push({ ...w, level, exact: false });
                    }
                }
            }
            
            // 第三轮：搜索词根中的中文
            for (const level of levelOrder) {
                const words = wordDatabase[level] || [];
                for (const w of words) {
                    if (w.root && w.root.toLowerCase().includes(q) && !seenWords[w.word.toLowerCase()]) {
                        seenWords[w.word.toLowerCase()] = true;
                        containsResults.push({ ...w, level, exact: false });
                    }
                }
            }
            
            return [...exactResults, ...containsResults].slice(0, 20);
        }

        // 添加单词到学习列表
        function learnWord(word) {
            const words = wordDatabase[appState.currentLevel] || [];
            for (const level in wordDatabase) {
                const found = wordDatabase[level].find(w => w.word === word);
                if (found) {
                    if (!appState.learnedWords[word]) {
                        appState.learnedWords[word] = {
                            date: new Date().toISOString(),
                            level: level,
                            learned: false
                        };
                        saveState();
                        alert(`已将 "${word}" 加入学习列表！`);
                    } else {
                        alert(`"${word}" 已在学习列表中！`);
                    }
                    break;
                }
            }
        }
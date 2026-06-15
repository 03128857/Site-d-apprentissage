// ========================================
// 12 QUIZ ANIMES REALISTES AVEC FONCTIONS COMPLETES
// ========================================

const interactiveQuizzes = [
    { id: 1, lessonId: 1, matrix: "MTIC 1.1", title: "Allumer l'ordinateur", icon: "💡", description: "Appuyez sur le bouton d'alimentation", type: "power" },
    { id: 2, lessonId: 2, matrix: "MTIC 1.2", title: "Identifier les composants", icon: "🖥️", description: "Cliquez sur le processeur", type: "components" },
    { id: 3, lessonId: 3, matrix: "MTIC 1.3", title: "Connecter les périphériques", icon: "⌨️", description: "Branchez les câbles", type: "cables" },
    { id: 4, lessonId: 4, matrix: "MTIC 1.4", title: "Fondamentaux de Windows", icon: "🪟", description: "Modifiez l'arrière-plan, l'heure, videz la corbeille", type: "windows" },
    { id: 5, lessonId: 5, matrix: "MTIC 1.5", title: "Gérer les fichiers", icon: "📁", description: "Créez un dossier", type: "files" },
    { id: 6, lessonId: 6, matrix: "MTIC 1.6", title: "Se connecter à Internet", icon: "🌐", description: "Connectez-vous au Wi-Fi", type: "wifi" },
    { id: 7, lessonId: 7, matrix: "MTIC 1.7", title: "Navigateur Internet", icon: "🔍", description: "Faites une recherche Google", type: "browser" },
    { id: 8, lessonId: 8, matrix: "MTIC 1.8", title: "Choisir un navigateur", icon: "🌍", description: "Ouvrez un navigateur", type: "browserChoice" },
    { id: 9, lessonId: 9, matrix: "MTIC 1.9", title: "Envoyer un email", icon: "✉️", description: "Envoyez un message", type: "email" },
    { id: 10, lessonId: 10, matrix: "MTIC 1.10", title: "Ajouter une pièce jointe", icon: "📎", description: "Joignez un fichier", type: "attachment" },
    { id: 11, lessonId: 11, matrix: "MTIC 1.11", title: "MS Word - Traitement de texte", icon: "📝", description: "Tapez et mettez en forme", type: "word" },
    { id: 12, lessonId: 12, matrix: "MTIC 1.12", title: "Word - Onglets avancés", icon: "✏️", description: "Utilisez tous les onglets", type: "wordAdvanced" }
];

let currentInteractiveQuiz = null;
let computerPower = false;
let wordDocuments = [];

function renderAnimationsGrid() {
    const container = document.getElementById('animationsGrid');
    container.innerHTML = interactiveQuizzes.map(quiz => `
        <div class="module-card" data-id="${quiz.id}">
            <div class="module-icon">${quiz.icon}</div>
            <div class="module-matrix">${quiz.matrix}</div>
            <div class="module-title">${quiz.title}</div>
            <div class="module-desc">${quiz.description}</div>
        </div>
    `).join('');
    document.querySelectorAll('.module-card').forEach(card => {
        card.addEventListener('click', () => openInteractiveQuiz(parseInt(card.dataset.id)));
    });
}

function openInteractiveQuiz(id) {
    currentInteractiveQuiz = interactiveQuizzes.find(q => q.id === id);
    document.getElementById('animationsGrid').style.display = 'none';
    document.getElementById('animationDetail').style.display = 'block';
    renderInteractiveQuiz();
}

function renderInteractiveQuiz() {
    const container = document.getElementById('animationDetail');
    const quiz = currentInteractiveQuiz;
    
    if (quiz.id === 1) {
        container.innerHTML = `
            <div class="quiz-container-custom">
                <div class="quiz-header-custom">
                    <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                    <div class="quiz-title-custom">
                        <span class="quiz-matrix">${quiz.matrix}</span>
                        <h3>${quiz.title}</h3>
                        <p>Appuyez sur le bouton d'alimentation pour démarrer/éteindre l'ordinateur</p>
                    </div>
                </div>
                <div class="quiz-body-custom">
                    <div style="display: flex; gap: 30px; flex-wrap: wrap; justify-content: center;">
                        <div class="computer-case-real">
                            <div class="case-header-real">
                                <div class="power-led-real" id="powerLedReal"></div>
                                <div class="hdd-led-real"></div>
                            </div>
                            <div class="case-front-real">
                                <div class="power-button-real" id="realPowerBtn">
                                    <div class="power-icon-real">⏻</div>
                                    <div class="power-text-real">POWER</div>
                                </div>
                                <div class="drive-bay">💿 DVD-RW</div>
                            </div>
                        </div>
                        <div class="monitor-screen-real" id="realMonitor">
                            <div class="monitor-bezel">
                                <div class="monitor-screen-content" id="screenContent">
                                    <div class="screen-off-real">🖥️ Éteint</div>
                                </div>
                                <div class="monitor-led-real"></div>
                                <div class="monitor-brand">HP</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="quizFeedback" class="quiz-feedback"></div>
            </div>
        `;
        attachPowerEvents();
    }
    else if (quiz.id === 2) {
        container.innerHTML = `
            <div class="quiz-container-custom">
                <div class="quiz-header-custom">
                    <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                    <div class="quiz-title-custom">
                        <span class="quiz-matrix">${quiz.matrix}</span>
                        <h3>${quiz.title}</h3>
                        <p>Cliquez sur le composant qui est le "cerveau" de l'ordinateur</p>
                    </div>
                </div>
                <div class="quiz-body-custom">
                    <div class="components-grid-real">
                        <div class="component-real-card" data-comp="cpu" id="compCpu">
                            <div class="comp-icon">⚙️</div>
                            <div class="comp-name">Processeur (CPU)</div>
                            <div class="comp-desc">Le cerveau - Traite les informations</div>
                            <div class="comp-pins"></div>
                        </div>
                        <div class="component-real-card" data-comp="ram" id="compRam">
                            <div class="comp-icon">💾</div>
                            <div class="comp-name">Mémoire RAM</div>
                            <div class="comp-desc">Mémoire vive - Stockage temporaire</div>
                            <div class="ram-slots-real"></div>
                        </div>
                        <div class="component-real-card" data-comp="hdd" id="compHdd">
                            <div class="comp-icon">💿</div>
                            <div class="comp-name">Disque dur (HDD/SSD)</div>
                            <div class="comp-desc">Stockage permanent</div>
                            <div class="hdd-label-real">1TB</div>
                        </div>
                        <div class="component-real-card" data-comp="mb" id="compMb">
                            <div class="comp-icon">🔌</div>
                            <div class="comp-name">Carte mère</div>
                            <div class="comp-desc">Relie tous les composants</div>
                            <div class="mb-slots-real">CPU | RAM | PCIe</div>
                        </div>
                    </div>
                </div>
                <div id="quizFeedback" class="quiz-feedback"></div>
            </div>
        `;
        attachComponentEvents();
    }
    else if (quiz.id === 3) {
        container.innerHTML = `
            <div class="quiz-container-custom">
                <div class="quiz-header-custom">
                    <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                    <div class="quiz-title-custom">
                        <span class="quiz-matrix">${quiz.matrix}</span>
                        <h3>${quiz.title}</h3>
                        <p>Glissez chaque câble vers le port correspondant</p>
                    </div>
                </div>
                <div class="quiz-body-custom">
                    <div class="cables-workspace-real">
                        <div class="cables-panel-real">
                            <h4>📦 Câbles à connecter</h4>
                            <div id="realCablePower" class="real-cable-real" draggable="true" data-cable="power">
                                <div class="cable-connector power"></div>
                                <div class="cable-wire-real"></div>
                                <span>🔌 Câble d'alimentation</span>
                            </div>
                            <div id="realCableUSB" class="real-cable-real" draggable="true" data-cable="usb">
                                <div class="cable-connector usb"></div>
                                <div class="cable-wire-real"></div>
                                <span>🔌 Câble USB</span>
                            </div>
                            <div id="realCableHDMI" class="real-cable-real" draggable="true" data-cable="hdmi">
                                <div class="cable-connector hdmi"></div>
                                <div class="cable-wire-real"></div>
                                <span>🔌 Câble HDMI</span>
                            </div>
                        </div>
                        <div class="ports-panel-real">
                            <h4>🎮 Ports de l'unité centrale</h4>
                            <div class="real-ports-real">
                                <div id="realPortPower" class="real-port-real" data-port="power">
                                    <div class="port-icon">⚡</div>
                                    <div class="port-name">Alimentation</div>
                                </div>
                                <div id="realPortUSB" class="real-port-real" data-port="usb">
                                    <div class="port-icon">🖥️</div>
                                    <div class="port-name">USB</div>
                                </div>
                                <div id="realPortHDMI" class="real-port-real" data-port="hdmi">
                                    <div class="port-icon">📺</div>
                                    <div class="port-name">HDMI</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="quizFeedback" class="quiz-feedback"></div>
            </div>
        `;
        attachCableEvents();
    }
   else if (quiz.id === 4) {
    container.innerHTML = `
        <div class="quiz-container-custom">
            <div class="quiz-header-custom">
                <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                <div class="quiz-title-custom">
                    <span class="quiz-matrix">${quiz.matrix}</span>
                    <h3>${quiz.title}</h3>
                    <p>Modifiez l'arrière-plan, l'heure, videz la corbeille</p>
                </div>
            </div>
            <div class="quiz-body-custom">
                <div class="windows-desktop-real" id="windowsDesktop">
                    <div class="desktop-wallpaper-real" id="desktopWallpaper">
                        <div class="desktop-icons-real">
                            <div class="desktop-icon-real" data-app="computer">
                                <div class="desktop-icon-img">🖥️</div>
                                <div class="desktop-icon-name">Poste de travail</div>
                            </div>
                            <div class="desktop-icon-real" data-app="recycle" id="recycleBin">
                                <div class="desktop-icon-img">🗑️</div>
                                <div class="desktop-icon-name">Corbeille</div>
                            </div>
                            <div class="desktop-icon-real" data-app="music">
                                <div class="desktop-icon-img">🎵</div>
                                <div class="desktop-icon-name">Musique</div>
                            </div>
                        </div>
                    </div>
                    <div class="windows-taskbar-real">
                        <div class="start-button-real" id="realStartBtn">
                            <div class="start-icon">🏠</div>
                            <div class="start-text">Démarrer</div>
                        </div>
                        <div class="taskbar-clock-real" id="taskbarClock">--:--:--</div>
                    </div>
                    <div id="startMenu" class="start-menu" style="display: none;">
                        <div class="start-menu-header">
                            <div class="start-user-icon">👤</div>
                            <div class="start-user-name">Élève</div>
                        </div>
                        <div class="start-menu-items">
                            <div class="start-menu-item" id="changeWallpaperItem">
                                <span class="start-item-icon">🖼️</span>
                                <span>Changer le fond d'écran</span>
                            </div>
                            <div class="start-menu-item" id="changeTimeItem">
                                <span class="start-item-icon">⏰</span>
                                <span>Modifier l'heure</span>
                            </div>
                            <div class="start-menu-divider"></div>
                            <div class="start-menu-item" id="emptyRecycleItem">
                                <span class="start-item-icon">🗑️</span>
                                <span>Vider la Corbeille</span>
                            </div>
                            <div class="start-menu-item" id="playMusicItem">
                                <span class="start-item-icon">🎵</span>
                                <span>Jouer un morceau musical</span>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- Panneau de changement d'heure -->
                <div id="timePanel" class="time-panel" style="display: none;">
                    <div class="time-panel-header">
                        <span>⏰ Modifier l'heure</span>
                        <button id="closeTimePanel" class="close-time-panel">✕</button>
                    </div>
                    <div class="time-panel-body">
                        <div class="time-input-group">
                            <label>Heure :</label>
                            <input type="number" id="hourInput" min="0" max="23" value="14">
                        </div>
                        <div class="time-input-group">
                            <label>Minute :</label>
                            <input type="number" id="minuteInput" min="0" max="59" value="30">
                        </div>
                        <div class="time-input-group">
                            <label>Seconde :</label>
                            <input type="number" id="secondInput" min="0" max="59" value="0">
                        </div>
                        <button id="applyTimeBtn" class="apply-time-btn">Appliquer</button>
                    </div>
                </div>
                <!-- Panneau de fond d'écran -->
                <div id="wallpaperPanel" class="wallpaper-panel" style="display: none;">
                    <div class="wallpaper-panel-header">
                        <span>🖼️ Choisir un fond d'écran</span>
                        <button id="closeWallpaperPanel" class="close-wallpaper-panel">✕</button>
                    </div>
                    <div class="wallpaper-options">
                        <div class="wallpaper-option" data-wallpaper="default" data-color="#1A3F5A">
                            <div class="wallpaper-preview" style="background: #1A3F5A;"></div>
                            <div class="wallpaper-name">🌊 Défaut</div>
                        </div>
                        <div class="wallpaper-option" data-wallpaper="forest" data-color="#2E8B57">
                            <div class="wallpaper-preview" style="background: #2E8B57;"></div>
                            <div class="wallpaper-name">🌲 Forêt</div>
                        </div>
                        <div class="wallpaper-option" data-wallpaper="ocean" data-color="#1E90FF">
                            <div class="wallpaper-preview" style="background: #1E90FF;"></div>
                            <div class="wallpaper-name">🌊 Océan</div>
                        </div>
                        <div class="wallpaper-option" data-wallpaper="sunset" data-color="#FF8C00">
                            <div class="wallpaper-preview" style="background: #FF8C00;"></div>
                            <div class="wallpaper-name">🌅 Coucher de soleil</div>
                        </div>
                    </div>
                </div>
                <!-- Lecteur audio amélioré -->
                <div id="musicPlayer" class="music-player" style="display: none;">
                    <div class="music-player-header">
                        <span>🎵 Lecteur audio éducatif</span>
                        <button id="closeMusicPlayer" class="close-music-player">✕</button>
                    </div>
                    <div class="music-player-body">
                        <div class="music-icon">🎵</div>
                        <div class="music-title">Chanson TIC 7ème - L'ordinateur et ses secrets</div>
                        <div class="music-lyrics">
                            <p>♪ Le processeur, c'est le cerveau ♪</p>
                            <p>♪ La RAM, la mémoire vive ♪</p>
                            <p>♪ Le disque dur stocke tout ♪</p>
                            <p>♪ La carte mère relie tout ♪</p>
                            <br>
                            <p>♪ Allume, éteins, connecte-toi ♪</p>
                            <p>♪ L'informatique est faite pour toi ♪</p>
                            <p>♪ Wi-Fi, mot de passe 12345678 ♪</p>
                            <p>♪ Et les TIC deviennent ton ami ♪</p>
                        </div>
                        <audio id="audioPlayer" controls style="width: 100%; margin-top: 15px;">
                            <source src="assets/music/parle.m4a" type="audio/mpeg">
                            Votre navigateur ne supporte pas l'élément audio.
                        </audio>
                        <button id="playMusicBtnExplicit" class="play-music-explicit-btn" style="display: none;">
                            ▶️ Cliquez ici pour écouter la chanson
                        </button>
                        <p class="music-note">📌 Si l'audio ne se lance pas, cliquez directement sur le bouton "play" du lecteur ci-dessus</p>
                    </div>
                </div>
            </div>
            <div id="quizFeedback" class="quiz-feedback"></div>
        </div>
    `;
        attachWindowsAdvancedEvents();
    }
    else if (quiz.id === 5) {
        container.innerHTML = `
            <div class="quiz-container-custom">
                <div class="quiz-header-custom">
                    <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                    <div class="quiz-title-custom">
                        <span class="quiz-matrix">${quiz.matrix}</span>
                        <h3>${quiz.title}</h3>
                        <p>Faites un clic droit sur le bureau pour créer des dossiers/fichiers</p>
                    </div>
                </div>
                <div class="quiz-body-custom">
                    <div class="file-explorer-real">
                        <div class="explorer-toolbar-real">
                            <button class="toolbar-btn-real" id="newFolderToolBtn">📁 Nouveau dossier</button>
                            <button class="toolbar-btn-real" id="newFileToolBtn">📄 Nouveau fichier</button>
                            <button class="toolbar-btn-real" id="deleteToolBtn">🗑️ Supprimer</button>
                            <button class="toolbar-btn-real" id="renameToolBtn">✏️ Renommer</button>
                        </div>
                        <div class="explorer-content-real" id="fileExplorerContentReal">
                            <div class="desktop-area-real" id="desktopAreaReal">
                                <div class="desktop-items-real" id="desktopItemsReal">
                                    <div class="desktop-icon-real-item" data-type="folder">📁 TIC 7ème</div>
                                    <div class="desktop-icon-real-item" data-type="folder">📁 Devoirs</div>
                                    <div class="desktop-icon-real-item" data-type="file">📄 devoir.txt</div>
                                    <div class="desktop-icon-real-item" data-type="file">📄 notes.docx</div>
                                </div>
                            </div>
                        </div>
                        <div class="explorer-status-real">Prêt</div>
                    </div>
                </div>
                <div id="quizFeedback" class="quiz-feedback"></div>
            </div>
        `;
        attachFileEvents();
    }
    else if (quiz.id === 6) {
        container.innerHTML = `
            <div class="quiz-container-custom">
                <div class="quiz-header-custom">
                    <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                    <div class="quiz-title-custom">
                        <span class="quiz-matrix">${quiz.matrix}</span>
                        <h3>${quiz.title}</h3>
                        <p>Connectez-vous à un réseau Wi-Fi</p>
                    </div>
                </div>
                <div class="quiz-body-custom">
                    <div class="wifi-settings-real">
                        <div class="wifi-header-real">
                            <div class="wifi-icon-real">📶</div>
                            <div>Réseaux disponibles</div>
                        </div>
                        <div class="wifi-list-real" id="wifiListReal">
                            <div class="wifi-network-real-item" data-wifi="Wi-Fi_Ecole" data-secured="true">
                                <div class="wifi-signal-real">📶📶📶</div>
                                <div class="wifi-name-real">Wi-Fi_Ecole</div>
                                <div class="wifi-secured-real">🔒 Sécurisé</div>
                            </div>
                            <div class="wifi-network-real-item" data-wifi="Wi-Fi_Maison" data-secured="true">
                                <div class="wifi-signal-real">📶📶📶📶</div>
                                <div class="wifi-name-real">Wi-Fi_Maison</div>
                                <div class="wifi-secured-real">🔒 Sécurisé</div>
                            </div>
                            <div class="wifi-network-real-item" data-wifi="Wi-Fi_Public" data-secured="false">
                                <div class="wifi-signal-real">📶📶</div>
                                <div class="wifi-name-real">Wi-Fi_Public</div>
                                <div class="wifi-secured-real">🌐 Ouvert</div>
                            </div>
                        </div>
                        <div id="wifiConnectPanel" class="wifi-connect-panel" style="display: none;">
                            <div class="connect-header">
                                <span id="connectNetworkName"></span>
                                <button id="closeConnectPanel" class="close-connect">✕</button>
                            </div>
                            <div class="connect-field">
                                <label>Mot de passe :</label>
                                <input type="password" id="wifiPassword" placeholder="Entrez le mot de passe">
                            </div>
                            <div class="connect-actions">
                                <button id="cancelConnectBtn" class="cancel-btn">Annuler</button>
                                <button id="confirmConnectBtn" class="connect-btn">Se connecter</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="quizFeedback" class="quiz-feedback"></div>
            </div>
        `;
        attachWifiEvents();
    }
    else if (quiz.id === 7 || quiz.id === 8) {
        if (quiz.id === 8) {
            container.innerHTML = `
                <div class="quiz-container-custom">
                    <div class="quiz-header-custom">
                        <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                        <div class="quiz-title-custom">
                            <span class="quiz-matrix">${quiz.matrix}</span>
                            <h3>${quiz.title}</h3>
                            <p>Choisissez un navigateur pour naviguer sur Internet</p>
                        </div>
                    </div>
                    <div class="quiz-body-custom">
                        <div class="browser-selection-container">
                            <div class="browser-selection-grid">
                                <div class="browser-card" data-browser="chrome">
                                    <div class="browser-card-icon">🌐</div>
                                    <div class="browser-card-name">Google Chrome</div>
                                    <div class="browser-card-desc">Le navigateur le plus rapide et sécurisé</div>
                                    <div class="browser-card-features">
                                        <span>⚡ Rapide</span><span>🔒 Sécurisé</span><span>🔄 Synchronisation</span>
                                    </div>
                                    <button class="browser-select-btn">Choisir</button>
                                </div>
                                <div class="browser-card" data-browser="firefox">
                                    <div class="browser-card-icon">🦊</div>
                                    <div class="browser-card-name">Mozilla Firefox</div>
                                    <div class="browser-card-desc">Respectueux de votre vie privée</div>
                                    <div class="browser-card-features">
                                        <span>🛡️ Vie privée</span><span>🚀 Performant</span><span>🔧 Personnalisable</span>
                                    </div>
                                    <button class="browser-select-btn">Choisir</button>
                                </div>
                                <div class="browser-card" data-browser="edge">
                                    <div class="browser-card-icon">🌊</div>
                                    <div class="browser-card-name">Microsoft Edge</div>
                                    <div class="browser-card-desc">Intégré à Windows, performant et moderne</div>
                                    <div class="browser-card-features">
                                        <span>💨 Rapide</span><span>🖥️ Intégré</span><span>🔐 Sécurisé</span>
                                    </div>
                                    <button class="browser-select-btn">Choisir</button>
                                </div>
                                <div class="browser-card" data-browser="safari">
                                    <div class="browser-card-icon">🧭</div>
                                    <div class="browser-card-name">Safari</div>
                                    <div class="browser-card-desc">Navigateur optimisé pour Apple</div>
                                    <div class="browser-card-features">
                                        <span>🍎 Optimisé</span><span>🔋 Économe</span><span>🔄 Continuity</span>
                                    </div>
                                    <button class="browser-select-btn">Choisir</button>
                                </div>
                                <div class="browser-card" data-browser="opera">
                                    <div class="browser-card-icon">🎭</div>
                                    <div class="browser-card-name">Opera</div>
                                    <div class="browser-card-desc">Innovant avec VPN intégré</div>
                                    <div class="browser-card-features">
                                        <span>🛡️ VPN gratuit</span><span>💬 Messagerie</span><span>🎮 Mode jeu</span>
                                    </div>
                                    <button class="browser-select-btn">Choisir</button>
                                </div>
                                <div class="browser-card" data-browser="brave">
                                    <div class="browser-card-icon">🦁</div>
                                    <div class="browser-card-name">Brave</div>
                                    <div class="browser-card-desc">Bloqueur de publicités intégré</div>
                                    <div class="browser-card-features">
                                        <span>🚫 Bloque pubs</span><span>⚡ Rapide</span><span>💰 Récompenses</span>
                                    </div>
                                    <button class="browser-select-btn">Choisir</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id="quizFeedback" class="quiz-feedback"></div>
                </div>
            `;
        } else {
            container.innerHTML = `
                <div class="quiz-container-custom">
                    <div class="quiz-header-custom">
                        <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                        <div class="quiz-title-custom">
                            <span class="quiz-matrix">${quiz.matrix}</span>
                            <h3>${quiz.title}</h3>
                            <p>Utilisez le navigateur pour rechercher des informations</p>
                        </div>
                    </div>
                    <div class="quiz-body-custom">
                        <div class="professional-browser">
                            <div class="browser-window">
                                <div class="browser-window-header">
                                    <div class="window-controls">
                                        <span class="window-close"></span>
                                        <span class="window-minimize"></span>
                                        <span class="window-maximize"></span>
                                    </div>
                                    <div class="browser-tabs-container">
                                        <div class="browser-tab active">
                                            <span class="tab-icon">🔒</span>
                                            <span class="tab-title">Nouvel onglet</span>
                                            <span class="tab-close">✕</span>
                                        </div>
                                        <div class="browser-tab">
                                            <span class="tab-icon">🌐</span>
                                            <span class="tab-title">Google</span>
                                            <span class="tab-close">✕</span>
                                        </div>
                                        <button class="new-tab-btn">+</button>
                                    </div>
                                </div>
                                <div class="browser-address-row">
                                    <div class="nav-buttons-group">
                                        <button class="nav-btn-icon" title="Précédent">◀</button>
                                        <button class="nav-btn-icon" title="Suivant">▶</button>
                                        <button class="nav-btn-icon" title="Rafraîchir">⟳</button>
                                        <button class="nav-btn-icon" title="Accueil">🏠</button>
                                    </div>
                                    <div class="address-bar-wrapper">
                                        <div class="secure-icon">🔒</div>
                                        <input type="text" id="browserUrlReal" class="address-input" value="https://www.google.com">
                                        <button id="browserGoBtnReal" class="go-btn">Go</button>
                                    </div>
                                    <div class="menu-btn">☰</div>
                                </div>
                                <div class="bookmarks-bar">
                                    <span>⭐ Google</span>
                                    <span>📧 Gmail</span>
                                    <span>📹 YouTube</span>
                                    <span>📰 Actualités</span>
                                    <span>📚 Vikidia</span>
                                </div>
                                <div class="browser-content-real" id="browserContentReal">
                                    <div class="google-home-pro">
                                        <div class="google-logo-pro">🔍</div>
                                        <div class="google-title">Google</div>
                                        <div class="google-search-pro">
                                            <div class="search-input-wrapper">
                                                <span class="search-icon">🔍</span>
                                                <input type="text" id="googleSearchInputReal" class="google-search-input-pro" placeholder="Rechercher sur Google ou saisir une adresse">
                                                <button class="mic-icon">🎤</button>
                                            </div>
                                            <div class="search-buttons">
                                                <button class="google-search-btn" id="googleSearchBtnReal">Recherche Google</button>
                                                <button class="google-lucky-btn">J'ai de la chance</button>
                                            </div>
                                        </div>
                                        <div class="language-options">
                                            <span>Disponible en :</span>
                                            <a href="#">Français</a>
                                            <a href="#">English</a>
                                            <a href="#">Lingala</a>
                                            <a href="#">Swahili</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id="quizFeedback" class="quiz-feedback"></div>
                </div>
            `;
        }
    }
    else if (quiz.id === 9) {
        container.innerHTML = `
            <div class="quiz-container-custom">
                <div class="quiz-header-custom">
                    <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                    <div class="quiz-title-custom">
                        <span class="quiz-matrix">${quiz.matrix}</span>
                        <h3>${quiz.title}</h3>
                        <p>Rédigez et envoyez un email</p>
                    </div>
                </div>
                <div class="quiz-body-custom">
                    <div class="gmail-interface-real">
                        <div class="gmail-header-real">
                            <div class="gmail-logo-real">Gmail</div>
                            <button id="composeBtnReal" class="compose-btn-real">✏️ Nouveau message</button>
                        </div>
                        <div class="gmail-sidebar-real">
                            <div class="gmail-inbox-real">📥 Boîte de réception</div>
                            <div class="gmail-sent-real">📤 Messages envoyés</div>
                        </div>
                        <div class="gmail-compose-real" id="composeAreaReal" style="display: none;">
                            <div class="compose-header-real">
                                <span>Nouveau message</span>
                                <button id="closeComposeBtnReal" class="close-compose-real">✕</button>
                            </div>
                            <div class="compose-field-real">
                                <label>À :</label>
                                <input type="email" id="emailToReal" placeholder="destinataire@email.com">
                            </div>
                            <div class="compose-field-real">
                                <label>Objet :</label>
                                <input type="text" id="emailSubjectReal" placeholder="Sujet du message">
                            </div>
                            <div class="compose-field-real">
                                <label>Message :</label>
                                <textarea id="emailBodyReal" rows="6" placeholder="Votre message..."></textarea>
                            </div>
                            <div class="compose-actions-real">
                                <button id="sendRealEmailBtn" class="send-email-btn-real">✉️ Envoyer</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="quizFeedback" class="quiz-feedback"></div>
            </div>
        `;
        attachEmailEvents();
    }
    else if (quiz.id === 10) {
        container.innerHTML = `
            <div class="quiz-container-custom">
                <div class="quiz-header-custom">
                    <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                    <div class="quiz-title-custom">
                        <span class="quiz-matrix">${quiz.matrix}</span>
                        <h3>${quiz.title}</h3>
                        <p>Ajoutez une pièce jointe à l'email</p>
                    </div>
                </div>
                <div class="quiz-body-custom">
                    <div class="attachment-interface-real">
                        <div class="attachment-preview-real">
                            <div class="attachment-header">📎 Pièce jointe</div>
                            <div class="attachment-area-real" id="attachmentAreaReal">
                                <div class="attachment-placeholder-real">Aucun fichier sélectionné</div>
                            </div>
                            <div class="file-selector-real">
                                <label for="realFileInputReal" class="file-selector-btn-real">📁 Choisir un fichier</label>
                                <input type="file" id="realFileInputReal" style="display: none;" accept=".pdf,.doc,.docx,.jpg,.png,.txt">
                                <div id="selectedFileInfoReal" class="file-info-real"></div>
                            </div>
                            <button id="attachConfirmBtnReal" class="attach-confirm-btn-real">✅ Joindre le fichier</button>
                        </div>
                    </div>
                </div>
                <div id="quizFeedback" class="quiz-feedback"></div>
            </div>
        `;
        attachAttachmentEvents();
    }
    else if (quiz.id === 11 || quiz.id === 12) {
        container.innerHTML = `
            <div class="quiz-container-custom">
                <div class="quiz-header-custom">
                    <button id="closeAnimBtn" class="back-btn-custom">← Retour</button>
                    <div class="quiz-title-custom">
                        <span class="quiz-matrix">${quiz.matrix}</span>
                        <h3>${quiz.title}</h3>
                        <p>Utilisez tous les onglets de Word - Tapez, mettez en forme, insérez, enregistrez</p>
                    </div>
                </div>
                <div class="quiz-body-custom">
                    <div class="word-interface-real">
                        <div class="word-titlebar-real">
                            <div class="word-doc-name-real" id="wordDocName">Document1 - Microsoft Word</div>
                            <div class="word-controls-real">━ ☐ ✕</div>
                        </div>
                        <div class="word-toolbar-tabs-real">
                            <div class="word-tab-real" data-tab="file">Fichier</div>
                            <div class="word-tab-real active" data-tab="home">Accueil</div>
                            <div class="word-tab-real" data-tab="insert">Insertion</div>
                            <div class="word-tab-real" data-tab="layout">Mise en page</div>
                        </div>
                        <div id="fileTab" class="word-tab-content" style="display: none;">
                            <div class="file-menu-real">
                                <div class="file-menu-item" id="saveDocBtn">💾 Enregistrer</div>
                                <div class="file-menu-item" id="saveAsDocBtn">📁 Enregistrer sous...</div>
                                <div class="file-menu-divider"></div>
                                <div class="file-menu-item" id="newDocBtn">📄 Nouveau document</div>
                                <div class="file-menu-divider"></div>
                                <div class="file-menu-info">Emplacement: Documents > TIC 7ème</div>
                            </div>
                        </div>
                        <div id="homeTab" class="word-tab-content">
                            <div class="word-ribbon-real">
                                <div class="ribbon-group">
                                    <div class="ribbon-group-title">Presse-papiers</div>
                                    <button class="ribbon-btn-real" id="wordCopyBtn" title="Copier">📋 Copier</button>
                                    <button class="ribbon-btn-real" id="wordPasteBtn" title="Coller">📌 Coller</button>
                                </div>
                                <div class="ribbon-group">
                                    <div class="ribbon-group-title">Police</div>
                                    <div class="font-controls">
                                        <button class="ribbon-btn-real" id="wordBoldBtnReal" title="Gras"><b>B</b></button>
                                        <button class="ribbon-btn-real" id="wordItalicBtnReal" title="Italique"><i>I</i></button>
                                        <button class="ribbon-btn-real" id="wordUnderlineBtnReal" title="Souligné"><u>U</u></button>
                                        <select id="fontSelectReal" class="font-select-real">
                                            <option value="Arial">Arial</option>
                                            <option value="Times New Roman">Times New Roman</option>
                                            <option value="Calibri">Calibri</option>
                                            <option value="Comic Sans MS">Comic Sans MS</option>
                                        </select>
                                        <select id="fontSizeSelectReal" class="font-size-select-real">
                                            <option value="11">11</option>
                                            <option value="12" selected>12</option>
                                            <option value="14">14</option>
                                            <option value="16">16</option>
                                            <option value="18">18</option>
                                            <option value="20">20</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="ribbon-group">
                                    <div class="ribbon-group-title">Paragraphe</div>
                                    <button class="ribbon-btn-real" id="alignLeftBtnReal" title="Gauche">⬅️</button>
                                    <button class="ribbon-btn-real" id="alignCenterBtnReal" title="Centre">⬌</button>
                                    <button class="ribbon-btn-real" id="alignRightBtnReal" title="Droite">➡️</button>
                                    <button class="ribbon-btn-real" id="alignJustifyBtnReal" title="Justifier">⬍</button>
                                </div>
                            </div>
                        </div>
                        <div id="insertTab" class="word-tab-content" style="display: none;">
                            <div class="word-ribbon-real">
                                <div class="ribbon-group">
                                    <div class="ribbon-group-title">Illustrations</div>
                                    <button class="ribbon-btn-real" id="insertImageBtn">🖼️ Image</button>
                                    <button class="ribbon-btn-real" id="insertTableBtn">📊 Tableau</button>
                                </div>
                                <div class="ribbon-group">
                                    <div class="ribbon-group-title">Liens</div>
                                    <button class="ribbon-btn-real" id="insertLinkBtn">🔗 Lien hypertexte</button>
                                </div>
                            </div>
                        </div>
                        <div id="layoutTab" class="word-tab-content" style="display: none;">
                            <div class="word-ribbon-real">
                                <div class="ribbon-group">
                                    <div class="ribbon-group-title">Mise en page</div>
                                    <button class="ribbon-btn-real" id="pageSetupBtn">📄 Format de page</button>
                                    <button class="ribbon-btn-real" id="columnsBtn">📰 Colonnes</button>
                                </div>
                                <div class="ribbon-group">
                                    <div class="ribbon-group-title">Arrière-plan</div>
                                    <button class="ribbon-btn-real" id="pageColorBtn">🎨 Couleur de page</button>
                                </div>
                            </div>
                        </div>
                        <div class="word-editor-area-real">
                            <div class="word-ruler-real"></div>
                            <div id="wordEditorReal" class="word-editor-real" contenteditable="true">
                                <h2>Bienvenue dans Microsoft Word</h2>
                                <p>Ceci est un document créé avec le traitement de texte.</p>
                                <p>Vous pouvez mettre le texte en <b>gras</b>, en <i>italique</i> ou en <u>souligné</u>.</p>
                                <p>Utilisez les onglets ci-dessus pour formater votre document.</p>
                                <ul>
                                    <li>Onglet Accueil : mise en forme du texte</li>
                                    <li>Onglet Insertion : ajouter des images, tableaux</li>
                                    <li>Onglet Mise en page : modifier les marges</li>
                                    <li>Onglet Fichier : enregistrer votre document</li>
                                </ul>
                            </div>
                        </div>
                        <div class="word-statusbar-real">
                            <div>Mots: <span id="wordCount">0</span></div>
                            <div>Français (France)</div>
                            <div>100%</div>
                        </div>
                    </div>
                </div>
                <div id="quizFeedback" class="quiz-feedback"></div>
            </div>
        `;
        attachWordEvents();
    }
    
    document.getElementById('closeAnimBtn').onclick = () => {
        document.getElementById('animationDetail').style.display = 'none';
        document.getElementById('animationsGrid').style.display = 'grid';
    };
}

function attachPowerEvents() {
    let powerOn = false;
    const powerBtn = document.getElementById('realPowerBtn');
    const screenContent = document.getElementById('screenContent');
    const powerLed = document.getElementById('powerLedReal');
    
    powerBtn.onclick = () => {
        if (!powerOn) {
            powerOn = true;
            powerLed.classList.add('on');
            screenContent.innerHTML = `<div class="screen-booting">🚀 Démarrage...<div class="boot-progress"><div class="boot-bar"></div></div></div>`;
            setTimeout(() => {
                screenContent.innerHTML = `
                    <div class="screen-desktop-real">
                        <div>🖥️ Windows 11</div>
                        <div class="desktop-time-real">${new Date().toLocaleTimeString()}</div>
                        <div class="desktop-icons-real-small">
                            <span>📁</span><span>🌐</span><span>📧</span>
                        </div>
                    </div>
                `;
                document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">✅ Ordinateur allumé !</div>';
                createConfettiEffect();
                saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
            }, 1500);
        } else {
            powerOn = false;
            powerLed.classList.remove('on');
            screenContent.innerHTML = `<div class="screen-off-real">🖥️ Extinction...</div>`;
            setTimeout(() => {
                screenContent.innerHTML = `<div class="screen-off-real">🖥️ Éteint</div>`;
                document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">✅ Ordinateur éteint !</div>';
            }, 800);
        }
    };
}

function attachComponentEvents() {
    document.getElementById('compCpu').onclick = () => {
        document.querySelectorAll('.component-real-card').forEach(c => c.classList.remove('selected'));
        document.getElementById('compCpu').classList.add('selected');
        document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">✅ Bravo ! Le processeur est bien le cerveau de l\'ordinateur !</div>';
        createConfettiEffect();
        saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
    };
    document.getElementById('compRam').onclick = () => {
        document.getElementById('quizFeedback').innerHTML = '<div class="error-feedback">❌ La RAM est la mémoire de travail. Le cerveau est le processeur !</div>';
    };
    document.getElementById('compHdd').onclick = () => {
        document.getElementById('quizFeedback').innerHTML = '<div class="error-feedback">❌ Le disque dur sert au stockage. Le cerveau est le processeur !</div>';
    };
    document.getElementById('compMb').onclick = () => {
        document.getElementById('quizFeedback').innerHTML = '<div class="error-feedback">❌ La carte mère relie les composants. Le cerveau est le processeur !</div>';
    };
}

function attachCableEvents() {
    let connections = { power: false, usb: false, hdmi: false };
    let connectedCount = 0;
    const cables = document.querySelectorAll('.real-cable-real');
    const ports = document.querySelectorAll('.real-port-real');
    
    cables.forEach(cable => {
        cable.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', cable.dataset.cable);
            cable.style.opacity = '0.5';
        });
        cable.addEventListener('dragend', () => cable.style.opacity = '1');
    });
    
    ports.forEach(port => {
        port.addEventListener('dragover', (e) => e.preventDefault());
        port.addEventListener('drop', (e) => {
            e.preventDefault();
            const cableType = e.dataTransfer.getData('text/plain');
            const portType = port.dataset.port;
            if (cableType === portType && !connections[portType]) {
                connections[portType] = true;
                connectedCount++;
                port.classList.add('connected');
                document.getElementById('quizFeedback').innerHTML = `<div class="success-feedback">✅ ${cableType.toUpperCase()} connecté ! (${connectedCount}/3)</div>`;
                if (connectedCount === 3) {
                    document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">🎉 Félicitations ! Tous les câbles sont connectés !</div>';
                    createConfettiEffect();
                    saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
                }
            }
        });
    });
}

function attachWindowsAdvancedEvents() {
    let tasksCompleted = {
        wallpaper: false,
        time: false,
        recycle: false,
        music: false
    };
    
    const startBtn = document.getElementById('realStartBtn');
    const startMenu = document.getElementById('startMenu');
    let startMenuOpen = false;
    
    // Menu Démarrer
    startBtn.onclick = () => {
        startMenuOpen = !startMenuOpen;
        startMenu.style.display = startMenuOpen ? 'block' : 'none';
    };
    
    document.addEventListener('click', (e) => {
        if (!startBtn.contains(e.target) && !startMenu.contains(e.target) && startMenuOpen) {
            startMenu.style.display = 'none';
            startMenuOpen = false;
        }
    });
    
    function updateTask(taskId) {
        if (!tasksCompleted[taskId]) {
            tasksCompleted[taskId] = true;
            const allCompleted = Object.values(tasksCompleted).every(v => v === true);
            if (allCompleted) {
                document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">🎉 Félicitations ! Vous avez maîtrisé les fondamentaux de Windows !</div>';
                createConfettiEffect();
                saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
            }
        }
    }
    
    // 1. Changer le fond d'écran
    const changeWallpaperBtn = document.getElementById('changeWallpaperItem');
    const wallpaperPanel = document.getElementById('wallpaperPanel');
    const desktopWallpaper = document.getElementById('desktopWallpaper');
    
    changeWallpaperBtn.onclick = () => {
        wallpaperPanel.style.display = 'flex';
        startMenu.style.display = 'none';
        startMenuOpen = false;
    };
    
    document.getElementById('closeWallpaperPanel').onclick = () => {
        wallpaperPanel.style.display = 'none';
    };
    
    document.querySelectorAll('.wallpaper-option').forEach(opt => {
        opt.onclick = () => {
            const color = opt.dataset.color;
            desktopWallpaper.style.background = color;
            wallpaperPanel.style.display = 'none';
            if (!tasksCompleted.wallpaper) {
                updateTask('wallpaper');
            }
        };
    });
    
    // 2. Modifier l'heure
    const changeTimeBtn = document.getElementById('changeTimeItem');
    const timePanel = document.getElementById('timePanel');
    const taskbarClock = document.getElementById('taskbarClock');
    
    changeTimeBtn.onclick = () => {
        timePanel.style.display = 'flex';
        startMenu.style.display = 'none';
        startMenuOpen = false;
        
        const now = new Date();
        document.getElementById('hourInput').value = now.getHours();
        document.getElementById('minuteInput').value = now.getMinutes();
        document.getElementById('secondInput').value = now.getSeconds();
    };
    
    document.getElementById('closeTimePanel').onclick = () => {
        timePanel.style.display = 'none';
    };
    
    document.getElementById('applyTimeBtn').onclick = () => {
        const hour = document.getElementById('hourInput').value.padStart(2, '0');
        const minute = document.getElementById('minuteInput').value.padStart(2, '0');
        const second = document.getElementById('secondInput').value.padStart(2, '0');
        taskbarClock.textContent = `${hour}:${minute}:${second}`;
        timePanel.style.display = 'none';
        if (!tasksCompleted.time) {
            updateTask('time');
        }
    };
    
    // 3. Vider la Corbeille
    const emptyRecycleBtn = document.getElementById('emptyRecycleItem');
    const recycleBin = document.getElementById('recycleBin');
    
    emptyRecycleBtn.onclick = () => {
        recycleBin.style.transform = 'scale(0.9)';
        setTimeout(() => {
            recycleBin.style.transform = 'scale(1)';
            const confirmMsg = document.createElement('div');
            confirmMsg.className = 'recycle-confirm';
            confirmMsg.innerHTML = '🗑️ Corbeille vidée avec succès !';
            document.querySelector('.windows-desktop-real').appendChild(confirmMsg);
            setTimeout(() => confirmMsg.remove(), 2000);
            if (!tasksCompleted.recycle) {
                updateTask('recycle');
            }
        }, 300);
        startMenu.style.display = 'none';
        startMenuOpen = false;
    };
    
    // 4. Jouer un morceau musical
    const playMusicBtn = document.getElementById('playMusicItem');
    const musicPlayer = document.getElementById('musicPlayer');
    
    playMusicBtn.onclick = () => {
        musicPlayer.style.display = 'flex';
        startMenu.style.display = 'none';
        startMenuOpen = false;
        
        const audio = document.getElementById('audioPlayer');
        if (audio) {
            audio.play().catch(e => console.log('Audio autoplay bloqué, cliquez sur play'));
        }
    };
    
    document.getElementById('closeMusicPlayer').onclick = () => {
        const audio = document.getElementById('audioPlayer');
        if (audio) audio.pause();
        musicPlayer.style.display = 'none';
        if (!tasksCompleted.music) {
            updateTask('music');
        }
    };
    
    // Double-clic sur la corbeille
    recycleBin.ondblclick = () => {
        emptyRecycleBtn.click();
    };
    
    // Horloge en temps réel par défaut
    function updateClock() {
        if (!tasksCompleted.time) {
            const now = new Date();
            taskbarClock.textContent = now.toLocaleTimeString();
        }
    }
    updateClock();
    setInterval(updateClock, 1000);
}

function attachFileEvents() {
    let selectedItem = null;
    let itemCount = 4;
    const container = document.getElementById('desktopItemsReal');
    const desktopArea = document.getElementById('desktopAreaReal');
    
    function selectItem(item) {
        document.querySelectorAll('.desktop-icon-real-item').forEach(i => i.classList.remove('selected'));
        if (item) item.classList.add('selected');
        selectedItem = item;
    }
    
    function updateStatus(msg) {
        document.querySelector('.explorer-status-real').textContent = msg;
    }
    
    desktopArea.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const menu = document.createElement('div');
        menu.className = 'context-menu-real';
        menu.innerHTML = `
            <div class="context-item" id="contextNewFolder">📁 Nouveau dossier</div>
            <div class="context-item" id="contextNewFile">📄 Nouveau fichier</div>
            <div class="context-divider"></div>
            <div class="context-item" id="contextRefresh">🔄 Actualiser</div>
        `;
        menu.style.position = 'absolute';
        menu.style.left = e.pageX + 'px';
        menu.style.top = e.pageY + 'px';
        document.body.appendChild(menu);
        
        document.getElementById('contextNewFolder').onclick = () => {
            itemCount++;
            const newItem = document.createElement('div');
            newItem.className = 'desktop-icon-real-item';
            newItem.setAttribute('data-type', 'folder');
            newItem.innerHTML = `📁 Nouveau dossier ${itemCount}`;
            newItem.onclick = () => selectItem(newItem);
            container.appendChild(newItem);
            updateStatus(`✅ Dossier créé`);
            menu.remove();
        };
        document.getElementById('contextNewFile').onclick = () => {
            itemCount++;
            const newItem = document.createElement('div');
            newItem.className = 'desktop-icon-real-item';
            newItem.setAttribute('data-type', 'file');
            newItem.innerHTML = `📄 fichier_${itemCount}.txt`;
            newItem.onclick = () => selectItem(newItem);
            container.appendChild(newItem);
            updateStatus(`✅ Fichier créé`);
            menu.remove();
        };
        document.getElementById('contextRefresh').onclick = () => { menu.remove(); };
        
        setTimeout(() => document.addEventListener('click', () => menu.remove(), { once: true }), 100);
    });
    
    document.querySelectorAll('.desktop-icon-real-item').forEach(item => {
        item.onclick = () => selectItem(item);
    });
    
    document.getElementById('newFolderToolBtn').onclick = () => {
        itemCount++;
        const newItem = document.createElement('div');
        newItem.className = 'desktop-icon-real-item';
        newItem.setAttribute('data-type', 'folder');
        newItem.innerHTML = `📁 Nouveau dossier ${itemCount}`;
        newItem.onclick = () => selectItem(newItem);
        container.appendChild(newItem);
        updateStatus(`✅ Dossier créé via toolbar`);
    };
    
    document.getElementById('newFileToolBtn').onclick = () => {
        itemCount++;
        const newItem = document.createElement('div');
        newItem.className = 'desktop-icon-real-item';
        newItem.setAttribute('data-type', 'file');
        newItem.innerHTML = `📄 fichier_${itemCount}.txt`;
        newItem.onclick = () => selectItem(newItem);
        container.appendChild(newItem);
        updateStatus(`✅ Fichier créé via toolbar`);
    };
    
    document.getElementById('deleteToolBtn').onclick = () => {
        if (selectedItem) {
            selectedItem.remove();
            updateStatus(`🗑️ Élément supprimé`);
            selectedItem = null;
        } else {
            updateStatus(`❌ Sélectionnez un élément à supprimer`);
        }
    };
    
    document.getElementById('renameToolBtn').onclick = () => {
        if (selectedItem) {
            const newName = prompt('Nouveau nom:', selectedItem.textContent);
            if (newName) {
                selectedItem.innerHTML = selectedItem.innerHTML.includes('📁') ? `📁 ${newName}` : `📄 ${newName}`;
                updateStatus(`✏️ Renommé en "${newName}"`);
            }
        } else {
            updateStatus(`❌ Sélectionnez un élément à renommer`);
        }
    };
}

function attachWifiEvents() {
    let selectedNetwork = null;
    const connectPanel = document.getElementById('wifiConnectPanel');
    const connectNetworkName = document.getElementById('connectNetworkName');
    
    document.querySelectorAll('.wifi-network-real-item').forEach(network => {
        network.onclick = () => {
            selectedNetwork = network;
            const wifiName = network.dataset.wifi;
            connectNetworkName.textContent = wifiName;
            connectPanel.style.display = 'block';
            document.getElementById('wifiPassword').value = '';
        };
    });
    
    document.getElementById('closeConnectPanel').onclick = () => {
        connectPanel.style.display = 'none';
    };
    document.getElementById('cancelConnectBtn').onclick = () => {
        connectPanel.style.display = 'none';
    };
    document.getElementById('confirmConnectBtn').onclick = () => {
        const password = document.getElementById('wifiPassword').value;
        if (selectedNetwork.dataset.secured === 'true' && password !== '12345678') {
            document.getElementById('quizFeedback').innerHTML = '<div class="error-feedback">❌ Mot de passe incorrect. Réessayez ! (Mot de passe: 12345678)</div>';
        } else {
            document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">✅ Connecté à ' + selectedNetwork.dataset.wifi + ' ! Internet disponible.</div>';
            connectPanel.style.display = 'none';
            selectedNetwork.style.background = 'var(--success)';
            selectedNetwork.style.color = 'white';
            createConfettiEffect();
            saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
        }
    };
}

function attachBrowserEvents(quizId) {
    if (quizId === 8) {
        document.querySelectorAll('.browser-card').forEach(card => {
            card.addEventListener('click', () => {
                const browserName = card.querySelector('.browser-card-name').textContent;
                document.querySelectorAll('.browser-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                document.getElementById('quizFeedback').innerHTML = `<div class="success-feedback">✅ ${browserName} ouvert ! Navigateur prêt à l'emploi.</div>`;
                createConfettiEffect();
                saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
            });
        });
    } else {
        const goBtn = document.getElementById('browserGoBtnReal');
        const urlInput = document.getElementById('browserUrlReal');
        const searchBtn = document.getElementById('googleSearchBtnReal');
        const searchInput = document.getElementById('googleSearchInputReal');
        
        const performSearch = (url) => {
            document.getElementById('browserContentReal').innerHTML = `<iframe src="${url}" style="width:100%; height:450px; border:none; border-radius:8px; background: white;"></iframe>`;
            document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">✅ Navigation réussie !</div>';
            createConfettiEffect();
            saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
        };
        
        if (goBtn) goBtn.onclick = () => performSearch(urlInput.value);
        if (searchBtn) searchBtn.onclick = () => {
            if (searchInput.value) performSearch(`https://www.google.com/search?q=${encodeURIComponent(searchInput.value)}`);
        };
        if (urlInput) urlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch(urlInput.value);
        });
    }
}

function attachEmailEvents() {
    document.getElementById('composeBtnReal').onclick = () => {
        document.getElementById('composeAreaReal').style.display = 'block';
    };
    document.getElementById('closeComposeBtnReal').onclick = () => {
        document.getElementById('composeAreaReal').style.display = 'none';
    };
    document.getElementById('sendRealEmailBtn').onclick = () => {
        const to = document.getElementById('emailToReal').value;
        const subject = document.getElementById('emailSubjectReal').value;
        if (to && subject) {
            document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">✅ Email envoyé avec succès !</div>';
            createConfettiEffect();
            saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
            document.getElementById('composeAreaReal').style.display = 'none';
        } else {
            document.getElementById('quizFeedback').innerHTML = '<div class="error-feedback">❌ Veuillez remplir le destinataire et l\'objet.</div>';
        }
    };
}

function attachAttachmentEvents() {
    const fileInput = document.getElementById('realFileInputReal');
    const fileInfo = document.getElementById('selectedFileInfoReal');
    const attachmentArea = document.getElementById('attachmentAreaReal');
    
    document.querySelector('.file-selector-btn-real').onclick = () => {
        fileInput.click();
    };
    
    fileInput.onchange = (e) => {
        if (e.target.files.length > 0) {
            fileInfo.innerHTML = `📎 ${e.target.files[0].name} (${(e.target.files[0].size / 1024).toFixed(2)} KB)`;
            attachmentArea.innerHTML = `<div class="attachment-success-real">✅ ${e.target.files[0].name} - Pièce jointe ajoutée</div>`;
        }
    };
    
    document.getElementById('attachConfirmBtnReal').onclick = () => {
        if (fileInput.files.length > 0) {
            document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">✅ Pièce jointe ajoutée avec succès !</div>';
            createConfettiEffect();
            saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
        } else {
            document.getElementById('quizFeedback').innerHTML = '<div class="error-feedback">❌ Veuillez d\'abord choisir un fichier.</div>';
        }
    };
}

function attachWordEvents() {
    const editor = document.getElementById('wordEditorReal');
    const wordCountSpan = document.getElementById('wordCount');
    let savedDocuments = JSON.parse(localStorage.getItem('word_documents') || '[]');
    
    function updateWordCount() {
        const text = editor.innerText || '';
        const words = text.trim().split(/\s+/).length;
        wordCountSpan.textContent = words;
    }
    editor.addEventListener('input', updateWordCount);
    updateWordCount();
    
    const tabs = document.querySelectorAll('.word-tab-real');
    const contents = {
        file: document.getElementById('fileTab'),
        home: document.getElementById('homeTab'),
        insert: document.getElementById('insertTab'),
        layout: document.getElementById('layoutTab')
    };
    
    tabs.forEach(tab => {
        tab.onclick = () => {
            const tabName = tab.dataset.tab;
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            Object.values(contents).forEach(c => { if (c) c.style.display = 'none'; });
            if (contents[tabName]) contents[tabName].style.display = 'block';
        };
    });
    
    document.getElementById('wordBoldBtnReal')?.addEventListener('click', () => document.execCommand('bold'));
    document.getElementById('wordItalicBtnReal')?.addEventListener('click', () => document.execCommand('italic'));
    document.getElementById('wordUnderlineBtnReal')?.addEventListener('click', () => document.execCommand('underline'));
    document.getElementById('fontSelectReal')?.addEventListener('change', (e) => document.execCommand('fontName', false, e.target.value));
    document.getElementById('fontSizeSelectReal')?.addEventListener('change', (e) => document.execCommand('fontSize', false, e.target.value));
    document.getElementById('alignLeftBtnReal')?.addEventListener('click', () => document.execCommand('justifyLeft'));
    document.getElementById('alignCenterBtnReal')?.addEventListener('click', () => document.execCommand('justifyCenter'));
    document.getElementById('alignRightBtnReal')?.addEventListener('click', () => document.execCommand('justifyRight'));
    document.getElementById('alignJustifyBtnReal')?.addEventListener('click', () => document.execCommand('justifyFull'));
    
    document.getElementById('insertImageBtn')?.addEventListener('click', () => {
        const imgUrl = prompt('Entrez l\'URL de l\'image:', 'https://picsum.photos/200/100');
        if (imgUrl) document.execCommand('insertImage', false, imgUrl);
    });
    document.getElementById('insertTableBtn')?.addEventListener('click', () => {
        const rows = prompt('Nombre de lignes:', '3');
        const cols = prompt('Nombre de colonnes:', '3');
        if (rows && cols) {
            let table = '<table border="1" cellpadding="5" style="border-collapse:collapse;">';
            for (let i = 0; i < rows; i++) {
                table += '<tr>';
                for (let j = 0; j < cols; j++) table += '<td>&nbsp;</td>';
                table += '</tr>';
            }
            table += '</table><br>';
            document.execCommand('insertHTML', false, table);
        }
    });
    document.getElementById('insertLinkBtn')?.addEventListener('click', () => {
        const url = prompt('Entrez l\'URL du lien:', 'https://www.google.com');
        if (url) document.execCommand('createLink', false, url);
    });
    
    document.getElementById('pageSetupBtn')?.addEventListener('click', () => {
        alert('Format de page: A4, Marges: Normales');
    });
    document.getElementById('columnsBtn')?.addEventListener('click', () => {
        editor.style.columnCount = editor.style.columnCount === '2' ? '1' : '2';
    });
    document.getElementById('pageColorBtn')?.addEventListener('click', () => {
        const colors = ['#ffffff', '#f0f0f0', '#e8f4f8', '#fef9e8'];
        const currentColor = editor.style.backgroundColor;
        const newColor = colors[(colors.indexOf(currentColor) + 1) % colors.length];
        editor.style.backgroundColor = newColor;
    });
    
    document.getElementById('saveDocBtn')?.addEventListener('click', () => {
        const docName = prompt('Nom du document:', 'Document_' + new Date().getTime());
        if (docName) {
            const docContent = editor.innerHTML;
            savedDocuments.push({ name: docName + '.html', content: docContent, date: new Date().toLocaleString() });
            localStorage.setItem('word_documents', JSON.stringify(savedDocuments));
            document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">✅ Document enregistré ! Retrouvez-le dans "Gérer les fichiers".</div>';
            createConfettiEffect();
            saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
        }
    });
    
    document.getElementById('saveAsDocBtn')?.addEventListener('click', () => {
        const docName = prompt('Nom du document:', 'Document_' + new Date().getTime());
        if (docName) {
            const docContent = editor.innerHTML;
            savedDocuments.push({ name: docName + '.html', content: docContent, date: new Date().toLocaleString() });
            localStorage.setItem('word_documents', JSON.stringify(savedDocuments));
            document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">✅ Document enregistré sous "' + docName + '" !</div>';
            createConfettiEffect();
            saveInteractiveQuizScore(currentInteractiveQuiz.lessonId, true);
        }
    });
    
    document.getElementById('newDocBtn')?.addEventListener('click', () => {
        if (confirm('Voulez-vous créer un nouveau document ? Les modifications non enregistrées seront perdues.')) {
            editor.innerHTML = '<p>Nouveau document</p>';
            document.getElementById('quizFeedback').innerHTML = '<div class="success-feedback">✅ Nouveau document créé !</div>';
        }
    });
}

function saveInteractiveQuizScore(lessonId, success) {
    if (success) {
        let interactiveScores = JSON.parse(localStorage.getItem('interactive_quiz_scores') || '{}');
        if (!interactiveScores[lessonId]) {
            interactiveScores[lessonId] = 100;
            localStorage.setItem('interactive_quiz_scores', JSON.stringify(interactiveScores));
            showToast('🎉 Quiz animé réussi !');
            updateAllDisplays();
        }
    }
}

function createConfettiEffect() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
        confetti.style.position = 'fixed';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '2000';
        confetti.style.pointerEvents = 'none';
        confetti.style.animation = 'confetti 1s ease-out forwards';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 1000);
    }
}

function showToast(msg) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

window.renderAnimationsGrid = renderAnimationsGrid;
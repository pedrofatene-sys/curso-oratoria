// Lista de vídeos do YouTube (IDs extraídos das URLs)
const channels = [
    { id: 'X7QScx7B9So', name: 'Curso de Oratória: Como Falar Bem em Público' },
    { id: '3enH6a6IgNQ', name: 'Volume, Velocidade e Pausas na Fala' },
    { id: 'mVKOU7GgVOU', name: 'Dicas de expressividade e dicção em oratória' },
    { id: 'd44Gc0WQdwQ', name: 'Dicas de expressão corporal em palestras' },
    { id: 'b2M8ZyaAHNE', name: 'Como realizar aberturas e encerramentos de qualidade' },
    { id: 'RmSVHOqlS0I', name: 'Dicas de Oratória para Falar em Público' },
    { id: 'vICqm-PBeiM', name: 'Como Lidar com Plateias Difíceis na Oratória?' },
    { id: 'u5QQZCm2RGM', name: 'Importância da Oratória' },
    { id: 'fjmoBxkI4PQ', name: 'Como Melhorar a Comunicação em Público' },
    { id: 'AU4BKcsv00Y', name: 'Comunicação em Entrevistas de Emprego' },
    { id: 'aJxyKejnaTI', name: 'Comunicação e Assertividade' },
    { id: '4pzY8hfxot4', name: 'O poder do Storytelling em uma Apresentação' },
    { id: 'DJgwmn6L_o8', name: 'Como manter a plateia atenta' },
    { id: '2qah7y028vc', name: '😥 Como eliminar o nervosismo ao falar em público' },
    { id: 'zrlmdnZFlF8', name: 'Como eliminar o NÉ das apresentações' },
    { id: 'YSIimCe3uoo', name: 'Como se comunicar com seu cliente ideal?' },
    { id: 'GjBf0v6m-po', name: 'O Que Fazer Quando Ficar Apertado Em Uma Apresentação?' },
    { id: 'pe0imzetSz4', name: 'TCC - Como Fazer Apresentações na Faculdade' },
    { id: 'GK2x7-lqrIE', name: 'Crie autoridade com seus vídeos para redes sociais' },
    { id: 'zqJrx5HYpWY', name: 'Imagem no Marketing Pessoal' },
    { id: 'JvhBeI6gaMU', name: 'Oratória: Foco no público' },
    { id: 'vk6yNCeD1Ow', name: '🤦‍♂️ Como um tímido consegue falar em público? Veja dicas para reduzir a ansiedade na oratória.' },
    { id: 'urTYAyc7Y7s', name: '🤔 Quais as vantagens de ser tímido para a oratória? Saiba o que há de bom em ser introvertido.' },
    { id: 'I1gMYbVmq8U', name: 'O que fazer com a confusão mental na oratória? 😵' },
    { id: 'G7szKTM2ptI', name: 'Oratória: Como usar corretamente o microfone em palestras e apresentações' },
    { id: '-XEReXREyuU', name: 'Oratória para estudantes: falar bem em público na escola e na faculdade' },
    { id: 'AQKoN_hCDls', name: 'Dicas de Oratória para Fazer Apresentações em Grupo' },
    { id: 'rAyRCnyeMWY', name: 'Como Responder Perguntas da Platéia? Dicas de oratória para suas apresentações.' },
    { id: '5XsEQyLFzjQ', name: '3 Gestos Poderosos ao Falar em Público para Conquistar Sua Plateia na Oratória' },
    { id: 'yp7GhES2Aqg', name: 'Erros na oratória. Como evitar estas falhas ao falar em público.' },
    { id: '8u5lFA8fyaY', name: 'Como se movimentar em uma apresentação. Âncoras de palco em sua oratória.' },
    { id: 'VNG70umZ0mk', name: 'Dica de Oratória: Como Responder Perguntas da Plateia' },
    { id: 'HzoghCnwYNo', name: 'Como se apresentar bem em videoconferências, entrevistas em vídeo e reuniões por skype' },
    { id: 'iY5F2ukA9ng', name: 'LIVE - Como Vencer o Medo de FALHAR em Público' },
    { id: 'AYKmUyIuv-s', name: 'Qual é a importância da oratória nos dias de hoje? Ainda é necessária?' },
    { id: 't2esHiuF5YU', name: 'Como um tímido consegue melhorar sua comunicação?' },
    { id: '0s2fCZs0hgQ', name: '4 Dicas para Acabar com a Ansiedade ao Falar em Público' },
    { id: 'vio7HWvLPxs', name: 'Como Adotar o Mindset Adequado para se Apresentar em Vídeos' },
    { id: 'nCKh1-8uins', name: 'Oratória: Como manter a CALMA em uma apresentação?' },
    { id: 'y_h6C-oQJn8', name: 'Como fazer apresentações em outros idiomas - dicas de oratória' },
    { id: '4R1TqM5itxg', name: 'Como saber se eu mandei bem na minha apresentação?' },
    { id: 'ivqZguoWYtY', name: '3 Dicas para Aberturas em sua Oratória' },
    { id: '50TCcHV70-E', name: '3 Dicas para Fechar Bem uma Reunião na Empresa' },
    { id: 'j04SbkcjbwU', name: 'Oratória é um dom? Ou podemos desenvolver?' },
    { id: '9VL4IYdfDeQ', name: 'LIVE - Como Vencer a TIMIDEZ' },
    { id: 'aoltfin2XRA', name: 'Postura Corporal: O que fazer com as pernas em uma apresentação' },
    { id: 'dNrJO5fGqU8', name: 'Como desenvolver o autoconhecimento, a autoestima e a oratória' },
    { id: 'Ly2xIcL4hQU', name: 'Dicas sobre intensidade da voz na oratória' },
    { id: 'aqVytZMgvAY', name: 'Oratória: Qual é a linguagem corporal ideal para se apresentar em palestras' },
    { id: 'PRPF0YdaOYk', name: 'Oratória: Improviso através da conexão de ideias' },
    { id: 'ipcjjjw7Uyk', name: 'Como fazer homenagens impactantes e como receber saudações' },
    { id: 'DvWLHQXzA5o', name: 'Elimine o \'né\' quando falar em público' },
    { id: 'R3AzrR2z6js', name: 'Como fazer e agradecer homenagens' },
    { id: 'sZLjG6Ookoo', name: 'Faça uma abertura fantástica em sua apresentação' },
    { id: '_kPgHpfwMUQ', name: 'Evite usar NÃO em sua comunicação. Fale de maneira afirmativa' },
    { id: 'RIFrmoT8Ml4', name: 'Como funciona um bom curso de oratória e comunicação em público?' },
    { id: 'lRE4vU2V_dE', name: 'Moça se apaixona por presidiário | Casos de Família (21/08/20)' },
    { id: 'XQxCUaOwf70', name: 'Como a Oratória Impacta na Autoestima... e vice versa.' },
    { id: 'WJY6jmVKpRs', name: 'Oratória: 3 Causas do Medo de Falar em Público' },
    { id: 'vUXypFPOScc', name: 'O medo de "falhar" bloqueia sua oratória?' },
    { id: 'r1Wn4NuHKoU', name: 'O que fazer quando der branco na apresentação?' },
    { id: 'FjBIpQCFeHo', name: 'O que a sua linguagem corporal está comunicando?' },
    { id: '-1pH5JlQITQ', name: 'Qual é a velocidade ideal para falar em público?' },
    { id: 'jA7IEP2Z08E', name: 'Uso de Pausas nas Apresentações' },
    { id: 'U-hxqqMBEyU', name: 'Oratória: Cuidados com a Voz' },
    { id: 'UUzRxLGBfHY', name: 'Dicas de Oratória para expandir sua influência e liderança' },
    { id: '5CSXTmgdfWA', name: 'Oratória para políticos' },
    { id: 'Go52CIDZMm0', name: 'Dicas de oratória para não ficar nervoso em apresentações' },
    { id: 'xd4Tq868KVs', name: 'Existem segredos em um vendedor?' },
    { id: 'g2he1L8w28g', name: 'Adapte o seu discurso conforme seu público' },
    { id: 'st_vY44Nzco', name: 'Como puxar assunto e iniciar uma conversa' },
    { id: 'bRTPoLis8-w', name: 'Dica de Oratória: Palestra não é um Monólogo' },
    { id: 'ux7bP8TrvNY', name: 'O básico bem feito na Oratória' },
    { id: '-NUdldORu04', name: 'Importância de se Gravar para Melhorar a Oratória' },
    { id: 'tf10-5aXHNM', name: 'Ansiedade ao falar em público? Pare de tentar se acalmar' },
    { id: 'oBj4HjVuzw8', name: 'O erro de tentar ficar calmo em apresentações' }
];

// Estado atual
let currentChannel = 0;
let currentVolume = 100;
let isMuted = false;
let isPlaying = true;

// Elementos DOM
const iframe = document.getElementById('youtubePlayer');
const channelNumberDisplay = document.getElementById('channelNumber');
const channelListContainer = document.getElementById('channelListContainer');

// Botões de controle
const channelUpBtn = document.getElementById('channelUp');
const channelDownBtn = document.getElementById('channelDown');
const volumeUpBtn = document.getElementById('volumeUp');
const volumeDownBtn = document.getElementById('volumeDown');
const playPauseBtn = document.getElementById('playPause');
const stopBtn = document.getElementById('stop');
const muteBtn = document.getElementById('mute');

// Variável para player do YouTube API
let player;

// Carregar API do YouTube
function loadYouTubeAPI() {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// Callback quando a API do YouTube está pronta
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtubePlayer', {
        videoId: channels[currentChannel].id,
        playerVars: {
            'playsinline': 1,
            'enablejsapi': 1,
            'controls': 1,
            'modestbranding': 1,
            'rel': 0
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

// Quando o player está pronto
function onPlayerReady(event) {
    updateChannelDisplay();
    createChannelList();
    player.setVolume(currentVolume);
}

// Quando o estado do player muda
function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
        isPlaying = true;
    } else if (event.data === YT.PlayerState.PAUSED) {
        isPlaying = false;
    }
}

// Atualizar display do canal
function updateChannelDisplay() {
    const channelNum = (currentChannel + 1).toString().padStart(2, '0');
    channelNumberDisplay.textContent = channelNum;
    
    // Atualizar lista de canais
    updateChannelListActive();
}

// Criar lista de canais
function createChannelList() {
    channelListContainer.innerHTML = '';
    
    channels.forEach((channel, index) => {
        const channelItem = document.createElement('div');
        channelItem.className = 'channel-item';
        if (index === currentChannel) {
            channelItem.classList.add('active');
        }
        
        const channelNum = document.createElement('span');
        channelNum.className = 'channel-num';
        channelNum.textContent = `Aula ${(index + 1).toString().padStart(2, '0')}`;
        
        const channelName = document.createElement('span');
        channelName.textContent = channel.name;
        
        channelItem.appendChild(channelNum);
        channelItem.appendChild(channelName);
        
        channelItem.addEventListener('click', () => {
            changeChannel(index);
        });
        
        channelListContainer.appendChild(channelItem);
    });
}

// Atualizar item ativo na lista de canais
function updateChannelListActive() {
    const items = document.querySelectorAll('.channel-item');
    items.forEach((item, index) => {
        if (index === currentChannel) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Mudar canal
function changeChannel(newChannel) {
    if (newChannel >= 0 && newChannel < channels.length) {
        currentChannel = newChannel;
        if (player && player.loadVideoById) {
            player.loadVideoById(channels[currentChannel].id);
        }
        updateChannelDisplay();
        
        // Efeito visual de mudança de canal
        addChannelChangeEffect();
    }
}

// Efeito visual de mudança de canal
function addChannelChangeEffect() {
    const screenGlass = document.querySelector('.screen-glass');
    screenGlass.style.opacity = '0.3';
    setTimeout(() => {
        screenGlass.style.opacity = '1';
    }, 200);
}

// Canal anterior
function channelUp() {
    const newChannel = currentChannel - 1;
    if (newChannel < 0) {
        changeChannel(channels.length - 1);
    } else {
        changeChannel(newChannel);
    }
}

// Próximo canal
function channelDown() {
    const newChannel = currentChannel + 1;
    if (newChannel >= channels.length) {
        changeChannel(0);
    } else {
        changeChannel(newChannel);
    }
}

// Aumentar volume
function volumeUp() {
    if (currentVolume < 100) {
        currentVolume = Math.min(100, currentVolume + 10);
        if (player && player.setVolume) {
            player.setVolume(currentVolume);
            if (isMuted) {
                player.unMute();
                isMuted = false;
                updateMuteButton();
            }
        }
        showVolumeNotification(currentVolume);
    }
}

// Diminuir volume
function volumeDown() {
    if (currentVolume > 0) {
        currentVolume = Math.max(0, currentVolume - 10);
        if (player && player.setVolume) {
            player.setVolume(currentVolume);
        }
        showVolumeNotification(currentVolume);
    }
}

// Toggle Play/Pause
function togglePlayPause() {
    if (player && player.getPlayerState) {
        const state = player.getPlayerState();
        if (state === YT.PlayerState.PLAYING) {
            player.pauseVideo();
            isPlaying = false;
        } else {
            player.playVideo();
            isPlaying = true;
        }
    }
}

// Parar vídeo
function stopVideo() {
    if (player && player.stopVideo) {
        player.stopVideo();
        isPlaying = false;
    }
}

// Toggle Mute
function toggleMute() {
    if (player) {
        if (isMuted) {
            player.unMute();
            isMuted = false;
        } else {
            player.mute();
            isMuted = true;
        }
        updateMuteButton();
    }
}

// Atualizar botão de mute
function updateMuteButton() {
    if (isMuted) {
        muteBtn.innerHTML = '🔇';
    } else {
        muteBtn.innerHTML = '🔊';
    }
}

// Mostrar notificação de volume
function showVolumeNotification(volume) {
    // Remove notificação existente
    const existingNotification = document.querySelector('.volume-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = 'volume-notification';
    notification.textContent = `Volume: ${volume}%`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: #00ff00;
        padding: 15px 25px;
        border-radius: 10px;
        font-size: 12px;
        z-index: 1000;
        animation: fadeInOut 2s ease-in-out;
        border: 2px solid #00ff00;
        box-shadow: 0 0 20px rgba(0, 255, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Event Listeners
channelUpBtn.addEventListener('click', channelUp);
channelDownBtn.addEventListener('click', channelDown);
volumeUpBtn.addEventListener('click', volumeUp);
volumeDownBtn.addEventListener('click', volumeDown);
playPauseBtn.addEventListener('click', togglePlayPause);
stopBtn.addEventListener('click', stopVideo);
muteBtn.addEventListener('click', toggleMute);

// Atalhos de teclado
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowUp':
            e.preventDefault();
            channelUp();
            break;
        case 'ArrowDown':
            e.preventDefault();
            channelDown();
            break;
        case 'ArrowRight':
            e.preventDefault();
            volumeUp();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            volumeDown();
            break;
        case ' ':
            e.preventDefault();
            togglePlayPause();
            break;
        case 'm':
        case 'M':
            e.preventDefault();
            toggleMute();
            break;
        case 's':
        case 'S':
            e.preventDefault();
            stopVideo();
            break;
    }
});

// Adicionar CSS para animação de notificação
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% {
            opacity: 0;
            transform: translateY(-20px);
        }
        20% {
            opacity: 1;
            transform: translateY(0);
        }
        80% {
            opacity: 1;
            transform: translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Inicializar quando a página carregar
window.addEventListener('load', () => {
    loadYouTubeAPI();
});

// Tornar a função disponível globalmente para a API do YouTube
window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;

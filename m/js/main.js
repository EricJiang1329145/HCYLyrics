// 手机版主页面逻辑
class MobileLyricApp {
    constructor() {
        this.songList = [];
        this.currentSong = null;
        this.init();
    }

    init() {
        // 初始化事件监听
        this.setupEventListeners();
        // 加载歌曲列表
        this.loadSongList();
        // 初始化回到顶部按钮
        this.initBackToTop();
    }

    setupEventListeners() {
        // 返回按钮点击事件
        document.getElementById('back-btn').addEventListener('click', () => {
            this.showSongList();
        });

        // 下载按钮点击事件（可选的触摸反馈）
        const downloadBtn = document.getElementById('download-link');
        if (downloadBtn) {
            downloadBtn.addEventListener('touchstart', (e) => {
                e.currentTarget.style.transform = 'scale(0.95)';
            });
            downloadBtn.addEventListener('touchend', (e) => {
                e.currentTarget.style.transform = 'scale(1)';
            });
        }
    }

    async loadSongList() {
        const songContainer = document.getElementById('song-container');
        songContainer.innerHTML = '<div class="loading">加载中...</div>';

        try {
            // 获取歌曲文件列表
            const songFiles = this.getSongFiles();
            
            this.songList = songFiles.map(file => {
                const title = file.replace('.txt', '');
                return {
                    title: title,
                    file: file
                };
            });

            this.renderSongList();
        } catch (error) {
            console.error('加载歌曲列表失败:', error);
            songContainer.innerHTML = '<div class="error">加载失败，请刷新页面重试</div>';
        }
    }

    getSongFiles() {
        // 返回歌曲文件列表
        return [
            '齐天.txt',
            '光年之外.txt',
            '烟火里的尘埃.txt',
            '异类.txt',
            '寒鸦少年.txt'
        ];
    }

    renderSongList() {
        const songContainer = document.getElementById('song-container');
        songContainer.innerHTML = '';

        if (this.songList.length === 0) {
            songContainer.innerHTML = '<div class="empty">暂无歌词文件</div>';
            return;
        }

        this.songList.forEach((song, index) => {
            const songItem = document.createElement('div');
            songItem.className = 'song-item';
            songItem.innerHTML = `
                <h3>${song.title}</h3>
                <p>点击查看歌词</p>
            `;

            // 添加触摸反馈
            songItem.addEventListener('touchstart', () => {
                songItem.style.transform = 'scale(0.98)';
            });
            songItem.addEventListener('touchend', () => {
                songItem.style.transform = 'scale(1)';
            });

            // 添加点击事件
            songItem.addEventListener('click', () => {
                this.showLyricDetail(song);
            });

            // 添加动画延迟
            songItem.style.animationDelay = `${0.1 * index}s`;
            songItem.style.animation = 'fadeInUp 0.5s ease-out both';

            songContainer.appendChild(songItem);
        });
    }

    async showLyricDetail(song) {
        this.currentSong = song;
        
        // 隐藏歌曲列表，显示歌词详情
        document.getElementById('song-list').classList.add('hidden');
        document.getElementById('lyric-detail').classList.remove('hidden');

        // 更新歌曲标题
        document.getElementById('detail-title').textContent = song.title;

        // 更新下载链接
        const downloadLink = document.getElementById('download-link');
        downloadLink.href = `../lyrics/${song.file}`;
        downloadLink.download = song.file;

        // 加载歌词内容
        const lyricContent = document.getElementById('lyric-content');
        lyricContent.innerHTML = '<div class="loading">加载中...</div>';

        try {
            const response = await fetch(`../lyrics/${song.file}`);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            
            const content = await response.text();
            this.renderLyricContent(content);
        } catch (error) {
            console.error('加载歌词失败:', error);
            lyricContent.innerHTML = '<div class="error">加载歌词失败，请重试</div>';
        }
    }

    renderLyricContent(content) {
        const lyricContent = document.getElementById('lyric-content');
        
        // 解析歌词内容
        let title = '';
        let lyrics = '';

        if (content.startsWith('# ')) {
            const lines = content.split('\n');
            title = lines[0].substring(2).trim();
            lyrics = lines.slice(2).join('\n').trim();
        } else {
            lyrics = content;
        }

        lyricContent.innerHTML = `
            ${title ? `<h3>${title}</h3>` : ''}
            <div class="lyrics-text">${lyrics}</div>
        `;
    }

    showSongList() {
        // 隐藏歌词详情，显示歌曲列表
        document.getElementById('lyric-detail').classList.add('hidden');
        document.getElementById('song-list').classList.remove('hidden');
        this.currentSong = null;
        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    initBackToTop() {
        const backToTopButton = document.querySelector('.back-to-top');
        if (!backToTopButton) return;

        // 滚动监听
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 200) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });

        // 点击事件
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // 触摸反馈
        backToTopButton.addEventListener('touchstart', (e) => {
            e.currentTarget.style.transform = 'scale(0.9)';
        });
        backToTopButton.addEventListener('touchend', (e) => {
            e.currentTarget.style.transform = 'scale(1)';
        });
    }
}

// 初始化应用
window.addEventListener('DOMContentLoaded', () => {
    new MobileLyricApp();
});

// 辅助函数：生成下载链接
function downloadLyric(songTitle, lyrics) {
    const blob = new Blob([lyrics], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${songTitle}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

// 触摸设备优化
if ('ontouchstart' in window) {
    // 为所有可点击元素添加触摸反馈
    document.addEventListener('touchstart', function(e) {
        if (e.target.classList.contains('interactive') || 
            e.target.classList.contains('song-item') || 
            e.target.classList.contains('btn')) {
            e.target.style.transform = 'scale(0.98)';
        }
    });

    document.addEventListener('touchend', function(e) {
        if (e.target.classList.contains('interactive') || 
            e.target.classList.contains('song-item') || 
            e.target.classList.contains('btn')) {
            e.target.style.transform = 'scale(1)';
        }
    });
}

// 性能优化：减少滚动事件的触发频率
function throttle(func, wait) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        if (!timeout) {
            timeout = setTimeout(function() {
                timeout = null;
                func.apply(context, args);
            }, wait);
        }
    };
}

// 应用节流函数到滚动事件
const throttledScroll = throttle(function() {
    // 这里可以添加滚动时的逻辑
}, 16); // 约60fps

window.addEventListener('scroll', throttledScroll);

// 页面可见性API：优化页面在后台时的性能
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // 页面在后台，暂停不必要的动画或操作
    } else {
        // 页面在前台，恢复动画或操作
    }
});
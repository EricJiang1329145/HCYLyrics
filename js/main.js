// 主页面逻辑
class LyricApp {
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
    }

    setupEventListeners() {
        // 返回按钮点击事件
        document.getElementById('back-btn').addEventListener('click', () => {
            this.showSongList();
        });
    }

    async loadSongList() {
        const songContainer = document.getElementById('song-container');
        songContainer.innerHTML = '<div class="loading">加载中...</div>';

        try {
            // 注意：这里需要根据实际部署环境调整
            // 在本地开发环境中，我们可以使用Python服务器提供文件列表
            // 在Cloudflare Workers中，需要在部署时预先知道文件列表
            
            // 临时解决方案：直接指定歌曲文件列表
            // 实际使用时，需要通过Python管理工具生成的文件来动态加载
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
        // 这里应该返回实际的歌曲文件列表
        // 临时解决方案：返回示例歌曲文件
        // 实际使用时，需要根据lyrics目录下的文件动态生成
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

        this.songList.forEach(song => {
            const songItem = document.createElement('div');
            songItem.className = 'song-item';
            songItem.innerHTML = `
                <h3>${song.title}</h3>
                <p>点击查看歌词</p>
            `;

            songItem.addEventListener('click', () => {
                this.showLyricDetail(song);
            });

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
        downloadLink.href = `lyrics/${song.file}`;
        downloadLink.download = song.file;

        // 加载歌词内容
        const lyricContent = document.getElementById('lyric-content');
        lyricContent.innerHTML = '<div class="loading">加载中...</div>';

        try {
            const response = await fetch(`lyrics/${song.file}`);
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
        // 假设歌词文件格式为：# 歌曲标题
        // 
        // 歌词内容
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
    }
}

// 初始化应用
window.addEventListener('DOMContentLoaded', () => {
    new LyricApp();
    initBackToTopButton();
});

// 回到顶部按钮功能
function initBackToTopButton() {
    const backToTopButton = document.createElement('button');
    backToTopButton.className = 'back-to-top';
    backToTopButton.innerHTML = '↑';
    backToTopButton.setAttribute('aria-label', '回到顶部');
    document.body.appendChild(backToTopButton);

    // 滚动监听
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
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
}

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

// Cloudflare Workers脚本
// 用于部署华晨宇歌词静态网站

// 推荐部署方案：使用Cloudflare Pages
// Cloudflare Pages更适合静态网站部署，操作简单，无需手动配置KV存储

// 以下是Cloudflare Pages的部署步骤：
// 1. 登录Cloudflare账户
// 2. 进入Pages页面
// 3. 点击"Create a project"
// 4. 选择"Connect to Git"
// 5. 选择你的代码仓库
// 6. 配置构建选项：
//    - Framework preset: None
//    - Build command: 留空
//    - Build output directory: 留空
// 7. 点击"Save and Deploy"

// 如果你仍然想使用Cloudflare Workers部署，可以参考以下代码：

// 处理请求
async function handleRequest(request) {
  const url = new URL(request.url);
  const path = url.pathname;
  
  // 简单的路由处理
  if (path === '/') {
    return new Response(
      `<!DOCTYPE html>
      <html lang="zh-CN">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>华晨宇歌词集</title>
        <link rel="stylesheet" href="/css/style.css">
      </head>
      <body>
        <header>
          <h1>华晨宇歌词集</h1>
          <p>收集和分享华晨宇的经典歌词</p>
        </header>
        <main>
          <section id="song-list">
            <h2>歌曲列表</h2>
            <div class="song-container">
              <div class="song-item">
                <h3>齐天</h3>
                <p>点击查看歌词</p>
              </div>
              <div class="song-item">
                <h3>光年之外</h3>
                <p>点击查看歌词</p>
              </div>
              <div class="song-item">
                <h3>烟火里的尘埃</h3>
                <p>点击查看歌词</p>
              </div>
              <div class="song-item">
                <h3>异类</h3>
                <p>点击查看歌词</p>
              </div>
              <div class="song-item">
                <h3>寒鸦少年</h3>
                <p>点击查看歌词</p>
              </div>
            </div>
          </section>
        </main>
        <footer>
          <p>© 2024 华晨宇歌词集 | 仅供个人学习使用</p>
        </footer>
        <script src="/js/main.js"></script>
      </body>
      </html>`,
      {
        headers: {
          'Content-Type': 'text/html'
        }
      }
    );
  }
  
  // 返回404
  return new Response('Not Found', {
    status: 404,
    headers: {
      'Content-Type': 'text/plain'
    }
  });
}

// 监听请求
addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

// 部署建议：
// 1. 首选：使用Cloudflare Pages部署，操作简单，适合静态网站
// 2. 备选：使用Cloudflare Workers + KV存储，需要手动配置资源

// Cloudflare Pages优势：
// - 自动构建和部署
// - 支持Git集成
// - 无需手动配置资源路由
// - 免费计划足够使用

// 部署前请确保：
// - 所有文件已正确创建
// - 示例歌词文件已添加到lyrics目录
// - Python管理工具已测试可用

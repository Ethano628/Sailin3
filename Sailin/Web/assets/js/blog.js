/**
 * 博客与资源中心页面脚本
 */

document.addEventListener('DOMContentLoaded', function() {
  // 初始化动画效果
  initAnimations();
  
  // 初始化搜索功能
  initSearch();
  
  // 初始化分类筛选
  initCategoryFilter();
  
  // 初始化标签筛选
  initTagFilter();
  
  // 初始化资源下载
  initResourceDownload();
  
  // 初始化订阅表单
  initSubscribeForm();
});

/**
 * 初始化动画效果
 */
function initAnimations() {
  // 当元素进入视口时添加动画效果
  const animatedElements = document.querySelectorAll('.fade-in, .fade-up, .fade-right');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });
  
  animatedElements.forEach(element => {
    observer.observe(element);
  });
}

/**
 * 初始化搜索功能
 */
function initSearch() {
  const searchForm = document.querySelector('.search-form');
  const searchInput = document.querySelector('.search-input');
  
  if (searchForm) {
    searchForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const searchTerm = searchInput.value.trim();
      if (searchTerm.length < 2) {
        showNotification('请输入至少2个字符进行搜索', 'warning');
        return;
      }
      
      // 模拟搜索功能 - 实际项目中应替换为真实的搜索API调用
      console.log('搜索关键词:', searchTerm);
      showNotification(`正在搜索: "${searchTerm}"`, 'info');
      
      // 模拟搜索结果 - 实际项目中应替换为真实的搜索结果处理
      setTimeout(() => {
        // 这里应该是处理搜索结果的代码
        // 例如更新DOM显示搜索结果
        showNotification(`找到5篇与 "${searchTerm}" 相关的文章`, 'success');
      }, 1000);
    });
  }
}

/**
 * 初始化分类筛选
 */
function initCategoryFilter() {
  const categoryLinks = document.querySelectorAll('.categories-list a');
  
  categoryLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const category = this.textContent.split('(')[0].trim();
      
      // 模拟分类筛选 - 实际项目中应替换为真实的筛选逻辑
      console.log('选择分类:', category);
      showNotification(`正在加载 "${category}" 分类的文章`, 'info');
      
      // 模拟加载结果 - 实际项目中应替换为真实的数据加载
      setTimeout(() => {
        // 这里应该是处理分类筛选结果的代码
        showNotification(`已加载 "${category}" 分类的文章`, 'success');
      }, 800);
    });
  });
}

/**
 * 初始化标签筛选
 */
function initTagFilter() {
  const tagLinks = document.querySelectorAll('.tags-cloud a');
  
  tagLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const tag = this.textContent.trim();
      
      // 模拟标签筛选 - 实际项目中应替换为真实的筛选逻辑
      console.log('选择标签:', tag);
      showNotification(`正在加载含有 "${tag}" 标签的文章`, 'info');
      
      // 模拟加载结果 - 实际项目中应替换为真实的数据加载
      setTimeout(() => {
        // 这里应该是处理标签筛选结果的代码
        showNotification(`已加载含有 "${tag}" 标签的文章`, 'success');
      }, 800);
    });
  });
}

/**
 * 初始化资源下载
 */
function initResourceDownload() {
  const downloadButtons = document.querySelectorAll('.resource-card .btn');
  
  downloadButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      
      const resourceName = this.closest('.resource-card').querySelector('h3').textContent;
      
      // 模拟下载功能 - 实际项目中应替换为真实的下载逻辑
      console.log('下载资源:', resourceName);
      showNotification(`正在准备下载: ${resourceName}`, 'info');
      
      // 模拟下载过程 - 实际项目中应替换为真实的下载处理
      setTimeout(() => {
        // 这里应该是处理下载的代码
        showNotification(`${resourceName} 下载已开始`, 'success');
        
        // 模拟下载文件 - 实际项目中应替换为真实的文件下载
        // 例如创建一个隐藏的a标签并触发点击
        const link = document.createElement('a');
        link.href = '#'; // 实际项目中应替换为真实的文件URL
        link.download = resourceName.replace(/\s+/g, '-').toLowerCase() + '.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, 1500);
    });
  });
}

/**
 * 初始化订阅表单
 */
function initSubscribeForm() {
  const subscribeForm = document.querySelector('.subscribe-form');
  
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput.value.trim();
      
      if (!isValidEmail(email)) {
        showNotification('请输入有效的电子邮箱地址', 'warning');
        return;
      }
      
      // 模拟订阅功能 - 实际项目中应替换为真实的API调用
      console.log('订阅邮箱:', email);
      showNotification('正在处理您的订阅请求...', 'info');
      
      // 模拟API响应 - 实际项目中应替换为真实的API响应处理
      setTimeout(() => {
        showNotification('感谢您的订阅！我们将定期发送最新资讯到您的邮箱。', 'success');
        emailInput.value = '';
      }, 1000);
    });
  }
}

/**
 * 验证邮箱格式
 * @param {string} email - 邮箱地址
 * @returns {boolean} - 是否为有效邮箱
 */
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * 显示通知消息
 * @param {string} message - 消息内容
 * @param {string} type - 消息类型 (success, info, warning, error)
 */
function showNotification(message, type = 'info') {
  // 检查是否已存在通知容器
  let notificationContainer = document.querySelector('.notification-container');
  
  // 如果不存在，创建一个
  if (!notificationContainer) {
    notificationContainer = document.createElement('div');
    notificationContainer.className = 'notification-container';
    document.body.appendChild(notificationContainer);
  }
  
  // 创建通知元素
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="notification-icon"></i>
      <p>${message}</p>
    </div>
    <button class="notification-close">&times;</button>
  `;
  
  // 添加到容器
  notificationContainer.appendChild(notification);
  
  // 设置图标
  const icon = notification.querySelector('.notification-icon');
  switch (type) {
    case 'success':
      icon.innerHTML = '✓';
      break;
    case 'warning':
      icon.innerHTML = '!';
      break;
    case 'error':
      icon.innerHTML = '✕';
      break;
    default:
      icon.innerHTML = 'i';
  }
  
  // 添加关闭按钮事件
  const closeButton = notification.querySelector('.notification-close');
  closeButton.addEventListener('click', function() {
    notification.classList.add('notification-hiding');
    setTimeout(() => {
      notificationContainer.removeChild(notification);
    }, 300);
  });
  
  // 自动关闭
  setTimeout(() => {
    if (notification.parentNode) {
      notification.classList.add('notification-hiding');
      setTimeout(() => {
        if (notification.parentNode) {
          notificationContainer.removeChild(notification);
        }
      }, 300);
    }
  }, 5000);
  
  // 显示通知
  setTimeout(() => {
    notification.classList.add('notification-show');
  }, 10);
}

/**
 * 分页功能
 * @param {number} page - 页码
 */
function goToPage(page) {
  // 模拟分页功能 - 实际项目中应替换为真实的分页逻辑
  console.log('跳转到页面:', page);
  showNotification(`正在加载第 ${page} 页`, 'info');
  
  // 模拟页面加载 - 实际项目中应替换为真实的页面加载
  setTimeout(() => {
    // 这里应该是处理分页的代码
    showNotification(`已加载第 ${page} 页内容`, 'success');
    
    // 更新URL - 实际项目中可能需要更复杂的URL处理
    const url = new URL(window.location);
    url.searchParams.set('page', page);
    window.history.pushState({}, '', url);
    
    // 滚动到页面顶部
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, 800);
}

/**
 * 文章分享功能
 * @param {string} platform - 分享平台
 * @param {string} url - 分享链接
 * @param {string} title - 分享标题
 */
function sharePost(platform, url, title) {
  // 获取当前页面URL
  url = url || window.location.href;
  title = title || document.title;
  
  let shareUrl;
  
  switch (platform) {
    case 'facebook':
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
      break;
    case 'twitter':
      shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
      break;
    case 'linkedin':
      shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
      break;
    case 'whatsapp':
      shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + url)}`;
      break;
    case 'wechat':
      // 微信分享通常需要使用微信SDK或显示二维码
      alert('请打开微信，使用"扫一扫"功能扫描二维码分享。');
      // 这里应该是生成二维码的代码
      return;
    default:
      return;
  }
  
  // 打开分享窗口
  window.open(shareUrl, '_blank', 'width=600,height=400');
}
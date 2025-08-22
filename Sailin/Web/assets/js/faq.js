/**
 * FAQ页面JavaScript功能
 */

document.addEventListener('DOMContentLoaded', function() {
  // 初始化FAQ分类切换
  initFaqCategories();
  
  // 初始化FAQ问答折叠
  initFaqAccordion();
  
  // 初始化FAQ搜索功能
  initFaqSearch();
  
  // 初始化动画效果
  initAnimations();
});

/**
 * 初始化FAQ分类切换功能
 */
function initFaqCategories() {
  const categoryLinks = document.querySelectorAll('.faq-category');
  const faqGroups = document.querySelectorAll('.faq-group');
  
  categoryLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // 移除所有分类的active类
      categoryLinks.forEach(item => item.classList.remove('active'));
      
      // 为当前点击的分类添加active类
      this.classList.add('active');
      
      // 获取目标分类ID
      const targetId = this.getAttribute('href').substring(1);
      
      // 隐藏所有FAQ组
      faqGroups.forEach(group => group.classList.remove('active'));
      
      // 显示目标FAQ组
      document.getElementById(targetId).classList.add('active');
      
      // 平滑滚动到内容区域
      document.querySelector('.faq-content-section').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/**
 * 初始化FAQ问答折叠功能
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', function() {
      // 检查当前项是否已激活
      const isActive = item.classList.contains('active');
      
      // 如果已激活，则关闭它
      if (isActive) {
        item.classList.remove('active');
        return;
      }
      
      // 关闭所有打开的项（可选，取消注释以实现一次只打开一个问题）
      // faqItems.forEach(otherItem => otherItem.classList.remove('active'));
      
      // 打开当前点击的项
      item.classList.add('active');
    });
  });
}

/**
 * 初始化FAQ搜索功能
 */
function initFaqSearch() {
  const searchForm = document.querySelector('.faq-search-form');
  const searchInput = document.querySelector('.faq-search-input');
  
  searchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (searchTerm === '') {
      // 如果搜索词为空，显示通知
      showNotification('请输入搜索关键词', 'warning');
      return;
    }
    
    // 执行搜索
    performSearch(searchTerm);
  });
}

/**
 * 执行FAQ搜索
 * @param {string} searchTerm - 搜索关键词
 */
function performSearch(searchTerm) {
  const faqItems = document.querySelectorAll('.faq-item');
  let matchCount = 0;
  
  // 重置所有FAQ项
  faqItems.forEach(item => {
    item.classList.remove('search-match');
    item.classList.remove('active');
    item.style.display = '';
  });
  
  // 显示所有FAQ组
  document.querySelectorAll('.faq-group').forEach(group => {
    group.style.display = 'block';
    group.classList.add('active');
  });
  
  // 搜索匹配项
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
    const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
    
    if (question.includes(searchTerm) || answer.includes(searchTerm)) {
      item.classList.add('search-match');
      item.classList.add('active'); // 展开匹配的项
      matchCount++;
    } else {
      item.style.display = 'none'; // 隐藏不匹配的项
    }
  });
  
  // 滚动到内容区域
  document.querySelector('.faq-content-section').scrollIntoView({ behavior: 'smooth' });
  
  // 显示搜索结果通知
  if (matchCount > 0) {
    showNotification(`找到 ${matchCount} 个相关问题`, 'success');
  } else {
    showNotification('没有找到相关问题，请尝试其他关键词', 'info');
    
    // 重置显示所有FAQ项
    resetFaqDisplay();
  }
}

/**
 * 重置FAQ显示状态
 */
function resetFaqDisplay() {
  // 隐藏所有FAQ组
  document.querySelectorAll('.faq-group').forEach(group => {
    group.classList.remove('active');
  });
  
  // 显示第一个FAQ组
  const firstGroup = document.querySelector('.faq-group');
  if (firstGroup) {
    firstGroup.classList.add('active');
  }
  
  // 重置所有FAQ项的显示状态
  document.querySelectorAll('.faq-item').forEach(item => {
    item.style.display = '';
    item.classList.remove('active');
    item.classList.remove('search-match');
  });
  
  // 重置分类导航
  document.querySelectorAll('.faq-category').forEach((category, index) => {
    if (index === 0) {
      category.classList.add('active');
    } else {
      category.classList.remove('active');
    }
  });
}

/**
 * 初始化动画效果
 */
function initAnimations() {
  // 添加滚动动画
  const animatedElements = document.querySelectorAll('.section-title, .faq-item, .unsolved-question-container');
  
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
    element.classList.add('fade-in-element');
    observer.observe(element);
  });
  
  // 添加CSS类用于动画
  const style = document.createElement('style');
  style.textContent = `
    .fade-in-element {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .fade-in-element.animated {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);
}

/**
 * 显示通知消息
 * @param {string} message - 通知消息
 * @param {string} type - 通知类型 (success, info, warning, error)
 */
function showNotification(message, type = 'info') {
  // 检查是否已存在通知容器
  let notificationContainer = document.querySelector('.notification-container');
  
  if (!notificationContainer) {
    // 创建通知容器
    notificationContainer = document.createElement('div');
    notificationContainer.className = 'notification-container';
    document.body.appendChild(notificationContainer);
    
    // 添加通知容器样式
    const style = document.createElement('style');
    style.textContent = `
      .notification-container {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
      }
      
      .notification {
        padding: 15px 20px;
        margin-bottom: 10px;
        border-radius: 4px;
        color: white;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-width: 300px;
        max-width: 450px;
        animation: slideIn 0.3s ease, fadeOut 0.5s ease 2.5s forwards;
      }
      
      .notification-success {
        background-color: #4CAF50;
      }
      
      .notification-info {
        background-color: #2196F3;
      }
      
      .notification-warning {
        background-color: #FF9800;
      }
      
      .notification-error {
        background-color: #F44336;
      }
      
      .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        font-size: 16px;
        margin-left: 10px;
      }
      
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      
      @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
  
  // 创建通知元素
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    ${message}
    <button class="notification-close">&times;</button>
  `;
  
  // 添加通知到容器
  notificationContainer.appendChild(notification);
  
  // 添加关闭按钮事件
  const closeButton = notification.querySelector('.notification-close');
  closeButton.addEventListener('click', function() {
    notification.remove();
  });
  
  // 自动移除通知
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 3000);
}
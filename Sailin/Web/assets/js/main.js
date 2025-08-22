/**
 * Sailin - 主要JavaScript文件
 * 处理网站的基本功能和交互
 */

document.addEventListener('DOMContentLoaded', function() {
  // 初始化组件
  initComponents();
  
  // 初始化滚动效果
  initScrollEffects();
  
  // 初始化产品筛选功能（如果在产品页面）
  if (document.querySelector('.product-filters')) {
    initProductFilters();
  }
  
  // 初始化产品图片轮播（如果在产品详情页面）
  if (document.querySelector('.product-gallery')) {
    initProductGallery();
  }
});

/**
 * 初始化网站组件
 */
function initComponents() {
  // 检测滚动以改变导航栏样式
  window.addEventListener('scroll', function() {
    const header = document.querySelector('.site-header');
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
  
  // 平滑滚动到锚点
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // 返回顶部按钮
  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });
    
    backToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/**
 * 初始化滚动效果
 */
function initScrollEffects() {
  // 滚动时显示元素的动画
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  if (animatedElements.length > 0) {
    // 检查元素是否在视口中
    const checkIfInView = () => {
      animatedElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('visible');
        }
      });
    };
    
    // 初始检查
    checkIfInView();
    
    // 滚动时检查
    window.addEventListener('scroll', checkIfInView);
  }
}

/**
 * 初始化产品筛选功能
 */
function initProductFilters() {
  const filterForm = document.querySelector('.product-filters form');
  const productGrid = document.querySelector('.product-grid');
  const filterToggles = document.querySelectorAll('.filter-category-toggle');
  
  // 切换筛选类别的展开/折叠
  filterToggles.forEach(toggle => {
    toggle.addEventListener('click', function() {
      this.parentElement.classList.toggle('expanded');
    });
  });
  
  // 处理筛选表单提交
  if (filterForm && productGrid) {
    filterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // 在实际项目中，这里应该发送AJAX请求获取筛选结果
      // 或者重定向到带有筛选参数的URL
      
      // 模拟筛选加载效果
      productGrid.classList.add('loading');
      
      setTimeout(() => {
        productGrid.classList.remove('loading');
        // 这里应该更新产品列表
      }, 800);
    });
    
    // 处理即时筛选（复选框、单选按钮等变化时）
    const instantFilters = filterForm.querySelectorAll('input[type="checkbox"], input[type="radio"], select');
    instantFilters.forEach(filter => {
      filter.addEventListener('change', function() {
        // 自动提交表单或触发筛选
        const event = new Event('submit');
        filterForm.dispatchEvent(event);
      });
    });
  }
}

/**
 * 初始化产品图片轮播
 */
function initProductGallery() {
  const mainImage = document.querySelector('.product-main-image img');
  const thumbnails = document.querySelectorAll('.product-thumbnails img');
  
  if (mainImage && thumbnails.length > 0) {
    // 点击缩略图切换主图
    thumbnails.forEach(thumbnail => {
      thumbnail.addEventListener('click', function() {
        // 更新主图
        mainImage.src = this.dataset.large || this.src;
        mainImage.alt = this.alt;
        
        // 更新活动缩略图
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        this.classList.add('active');
      });
    });
    
    // 图片放大查看功能
    mainImage.addEventListener('click', function() {
      const lightbox = document.createElement('div');
      lightbox.className = 'product-lightbox';
      
      const lightboxImg = document.createElement('img');
      lightboxImg.src = this.src;
      lightboxImg.alt = this.alt;
      
      const closeBtn = document.createElement('button');
      closeBtn.className = 'lightbox-close';
      closeBtn.innerHTML = '&times;';
      closeBtn.addEventListener('click', function() {
        document.body.removeChild(lightbox);
      });
      
      lightbox.appendChild(lightboxImg);
      lightbox.appendChild(closeBtn);
      
      // 点击背景关闭
      lightbox.addEventListener('click', function(e) {
        if (e.target === this) {
          document.body.removeChild(lightbox);
        }
      });
      
      document.body.appendChild(lightbox);
    });
  }
}

/**
 * 添加到购物车功能
 * @param {number} productId - 产品ID
 * @param {number} quantity - 数量
 */
function addToCart(productId, quantity = 1) {
  // 在实际项目中，这里应该发送AJAX请求到后端API
  console.log(`添加产品到购物车: ID=${productId}, 数量=${quantity}`);
  
  // 模拟添加到购物车的效果
  const cartCount = document.querySelector('.cart-count');
  if (cartCount) {
    const currentCount = parseInt(cartCount.textContent);
    cartCount.textContent = currentCount + quantity;
    
    // 显示成功消息
    showNotification('产品已成功添加到购物车！', 'success');
  }
}

/**
 * 显示通知消息
 * @param {string} message - 消息内容
 * @param {string} type - 消息类型 (success, error, info)
 */
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  // 显示通知
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  // 自动关闭通知
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

/**
 * 表单验证函数
 * @param {HTMLFormElement} form - 要验证的表单
 * @returns {boolean} - 表单是否有效
 */
function validateForm(form) {
  let isValid = true;
  const inputs = form.querySelectorAll('input, textarea, select');
  
  inputs.forEach(input => {
    // 重置之前的错误状态
    input.classList.remove('error');
    const errorMessage = input.parentElement.querySelector('.error-message');
    if (errorMessage) {
      errorMessage.remove();
    }
    
    // 检查必填字段
    if (input.hasAttribute('required') && !input.value.trim()) {
      isValid = false;
      showInputError(input, '此字段为必填项');
    }
    
    // 验证电子邮件
    if (input.type === 'email' && input.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        isValid = false;
        showInputError(input, '请输入有效的电子邮件地址');
      }
    }
    
    // 验证电话号码
    if (input.type === 'tel' && input.value.trim()) {
      const phoneRegex = /^\+?[\d\s-()]{8,}$/;
      if (!phoneRegex.test(input.value)) {
        isValid = false;
        showInputError(input, '请输入有效的电话号码');
      }
    }
  });
  
  return isValid;
}

/**
 * 显示输入错误消息
 * @param {HTMLElement} input - 输入元素
 * @param {string} message - 错误消息
 */
function showInputError(input, message) {
  input.classList.add('error');
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  
  input.parentElement.appendChild(errorDiv);
}
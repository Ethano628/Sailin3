/**
 * 产品详情页JavaScript
 * 实现产品图片轮播、图片放大、选项切换、数量调整、标签页切换等功能
 */

document.addEventListener('DOMContentLoaded', function() {
  // 初始化产品图片相关功能
  initProductGallery();
  
  // 初始化产品选项切换
  initProductOptions();
  
  // 初始化数量调整
  initQuantityInput();
  
  // 初始化标签页切换
  initProductTabs();
  
  // 初始化FAQ折叠功能
  initFaqAccordion();
  
  // 初始化产品操作按钮
  initProductActions();
  
  // 初始化评价筛选
  initReviewsFilter();
});

/**
 * 初始化产品图片相关功能
 */
function initProductGallery() {
  // 缩略图切换
  const thumbnails = document.querySelectorAll('.thumbnail');
  const mainImage = document.getElementById('mainImage');
  const currentImage = document.getElementById('currentImage');
  
  // 缩略图导航按钮
  const thumbnailPrev = document.getElementById('thumbnailPrev');
  const thumbnailNext = document.getElementById('thumbnailNext');
  const thumbnailsWrapper = document.querySelector('.thumbnails');
  
  // 图片放大功能
  const zoomLens = document.getElementById('zoomLens');
  const zoomResult = document.getElementById('zoomResult');
  
  // 当前缩略图索引
  let currentThumbnailIndex = 0;
  const thumbnailWidth = 90; // 缩略图宽度 + 间距
  
  // 缩略图点击事件
  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', function() {
      // 更新当前图片
      const imageSrc = this.getAttribute('data-image');
      currentImage.src = imageSrc;
      
      // 更新活动缩略图
      thumbnails.forEach(thumb => thumb.classList.remove('active'));
      this.classList.add('active');
      
      // 更新当前索引
      currentThumbnailIndex = index;
    });
  });
  
  // 缩略图导航按钮点击事件
  thumbnailPrev.addEventListener('click', function() {
    if (currentThumbnailIndex > 0) {
      currentThumbnailIndex--;
      updateThumbnailsPosition();
    }
  });
  
  thumbnailNext.addEventListener('click', function() {
    if (currentThumbnailIndex < thumbnails.length - 1) {
      currentThumbnailIndex++;
      updateThumbnailsPosition();
    }
  });
  
  // 更新缩略图位置
  function updateThumbnailsPosition() {
    const translateX = -currentThumbnailIndex * thumbnailWidth;
    thumbnailsWrapper.style.transform = `translateX(${translateX}px)`;
    
    // 触发点击事件以更新主图
    thumbnails[currentThumbnailIndex].click();
  }
  
  // 图片放大功能
  if (mainImage && zoomLens && zoomResult) {
    mainImage.addEventListener('mouseenter', function() {
      zoomLens.style.display = 'block';
      zoomResult.style.display = 'block';
    });
    
    mainImage.addEventListener('mouseleave', function() {
      zoomLens.style.display = 'none';
      zoomResult.style.display = 'none';
    });
    
    mainImage.addEventListener('mousemove', function(e) {
      // 获取鼠标位置
      const pos = getCursorPos(e);
      
      // 计算镜头位置
      let x = pos.x - (zoomLens.offsetWidth / 2);
      let y = pos.y - (zoomLens.offsetHeight / 2);
      
      // 防止镜头超出图片边界
      if (x > mainImage.offsetWidth - zoomLens.offsetWidth) {
        x = mainImage.offsetWidth - zoomLens.offsetWidth;
      }
      if (x < 0) {
        x = 0;
      }
      if (y > mainImage.offsetHeight - zoomLens.offsetHeight) {
        y = mainImage.offsetHeight - zoomLens.offsetHeight;
      }
      if (y < 0) {
        y = 0;
      }
      
      // 设置镜头位置
      zoomLens.style.left = x + 'px';
      zoomLens.style.top = y + 'px';
      
      // 计算放大比例
      const cx = zoomResult.offsetWidth / zoomLens.offsetWidth;
      const cy = zoomResult.offsetHeight / zoomLens.offsetHeight;
      
      // 设置放大结果
      zoomResult.style.backgroundImage = `url('${currentImage.src}')`;
      zoomResult.style.backgroundSize = `${mainImage.offsetWidth * cx}px ${mainImage.offsetHeight * cy}px`;
      zoomResult.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
    });
    
    // 获取鼠标位置
    function getCursorPos(e) {
      const rect = mainImage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      return { x, y };
    }
  }
}

/**
 * 初始化产品选项切换
 */
function initProductOptions() {
  const optionButtons = document.querySelectorAll('.option-btn');
  
  optionButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 获取当前选项组
      const optionGroup = this.closest('.option-group');
      
      // 移除同组中其他按钮的活动状态
      const groupButtons = optionGroup.querySelectorAll('.option-btn');
      groupButtons.forEach(btn => btn.classList.remove('active'));
      
      // 添加当前按钮的活动状态
      this.classList.add('active');
      
      // 如果是定制选项，可以添加额外逻辑
      if (this.getAttribute('data-value') === 'custom') {
        // 这里可以添加弹出自定义输入框等逻辑
        console.log('选择了定制选项');
      }
      
      // 更新价格或其他相关信息（示例）
      updateProductPrice();
    });
  });
  
  // 更新产品价格（示例函数）
  function updateProductPrice() {
    // 这里可以根据选择的选项计算价格
    // 示例：获取所有选中的选项值
    const selectedOptions = [];
    document.querySelectorAll('.option-btn.active').forEach(btn => {
      selectedOptions.push({
        type: btn.closest('.option-group').querySelector('label').textContent.trim().replace(':', ''),
        value: btn.getAttribute('data-value')
      });
    });
    
    console.log('已选择的选项:', selectedOptions);
    
    // 实际应用中，这里可以根据选择的选项调整价格
    // const priceElement = document.querySelector('.price');
    // priceElement.textContent = '¥' + calculatedPrice.toFixed(2);
  }
}

/**
 * 初始化数量调整
 */
function initQuantityInput() {
  const quantityInput = document.getElementById('quantity');
  const quantityMinus = document.getElementById('quantityMinus');
  const quantityPlus = document.getElementById('quantityPlus');
  
  if (quantityInput && quantityMinus && quantityPlus) {
    // 减少数量
    quantityMinus.addEventListener('click', function() {
      let value = parseInt(quantityInput.value);
      if (value > 1) {
        quantityInput.value = value - 1;
      }
    });
    
    // 增加数量
    quantityPlus.addEventListener('click', function() {
      let value = parseInt(quantityInput.value);
      quantityInput.value = value + 1;
    });
    
    // 直接输入数量时验证
    quantityInput.addEventListener('change', function() {
      let value = parseInt(this.value);
      if (isNaN(value) || value < 1) {
        this.value = 1;
      }
    });
  }
}

/**
 * 初始化标签页切换
 */
function initProductTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 获取目标标签页
      const targetTab = this.getAttribute('data-tab');
      
      // 移除所有标签按钮的活动状态
      tabButtons.forEach(btn => btn.classList.remove('active'));
      
      // 隐藏所有标签内容
      tabPanes.forEach(pane => pane.classList.remove('active'));
      
      // 激活当前标签按钮
      this.classList.add('active');
      
      // 显示目标标签内容
      document.getElementById(targetTab).classList.add('active');
    });
  });
}

/**
 * 初始化FAQ折叠功能
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', function() {
      // 切换当前FAQ项的活动状态
      item.classList.toggle('active');
    });
  });
}

/**
 * 初始化产品操作按钮
 */
function initProductActions() {
  // 添加到购物车
  const addToCartBtn = document.getElementById('addToCart');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', function() {
      // 获取产品信息
      const productTitle = document.querySelector('.product-title').textContent;
      const productPrice = document.querySelector('.price').textContent;
      const quantity = document.getElementById('quantity').value;
      
      // 获取选择的选项
      const selectedOptions = [];
      document.querySelectorAll('.option-btn.active').forEach(btn => {
        selectedOptions.push({
          type: btn.closest('.option-group').querySelector('label').textContent.trim().replace(':', ''),
          value: btn.getAttribute('data-value')
        });
      });
      
      // 模拟添加到购物车
      console.log('添加到购物车:', {
        product: productTitle,
        price: productPrice,
        quantity: quantity,
        options: selectedOptions
      });
      
      // 显示成功消息
      showNotification('产品已成功添加到购物车！', 'success');
      
      // 更新购物车图标数量（示例）
      updateCartCount(1);
    });
  }
  
  // 获取报价
  const requestQuoteBtn = document.getElementById('requestQuote');
  if (requestQuoteBtn) {
    requestQuoteBtn.addEventListener('click', function() {
      // 这里可以添加获取报价的逻辑，如弹出表单或跳转到联系页面
      window.location.href = '../contact/index.html?product=304不锈钢丝网&action=quote';
    });
  }
  
  // 添加到收藏
  const addToWishlistBtn = document.getElementById('addToWishlist');
  if (addToWishlistBtn) {
    addToWishlistBtn.addEventListener('click', function() {
      // 切换图标
      const icon = this.querySelector('i');
      if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        showNotification('产品已添加到收藏夹！', 'success');
      } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        showNotification('产品已从收藏夹中移除！', 'info');
      }
    });
  }
  
  // 相关产品中的添加到购物车按钮
  const relatedAddToCartBtns = document.querySelectorAll('.related-product-item .add-to-cart');
  relatedAddToCartBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      
      // 获取相关产品信息
      const productItem = this.closest('.related-product-item');
      const productTitle = productItem.querySelector('.product-title').textContent.trim();
      const productPrice = productItem.querySelector('.price').textContent;
      
      // 模拟添加到购物车
      console.log('添加相关产品到购物车:', {
        product: productTitle,
        price: productPrice,
        quantity: 1
      });
      
      // 显示成功消息
      showNotification(`${productTitle} 已添加到购物车！`, 'success');
      
      // 更新购物车图标数量（示例）
      updateCartCount(1);
    });
  });
  
  // 评价有用按钮
  const helpfulBtns = document.querySelectorAll('.helpful-btn');
  helpfulBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // 获取当前有用数量
      const text = this.textContent.trim();
      const count = parseInt(text.match(/\d+/)[0]) || 0;
      
      // 更新有用数量
      this.innerHTML = `<i class="fas fa-thumbs-up"></i> 有用 (${count + 1})`;
      
      // 禁用按钮，防止重复点击
      this.disabled = true;
      this.style.opacity = '0.7';
      this.style.cursor = 'default';
    });
  });
  
  // 写评价按钮
  const writeReviewBtn = document.getElementById('writeReviewBtn');
  if (writeReviewBtn) {
    writeReviewBtn.addEventListener('click', function() {
      // 这里可以添加写评价的逻辑，如弹出表单
      alert('评价功能即将上线，敬请期待！');
    });
  }
  
  // 加载更多评价按钮
  const loadMoreReviewsBtn = document.getElementById('loadMoreReviews');
  if (loadMoreReviewsBtn) {
    loadMoreReviewsBtn.addEventListener('click', function() {
      // 这里可以添加加载更多评价的逻辑
      this.textContent = '加载中...';
      this.disabled = true;
      
      // 模拟加载延迟
      setTimeout(() => {
        this.textContent = '没有更多评价';
      }, 1500);
    });
  }
}

/**
 * 初始化评价筛选
 */
function initReviewsFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const reviewItems = document.querySelectorAll('.review-item');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 移除所有筛选按钮的活动状态
      filterButtons.forEach(btn => btn.classList.remove('active'));
      
      // 添加当前按钮的活动状态
      this.classList.add('active');
      
      // 获取筛选值
      const filterValue = this.getAttribute('data-filter');
      
      // 筛选评价
      reviewItems.forEach(item => {
        if (filterValue === 'all') {
          item.style.display = 'block';
        } else if (filterValue === 'with-photo') {
          if (item.getAttribute('data-has-photo') === 'true') {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        } else {
          if (item.getAttribute('data-rating') === filterValue) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        }
      });
    });
  });
}

/**
 * 显示通知消息
 * @param {string} message - 消息内容
 * @param {string} type - 消息类型（success, error, info, warning）
 */
function showNotification(message, type = 'info') {
  // 检查是否已存在通知容器
  let notificationContainer = document.querySelector('.notification-container');
  
  // 如果不存在，创建一个
  if (!notificationContainer) {
    notificationContainer = document.createElement('div');
    notificationContainer.className = 'notification-container';
    document.body.appendChild(notificationContainer);
    
    // 添加样式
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
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        min-width: 300px;
        max-width: 400px;
        transform: translateX(120%);
        transition: transform 0.3s ease;
      }
      
      .notification.show {
        transform: translateX(0);
      }
      
      .notification-success {
        background-color: #d4edda;
        border-left: 4px solid #28a745;
        color: #155724;
      }
      
      .notification-error {
        background-color: #f8d7da;
        border-left: 4px solid #dc3545;
        color: #721c24;
      }
      
      .notification-info {
        background-color: #d1ecf1;
        border-left: 4px solid #17a2b8;
        color: #0c5460;
      }
      
      .notification-warning {
        background-color: #fff3cd;
        border-left: 4px solid #ffc107;
        color: #856404;
      }
      
      .notification-icon {
        margin-right: 10px;
        font-size: 18px;
      }
      
      .notification-message {
        flex: 1;
      }
      
      .notification-close {
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        font-size: 16px;
        opacity: 0.7;
        transition: opacity 0.3s;
      }
      
      .notification-close:hover {
        opacity: 1;
      }
    `;
    document.head.appendChild(style);
  }
  
  // 创建通知元素
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  
  // 设置图标
  let icon = 'info-circle';
  if (type === 'success') icon = 'check-circle';
  if (type === 'error') icon = 'times-circle';
  if (type === 'warning') icon = 'exclamation-triangle';
  
  // 设置通知内容
  notification.innerHTML = `
    <div class="notification-icon">
      <i class="fas fa-${icon}"></i>
    </div>
    <div class="notification-message">${message}</div>
    <button class="notification-close">
      <i class="fas fa-times"></i>
    </button>
  `;
  
  // 添加到容器
  notificationContainer.appendChild(notification);
  
  // 显示通知
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  // 关闭按钮事件
  const closeButton = notification.querySelector('.notification-close');
  closeButton.addEventListener('click', function() {
    closeNotification(notification);
  });
  
  // 自动关闭
  setTimeout(() => {
    closeNotification(notification);
  }, 5000);
  
  // 关闭通知函数
  function closeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }
}

/**
 * 更新购物车图标数量
 * @param {number} count - 要增加的数量
 */
function updateCartCount(count) {
  // 获取购物车图标上的数量标记
  const cartBadge = document.querySelector('.cart-count');
  
  if (cartBadge) {
    // 获取当前数量
    let currentCount = parseInt(cartBadge.textContent) || 0;
    
    // 更新数量
    currentCount += count;
    cartBadge.textContent = currentCount;
    
    // 确保数量标记可见
    cartBadge.style.display = 'flex';
    
    // 添加动画效果
    cartBadge.classList.add('pulse');
    setTimeout(() => {
      cartBadge.classList.remove('pulse');
    }, 300);
  }
}
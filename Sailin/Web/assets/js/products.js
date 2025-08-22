/**
 * Sailin - 产品分类页面脚本
 */

document.addEventListener('DOMContentLoaded', function() {
  // 筛选侧边栏切换（移动端）
  const filterToggle = document.getElementById('filterToggle');
  const filterBody = document.getElementById('filterBody');
  
  if (filterToggle && filterBody) {
    filterToggle.addEventListener('click', function() {
      filterBody.classList.toggle('active');
    });
  }
  
  // 价格范围滑块
  initPriceRangeSlider();
  
  // 视图切换（网格/列表）
  initViewSwitcher();
  
  // 产品筛选
  initProductFilter();
  
  // 产品排序
  initProductSort();
  
  // 产品操作按钮
  initProductActions();
});

/**
 * 初始化价格范围滑块
 */
function initPriceRangeSlider() {
  const rangeMin = document.getElementById('range-min');
  const rangeMax = document.getElementById('range-max');
  const inputMin = document.getElementById('input-min');
  const inputMax = document.getElementById('input-max');
  
  if (!rangeMin || !rangeMax || !inputMin || !inputMax) return;
  
  // 更新滑块位置和输入框值
  function updateRange() {
    // 确保最小值不大于最大值
    if (parseInt(rangeMin.value) > parseInt(rangeMax.value)) {
      rangeMin.value = rangeMax.value;
    }
    
    // 更新输入框
    inputMin.value = rangeMin.value;
    inputMax.value = rangeMax.value;
    
    // 更新滑块轨道颜色
    const percent1 = (rangeMin.value / rangeMin.max) * 100;
    const percent2 = (rangeMax.value / rangeMax.max) * 100;
    
    const track = document.querySelector('.slider-track');
    if (track) {
      track.style.background = `linear-gradient(to right, var(--medium-gray) ${percent1}%, var(--accent-color) ${percent1}%, var(--accent-color) ${percent2}%, var(--medium-gray) ${percent2}%)`;
    }
  }
  
  // 更新滑块值
  function updateSlider() {
    let minValue = parseInt(inputMin.value);
    let maxValue = parseInt(inputMax.value);
    
    // 验证输入值
    if (isNaN(minValue)) minValue = 0;
    if (isNaN(maxValue)) maxValue = 1000;
    
    // 确保最小值不小于0
    if (minValue < 0) minValue = 0;
    
    // 确保最大值不大于最大限制
    if (maxValue > parseInt(rangeMax.max)) maxValue = parseInt(rangeMax.max);
    
    // 确保最小值不大于最大值
    if (minValue > maxValue) minValue = maxValue;
    
    // 更新滑块值
    rangeMin.value = minValue;
    rangeMax.value = maxValue;
    
    // 更新输入框
    inputMin.value = minValue;
    inputMax.value = maxValue;
    
    // 更新滑块轨道
    updateRange();
  }
  
  // 事件监听
  rangeMin.addEventListener('input', updateRange);
  rangeMax.addEventListener('input', updateRange);
  
  inputMin.addEventListener('change', updateSlider);
  inputMax.addEventListener('change', updateSlider);
  
  // 初始化滑块
  updateRange();
  
  // 重置按钮
  const resetFilter = document.getElementById('resetFilter');
  if (resetFilter) {
    resetFilter.addEventListener('click', function() {
      rangeMin.value = 0;
      rangeMax.value = 1000;
      updateRange();
      
      // 重置复选框
      const checkboxes = document.querySelectorAll('.filter-list input[type="checkbox"]');
      checkboxes.forEach(checkbox => {
        checkbox.checked = false;
      });
    });
  }
}

/**
 * 初始化视图切换（网格/列表）
 */
function initViewSwitcher() {
  const viewButtons = document.querySelectorAll('.view-btn');
  const productsContainer = document.getElementById('productsContainer');
  
  if (!viewButtons.length || !productsContainer) return;
  
  viewButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 移除所有按钮的active类
      viewButtons.forEach(btn => btn.classList.remove('active'));
      
      // 添加当前按钮的active类
      this.classList.add('active');
      
      // 获取视图类型
      const viewType = this.getAttribute('data-view');
      
      // 切换产品容器的类名
      if (viewType === 'grid') {
        productsContainer.classList.remove('products-list');
        productsContainer.classList.add('products-grid');
      } else if (viewType === 'list') {
        productsContainer.classList.remove('products-grid');
        productsContainer.classList.add('products-list');
      }
      
      // 保存用户偏好到本地存储
      localStorage.setItem('sailin_product_view', viewType);
    });
  });
  
  // 从本地存储加载用户偏好
  const savedView = localStorage.getItem('sailin_product_view');
  if (savedView) {
    const targetButton = document.querySelector(`.view-btn[data-view="${savedView}"]`);
    if (targetButton) {
      targetButton.click();
    }
  }
}

/**
 * 初始化产品筛选
 */
function initProductFilter() {
  const applyFilter = document.getElementById('applyFilter');
  const productsContainer = document.getElementById('productsContainer');
  
  if (!applyFilter || !productsContainer) return;
  
  applyFilter.addEventListener('click', function() {
    // 在实际项目中，这里应该发送AJAX请求到服务器获取筛选结果
    // 或者在前端进行筛选（如果所有产品数据已加载）
    
    // 模拟筛选效果
    simulateFiltering();
  });
  
  // 模拟筛选效果的函数
  function simulateFiltering() {
    // 获取所有筛选条件
    const selectedCategories = getSelectedValues('category');
    const selectedApplications = getSelectedValues('application');
    const selectedMaterials = getSelectedValues('material');
    const minPrice = parseInt(document.getElementById('input-min').value) || 0;
    const maxPrice = parseInt(document.getElementById('input-max').value) || 1000;
    
    // 显示筛选中的加载效果
    showFilteringEffect();
    
    // 模拟网络延迟
    setTimeout(() => {
      // 更新产品计数
      updateProductCount();
      
      // 移除加载效果
      removeFilteringEffect();
      
      // 显示筛选通知
      showNotification('筛选条件已应用');
    }, 800);
  }
  
  // 获取选中的复选框值
  function getSelectedValues(name) {
    const checkboxes = document.querySelectorAll(`input[name="${name}"]:checked`);
    return Array.from(checkboxes).map(cb => cb.value);
  }
  
  // 显示筛选中的加载效果
  function showFilteringEffect() {
    productsContainer.style.opacity = '0.5';
    productsContainer.style.pointerEvents = 'none';
  }
  
  // 移除加载效果
  function removeFilteringEffect() {
    productsContainer.style.opacity = '1';
    productsContainer.style.pointerEvents = 'auto';
  }
  
  // 更新产品计数（模拟）
  function updateProductCount() {
    const productsCount = document.querySelector('.products-count span');
    if (productsCount) {
      // 随机生成筛选后的产品数量（实际项目中应该是真实数据）
      const filteredCount = Math.floor(Math.random() * 20) + 5;
      productsCount.innerHTML = `显示 <strong>1-${filteredCount}</strong> 个产品，共 <strong>${filteredCount}</strong> 个产品`;
    }
  }
}

/**
 * 初始化产品排序
 */
function initProductSort() {
  const sortSelect = document.getElementById('sort-by');
  const productsContainer = document.getElementById('productsContainer');
  
  if (!sortSelect || !productsContainer) return;
  
  sortSelect.addEventListener('change', function() {
    const sortValue = this.value;
    
    // 显示排序中的加载效果
    productsContainer.style.opacity = '0.5';
    productsContainer.style.pointerEvents = 'none';
    
    // 模拟网络延迟
    setTimeout(() => {
      // 根据排序值重新排序产品
      sortProducts(sortValue);
      
      // 移除加载效果
      productsContainer.style.opacity = '1';
      productsContainer.style.pointerEvents = 'auto';
      
      // 显示排序通知
      showNotification(`已按${getSortLabel(sortValue)}排序`);
    }, 500);
  });
  
  // 根据排序值重新排序产品（模拟）
  function sortProducts(sortValue) {
    // 获取所有产品项
    const productItems = Array.from(productsContainer.querySelectorAll('.product-item'));
    
    // 根据排序值对产品进行排序
    productItems.sort((a, b) => {
      if (sortValue === 'price-low') {
        // 按价格从低到高
        const priceA = getPriceFromProduct(a);
        const priceB = getPriceFromProduct(b);
        return priceA - priceB;
      } else if (sortValue === 'price-high') {
        // 按价格从高到低
        const priceA = getPriceFromProduct(a);
        const priceB = getPriceFromProduct(b);
        return priceB - priceA;
      } else if (sortValue === 'newest') {
        // 按最新产品（这里使用随机排序模拟）
        return Math.random() - 0.5;
      } else {
        // 按热门程度（这里使用随机排序模拟）
        return Math.random() - 0.5;
      }
    });
    
    // 重新添加排序后的产品到容器
    productItems.forEach(item => {
      productsContainer.appendChild(item);
    });
  }
  
  // 从产品项中获取价格
  function getPriceFromProduct(productItem) {
    const priceElement = productItem.querySelector('.price');
    if (priceElement) {
      // 提取价格数字
      const priceText = priceElement.textContent.trim();
      const priceMatch = priceText.match(/[\d.]+/);
      if (priceMatch) {
        return parseFloat(priceMatch[0]);
      }
    }
    return 0;
  }
  
  // 获取排序方式的显示文本
  function getSortLabel(sortValue) {
    switch (sortValue) {
      case 'price-low':
        return '价格从低到高';
      case 'price-high':
        return '价格从高到低';
      case 'newest':
        return '最新产品';
      default:
        return '热门程度';
    }
  }
}

/**
 * 初始化产品操作按钮
 */
function initProductActions() {
  // 添加到购物车
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const productItem = this.closest('.product-item');
      const productTitle = productItem.querySelector('.product-title a').textContent;
      
      // 显示添加到购物车的通知
      showNotification(`${productTitle} 已添加到购物车`);
      
      // 更新购物车图标（模拟）
      updateCartIcon();
    });
  });
  
  // 添加到收藏
  const addToWishlistButtons = document.querySelectorAll('.add-to-wishlist');
  addToWishlistButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const productItem = this.closest('.product-item');
      const productTitle = productItem.querySelector('.product-title a').textContent;
      
      // 切换收藏图标
      const icon = this.querySelector('i');
      if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        showNotification(`${productTitle} 已添加到收藏`);
      } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        showNotification(`${productTitle} 已从收藏中移除`);
      }
    });
  });
  
  // 快速查看
  const quickViewButtons = document.querySelectorAll('.quick-view');
  quickViewButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const productItem = this.closest('.product-item');
      const productTitle = productItem.querySelector('.product-title a').textContent;
      
      // 在实际项目中，这里应该打开一个模态框显示产品详情
      showNotification(`正在查看 ${productTitle}`);
    });
  });
}

/**
 * 显示通知消息
 * @param {string} message - 通知消息
 */
function showNotification(message) {
  // 检查是否已存在通知元素
  let notification = document.querySelector('.notification');
  
  // 如果不存在，创建一个
  if (!notification) {
    notification = document.createElement('div');
    notification.className = 'notification';
    document.body.appendChild(notification);
    
    // 添加样式
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = 'var(--accent-color)';
    notification.style.color = 'var(--white)';
    notification.style.padding = '12px 20px';
    notification.style.borderRadius = 'var(--border-radius-md)';
    notification.style.boxShadow = 'var(--shadow-md)';
    notification.style.zIndex = '1000';
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(20px)';
    notification.style.transition = 'all 0.3s ease';
  }
  
  // 设置消息内容
  notification.textContent = message;
  
  // 显示通知
  setTimeout(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateY(0)';
  }, 10);
  
  // 3秒后隐藏通知
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(20px)';
    
    // 动画结束后移除元素
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

/**
 * 更新购物车图标（模拟）
 */
function updateCartIcon() {
  // 获取购物车图标
  const cartIcon = document.querySelector('.cart-icon');
  if (!cartIcon) return;
  
  // 获取当前购物车数量
  let cartCount = parseInt(localStorage.getItem('sailin_cart_count') || '0');
  
  // 增加购物车数量
  cartCount++;
  
  // 保存到本地存储
  localStorage.setItem('sailin_cart_count', cartCount.toString());
  
  // 更新购物车图标显示
  let cartBadge = cartIcon.querySelector('.cart-count');
  if (!cartBadge) {
    cartBadge = document.createElement('span');
    cartBadge.className = 'cart-count';
    cartIcon.appendChild(cartBadge);
  }
  
  cartBadge.textContent = cartCount;
  
  // 添加动画效果
  cartIcon.classList.add('cart-shake');
  setTimeout(() => {
    cartIcon.classList.remove('cart-shake');
  }, 500);
}
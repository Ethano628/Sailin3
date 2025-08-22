/**
 * 关于我们页面JavaScript
 * 实现页面上的动画效果和交互功能
 */

document.addEventListener('DOMContentLoaded', function() {
  // 初始化滚动动画
  initScrollAnimations();
  
  // 初始化数字计数动画
  initCounterAnimation();
  
  // 初始化图片画廊
  initGallery();
});

/**
 * 初始化滚动动画
 * 当元素进入视口时添加动画效果
 */
function initScrollAnimations() {
  // 需要添加动画的元素
  const animatedElements = [
    '.intro-content',
    '.mission-box',
    '.vision-box',
    '.values-box',
    '.timeline-item',
    '.process-item',
    '.team-member',
    '.partner-item',
    '.certificate-item'
  ];
  
  // 创建Intersection Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,  // 当10%的元素可见时触发
    rootMargin: '0px 0px -50px 0px'  // 提前50px触发
  });
  
  // 为每个元素添加初始样式并观察
  animatedElements.forEach(selector => {
    document.querySelectorAll(selector).forEach((element, index) => {
      // 添加基本动画类
      element.classList.add('animate-item');
      
      // 为不同元素添加不同的延迟
      element.style.transitionDelay = `${index * 0.1}s`;
      
      // 开始观察元素
      observer.observe(element);
    });
  });
  
  // 添加动画样式
  const style = document.createElement('style');
  style.textContent = `
    .animate-item {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .animate-item.animated {
      opacity: 1;
      transform: translateY(0);
    }
    
    .timeline-item:nth-child(odd) .content {
      transform: translateX(50px);
    }
    
    .timeline-item:nth-child(even) .content {
      transform: translateX(-50px);
    }
    
    .timeline-item.animated .content {
      transform: translateX(0);
    }
  `;
  document.head.appendChild(style);
}

/**
 * 初始化数字计数动画
 * 当数字统计区域进入视口时，数字从0增长到目标值
 */
function initCounterAnimation() {
  const stats = document.querySelectorAll('.stat-number');
  
  // 如果没有统计数字，直接返回
  if (stats.length === 0) return;
  
  // 创建Intersection Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 获取目标数值
        const target = parseInt(entry.target.textContent);
        const suffix = entry.target.querySelector('span')?.textContent || '';
        
        // 设置初始值和动画持续时间
        let current = 0;
        const duration = 2000; // 2秒
        const increment = target / (duration / 16); // 每16ms的增量
        
        // 清空当前内容
        entry.target.textContent = '0';
        if (suffix) {
          const spanElement = document.createElement('span');
          spanElement.textContent = suffix;
          entry.target.appendChild(spanElement);
        }
        
        // 开始动画
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          
          // 更新显示
          entry.target.childNodes[0].nodeValue = Math.floor(current);
        }, 16);
        
        // 停止观察
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5 // 当50%的元素可见时触发
  });
  
  // 开始观察每个统计数字
  stats.forEach(stat => {
    observer.observe(stat);
  });
}

/**
 * 初始化图片画廊
 * 点击图片可以放大查看
 */
function initGallery() {
  const galleryItems = document.querySelectorAll('.gallery-item img, .certificate-item img');
  
  // 如果没有图片，直接返回
  if (galleryItems.length === 0) return;
  
  // 创建模态框元素
  const modal = document.createElement('div');
  modal.className = 'gallery-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close-modal">&times;</span>
      <img class="modal-image">
      <div class="modal-caption"></div>
    </div>
  `;
  document.body.appendChild(modal);
  
  // 获取模态框元素
  const modalImage = modal.querySelector('.modal-image');
  const modalCaption = modal.querySelector('.modal-caption');
  const closeModal = modal.querySelector('.close-modal');
  
  // 添加样式
  const style = document.createElement('style');
  style.textContent = `
    .gallery-modal {
      display: none;
      position: fixed;
      z-index: 9999;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      overflow: auto;
      background-color: rgba(0, 0, 0, 0.9);
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    
    .gallery-modal.show {
      opacity: 1;
    }
    
    .modal-content {
      position: relative;
      margin: auto;
      padding: 0;
      width: 80%;
      max-width: 900px;
      max-height: 80vh;
      top: 50%;
      transform: translateY(-50%);
    }
    
    .close-modal {
      position: absolute;
      top: -40px;
      right: 0;
      color: #f1f1f1;
      font-size: 40px;
      font-weight: bold;
      cursor: pointer;
    }
    
    .modal-image {
      display: block;
      width: 100%;
      max-height: 80vh;
      object-fit: contain;
    }
    
    .modal-caption {
      margin: auto;
      display: block;
      width: 80%;
      max-width: 700px;
      text-align: center;
      color: #ccc;
      padding: 10px 0;
      height: 50px;
    }
  `;
  document.head.appendChild(style);
  
  // 为每个图片添加点击事件
  galleryItems.forEach(item => {
    item.style.cursor = 'pointer';
    
    item.addEventListener('click', function() {
      // 显示模态框
      modal.style.display = 'block';
      setTimeout(() => {
        modal.classList.add('show');
      }, 10);
      
      // 设置图片和说明
      modalImage.src = this.src;
      modalCaption.textContent = this.alt;
    });
  });
  
  // 关闭模态框
  closeModal.addEventListener('click', closeGalleryModal);
  modal.addEventListener('click', function(event) {
    if (event.target === modal) {
      closeGalleryModal();
    }
  });
  
  // 键盘事件
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
      closeGalleryModal();
    }
  });
  
  // 关闭模态框函数
  function closeGalleryModal() {
    modal.classList.remove('show');
    setTimeout(() => {
      modal.style.display = 'none';
    }, 300);
  }
}
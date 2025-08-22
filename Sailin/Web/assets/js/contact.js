/**
 * 联系我们页面脚本
 */

document.addEventListener('DOMContentLoaded', function() {
  // 初始化动画效果
  initAnimations();
  
  // 初始化联系表单
  initContactForm();
  
  // 初始化文件上传
  initFileUpload();
  
  // 初始化FAQ切换
  initFaqToggle();
});

/**
 * 初始化动画效果
 */
function initAnimations() {
  // 当元素进入视口时添加动画效果
  const animatedElements = document.querySelectorAll('.fade-up, .fade-right, .fade-left');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 获取延迟属性
        const delay = entry.target.dataset.delay || 0;
        
        // 设置延迟动画
        setTimeout(() => {
          entry.target.classList.add('animated');
        }, delay);
        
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
 * 初始化联系表单
 */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // 表单验证
      if (!validateForm(this)) {
        return;
      }
      
      // 获取表单数据
      const formData = new FormData(this);
      
      // 显示加载状态
      const submitButton = this.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 提交中...';
      
      // 模拟表单提交 - 实际项目中应替换为真实的API调用
      console.log('表单数据:', Object.fromEntries(formData));
      
      // 模拟API响应
      setTimeout(() => {
        // 恢复按钮状态
        submitButton.disabled = false;
        submitButton.textContent = originalText;
        
        // 显示成功消息
        showNotification('您的询盘已成功提交！我们的团队将在24小时内与您联系。', 'success');
        
        // 重置表单
        contactForm.reset();
        
        // 重置文件上传显示
        const fileUploadText = document.querySelector('.file-upload-text');
        if (fileUploadText) {
          fileUploadText.textContent = '选择文件';
        }
      }, 2000);
    });
  }
}

/**
 * 表单验证
 * @param {HTMLFormElement} form - 表单元素
 * @returns {boolean} - 表单是否有效
 */
function validateForm(form) {
  let isValid = true;
  const requiredFields = form.querySelectorAll('[required]');
  
  // 移除所有错误提示
  const errorMessages = form.querySelectorAll('.error-message');
  errorMessages.forEach(el => el.remove());
  
  // 重置所有输入框样式
  const formInputs = form.querySelectorAll('input, select, textarea');
  formInputs.forEach(input => {
    input.classList.remove('error');
  });
  
  // 验证必填字段
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      showError(field, '此字段为必填项');
      isValid = false;
    } else if (field.type === 'email' && !isValidEmail(field.value)) {
      showError(field, '请输入有效的电子邮箱地址');
      isValid = false;
    } else if (field.type === 'tel' && !isValidPhone(field.value)) {
      showError(field, '请输入有效的电话号码');
      isValid = false;
    }
  });
  
  // 验证隐私政策复选框
  const privacyCheckbox = form.querySelector('#privacy');
  if (privacyCheckbox && !privacyCheckbox.checked) {
    showError(privacyCheckbox, '请阅读并同意隐私政策');
    isValid = false;
  }
  
  return isValid;
}

/**
 * 显示表单错误
 * @param {HTMLElement} field - 表单字段
 * @param {string} message - 错误消息
 */
function showError(field, message) {
  field.classList.add('error');
  
  const errorMessage = document.createElement('div');
  errorMessage.className = 'error-message';
  errorMessage.textContent = message;
  
  // 对于复选框，将错误消息添加到父元素
  if (field.type === 'checkbox') {
    field.parentElement.appendChild(errorMessage);
  } else {
    field.parentElement.appendChild(errorMessage);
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
 * 验证电话号码格式
 * @param {string} phone - 电话号码
 * @returns {boolean} - 是否为有效电话号码
 */
function isValidPhone(phone) {
  // 简单验证：允许数字、空格、+、-、()，至少5位数字
  const regex = /^[\d\s\+\-\(\)]{5,}$/;
  return regex.test(phone);
}

/**
 * 初始化文件上传
 */
function initFileUpload() {
  const fileInput = document.getElementById('attachment');
  const fileText = document.querySelector('.file-upload-text');
  
  if (fileInput && fileText) {
    fileInput.addEventListener('change', function() {
      if (this.files && this.files[0]) {
        const file = this.files[0];
        
        // 验证文件大小（最大10MB）
        if (file.size > 10 * 1024 * 1024) {
          showNotification('文件大小不能超过10MB', 'warning');
          this.value = '';
          fileText.textContent = '选择文件';
          return;
        }
        
        // 验证文件类型
        const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'application/msword', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
        if (!allowedTypes.includes(file.type)) {
          showNotification('不支持的文件格式，请上传PDF、JPG、PNG、DOC或XLS文件', 'warning');
          this.value = '';
          fileText.textContent = '选择文件';
          return;
        }
        
        // 显示文件名
        fileText.textContent = file.name;
      } else {
        fileText.textContent = '选择文件';
      }
    });
  }
}

/**
 * 初始化FAQ切换
 */
function initFaqToggle() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', function() {
      // 切换当前FAQ项的激活状态
      item.classList.toggle('active');
      
      // 更新图标
      const icon = this.querySelector('.faq-toggle i');
      if (item.classList.contains('active')) {
        icon.className = 'fas fa-minus';
      } else {
        icon.className = 'fas fa-plus';
      }
    });
  });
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
/**
 * Sailin 网站头部导航组件
 * 包含Logo、主导航菜单、语言/货币切换器、联系方式、搜索图标、购物车图标
 */

class Header extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <header class="site-header">
        <div class="top-bar">
          <div class="container">
            <div class="top-bar-left">
              <div class="contact-info">
                <a href="tel:+8613800138000"><i class="fas fa-phone"></i> +86 138-0013-8000</a>
                <a href="mailto:info@sailin.com"><i class="fas fa-envelope"></i> info@sailin.com</a>
              </div>
            </div>
            <div class="top-bar-right">
              <div class="language-selector">
                <select id="language-select" onchange="changeLanguage(this.value)">
                  <option value="zh-CN">中文</option>
                  <option value="en-US">English</option>
                </select>
              </div>
              <div class="currency-selector">
                <select id="currency-select" onchange="changeCurrency(this.value)">
                  <option value="CNY">CNY ¥</option>
                  <option value="USD">USD $</option>
                  <option value="EUR">EUR €</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        
        <div class="main-header">
          <div class="container">
            <div class="logo">
              <a href="/index.html">
                <img src="/assets/images/logo.svg" alt="Sailin - 金属丝网和五金配件" />
              </a>
            </div>
            
            <nav class="main-nav">
              <ul class="nav-menu">
                <li class="nav-item has-dropdown">
                  <a href="/pages/products/index.html">产品</a>
                  <ul class="dropdown-menu">
                    <li><a href="/pages/products/stainless-steel-mesh.html">不锈钢丝网</a></li>
                    <li><a href="/pages/products/woven-wire-mesh.html">金属编织网</a></li>
                    <li><a href="/pages/products/perforated-metal.html">冲孔网</a></li>
                    <li><a href="/pages/products/hardware-accessories.html">五金配件</a></li>
                  </ul>
                </li>
                <li class="nav-item has-dropdown">
                  <a href="/pages/solutions/index.html">解决方案</a>
                  <ul class="dropdown-menu">
                    <li><a href="/pages/solutions/industrial.html">工业应用</a></li>
                    <li><a href="/pages/solutions/construction.html">建筑应用</a></li>
                    <li><a href="/pages/solutions/agriculture.html">农业应用</a></li>
                  </ul>
                </li>
                <li class="nav-item has-dropdown">
                  <a href="/pages/support/index.html">支持</a>
                  <ul class="dropdown-menu">
                    <li><a href="/pages/support/technical-specs.html">技术规格</a></li>
                    <li><a href="/pages/support/installation-guide.html">安装指南</a></li>
                    <li><a href="/pages/faq/index.html">常见问题</a></li>
                  </ul>
                </li>
                <li class="nav-item has-dropdown">
                  <a href="/pages/about/index.html">关于我们</a>
                  <ul class="dropdown-menu">
                    <li><a href="/pages/about/company.html">公司简介</a></li>
                    <li><a href="/pages/about/team.html">团队介绍</a></li>
                    <li><a href="/pages/about/certificates.html">资质证书</a></li>
                  </ul>
                </li>
                <li class="nav-item">
                  <a href="/pages/blog/index.html">博客</a>
                </li>
                <li class="nav-item">
                  <a href="/pages/contact/index.html">联系我们</a>
                </li>
              </ul>
            </nav>
            
            <div class="header-actions">
              <button class="search-toggle" aria-label="搜索">
                <i class="fas fa-search"></i>
              </button>
              <a href="/pages/cart/index.html" class="cart-icon" aria-label="购物车">
                <i class="fas fa-shopping-cart"></i>
                <span class="cart-count">0</span>
              </a>
              <button class="mobile-menu-toggle" aria-label="菜单">
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </div>
        
        <div class="search-panel">
          <div class="container">
            <form class="search-form" action="../pages/search-results.html" method="get">
              <input type="text" name="query" placeholder="搜索产品..." />
              <button type="submit"><i class="fas fa-search"></i></button>
            </form>
            <button class="search-close"><i class="fas fa-times"></i></button>
          </div>
        </div>
      </header>
    `;

    this._initEvents();
  }

  _initEvents() {
    // 搜索面板切换
    const searchToggle = this.querySelector('.search-toggle');
    const searchClose = this.querySelector('.search-close');
    const searchPanel = this.querySelector('.search-panel');

    if (searchToggle && searchClose && searchPanel) {
      searchToggle.addEventListener('click', () => {
        searchPanel.classList.add('active');
      });

      searchClose.addEventListener('click', () => {
        searchPanel.classList.remove('active');
      });
    }

    // 移动端菜单切换
    const mobileMenuToggle = this.querySelector('.mobile-menu-toggle');
    const mainNav = this.querySelector('.main-nav');

    if (mobileMenuToggle && mainNav) {
      mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        mainNav.classList.toggle('active');
      });
    }

    // 下拉菜单处理
    const dropdownItems = this.querySelectorAll('.has-dropdown');
    
    dropdownItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        if (window.innerWidth > 992) {
          item.classList.add('dropdown-active');
        }
      });
      
      item.addEventListener('mouseleave', () => {
        if (window.innerWidth > 992) {
          item.classList.remove('dropdown-active');
        }
      });
      
      // 移动端点击展开
      const link = item.querySelector('a');
      if (link) {
        link.addEventListener('click', (e) => {
          if (window.innerWidth <= 992) {
            e.preventDefault();
            item.classList.toggle('dropdown-active');
          }
        });
      }
    });
  }
}

// 语言切换功能
function changeLanguage(lang) {
  console.log(`切换语言到: ${lang}`);
  // 实际项目中，这里应该实现语言切换逻辑
  // 例如：保存用户语言偏好到localStorage，重新加载页面等
}

// 货币切换功能
function changeCurrency(currency) {
  console.log(`切换货币到: ${currency}`);
  // 实际项目中，这里应该实现货币切换逻辑
  // 例如：保存用户货币偏好到localStorage，更新价格显示等
}

// 注册自定义元素
customElements.define('site-header', Header);
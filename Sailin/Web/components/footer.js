/**
 * Sailin 网站页脚组件
 * 包含网站地图、联系方式、社交媒体链接、支付方式图标、物流合作伙伴图标、隐私政策链接、订阅 newsletter 的输入框
 */

class Footer extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <footer class="site-footer">
        <div class="footer-top">
          <div class="container">
            <div class="row">
              <div class="col col-md-6 col-lg-3">
                <div class="footer-widget">
                  <h4 class="widget-title">关于 Sailin</h4>
                  <div class="about-company">
                    <img src="/assets/images/logo.svg" alt="Sailin" class="footer-logo" />
                    <p>Sailin是专业的金属丝网和五金配件制造商，致力于为全球客户提供高品质的产品和解决方案。</p>
                    <div class="social-links">
                      <a href="https://facebook.com" target="_blank" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                      <a href="https://twitter.com" target="_blank" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                      <a href="https://linkedin.com" target="_blank" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                      <a href="https://instagram.com" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                      <a href="https://youtube.com" target="_blank" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="col col-md-6 col-lg-3">
                <div class="footer-widget">
                  <h4 class="widget-title">快速链接</h4>
                  <ul class="footer-links">
                    <li><a href="/pages/products/index.html">产品中心</a></li>
                    <li><a href="/pages/solutions/index.html">解决方案</a></li>
                    <li><a href="/pages/about/index.html">关于我们</a></li>
                    <li><a href="/pages/blog/index.html">博客资讯</a></li>
                    <li><a href="/pages/contact/index.html">联系我们</a></li>
                    <li><a href="/pages/faq/index.html">常见问题</a></li>
                  </ul>
                </div>
              </div>
              
              <div class="col col-md-6 col-lg-3">
                <div class="footer-widget">
                  <h4 class="widget-title">联系我们</h4>
                  <div class="contact-info">
                    <p><i class="fas fa-map-marker-alt"></i> 中国浙江省宁波市北仑区新碶街道明州西路168号</p>
                    <p><i class="fas fa-phone"></i> <a href="tel:+8657486123456">+86 574-86123456</a></p>
                    <p><i class="fas fa-envelope"></i> <a href="mailto:info@sailin.com">info@sailin.com</a></p>
                    <p><i class="fas fa-clock"></i> 周一至周五: 9:00 - 18:00</p>
                  </div>
                </div>
              </div>
              
              <div class="col col-md-6 col-lg-3">
                <div class="footer-widget">
                  <h4 class="widget-title">订阅我们</h4>
                  <div class="newsletter">
                    <p>订阅我们的电子邮件，获取最新产品信息和行业动态。</p>
                    <form class="newsletter-form" id="newsletter-form">
                      <div class="form-group">
                        <input type="email" name="email" placeholder="您的邮箱地址" required />
                        <button type="submit"><i class="fas fa-paper-plane"></i></button>
                      </div>
                    </form>
                    <p class="newsletter-success-message">感谢您的订阅！</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="footer-middle">
          <div class="container">
            <div class="row">
              <div class="col col-md-6">
                <h4 class="widget-title">支付方式</h4>
                <div class="payment-methods">
                  <img src="/assets/images/payment-visa.svg" alt="Visa" />
                  <img src="/assets/images/payment-mastercard.svg" alt="MasterCard" />
                  <img src="/assets/images/payment-paypal.svg" alt="PayPal" />
                  <img src="/assets/images/payment-alipay.svg" alt="Alipay" />
                  <img src="/assets/images/payment-wechatpay.svg" alt="WeChat Pay" />
                  <img src="/assets/images/payment-unionpay.svg" alt="UnionPay" />
                </div>
              </div>
              
              <div class="col col-md-6">
                <h4 class="widget-title">物流合作伙伴</h4>
                <div class="shipping-partners">
                  <img src="/assets/images/shipping-dhl.svg" alt="DHL" />
                  <img src="/assets/images/shipping-fedex.svg" alt="FedEx" />
                  <img src="/assets/images/shipping-ups.svg" alt="UPS" />
                  <img src="/assets/images/shipping-tnt.svg" alt="TNT" />
                  <img src="/assets/images/shipping-sf.svg" alt="SF Express" />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="footer-bottom">
          <div class="container">
            <div class="copyright">
              <p>&copy; ${new Date().getFullYear()} Sailin. 保留所有权利。</p>
            </div>
            <div class="footer-bottom-links">
              <a href="/pages/policies/privacy-policy.html">隐私政策</a>
              <a href="/pages/policies/terms-conditions.html">条款与条件</a>
              <a href="/pages/policies/shipping-policy.html">配送政策</a>
              <a href="/pages/policies/return-policy.html">退换货政策</a>
              <a href="/sitemap.html">网站地图</a>
            </div>
          </div>
        </div>
      </footer>
    `;

    this._initEvents();
  }

  _initEvents() {
    // 处理订阅表单提交
    const newsletterForm = this.querySelector('#newsletter-form');
    const successMessage = this.querySelector('.newsletter-success-message');

    if (newsletterForm && successMessage) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[name="email"]').value;
        
        // 这里应该有实际的订阅处理逻辑，例如发送到后端API
        console.log(`订阅邮箱: ${email}`);
        
        // 显示成功消息
        newsletterForm.style.display = 'none';
        successMessage.style.display = 'block';
        
        // 5秒后重置表单
        setTimeout(() => {
          newsletterForm.reset();
          newsletterForm.style.display = 'block';
          successMessage.style.display = 'none';
        }, 5000);
      });
    }
  }
}

// 注册自定义元素
customElements.define('site-footer', Footer);
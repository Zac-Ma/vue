<template>
  <footer class="footer">
    <div class="footer-container">
      <!-- 数转服务 -->
      <div class="footer-section">
        <h3>数转服务</h3>
        <div class="footer-links">
          <ul>
            <li><a href="#">智能诊断</a></li>
            <li><a href="#">服务商</a></li>
            <li><a href="#">企业改造</a></li>
          </ul>
          <ul>
            <li><a href="#">数转意愿</a></li>
            <li><a href="#">数转产品</a></li>
            <li><a href="#">数转案例</a></li>
          </ul>
        </div>
      </div>

      <!-- 企业服务 -->
      <div class="footer-section">
        <h3>企业服务</h3>
        <div class="footer-links">
          <ul>
            <li><a href="#">金融服务</a></li>
            <li><a href="#">专家智库</a></li>
            <li><a href="#">技术专利</a></li>
          </ul>
          <ul>
            <li><a href="#">企业难题</a></li>
            <li><a href="#">企业诉求</a></li>
          </ul>
        </div>
      </div>

      <!-- 园区信息 -->
      <div class="footer-section">
        <h3>园区信息</h3>
        <ul>
          <li><a href="#">通知公告</a></li>
          <li><a href="#">园区活动</a></li>
          <li><a href="#">产业资讯</a></li>
        </ul>
      </div>

      <!-- 小程序二维码 -->
      <div
        class="footer-section qr-code"
        @mouseover="showPopup = true"
        @mouseleave="showPopup = false"
      >
        <img src="@/assets/img/u35.svg" alt="园区小程序" />
        <p>园区小程序</p>

        <!-- 弹出二维码图 -->
        <transition name="fade-zoom">
          <div v-if="showPopup" class="popup-image">
            <img src="@/assets/img/codeInfo.jpg" alt="更多信息" />
          </div>
        </transition>
      </div>
    </div>

    <div style="text-align: center; margin-top: 20px;">
      <a href="https://beian.miit.gov.cn/" target="_blank">浙ICP备2021025009号-2</a>
    </div>
  </footer>
</template>

<script>
export default {
  name: "FooterComponent",
  data() {
    return {
      showPopup: false,
    };
  },
};
</script>

<style scoped>
.footer {
  background-color: #2c3e50;
  color: #ffffff;
  padding: 40px 20px;
  font-size: 14px;
}

.footer-container {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  max-width: 1200px;
  margin: 0 auto;
  gap: 20px;
}

.footer-section {
  flex: 1;
  max-width: 220px;
  text-align: left;
}

.footer-section h3 {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 15px;
}

.footer-links {
  display: flex;
  justify-content: space-between;
}

.footer-links ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links ul li {
  margin-bottom: 8px;
}

.footer-section ul li a {
  color: #ffffff;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-section ul li a:hover {
  color: #1abc9c;
}

/* 小程序二维码 */
.qr-code {
  position: relative;
  text-align: center;
}

.qr-code img {
  width: 120px;
  height: 120px;
  margin-bottom: 10px;
  border-radius: 5px;
}

.qr-code p {
  margin: 0;
  font-size: 14px;
  color: #fff;
}

/* 弹出的二维码大图 */
.popup-image {
  position: absolute;
  top: -400px; /* 提高位置，空出更多空间 */
  left: 50%;
  transform: translateX(-50%);
  background: #ffffff;
  padding: 12px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  z-index: 1000;
}

.popup-image img {
  width: 250px; /* 调大到250px */
  height: auto;
  display: block;
  border-radius: 10px;
}

/* 弹出动画 fade + zoom */
.fade-zoom-enter-active,
.fade-zoom-leave-active {
  transition: all 0.4s ease;
}

.fade-zoom-enter-from,
.fade-zoom-leave-to {
  opacity: 0;
  transform: translateX(-50%) scale(0.8) rotate(-5deg);
}

.fade-zoom-enter-to,
.fade-zoom-leave-from {
  opacity: 1;
  transform: translateX(-50%) scale(1) rotate(0deg);
}

/* 响应式布局 */
@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    align-items: center;
  }

  .footer-section {
    text-align: center;
    max-width: none;
    margin-bottom: 20px;
  }

  .footer-links {
    flex-direction: column;
  }

  .footer-links ul {
    margin-bottom: 10px;
  }
}
</style>

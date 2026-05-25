<template>
  <view class="container">
    <view class="agreement-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">用户服务协议</text>
      <view class="placeholder"></view>
    </view>
    
    <scroll-view class="agreement-content" scroll-y>
      <view class="agreement-text">
        <text class="section-title">一、服务条款的接受</text>
        <text class="section-content">
          欢迎使用VibeFlow服务。本协议是您与VibeFlow之间的法律协议。
          您点击"同意"或使用VibeFlow服务，即表示您同意接受本协议的全部条款。
        </text>
        
        <text class="section-title">二、服务内容</text>
        <text class="section-content">
          VibeFlow提供视频分享、社交互动、内容创作等服务。我们保留随时变更、中断或终止部分或全部服务的权利。
        </text>
        
        <text class="section-title">三、用户行为规范</text>
        <text class="section-content">
          用户在使用VibeFlow服务时，不得发布违法、违规、侵犯他人权益的内容，
          不得进行恶意攻击、垃圾信息发送等行为。
        </text>
        
        <text class="section-title">四、隐私政策</text>
        <text class="section-content">
          我们重视用户隐私保护，会严格按照隐私政策收集和使用用户信息，
          未经用户授权，不会向第三方披露用户个人信息。
        </text>
        
        <text class="section-title">五、知识产权</text>
        <text class="section-content">
          用户发布的内容版权归用户所有，但授予VibeFlow非独家使用权，
          用于展示、传播等目的。
        </text>
        
        <text class="section-title">六、免责声明</text>
        <text class="section-content">
          VibeFlow不对用户发布内容的真实性、准确性负责，
          对因使用服务产生的任何损失不承担责任。
        </text>
        
        <text class="section-title">七、协议的修改</text>
        <text class="section-content">
          我们保留随时修改本协议的权利，修改后的协议将在平台公布，
          继续使用服务即表示同意修改后的协议。
        </text>
        
        <text class="section-title">八、其他</text>
        <text class="section-content">
          本协议的解释权归VibeFlow所有，如有争议，双方应协商解决。
        </text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack } from '@/utils/router'

function handleBack() {
  navigateBack()
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.agreement-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60rpx 30rpx 20rpx;
  background-color: #fff;
}

.back-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
}

.header-title {
  font-size: 34rpx;
  font-weight: 600;
}

.placeholder {
  width: 60rpx;
}

.agreement-content {
  height: calc(100vh - 120rpx);
}

.agreement-text {
  padding: 30rpx;
}

.section-title {
  display: block;
  font-size: 30rpx;
  font-weight: 600;
  margin-top: 30rpx;
  margin-bottom: 15rpx;
  color: #333;
  
  &:first-child {
    margin-top: 0;
  }
}

.section-content {
  display: block;
  font-size: 28rpx;
  line-height: 1.8;
  color: #666;
  text-indent: 56rpx;
}
</style>

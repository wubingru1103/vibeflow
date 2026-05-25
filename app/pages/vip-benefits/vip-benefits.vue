<template>
  <view class="container">
    <view class="benefits-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">会员全部权益</text>
      <view class="placeholder"></view>
    </view>
    
    <view class="benefits-content">
      <view class="benefits-grid">
        <view v-for="benefit in benefits" :key="benefit.id" class="benefit-card">
          <view class="benefit-icon">{{ benefit.icon }}</view>
          <text class="benefit-title">{{ benefit.title }}</text>
          <text class="benefit-desc">{{ benefit.desc }}</text>
        </view>
      </view>
    </view>
    
    <view class="subscribe-section">
      <view class="subscribe-btn" @click="handleSubscribe">
        <text>立即开通会员</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack, navigateTo } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

const benefits = [
  { id: '1', icon: '🎬', title: '高清视频', desc: '4K超清画质体验' },
  { id: '2', icon: '🚀', title: '极速下载', desc: '无限制下载速度' },
  { id: '3', icon: '🎵', title: '专属音乐库', desc: '海量版权音乐' },
  { id: '4', icon: '🎨', title: '高级特效', desc: '独家滤镜特效' },
  { id: '5', icon: '💎', title: '专属标识', desc: 'VIP专属徽章' },
  { id: '6', icon: '🎁', title: '生日礼包', desc: '生日专属福利' },
  { id: '7', icon: '📱', title: '多端同步', desc: '数据无缝同步' },
  { id: '8', icon: '🔔', title: '优先通知', desc: '重要消息优先' },
  { id: '9', icon: '🎯', title: '精准推荐', desc: '个性化内容推荐' },
  { id: '10', icon: '👥', title: '专属社群', desc: 'VIP专属社区' },
  { id: '11', icon: '💬', title: '专属客服', desc: '7x24小时服务' },
  { id: '12', icon: '💰', title: '会员折扣', desc: '购买享优惠' }
]

function handleBack() {
  navigateBack()
}

function handleSubscribe() {
  navigateTo({ url: PageRoute.VIP_PLAN })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 120rpx;
}

.benefits-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60rpx 30rpx 20rpx;
  background-color: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.back-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
  color: #fff;
}

.header-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #fff;
}

.placeholder {
  width: 60rpx;
}

.benefits-content {
  padding: 20rpx;
}

.benefits-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 15rpx;
}

.benefit-card {
  width: calc(50% - 7.5rpx);
  background-color: #fff;
  border-radius: 15rpx;
  padding: 25rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.benefit-icon {
  font-size: 56rpx;
  margin-bottom: 15rpx;
}

.benefit-title {
  font-size: 28rpx;
  font-weight: 600;
  margin-bottom: 8rpx;
}

.benefit-desc {
  font-size: 22rpx;
  color: #999;
  text-align: center;
}

.subscribe-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  background-color: #fff;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.subscribe-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  text-align: center;
  padding: 25rpx;
  border-radius: 35rpx;
  font-size: 32rpx;
  font-weight: 600;
}
</style>

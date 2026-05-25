<template>
  <view class="container">
    <view class="vip-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">会员中心</text>
      <view class="placeholder"></view>
    </view>
    
    <view class="vip-card">
      <view class="vip-badge">
        <text>👑</text>
      </view>
      <view class="vip-info">
        <text class="vip-level">VibeFlow VIP</text>
        <text class="vip-desc">尊享专属权益</text>
      </view>
      <view class="vip-action" @click="handleVIPPlan">
        <text>开通会员</text>
      </view>
    </view>
    
    <view class="benefits-section">
      <view class="section-header">
        <text class="section-title">会员权益</text>
        <view class="view-all" @click="handleAllBenefits">
          <text>查看全部12项权益</text>
          <text class="arrow">›</text>
        </view>
      </view>
      
      <view class="benefits-grid">
        <view v-for="benefit in benefits" :key="benefit.id" class="benefit-item">
          <view class="benefit-icon">{{ benefit.icon }}</view>
          <text class="benefit-name">{{ benefit.name }}</text>
        </view>
      </view>
    </view>
    
    <view class="quick-links">
      <view class="link-item" @click="handleMonetize">
        <text class="link-icon">💰</text>
        <text class="link-text">创作者变现中心</text>
        <text class="arrow">›</text>
      </view>
      <view class="link-item" @click="handleService">
        <text class="link-icon">💬</text>
        <text class="link-text">专属客服</text>
        <text class="arrow">›</text>
      </view>
      <view class="link-item" @click="handleAgreement">
        <text class="link-icon">📄</text>
        <text class="link-text">用户服务协议</text>
        <text class="arrow">›</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack, navigateTo } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

const benefits = [
  { id: '1', icon: '🎬', name: '高清视频' },
  { id: '2', icon: '🚀', name: '极速下载' },
  { id: '3', icon: '🎵', name: '专属音乐库' },
  { id: '4', icon: '🎨', name: '高级特效' },
  { id: '5', icon: '💎', name: '专属标识' },
  { id: '6', icon: '🎁', name: '生日礼包' }
]

function handleBack() {
  navigateBack()
}

function handleVIPPlan() {
  navigateTo({ url: PageRoute.VIP_PLAN })
}

function handleAllBenefits() {
  navigateTo({ url: PageRoute.VIP_BENEFITS })
}

function handleMonetize() {
  navigateTo({ url: PageRoute.MONETIZE })
}

function handleService() {
  navigateTo({ url: PageRoute.SERVICE })
}

function handleAgreement() {
  navigateTo({ url: PageRoute.AGREEMENT })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.vip-header {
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

.vip-card {
  display: flex;
  align-items: center;
  padding: 30rpx;
  margin: -40rpx 20rpx 20rpx;
  background-color: #fff;
  border-radius: 20rpx;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.1);
}

.vip-badge {
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #ffd700 0%, #ffa500 100%);
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 50rpx;
  margin-right: 20rpx;
}

.vip-info {
  flex: 1;
}

.vip-level {
  display: block;
  font-size: 32rpx;
  font-weight: 600;
  margin-bottom: 8rpx;
}

.vip-desc {
  font-size: 24rpx;
  color: #999;
}

.vip-action {
  padding: 15rpx 30rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 30rpx;
  font-size: 28rpx;
  color: #fff;
}

.benefits-section {
  background-color: #fff;
  margin: 20rpx;
  padding: 20rpx;
  border-radius: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
}

.view-all {
  display: flex;
  align-items: center;
  gap: 10rpx;
  font-size: 26rpx;
  color: #007bff;
}

.arrow {
  font-size: 32rpx;
}

.benefits-grid {
  display: flex;
  flex-wrap: wrap;
}

.benefit-item {
  width: calc(33.33% - 2rpx);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 0;
}

.benefit-icon {
  font-size: 48rpx;
  margin-bottom: 10rpx;
}

.benefit-name {
  font-size: 24rpx;
  color: #666;
}

.quick-links {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.link-item {
  display: flex;
  align-items: center;
  padding: 25rpx 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.link-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.link-text {
  flex: 1;
  font-size: 30rpx;
}
</style>

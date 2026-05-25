<template>
  <view class="container">
    <view class="creator-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">创作者中心</text>
      <view class="placeholder"></view>
    </view>
    
    <view class="stats-card">
      <view class="stat-item">
        <text class="stat-value">15.8w</text>
        <text class="stat-label">总获赞</text>
      </view>
      <view class="stat-divider"></view>
      <view class="stat-item">
        <text class="stat-value">4.2w</text>
        <text class="stat-label">粉丝数</text>
      </view>
      <view class="stat-divider"></view>
      <view class="stat-item">
        <text class="stat-value">24</text>
        <text class="stat-label">作品数</text>
      </view>
    </view>
    
    <view class="menu-section">
      <view class="menu-item" @click="handleAnalytics">
        <view class="menu-icon analytics">
          <text>📊</text>
        </view>
        <view class="menu-info">
          <text class="menu-title">作品分析</text>
          <text class="menu-desc">查看详细数据报告</text>
        </view>
        <text class="arrow">›</text>
      </view>
      
      <view class="menu-item" @click="handleMonetize">
        <view class="menu-icon monetize">
          <text>💰</text>
        </view>
        <view class="menu-info">
          <text class="menu-title">变现中心</text>
          <text class="menu-desc">开启你的变现之路</text>
        </view>
        <text class="arrow">›</text>
      </view>
      
      <view class="menu-item" @click="handleWorkshop">
        <view class="menu-icon workshop">
          <text>🎨</text>
        </view>
        <view class="menu-info">
          <text class="menu-title">创意工坊</text>
          <text class="menu-desc">学习创作技巧</text>
        </view>
        <text class="arrow">›</text>
      </view>
      
      <view class="menu-item" @click="handleService">
        <view class="menu-icon service">
          <text>💬</text>
        </view>
        <view class="menu-info">
          <text class="menu-title">创作者客服</text>
          <text class="menu-desc">专属服务通道</text>
        </view>
        <text class="arrow">›</text>
      </view>
    </view>
    
    <view class="tips-section">
      <view class="tips-header">
        <text class="tips-icon">💡</text>
        <text class="tips-title">创作小贴士</text>
      </view>
      <text class="tips-content">发布高质量视频可以获得更多推荐，建议视频时长在15秒到3分钟之间。</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack, navigateTo } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

function handleBack() {
  navigateBack()
}

function handleAnalytics() {
  navigateTo({ url: PageRoute.ANALYTICS })
}

function handleMonetize() {
  navigateTo({ url: PageRoute.MONETIZE })
}

function handleWorkshop() {
  navigateTo({ url: PageRoute.WORKSHOP })
}

function handleService() {
  navigateTo({ url: PageRoute.SERVICE })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.creator-header {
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

.stats-card {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 30rpx;
  margin: 20rpx;
  background-color: #fff;
  border-radius: 20rpx;
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 600;
  color: #007bff;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
}

.stat-divider {
  width: 1rpx;
  height: 60rpx;
  background-color: #eee;
}

.menu-section {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 25rpx 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.menu-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  margin-right: 20rpx;
  
  &.analytics {
    background-color: #e3f2fd;
  }
  
  &.monetize {
    background-color: #fff3e0;
  }
  
  &.workshop {
    background-color: #f3e5f5;
  }
  
  &.service {
    background-color: #e8f5e9;
  }
}

.menu-info {
  flex: 1;
}

.menu-title {
  display: block;
  font-size: 30rpx;
  font-weight: 500;
  margin-bottom: 5rpx;
}

.menu-desc {
  font-size: 24rpx;
  color: #999;
}

.arrow {
  font-size: 36rpx;
  color: #ccc;
}

.tips-section {
  background-color: #fff8e1;
  margin: 20rpx;
  padding: 25rpx;
  border-radius: 20rpx;
}

.tips-header {
  display: flex;
  align-items: center;
  margin-bottom: 15rpx;
}

.tips-icon {
  font-size: 32rpx;
  margin-right: 10rpx;
}

.tips-title {
  font-size: 28rpx;
  font-weight: 600;
}

.tips-content {
  font-size: 26rpx;
  color: #666;
  line-height: 1.6;
}
</style>

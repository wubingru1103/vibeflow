<template>
  <view class="container">
    <view class="monetize-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">创作者变现中心</text>
      <view class="placeholder"></view>
    </view>
    
    <view class="earnings-card">
      <view class="earnings-header">
        <text class="earnings-label">累计收益</text>
        <text class="earnings-value">¥1,234.56</text>
      </view>
      <view class="earnings-detail">
        <view class="detail-item">
          <text class="detail-label">广告分成</text>
          <text class="detail-value">¥850.00</text>
        </view>
        <view class="detail-item">
          <text class="detail-label">带货佣金</text>
          <text class="detail-value">¥384.56</text>
        </view>
      </view>
      <view class="withdraw-btn" @click="handleWithdraw">
        <text>提现</text>
      </view>
    </view>
    
    <view class="options-section">
      <view class="option-card" @click="handleAdRevenue">
        <view class="option-icon ad">
          <text>📊</text>
        </view>
        <view class="option-info">
          <text class="option-title">广告分成</text>
          <text class="option-desc">视频流量变现</text>
        </view>
        <text class="arrow">›</text>
      </view>
      
      <view class="option-card" @click="handleAffiliate">
        <view class="option-icon affiliate">
          <text>🛒</text>
        </view>
        <view class="option-info">
          <text class="option-title">带货佣金</text>
          <text class="option-desc">推广商品赚佣金</text>
        </view>
        <text class="arrow">›</text>
      </view>
      
      <view class="option-card" @click="handleSponsorship">
        <view class="option-icon sponsorship">
          <text>💼</text>
        </view>
        <view class="option-info">
          <text class="option-title">商业合作</text>
          <text class="option-desc">品牌广告合作</text>
        </view>
        <text class="arrow">›</text>
      </view>
      
      <view class="option-card" @click="handlePremium">
        <view class="option-icon premium">
          <text>👑</text>
        </view>
        <view class="option-info">
          <text class="option-title">付费内容</text>
          <text class="option-desc">会员专属内容</text>
        </view>
        <text class="arrow">›</text>
      </view>
    </view>
    
    <view class="tips-section">
      <view class="tips-header">
        <text class="tips-icon">💡</text>
        <text class="tips-title">变现小贴士</text>
      </view>
      <text class="tips-content">持续发布优质内容，粉丝数量和互动率越高，变现收益越丰厚哦！</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack } from '@/utils/router'

function handleBack() {
  navigateBack()
}

function handleWithdraw() {
  uni.showToast({ title: '提现功能开发中', icon: 'none' })
}

function handleAdRevenue() {
  uni.showToast({ title: '广告分成', icon: 'none' })
}

function handleAffiliate() {
  uni.showToast({ title: '带货佣金', icon: 'none' })
}

function handleSponsorship() {
  uni.showToast({ title: '商业合作', icon: 'none' })
}

function handlePremium() {
  uni.showToast({ title: '付费内容', icon: 'none' })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.monetize-header {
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

.earnings-card {
  margin: 20rpx;
  padding: 30rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20rpx;
}

.earnings-header {
  text-align: center;
  margin-bottom: 30rpx;
}

.earnings-label {
  display: block;
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 10rpx;
}

.earnings-value {
  font-size: 56rpx;
  font-weight: 700;
  color: #fff;
}

.earnings-detail {
  display: flex;
  justify-content: space-around;
  padding: 20rpx 0;
  border-top: 1rpx solid rgba(255, 255, 255, 0.2);
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.2);
  margin-bottom: 20rpx;
}

.detail-item {
  text-align: center;
}

.detail-label {
  display: block;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 8rpx;
}

.detail-value {
  font-size: 30rpx;
  font-weight: 600;
  color: #fff;
}

.withdraw-btn {
  background-color: #fff;
  color: #667eea;
  text-align: center;
  padding: 20rpx;
  border-radius: 30rpx;
  font-size: 30rpx;
  font-weight: 600;
}

.options-section {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.option-card {
  display: flex;
  align-items: center;
  padding: 25rpx 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.option-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  margin-right: 20rpx;
  
  &.ad {
    background-color: #e3f2fd;
  }
  
  &.affiliate {
    background-color: #e8f5e9;
  }
  
  &.sponsorship {
    background-color: #fff3e0;
  }
  
  &.premium {
    background-color: #f3e5f5;
  }
}

.option-info {
  flex: 1;
}

.option-title {
  display: block;
  font-size: 30rpx;
  font-weight: 500;
  margin-bottom: 5rpx;
}

.option-desc {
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

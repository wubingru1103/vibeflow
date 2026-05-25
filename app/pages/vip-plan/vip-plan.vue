<template>
  <view class="container">
    <view class="plan-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">会员订阅方案</text>
      <view class="placeholder"></view>
    </view>
    
    <view class="plans-content">
      <view class="plan-card monthly">
        <view class="plan-badge">推荐</view>
        <text class="plan-name">月度会员</text>
        <view class="plan-price">
          <text class="price-symbol">¥</text>
          <text class="price-value">19</text>
          <text class="price-unit">/月</text>
        </view>
        <view class="plan-features">
          <text>• 全部会员权益</text>
          <text>• 每月专属福利</text>
          <text>• 广告屏蔽</text>
        </view>
        <view class="select-btn" @click="handleSelectPlan('monthly')">
          <text>选择方案</text>
        </view>
      </view>
      
      <view class="plan-card yearly">
        <view class="plan-badge best">最优惠</view>
        <text class="plan-name">年度会员</text>
        <view class="plan-price">
          <text class="price-symbol">¥</text>
          <text class="price-value">199</text>
          <text class="price-unit">/年</text>
          <text class="save-hint">省¥29</text>
        </view>
        <view class="plan-features">
          <text>• 全部会员权益</text>
          <text>• 年度专属礼包</text>
          <text>• 优先客服通道</text>
          <text>• 专属身份标识</text>
        </view>
        <view class="select-btn active" @click="handleSelectPlan('yearly')">
          <text>选择方案</text>
        </view>
      </view>
    </view>
    
    <view class="agreement-section">
      <text>购买即表示同意</text>
      <text class="link" @click="handleAgreement">《会员服务协议》</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack, navigateTo } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

function handleBack() {
  navigateBack()
}

function handleSelectPlan(type: string) {
  uni.showToast({ title: `已选择${type === 'monthly' ? '月度' : '年度'}会员`, icon: 'success' })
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

.plan-header {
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

.plans-content {
  padding: 40rpx 30rpx;
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.plan-card {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  position: relative;
  border: 3rpx solid transparent;
  
  &.monthly {
    border-color: #eee;
  }
  
  &.yearly {
    border-color: #007bff;
  }
}

.plan-badge {
  position: absolute;
  top: 0;
  right: 30rpx;
  background-color: #ff9800;
  color: #fff;
  padding: 8rpx 20rpx;
  border-radius: 0 0 15rpx 15rpx;
  font-size: 22rpx;
  
  &.best {
    background-color: #ff4757;
  }
}

.plan-name {
  display: block;
  font-size: 32rpx;
  font-weight: 600;
  margin-bottom: 20rpx;
}

.plan-price {
  display: flex;
  align-items: baseline;
  margin-bottom: 25rpx;
}

.price-symbol {
  font-size: 32rpx;
  font-weight: 600;
  color: #007bff;
}

.price-value {
  font-size: 72rpx;
  font-weight: 700;
  color: #007bff;
}

.price-unit {
  font-size: 28rpx;
  color: #666;
}

.save-hint {
  margin-left: 15rpx;
  padding: 5rpx 15rpx;
  background-color: #fff3e0;
  color: #ff9800;
  border-radius: 15rpx;
  font-size: 22rpx;
}

.plan-features {
  margin-bottom: 30rpx;
}

.plan-features text {
  display: block;
  font-size: 26rpx;
  color: #666;
  line-height: 2;
}

.select-btn {
  background-color: #f5f5f5;
  color: #666;
  text-align: center;
  padding: 20rpx;
  border-radius: 30rpx;
  font-size: 30rpx;
  font-weight: 600;
  
  &.active {
    background-color: #007bff;
    color: #fff;
  }
}

.agreement-section {
  text-align: center;
  font-size: 24rpx;
  color: #999;
}

.link {
  color: #007bff;
}
</style>

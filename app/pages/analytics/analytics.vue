<template>
  <view class="container">
    <view class="analytics-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">作品分析与收益</text>
      <view class="placeholder"></view>
    </view>
    
    <view class="stats-overview">
      <view class="stat-card">
        <text class="stat-value">15.8w</text>
        <text class="stat-label">总获赞</text>
      </view>
      <view class="stat-card">
        <text class="stat-value">4.2w</text>
        <text class="stat-label">粉丝增长</text>
      </view>
      <view class="stat-card">
        <text class="stat-value">126.5w</text>
        <text class="stat-label">总播放</text>
      </view>
    </view>
    
    <view class="chart-section">
      <view class="section-header">
        <text class="section-title">播放趋势</text>
        <view class="time-filter">
          <text>近7天</text>
          <text class="arrow">▼</text>
        </view>
      </view>
      <view class="chart-container">
        <view class="chart-bars">
          <view v-for="(item, index) in chartData" :key="index" class="bar-item">
            <view class="bar-fill" :style="{ height: item.value + '%' }"></view>
            <text class="bar-label">{{ item.label }}</text>
          </view>
        </view>
      </view>
    </view>
    
    <view class="detail-section">
      <view class="detail-header">
        <text class="detail-title">作品详情</text>
      </view>
      <view class="detail-list">
        <view v-for="item in detailData" :key="item.id" class="detail-item">
          <image :src="item.cover" class="detail-cover" />
          <view class="detail-info">
            <text class="detail-title">{{ item.title }}</text>
            <view class="detail-stats">
              <text>{{ item.views }}播放</text>
              <text>{{ item.likes }}点赞</text>
            </view>
          </view>
          <text class="detail-profit">+¥{{ item.profit }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack } from '@/utils/router'

const chartData = [
  { label: '周一', value: 60 },
  { label: '周二', value: 85 },
  { label: '周三', value: 70 },
  { label: '周四', value: 95 },
  { label: '周五', value: 80 },
  { label: '周六', value: 100 },
  { label: '周日', value: 75 }
]

const detailData = [
  { id: '1', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=landscape%20sunset&image_size=square', title: '冰岛航拍之旅', views: '12.5w', likes: '2.4w', profit: '125.00' },
  { id: '2', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=city%20night&image_size=square', title: '赛博朋克风装机', views: '8.3w', likes: '1.8w', profit: '83.00' },
  { id: '3', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=coffee%20aesthetic&image_size=square', title: '治愈系午后', views: '5.6w', likes: '1.2w', profit: '56.00' }
]

function handleBack() {
  navigateBack()
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.analytics-header {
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

.stats-overview {
  display: flex;
  padding: 30rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;
}

.stat-value {
  font-size: 40rpx;
  font-weight: 600;
}

.stat-label {
  font-size: 24rpx;
  opacity: 0.8;
  margin-top: 8rpx;
}

.chart-section {
  background-color: #fff;
  margin: 20rpx;
  padding: 25rpx;
  border-radius: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
}

.time-filter {
  display: flex;
  align-items: center;
  font-size: 26rpx;
  color: #007bff;
}

.arrow {
  font-size: 20rpx;
  margin-left: 5rpx;
}

.chart-container {
  height: 200rpx;
}

.chart-bars {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 100%;
}

.bar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.bar-fill {
  width: 40rpx;
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  border-radius: 8rpx 8rpx 0 0;
  margin-bottom: 10rpx;
  transition: height 0.3s;
}

.bar-label {
  font-size: 22rpx;
  color: #999;
}

.detail-section {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.detail-header {
  padding: 25rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.detail-title {
  font-size: 32rpx;
  font-weight: 600;
}

.detail-list {
  padding: 0 25rpx;
}

.detail-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.detail-cover {
  width: 120rpx;
  height: 120rpx;
  border-radius: 10rpx;
  margin-right: 20rpx;
}

.detail-info {
  flex: 1;
}

.detail-info .detail-title {
  font-size: 28rpx;
  font-weight: 500;
  margin-bottom: 10rpx;
}

.detail-stats {
  display: flex;
  gap: 20rpx;
  font-size: 24rpx;
  color: #999;
}

.detail-profit {
  font-size: 28rpx;
  color: #ff6b6b;
  font-weight: 600;
}
</style>

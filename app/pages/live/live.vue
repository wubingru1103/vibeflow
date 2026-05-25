<template>
  <view class="container">
    <view class="live-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">直播</text>
      <view class="placeholder"></view>
    </view>
    
    <scroll-view class="live-content" scroll-y>
      <view class="live-banner">
        <image src="https://neeko-copilot.bytedance.net/api/text_to_image?prompt=live%20concert%20stage&image_size=landscape_16_9" class="banner-image" mode="aspectFill" />
        <view class="banner-overlay">
          <text class="banner-title">热门直播</text>
          <text class="banner-count">5.8万人正在观看</text>
        </view>
      </view>
      
      <view class="live-grid">
        <view 
          v-for="live in liveList" 
          :key="live.id" 
          class="live-card"
          @click="handleLiveEnter(live.id)"
        >
          <image :src="live.cover" class="live-cover" mode="aspectFill" />
          <view class="live-badge">
            <text>LIVE</text>
          </view>
          <view class="live-info">
            <view class="live-header">
              <image :src="live.avatar" class="host-avatar" />
              <view class="host-info">
                <text class="host-name">{{ live.hostName }}</text>
                <text class="viewer-count">{{ live.viewers }}人观看</text>
              </view>
            </view>
            <text class="live-title">{{ live.title }}</text>
          </view>
        </view>
      </view>
      
      <view class="category-section">
        <view class="section-header">
          <text class="section-title">直播分类</text>
        </view>
        <view class="category-list">
          <view 
            v-for="category in categories" 
            :key="category.key" 
            :class="['category-item', { active: activeCategory === category.key }]"
            @click="activeCategory = category.key"
          >
            <text>{{ category.label }}</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { navigateBack } from '@/utils/router'

const activeCategory = ref('all')

const liveList = [
  { id: '1', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=gaming%20live%20stream&image_size=portrait_4_3', avatar: '', hostName: '游戏主播小王', viewers: '12.5w', title: '今晚冲王者！' },
  { id: '2', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cooking%20live%20kitchen&image_size=portrait_4_3', avatar: '', hostName: '美食大厨', viewers: '8.3w', title: '教你做红烧肉' },
  { id: '3', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=music%20live%20performance&image_size=portrait_4_3', avatar: '', hostName: '歌手小李', viewers: '15.2w', title: '深夜歌单分享' },
  { id: '4', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=travel%20live%20exploration&image_size=portrait_4_3', avatar: '', hostName: '旅行家', viewers: '6.7w', title: '云南自驾游' }
]

const categories = [
  { key: 'all', label: '全部' },
  { key: 'game', label: '游戏' },
  { key: 'food', label: '美食' },
  { key: 'music', label: '音乐' },
  { key: 'travel', label: '旅行' },
  { key: 'tech', label: '科技' }
]

function handleBack() {
  navigateBack()
}

function handleLiveEnter(liveId: string) {
  uni.showToast({ title: `进入直播${liveId}`, icon: 'none' })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.live-header {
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

.live-content {
  height: calc(100vh - 120rpx);
}

.live-banner {
  position: relative;
  margin: 20rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.banner-image {
  width: 100%;
  height: 280rpx;
}

.banner-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 30rpx;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
}

.banner-title {
  display: block;
  font-size: 32rpx;
  color: #fff;
  font-weight: 600;
  margin-bottom: 8rpx;
}

.banner-count {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.live-grid {
  display: flex;
  flex-wrap: wrap;
  padding: 0 20rpx;
  gap: 15rpx;
}

.live-card {
  width: calc(50% - 7.5rpx);
  background-color: #fff;
  border-radius: 15rpx;
  overflow: hidden;
  position: relative;
}

.live-cover {
  width: 100%;
  height: 280rpx;
}

.live-badge {
  position: absolute;
  top: 15rpx;
  left: 15rpx;
  background-color: #ff4757;
  padding: 8rpx 15rpx;
  border-radius: 8rpx;
  font-size: 22rpx;
  color: #fff;
  font-weight: 600;
}

.live-info {
  padding: 15rpx;
}

.live-header {
  display: flex;
  align-items: center;
  margin-bottom: 10rpx;
}

.host-avatar {
  width: 45rpx;
  height: 45rpx;
  border-radius: 50%;
  background-color: #eee;
  margin-right: 12rpx;
}

.host-info {
  flex: 1;
}

.host-name {
  display: block;
  font-size: 26rpx;
  font-weight: 500;
}

.viewer-count {
  font-size: 22rpx;
  color: #999;
}

.live-title {
  font-size: 26rpx;
  color: #333;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.category-section {
  padding: 30rpx 20rpx;
}

.section-header {
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
}

.category-list {
  display: flex;
  flex-wrap: wrap;
  gap: 15rpx;
}

.category-item {
  padding: 15rpx 30rpx;
  background-color: #fff;
  border-radius: 30rpx;
  font-size: 28rpx;
  
  &.active {
    background-color: #007bff;
    color: #fff;
  }
}
</style>

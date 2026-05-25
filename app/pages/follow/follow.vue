<template>
  <view class="container">
    <view class="follow-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">关注</text>
      <view class="placeholder"></view>
    </view>
    
    <scroll-view class="follow-content" scroll-y>
      <view v-if="followingList.length === 0" class="empty-state">
        <text class="empty-icon">👥</text>
        <text class="empty-title">暂无关注</text>
        <text class="empty-desc">去发现有趣的创作者吧</text>
        <view class="discover-btn" @click="handleDiscover">
          <text>去发现</text>
        </view>
      </view>
      
      <view v-else class="following-list">
        <view 
          v-for="item in followingList" 
          :key="item.id" 
          class="following-item"
        >
          <view class="live-indicator" v-if="item.isLive">
            <text>LIVE</text>
          </view>
          <image :src="item.cover" class="following-cover" mode="aspectFill" />
          <view class="following-info">
            <view class="following-header">
              <image :src="item.avatar" class="author-avatar" />
              <view class="author-info">
                <text class="author-name">{{ item.authorName }}</text>
                <text class="video-info">{{ item.views }}观看 · {{ item.duration }}</text>
              </view>
            </view>
            <text class="video-title">{{ item.title }}</text>
          </view>
          <view class="play-overlay" @click="handleVideoPlay(item.id)">
            <text>▶</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { navigateBack, navigateTo } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

const followingList = ref([
  { id: '1', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=beautiful%20sunset%20mountains&image_size=landscape_16_9', avatar: '', authorName: '林小悦', title: '今日份日落分享，太美了！', views: '1.2w', duration: '03:24', isLive: false },
  { id: '2', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=live%20streaming%20studio&image_size=landscape_16_9', avatar: '', authorName: '旅行家小明', title: '正在直播：东京街头漫步', views: '5.8w', duration: '直播中', isLive: true },
  { id: '3', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=cooking%20food%20delicious&image_size=landscape_16_9', avatar: '', authorName: '美食达人', title: '周末在家做的红烧肉，超香！', views: '8.5w', duration: '05:12', isLive: false }
])

function handleBack() {
  navigateBack()
}

function handleDiscover() {
  navigateTo({ url: PageRoute.INDEX })
}

function handleVideoPlay(videoId: string) {
  navigateTo({ url: PageRoute.VIDEO, params: { videoId } })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #000;
}

.follow-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60rpx 30rpx 20rpx;
  background-color: #1a1a1a;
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

.follow-content {
  height: calc(100vh - 120rpx);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 30rpx;
}

.empty-icon {
  font-size: 100rpx;
  margin-bottom: 30rpx;
}

.empty-title {
  font-size: 32rpx;
  color: #fff;
  margin-bottom: 15rpx;
}

.empty-desc {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 40rpx;
}

.discover-btn {
  padding: 20rpx 60rpx;
  background-color: #007bff;
  border-radius: 35rpx;
  font-size: 30rpx;
  color: #fff;
}

.following-list {
  padding: 20rpx;
}

.following-item {
  position: relative;
  margin-bottom: 20rpx;
}

.live-indicator {
  position: absolute;
  top: 20rpx;
  left: 20rpx;
  background-color: #ff4757;
  padding: 8rpx 20rpx;
  border-radius: 8rpx;
  font-size: 22rpx;
  color: #fff;
  font-weight: 600;
  z-index: 10;
}

.following-cover {
  width: 100%;
  height: 450rpx;
  border-radius: 15rpx;
}

.following-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20rpx;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  border-radius: 0 0 15rpx 15rpx;
}

.following-header {
  display: flex;
  align-items: center;
  margin-bottom: 10rpx;
}

.author-avatar {
  width: 50rpx;
  height: 50rpx;
  border-radius: 50%;
  background-color: #333;
  margin-right: 15rpx;
}

.author-info {
  flex: 1;
}

.author-name {
  display: block;
  font-size: 26rpx;
  color: #fff;
  font-weight: 500;
}

.video-info {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.7);
}

.video-title {
  font-size: 28rpx;
  color: #fff;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.play-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100rpx;
  height: 100rpx;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  color: #fff;
}
</style>

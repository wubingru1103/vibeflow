<template>
  <view class="container">
    <view class="related-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">相关视频推荐</text>
      <view class="placeholder"></view>
    </view>
    
    <scroll-view class="content" scroll-y>
      <view class="video-list">
        <view 
          v-for="video in videos" 
          :key="video.id" 
          class="video-item"
          @click="handleVideoPlay(video.id)"
        >
          <image :src="video.cover" class="video-cover" mode="aspectFill" />
          <view class="video-info">
            <text class="video-title">{{ video.title }}</text>
            <view class="video-meta">
              <text class="author-name">{{ video.author }}</text>
              <text class="video-stats">{{ video.views }}播放</text>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack, navigateTo } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

const videos = [
  { id: '1', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=mountain%20landscape%20sunrise&image_size=landscape_16_9', title: '绝美川西自驾，这一路很牛', author: '旅行家小明', views: '12.4w' },
  { id: '2', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=ocean%20beach%20tropical&image_size=landscape_16_9', title: '如何用手机拍出电影感大片', author: '摄影达人', views: '8.2w' },
  { id: '3', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=forest%20mist%20morning&image_size=landscape_16_9', title: '迷雾森林的神秘之旅', author: '自然探索者', views: '5.6w' },
  { id: '4', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=city%20skyline%20sunset&image_size=landscape_16_9', title: '城市夜景拍摄技巧分享', author: '城市猎人', views: '6.8w' },
  { id: '5', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=desert%20sand%20dunes&image_size=landscape_16_9', title: '沙漠风光摄影全攻略', author: '户外摄影师', views: '4.3w' }
]

function handleBack() {
  navigateBack()
}

function handleVideoPlay(videoId: string) {
  navigateTo({ url: PageRoute.VIDEO, params: { videoId } })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.related-header {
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

.content {
  height: calc(100vh - 120rpx);
}

.video-list {
  padding: 20rpx;
}

.video-item {
  display: flex;
  background-color: #fff;
  border-radius: 15rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}

.video-cover {
  width: 240rpx;
  height: 160rpx;
  flex-shrink: 0;
}

.video-info {
  flex: 1;
  padding: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.video-title {
  font-size: 28rpx;
  font-weight: 500;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.video-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.author-name {
  font-size: 24rpx;
  color: #999;
}

.video-stats {
  font-size: 24rpx;
  color: #999;
}
</style>

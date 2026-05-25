<template>
  <view class="container">
    <view class="video-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <view class="header-actions">
        <view class="search-btn" @click="handleSearch">
          <text>🔍</text>
        </view>
        <view class="share-btn">
          <text>↗</text>
        </view>
      </view>
    </view>
    
    <view class="video-player">
      <image 
        src="https://neeko-copilot.bytedance.net/api/text_to_image?prompt=beautiful%20sunset%20landscape%20mountains&image_size=landscape_16_9" 
        class="player-image" 
        mode="aspectFill" 
      />
      <view class="player-overlay">
        <view class="play-btn">
          <text>▶</text>
        </view>
      </view>
      <view class="video-info-overlay">
        <text class="author-name">@李小白摄影师</text>
        <text class="video-desc">捕捉大自然的极致瞬间，这次拍摄筹备了两个月，终于等到了最美的日落。</text>
        <view class="live-info">
          <text>🔥 1.5w 人正在看</text>
          <text>2 小时前发布</text>
        </view>
      </view>
    </view>
    
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: '60%' }"></view>
      <view class="progress-time">
        <text>02:14</text>
        <text>04:50</text>
      </view>
    </view>
    
    <view class="action-bar">
      <view class="action-item">
        <text>👍</text>
        <text>1.8K</text>
      </view>
      <view class="action-item">
        <text>💬</text>
        <text>评论</text>
      </view>
      <view class="action-item">
        <text>🔗</text>
        <text>链接</text>
      </view>
      <view class="action-item">
        <text>🔴</text>
        <text>直播</text>
      </view>
    </view>
    
    <view class="related-section">
      <view class="section-header">
        <text class="section-title">相关视频推荐</text>
        <view class="view-all" @click="handleRelatedVideo">
          <text>查看全部</text>
          <text class="arrow">›</text>
        </view>
      </view>
      <scroll-view class="related-scroll" scroll-x>
        <view 
          v-for="video in relatedVideos" 
          :key="video.id" 
          class="related-item"
          @click="handleVideoPlay(video.id)"
        >
          <image :src="video.cover" class="related-cover" mode="aspectFill" />
          <text class="related-title">{{ video.title }}</text>
          <text class="related-stats">{{ video.likes }}w</text>
        </view>
      </scroll-view>
    </view>
    
    <view class="author-card" @click="handleOtherProfile('author_id')">
      <image src="" class="author-avatar" />
      <view class="author-detail">
        <text class="author-name">李小白摄影师</text>
        <text class="author-desc">热爱生活，捕捉瞬间。</text>
      </view>
      <view class="follow-btn">
        <text>关注</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { navigateTo, navigateBack } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

const relatedVideos = [
  { id: '5', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=mountain%20landscape%20sunrise&image_size=portrait_4_3', title: '绝美川西自驾，这一路很牛', likes: 12.4 },
  { id: '6', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=ocean%20waves%20beach&image_size=portrait_4_3', title: '如何用手机拍出电影感大片', likes: 8.2 },
  { id: '7', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=forest%20mist%20morning&image_size=portrait_4_3', title: '迷雾森林的神秘之旅', likes: 5.6 }
]

function handleBack() {
  navigateBack()
}

function handleSearch() {
  navigateTo({ url: PageRoute.SEARCH })
}

function handleRelatedVideo() {
  navigateTo({ url: PageRoute.RELATED })
}

function handleVideoPlay(videoId: string) {
  navigateTo({ url: PageRoute.VIDEO, params: { videoId } })
}

function handleOtherProfile(userId: string) {
  navigateTo({ url: PageRoute.OTHER_PROFILE, params: { userId } })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #000;
}

.video-header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60rpx 30rpx 20rpx;
  z-index: 10;
}

.back-btn, .search-btn, .share-btn {
  width: 60rpx;
  height: 60rpx;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
  color: #fff;
}

.header-actions {
  display: flex;
  gap: 20rpx;
}

.video-player {
  position: relative;
  width: 100%;
  height: 750rpx;
}

.player-image {
  width: 100%;
  height: 100%;
}

.player-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-btn {
  width: 120rpx;
  height: 120rpx;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
  color: #fff;
}

.video-info-overlay {
  position: absolute;
  bottom: 20rpx;
  left: 20rpx;
  right: 20rpx;
}

.author-name {
  display: block;
  font-size: 30rpx;
  color: #fff;
  font-weight: 600;
  margin-bottom: 10rpx;
}

.video-desc {
  display: block;
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 10rpx;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.live-info {
  display: flex;
  gap: 20rpx;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.7);
}

.progress-bar {
  background-color: #1a1a1a;
  padding: 20rpx;
}

.progress-fill {
  height: 8rpx;
  background-color: #007bff;
  border-radius: 4rpx;
}

.progress-time {
  display: flex;
  justify-content: space-between;
  margin-top: 10rpx;
  font-size: 24rpx;
  color: #666;
}

.action-bar {
  display: flex;
  justify-content: space-around;
  padding: 30rpx;
  background-color: #1a1a1a;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
  font-size: 24rpx;
  color: #fff;
}

.related-section {
  background-color: #1a1a1a;
  padding: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  color: #fff;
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

.related-scroll {
  white-space: nowrap;
}

.related-item {
  display: inline-block;
  width: 200rpx;
  margin-right: 20rpx;
  vertical-align: top;
}

.related-cover {
  width: 200rpx;
  height: 280rpx;
  border-radius: 10rpx;
  margin-bottom: 10rpx;
}

.related-title {
  display: block;
  font-size: 24rpx;
  color: #fff;
  white-space: normal;
  line-height: 1.4;
  margin-bottom: 8rpx;
}

.related-stats {
  font-size: 22rpx;
  color: #999;
}

.author-card {
  display: flex;
  align-items: center;
  padding: 30rpx;
  background-color: #1a1a1a;
  margin-top: 20rpx;
}

.author-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background-color: #333;
  margin-right: 20rpx;
}

.author-detail {
  flex: 1;
}

.author-detail .author-name {
  font-size: 30rpx;
  font-weight: 600;
  margin-bottom: 5rpx;
}

.author-desc {
  font-size: 24rpx;
  color: #999;
}

.follow-btn {
  padding: 15rpx 30rpx;
  background-color: #007bff;
  border-radius: 30rpx;
  font-size: 26rpx;
  color: #fff;
}
</style>

<template>
  <view class="container">
    <view class="header">
      <view class="logo">
        <text class="logo-text">VibeFlow</text>
      </view>
      <view class="header-actions">
        <view class="search-btn" @click="handleSearch">
          <text class="icon">🔍</text>
        </view>
        <view class="avatar-btn" @click="handleProfile">
          <text class="icon">👤</text>
        </view>
      </view>
    </view>
    
    <view class="nav-tabs">
      <view 
        v-for="tab in tabs" 
        :key="tab.key"
        :class="['tab-item', { active: activeTab === tab.key }]"
        @click="handleTabClick(tab.key)"
      >
        <text>{{ tab.label }}</text>
      </view>
    </view>
    
    <scroll-view class="content" scroll-y>
      <view 
        v-for="video in videos" 
        :key="video.id" 
        class="video-card"
        @click="handleVideoPlay(video.id)"
      >
        <image :src="video.cover" class="video-cover" mode="aspectFill" />
        <view class="video-info">
          <view class="video-header">
            <view class="author-info" @click.stop="handleOtherProfile(video.authorId)">
              <image :src="video.authorAvatar" class="author-avatar" />
              <text class="author-name">{{ video.authorName }}</text>
              <view v-if="video.isFollowed" class="follow-tag">已关注</view>
            </view>
          </view>
          <text class="video-title">{{ video.title }}</text>
          <view class="video-stats">
            <text>{{ video.likes }}w</text>
            <text>{{ video.comments }}w</text>
            <text>{{ video.shares }}w</text>
          </view>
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
        <view class="related-list">
          <view 
            v-for="video in relatedVideos" 
            :key="video.id" 
            class="related-item"
            @click="handleVideoPlay(video.id)"
          >
            <image :src="video.cover" class="related-cover" mode="aspectFill" />
            <text class="related-title">{{ video.title }}</text>
          </view>
        </view>
      </view>
    </scroll-view>
    
    <view class="tab-bar">
      <view class="tab-item active" @click="handleSwitchTab('/pages/index/index')">
        <text class="tab-icon">🏠</text>
        <text class="tab-text">首页</text>
      </view>
      <view class="tab-item" @click="handleSwitchTab('/pages/create/create')">
        <text class="tab-icon">✏️</text>
        <text class="tab-text">发布</text>
      </view>
      <view class="tab-item" @click="handleSwitchTab('/pages/message/message')">
        <text class="tab-icon">💬</text>
        <text class="tab-text">消息</text>
      </view>
      <view class="tab-item" @click="handleSwitchTab('/pages/profile/profile')">
        <text class="tab-icon">👤</text>
        <text class="tab-text">我的</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { navigateTo, switchTab } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

const activeTab = ref('recommend')

const tabs = [
  { key: 'recommend', label: '推荐' },
  { key: 'follow', label: '关注' },
  { key: 'live', label: '直播' },
  { key: 'music', label: '音乐' },
  { key: 'game', label: '游戏' }
]

const videos = [
  { id: '1', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=beautiful%20landscape%20iceland%20aerial%20view%20river&image_size=landscape_16_9', authorId: '1', authorAvatar: '', authorName: '环球旅行家', title: '探索大自然的神奇：冰岛极致航拍之旅', likes: 2.4, comments: 1.2, shares: 0.8, isFollowed: false },
  { id: '2', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=futuristic%20motorcycle%20city%20night%20neon%20lights&image_size=landscape_16_9', authorId: '2', authorAvatar: '', authorName: '极客阿强', title: '2024最火赛博朋克风装机指南，超酷炫', likes: 1.8, comments: 1.0, shares: 0.5, isFollowed: true }
]

const relatedVideos = [
  { id: '3', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=mountain%20landscape%20sunset&image_size=landscape_4_3', title: '绝美川西自驾，这一路很牛' },
  { id: '4', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=ocean%20beach%20tropical%20paradise&image_size=landscape_4_3', title: '如何用手机拍出电影感大片' }
]

function handleTabClick(key: string) {
  activeTab.value = key
  if (key === 'follow') {
    navigateTo({ url: PageRoute.FOLLOW })
  } else if (key === 'live') {
    navigateTo({ url: PageRoute.LIVE })
  }
}

function handleSearch() {
  navigateTo({ url: PageRoute.SEARCH })
}

function handleProfile() {
  switchTab(PageRoute.PROFILE)
}

function handleVideoPlay(videoId: string) {
  navigateTo({ url: PageRoute.VIDEO, params: { videoId } })
}

function handleOtherProfile(authorId: string) {
  navigateTo({ url: PageRoute.OTHER_PROFILE, params: { userId: authorId } })
}

function handleRelatedVideo() {
  navigateTo({ url: PageRoute.RELATED })
}

function handleSwitchTab(url: string) {
  switchTab(url)
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #fff;
  padding-bottom: 100rpx;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60rpx 30rpx 20rpx;
  background-color: #fff;
}

.logo-text {
  font-size: 44rpx;
  font-weight: 700;
  color: #007bff;
}

.header-actions {
  display: flex;
  gap: 30rpx;
}

.search-btn, .avatar-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon {
  font-size: 40rpx;
}

.nav-tabs {
  display: flex;
  padding: 20rpx 30rpx;
  gap: 40rpx;
  overflow-x: auto;
  white-space: nowrap;
  background-color: #fff;
}

.tab-item {
  font-size: 28rpx;
  color: #666;
  padding: 10rpx 0;
  position: relative;
  
  &.active {
    color: #007bff;
    font-weight: 600;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4rpx;
      background-color: #007bff;
    }
  }
}

.content {
  height: calc(100vh - 280rpx);
}

.video-card {
  background-color: #fff;
  margin-bottom: 20rpx;
}

.video-cover {
  width: 100%;
  height: 500rpx;
}

.video-info {
  padding: 20rpx;
}

.video-header {
  display: flex;
  align-items: center;
  margin-bottom: 15rpx;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 15rpx;
}

.author-avatar {
  width: 70rpx;
  height: 70rpx;
  border-radius: 50%;
  background-color: #eee;
}

.author-name {
  font-size: 28rpx;
  font-weight: 500;
}

.follow-tag {
  font-size: 22rpx;
  color: #999;
  background-color: #f5f5f5;
  padding: 4rpx 12rpx;
  border-radius: 20rpx;
}

.video-title {
  font-size: 30rpx;
  color: #333;
  line-height: 1.5;
  margin-bottom: 15rpx;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.video-stats {
  display: flex;
  gap: 40rpx;
  font-size: 26rpx;
  color: #999;
}

.related-section {
  padding: 20rpx;
  background-color: #fff;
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

.related-list {
  display: flex;
  gap: 20rpx;
}

.related-item {
  flex: 1;
}

.related-cover {
  width: 100%;
  height: 200rpx;
  border-radius: 10rpx;
  margin-bottom: 10rpx;
}

.related-title {
  font-size: 24rpx;
  color: #333;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background-color: #fff;
  padding: 10rpx 0;
  padding-bottom: calc(10rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.tab-bar .tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
  
  &.active {
    .tab-text {
      color: #007bff;
    }
  }
}

.tab-icon {
  font-size: 40rpx;
}

.tab-text {
  font-size: 22rpx;
  color: #999;
}
</style>

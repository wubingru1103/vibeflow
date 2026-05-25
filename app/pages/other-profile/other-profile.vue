<template>
  <view class="container">
    <view class="profile-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">个人主页</text>
      <view class="more-btn">
        <text>⋮</text>
      </view>
    </view>
    
    <view class="profile-card">
      <image src="" class="profile-avatar" />
      <text class="profile-name">环球旅行家</text>
      <text class="profile-handle">@travel_king</text>
      <view class="stats-row">
        <view class="stat-item">
          <text class="stat-value">256</text>
          <text class="stat-label">关注</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">128.5w</text>
          <text class="stat-label">粉丝</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">896.3w</text>
          <text class="stat-label">获赞</text>
        </view>
      </view>
      <text class="profile-bio">带你探索世界的每个角落，分享旅行的美好瞬间</text>
      <view class="action-buttons">
        <view class="follow-btn">
          <text>关注</text>
        </view>
        <view class="chat-btn" @click="handleChat">
          <text>私信</text>
        </view>
      </view>
    </view>
    
    <view class="work-section">
      <view class="work-tabs">
        <view class="work-tab active">
          <text>作品</text>
          <text class="tab-count">156</text>
        </view>
        <view class="work-tab">
          <text>喜欢</text>
        </view>
      </view>
      
      <view class="work-grid">
        <view 
          v-for="work in works" 
          :key="work.id" 
          class="work-item"
          @click="handleWorkClick(work.id)"
        >
          <image :src="work.cover" class="work-cover" mode="aspectFill" />
          <view class="work-overlay">
            <text class="work-duration">{{ work.duration }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack, navigateTo } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

const works = [
  { id: '1', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=beautiful%20landscape%20travel&image_size=square', duration: '1:24' },
  { id: '2', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=city%20travel%20photography&image_size=square', duration: '2:38' },
  { id: '3', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=nature%20travel%20adventure&image_size=square', duration: '0:55' },
  { id: '4', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=beach%20travel%20sunset&image_size=square', duration: '3:12' },
  { id: '5', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=mountain%20travel%20hiking&image_size=square', duration: '1:48' },
  { id: '6', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=food%20travel%20cuisine&image_size=square', duration: '2:15' }
]

function handleBack() {
  navigateBack()
}

function handleChat() {
  navigateTo({ url: PageRoute.CHAT, params: { userId: 'other' } })
}

function handleWorkClick(workId: string) {
  navigateTo({ url: PageRoute.VIDEO, params: { videoId: workId } })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.profile-header {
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

.more-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
}

.profile-card {
  background-color: #fff;
  padding: 40rpx 30rpx;
  text-align: center;
}

.profile-avatar {
  width: 180rpx;
  height: 180rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  margin: 0 auto 20rpx;
}

.profile-name {
  display: block;
  font-size: 36rpx;
  font-weight: 600;
  margin-bottom: 8rpx;
}

.profile-handle {
  display: block;
  font-size: 26rpx;
  color: #999;
  margin-bottom: 20rpx;
}

.stats-row {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20rpx;
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 34rpx;
  font-weight: 600;
  color: #333;
}

.stat-label {
  font-size: 24rpx;
  color: #999;
  margin-top: 5rpx;
}

.stat-divider {
  width: 1rpx;
  height: 40rpx;
  background-color: #eee;
}

.profile-bio {
  display: block;
  font-size: 26rpx;
  color: #666;
  margin-bottom: 25rpx;
}

.action-buttons {
  display: flex;
  gap: 20rpx;
}

.follow-btn, .chat-btn {
  flex: 1;
  padding: 20rpx;
  border-radius: 30rpx;
  font-size: 28rpx;
  text-align: center;
}

.follow-btn {
  background-color: #007bff;
  color: #fff;
}

.chat-btn {
  background-color: #f5f5f5;
  color: #333;
}

.work-section {
  background-color: #fff;
  margin-top: 20rpx;
}

.work-tabs {
  display: flex;
  justify-content: space-around;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #eee;
}

.work-tab {
  display: flex;
  align-items: center;
  gap: 8rpx;
  font-size: 28rpx;
  color: #666;
  
  &.active {
    color: #333;
    font-weight: 600;
    
    &::after {
      content: '';
      display: block;
      width: 40rpx;
      height: 4rpx;
      background-color: #007bff;
      margin-top: 10rpx;
    }
  }
}

.tab-count {
  font-size: 24rpx;
}

.work-grid {
  display: flex;
  flex-wrap: wrap;
}

.work-item {
  width: calc(33.33% - 2rpx);
  position: relative;
}

.work-cover {
  width: 100%;
  height: 250rpx;
}

.work-overlay {
  position: absolute;
  bottom: 5rpx;
  right: 5rpx;
  font-size: 22rpx;
  color: #fff;
  background-color: rgba(0, 0, 0, 0.6);
  padding: 5rpx 10rpx;
  border-radius: 5rpx;
}
</style>

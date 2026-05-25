<template>
  <view class="container">
    <view class="notification-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">系统通知</text>
      <view class="placeholder"></view>
    </view>
    
    <scroll-view class="notification-content" scroll-y>
      <view class="notification-list">
        <view class="notification-item">
          <view class="notification-icon system">
            <text>📢</text>
          </view>
          <view class="notification-info">
            <view class="notification-header">
              <text class="notification-title">作品推荐通知</text>
              <text class="notification-time">今天 09:35</text>
            </view>
            <text class="notification-desc">您的作品《夏日海滨》已获得日本推荐位，快去看看吧！</text>
          </view>
        </view>
        
        <view class="notification-item">
          <view class="notification-icon like">
            <text>❤️</text>
          </view>
          <view class="notification-info">
            <view class="notification-header">
              <text class="notification-title">点赞通知</text>
              <text class="notification-time">昨天</text>
            </view>
            <text class="notification-desc">用户「小明同学」赞了您的视频</text>
          </view>
        </view>
        
        <view class="notification-item">
          <view class="notification-icon comment">
            <text>💬</text>
          </view>
          <view class="notification-info">
            <view class="notification-header">
              <text class="notification-title">评论通知</text>
              <text class="notification-time">昨天</text>
            </view>
            <text class="notification-desc">用户「旅行家」在您的视频下评论：太美了！</text>
          </view>
        </view>
        
        <view class="notification-item">
          <view class="notification-icon follow">
            <text>👥</text>
          </view>
          <view class="notification-info">
            <view class="notification-header">
              <text class="notification-title">关注通知</text>
              <text class="notification-time">2天前</text>
            </view>
            <text class="notification-desc">用户「摄影爱好者」关注了您</text>
          </view>
        </view>
        
        <view class="notification-item">
          <view class="notification-icon system">
            <text>🔔</text>
          </view>
          <view class="notification-info">
            <view class="notification-header">
              <text class="notification-title">系统公告</text>
              <text class="notification-time">3天前</text>
            </view>
            <text class="notification-desc">VibeFlow新版本更新，新增4K视频支持和更多滤镜效果</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack } from '@/utils/router'

function handleBack() {
  navigateBack()
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.notification-header {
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

.notification-content {
  height: calc(100vh - 120rpx);
}

.notification-list {
  padding: 20rpx;
}

.notification-item {
  display: flex;
  background-color: #fff;
  border-radius: 15rpx;
  padding: 25rpx;
  margin-bottom: 15rpx;
}

.notification-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  margin-right: 20rpx;
  flex-shrink: 0;
  
  &.system {
    background-color: #e3f2fd;
  }
  
  &.like {
    background-color: #ffebee;
  }
  
  &.comment {
    background-color: #e8f5e9;
  }
  
  &.follow {
    background-color: #fff3e0;
  }
}

.notification-info {
  flex: 1;
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10rpx;
}

.notification-title {
  font-size: 30rpx;
  font-weight: 600;
}

.notification-time {
  font-size: 22rpx;
  color: #999;
}

.notification-desc {
  font-size: 26rpx;
  color: #666;
  line-height: 1.5;
}
</style>

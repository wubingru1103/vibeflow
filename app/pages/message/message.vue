<template>
  <view class="container">
    <view class="header">
      <text class="header-title">消息</text>
      <view class="header-right">
        <view class="search-btn" @click="handleSearch">
          <text>🔍</text>
        </view>
        <view class="settings-btn" @click="handleSettings">
          <text>⚙️</text>
        </view>
      </view>
    </view>
    
    <view class="tabs-row">
      <view class="tab-item active">
        <text>消息</text>
      </view>
      <view class="tab-item">
        <text>评论</text>
      </view>
      <view class="tab-item">
        <text>赞</text>
      </view>
      <view class="tab-item">
        <text>系统通知</text>
      </view>
    </view>
    
    <view class="quick-actions">
      <view class="quick-item">
        <text class="quick-icon">👤</text>
        <text class="quick-label">@我的</text>
        <view class="badge">2</view>
      </view>
      <view class="quick-item">
        <text class="quick-icon">❤️</text>
        <text class="quick-label">赞</text>
        <view class="badge">12</view>
      </view>
      <view class="quick-item">
        <text class="quick-icon">💬</text>
        <text class="quick-label">评论</text>
        <view class="badge">8</view>
      </view>
      <view class="quick-item" @click="handleSystemNotification">
        <text class="quick-icon">🔔</text>
        <text class="quick-label">系统通知</text>
        <view class="badge">0</view>
      </view>
    </view>
    
    <view class="divider">
      <text>全部消息</text>
    </view>
    
    <scroll-view class="message-list" scroll-y>
      <view 
        v-for="msg in messages" 
        :key="msg.id" 
        class="message-item"
        @click="handleChat(msg.id, msg.type)"
      >
        <image :src="msg.avatar" class="msg-avatar" />
        <view class="msg-content">
          <view class="msg-header">
            <text class="msg-name">{{ msg.name }}</text>
            <text class="msg-time">{{ msg.time }}</text>
          </view>
          <text class="msg-preview">{{ msg.preview }}</text>
        </view>
        <view v-if="msg.unread" class="msg-badge">{{ msg.unread }}</view>
      </view>
      
      <view class="message-item workshop" @click="handleWorkshop">
        <view class="workshop-icon">
          <text>🎨</text>
        </view>
        <view class="msg-content">
          <view class="msg-header">
            <text class="msg-name">创意工坊</text>
            <text class="msg-time">昨天</text>
          </view>
          <text class="msg-preview">新功能上线提示：现在支持4K 60帧视频</text>
        </view>
        <view class="msg-badge">1</view>
      </view>
      
      <view class="message-item assistant" @click="handleAssistant">
        <view class="assistant-icon">
          <text>🤖</text>
        </view>
        <view class="msg-content">
          <view class="msg-header">
            <text class="msg-name">VibeFlow助手</text>
            <text class="msg-time">3天前</text>
          </view>
          <text class="msg-preview">有什么问题可以问我哦~</text>
        </view>
      </view>
    </scroll-view>
    
    <view class="tab-bar">
      <view class="tab-item" @click="handleSwitchTab('/pages/index/index')">
        <text class="tab-icon">🏠</text>
        <text class="tab-text">首页</text>
      </view>
      <view class="tab-item" @click="handleSwitchTab('/pages/create/create')">
        <text class="tab-icon">✏️</text>
        <text class="tab-text">发布</text>
      </view>
      <view class="tab-item active">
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

const messages = [
  { id: '1', avatar: '', name: '林小悦', preview: '上次你发的那个旅行视频太赞了，后期用了...', time: '10:24', unread: 3, type: 'chat' },
  { id: '2', avatar: '', name: 'VibeFlow 助手', preview: '您的作品《夏日海滨》已获得日本推荐位，快...', time: '09:35', unread: 0, type: 'system' },
  { id: '3', avatar: '', name: '张伟建', preview: '老兄，周末的滑板聚会你去不去？大家都...', time: '昨天', unread: 0, type: 'chat' },
  { id: '4', avatar: '', name: '陈美美', preview: '[图片消息]', time: '周三', unread: 0, type: 'chat' },
  { id: '5', avatar: '', name: '极客影人', preview: '期待你的下一个作品更新！', time: '周二', unread: 0, type: 'chat' }
]

function handleSearch() {
  navigateTo({ url: PageRoute.SEARCH })
}

function handleSettings() {
  uni.showToast({ title: '消息设置', icon: 'none' })
}

function handleSystemNotification() {
  navigateTo({ url: PageRoute.NOTIFICATION })
}

function handleChat(msgId: string, type: string) {
  navigateTo({ url: PageRoute.CHAT, params: { chatId: msgId, type } })
}

function handleWorkshop() {
  navigateTo({ url: PageRoute.WORKSHOP })
}

function handleAssistant() {
  navigateTo({ url: PageRoute.NOTIFICATION })
}

function handleSwitchTab(url: string) {
  switchTab(url)
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 120rpx;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60rpx 30rpx 20rpx;
  background-color: #fff;
}

.header-title {
  font-size: 34rpx;
  font-weight: 600;
}

.header-right {
  display: flex;
  gap: 20rpx;
}

.search-btn, .settings-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
}

.tabs-row {
  display: flex;
  background-color: #fff;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #eee;
}

.tab-item {
  flex: 1;
  text-align: center;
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
      left: 50%;
      transform: translateX(-50%);
      width: 40rpx;
      height: 4rpx;
      background-color: #007bff;
      border-radius: 2rpx;
    }
  }
}

.quick-actions {
  display: flex;
  background-color: #fff;
  padding: 20rpx 0;
}

.quick-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
  position: relative;
}

.quick-icon {
  font-size: 48rpx;
}

.quick-label {
  font-size: 24rpx;
  color: #666;
}

.badge {
  position: absolute;
  top: -5rpx;
  right: 30rpx;
  min-width: 32rpx;
  height: 32rpx;
  background-color: #ff4757;
  color: #fff;
  font-size: 20rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8rpx;
}

.divider {
  background-color: #f5f5f5;
  padding: 20rpx 30rpx;
  font-size: 24rpx;
  color: #999;
}

.message-list {
  height: calc(100vh - 420rpx);
}

.message-item {
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
  background-color: #fff;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:active {
    background-color: #f9f9f9;
  }
}

.msg-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background-color: #eee;
  margin-right: 20rpx;
}

.workshop-icon, .assistant-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
  margin-right: 20rpx;
}

.workshop-icon {
  background-color: #fff3e0;
}

.assistant-icon {
  background-color: #e3f2fd;
}

.msg-content {
  flex: 1;
  min-width: 0;
}

.msg-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8rpx;
}

.msg-name {
  font-size: 30rpx;
  font-weight: 500;
}

.msg-time {
  font-size: 22rpx;
  color: #999;
}

.msg-preview {
  font-size: 26rpx;
  color: #666;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.msg-badge {
  min-width: 40rpx;
  height: 40rpx;
  background-color: #ff4757;
  color: #fff;
  font-size: 22rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 10rpx;
  margin-left: 10rpx;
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

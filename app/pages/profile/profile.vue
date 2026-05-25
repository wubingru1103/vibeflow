<template>
  <view class="container">
    <view class="header">
      <text class="header-title">个人主页</text>
      <view class="header-right">
        <view class="settings-btn" @click="handleSettings">
          <text>⚙️</text>
        </view>
      </view>
    </view>
    
    <view class="profile-card">
      <image src="" class="profile-avatar" />
      <text class="profile-name">林小悦 Echo</text>
      <text class="profile-handle">@echovibe_01</text>
      <view class="stats-row">
        <view class="stat-item">
          <text class="stat-value">128</text>
          <text class="stat-label">关注</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">4.2w</text>
          <text class="stat-label">粉丝</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">15.8w</text>
          <text class="stat-label">获赞</text>
        </view>
      </view>
      <text class="profile-bio">热爱生活，捕捉瞬间。视频博主 / 摄影爱好者</text>
      <view class="action-buttons">
        <view class="edit-btn" @click="handleEditProfile">
          <text>编辑资料</text>
        </view>
        <view class="chat-btn" @click="handleChat">
          <text>商务合作私信</text>
        </view>
      </view>
    </view>
    
    <view class="creator-section" @click="handleCreatorCenter">
      <view class="creator-header">
        <view class="creator-icon">
          <text>🎨</text>
        </view>
        <view class="creator-info">
          <text class="creator-title">创作者中心</text>
          <text class="creator-subtitle">查看详细作品分析与收益</text>
        </view>
        <text class="arrow">›</text>
      </view>
    </view>
    
    <view class="vip-section" @click="handleVIPCenter">
      <view class="vip-header">
        <view class="vip-icon">
          <text>👑</text>
        </view>
        <view class="vip-info">
          <text class="vip-title">会员中心</text>
          <text class="vip-subtitle">解锁专属权益</text>
        </view>
        <text class="arrow">›</text>
      </view>
    </view>
    
    <view class="work-section">
      <view class="work-tabs">
        <view 
          v-for="tab in workTabs" 
          :key="tab.key"
          :class="['work-tab', { active: activeWorkTab === tab.key }]"
          @click="activeWorkTab = tab.key"
        >
          <text>{{ tab.label }}</text>
          <text v-if="tab.count" class="tab-count">{{ tab.count }}</text>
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
    
    <view class="tab-bar">
      <view class="tab-item" @click="handleSwitchTab('/pages/index/index')">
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
      <view class="tab-item active">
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

const activeWorkTab = ref('works')

const workTabs = [
  { key: 'works', label: '作品', count: 24 },
  { key: 'likes', label: '喜欢', count: '1.5k' },
  { key: 'private', label: '私密' }
]

const works = [
  { id: '1', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=photography%20studio%20lights&image_size=square', duration: '0:24' },
  { id: '2', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=futuristic%20city%20night&image_size=square', duration: '0:38' },
  { id: '3', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=coffee%20cup%20aesthetic&image_size=square', duration: '0:15' },
  { id: '4', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=camera%20lens%20photography&image_size=square', duration: '0:45' },
  { id: '5', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=digital%20art%20neon&image_size=square', duration: '0:32' },
  { id: '6', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=technology%20gadgets&image_size=square', duration: '0:28' }
]

function handleSettings() {
  uni.showToast({ title: '设置', icon: 'none' })
}

function handleEditProfile() {
  navigateTo({ url: PageRoute.EDIT_PROFILE })
}

function handleChat() {
  navigateTo({ url: PageRoute.CHAT, params: { userId: 'business' } })
}

function handleCreatorCenter() {
  navigateTo({ url: PageRoute.CREATOR })
}

function handleVIPCenter() {
  navigateTo({ url: PageRoute.VIP })
}

function handleWorkClick(workId: string) {
  navigateTo({ url: PageRoute.VIDEO, params: { videoId: workId } })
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

.settings-btn {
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
  margin-bottom: 20rpx;
}

.action-buttons {
  display: flex;
  gap: 20rpx;
}

.edit-btn, .chat-btn {
  flex: 1;
  padding: 20rpx;
  border-radius: 30rpx;
  font-size: 28rpx;
  text-align: center;
}

.edit-btn {
  background-color: #f5f5f5;
  color: #333;
}

.chat-btn {
  background-color: #007bff;
  color: #fff;
}

.creator-section, .vip-section {
  background-color: #fff;
  margin: 20rpx;
  padding: 20rpx;
  border-radius: 15rpx;
}

.creator-header, .vip-header {
  display: flex;
  align-items: center;
}

.creator-icon, .vip-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 15rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  margin-right: 20rpx;
}

.creator-icon {
  background-color: #fff3e0;
}

.vip-icon {
  background-color: #fff8e1;
}

.creator-info, .vip-info {
  flex: 1;
}

.creator-title, .vip-title {
  display: block;
  font-size: 30rpx;
  font-weight: 600;
  margin-bottom: 5rpx;
}

.creator-subtitle, .vip-subtitle {
  display: block;
  font-size: 24rpx;
  color: #999;
}

.arrow {
  font-size: 36rpx;
  color: #ccc;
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

<template>
  <view class="container">
    <view class="header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">编辑并发</text>
      <view class="header-right">
        <text class="draft-btn" @click="handleSaveDraft">保存草稿</text>
        <text class="next-btn" @click="handlePublish">下一步</text>
      </view>
    </view>
    
    <scroll-view class="content" scroll-y>
      <view class="video-preview">
        <image 
          src="https://neeko-copilot.bytedance.net/api/text_to_image?prompt=beautiful%20sunset%20mountains%20landscape&image_size=landscape_16_9" 
          class="preview-image" 
          mode="aspectFill" 
        />
        <view class="duration-info">
          <text>00:12 / 00:18</text>
        </view>
        <view class="preview-controls">
          <view class="play-btn">
            <text>▶</text>
          </view>
        </view>
      </view>
      
      <view class="edit-tools">
        <view 
          v-for="tool in tools" 
          :key="tool.key" 
          class="tool-item"
          @click="handleToolClick(tool.key)"
        >
          <text class="tool-icon">{{ tool.icon }}</text>
          <text class="tool-name">{{ tool.name }}</text>
        </view>
      </view>
      
      <view class="input-section">
        <view class="input-item">
          <text class="input-label">写个有趣的标题吧...</text>
          <input 
            class="input-field" 
            placeholder="输入标题" 
            v-model="title"
          />
        </view>
        
        <view class="input-item">
          <text class="input-label">写个有趣的标题吧...</text>
          <textarea 
            class="textarea-field" 
            placeholder="描述你的视频..." 
            v-model="description"
          />
        </view>
        
        <view class="cover-preview">
          <text class="input-label">封面</text>
          <view class="cover-images">
            <image 
              src="https://neeko-copilot.bytedance.net/api/text_to_image?prompt=beautiful%20nature%20landscape&image_size=landscape_4_3" 
              class="cover-item selected" 
              mode="aspectFill" 
            />
            <image 
              src="https://neeko-copilot.bytedance.net/api/text_to_image?prompt=sunset%20sky%20clouds&image_size=landscape_4_3" 
              class="cover-item" 
              mode="aspectFill" 
            />
            <image 
              src="https://neeko-copilot.bytedance.net/api/text_to_image?prompt=ocean%20waves%20beach&image_size=landscape_4_3" 
              class="cover-item" 
              mode="aspectFill" 
            />
          </view>
        </view>
        
        <view class="setting-item" @click="handleVisibility">
          <text class="setting-label">谁可以看</text>
          <text class="setting-value">{{ visibility }}</text>
          <text class="arrow">›</text>
        </view>
        
        <view class="setting-item" @click="handleCopyright">
          <text class="setting-label">内容权限</text>
          <text class="setting-value">{{ copyright }}</text>
          <text class="arrow">›</text>
        </view>
        
        <view class="ai-section">
          <view class="ai-header">
            <text class="ai-title">智能帮写</text>
            <text class="ai-btn" @click="handleAIWrite">生成</text>
          </view>
          <text class="ai-hint">一键智能帮写标题和描述</text>
        </view>
      </view>
    </scroll-view>
    
    <view class="tab-bar">
      <view class="tab-item" @click="handleSwitchTab('/pages/index/index')">
        <text class="tab-icon">🏠</text>
        <text class="tab-text">首页</text>
      </view>
      <view class="tab-item active">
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
import { navigateBack, switchTab, navigateTo } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

const title = ref('')
const description = ref('')
const visibility = ref('公开 · 全平台可见')
const copyright = ref('原创 · 允许转载')

const tools = [
  { key: 'clip', icon: '✂️', name: '剪辑' },
  { key: 'music', icon: '🎵', name: '配乐' },
  { key: 'text', icon: 'T', name: '文字' },
  { key: 'sticker', icon: '🏷', name: '贴纸' },
  { key: 'special', icon: '✨', name: '特效' }
]

function handleBack() {
  navigateBack()
}

function handleSaveDraft() {
  uni.showToast({ title: '已保存草稿', icon: 'success' })
}

function handlePublish() {
  navigateTo({ url: PageRoute.INDEX })
}

function handleToolClick(key: string) {
  uni.showToast({ title: `已选择${key}工具`, icon: 'none' })
}

function handleVisibility() {
  uni.showToast({ title: '设置谁可以看', icon: 'none' })
}

function handleCopyright() {
  uni.showToast({ title: '设置内容权限', icon: 'none' })
}

function handleAIWrite() {
  uni.showToast({ title: 'AI生成中...', icon: 'loading' })
}

function handleSwitchTab(url: string) {
  switchTab(url)
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #fff;
}

.header {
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
  color: #333;
}

.header-title {
  font-size: 34rpx;
  font-weight: 600;
}

.header-right {
  display: flex;
  gap: 20rpx;
}

.draft-btn {
  font-size: 28rpx;
  color: #666;
}

.next-btn {
  font-size: 28rpx;
  color: #007bff;
  font-weight: 500;
}

.content {
  height: calc(100vh - 180rpx);
}

.video-preview {
  position: relative;
  width: 100%;
  height: 500rpx;
  margin-bottom: 30rpx;
}

.preview-image {
  width: 100%;
  height: 100%;
}

.duration-info {
  position: absolute;
  bottom: 10rpx;
  right: 10rpx;
  font-size: 22rpx;
  color: #fff;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 5rpx 10rpx;
  border-radius: 5rpx;
}

.preview-controls {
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

.edit-tools {
  display: flex;
  justify-content: space-around;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #eee;
  margin-bottom: 30rpx;
}

.tool-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
}

.tool-icon {
  font-size: 48rpx;
}

.tool-name {
  font-size: 24rpx;
  color: #666;
}

.input-section {
  padding: 0 30rpx;
}

.input-item {
  margin-bottom: 30rpx;
}

.input-label {
  display: block;
  font-size: 26rpx;
  color: #999;
  margin-bottom: 10rpx;
}

.input-field {
  width: 100%;
  height: 80rpx;
  font-size: 30rpx;
  border-bottom: 1rpx solid #eee;
}

.textarea-field {
  width: 100%;
  height: 150rpx;
  font-size: 28rpx;
  border: 1rpx solid #eee;
  border-radius: 10rpx;
  padding: 20rpx;
}

.cover-preview {
  margin-bottom: 30rpx;
}

.cover-images {
  display: flex;
  gap: 20rpx;
  margin-top: 10rpx;
}

.cover-item {
  flex: 1;
  height: 180rpx;
  border-radius: 10rpx;
  border: 3rpx solid transparent;
  
  &.selected {
    border-color: #007bff;
  }
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 0;
  border-bottom: 1rpx solid #eee;
}

.setting-label {
  font-size: 30rpx;
}

.setting-value {
  font-size: 28rpx;
  color: #666;
}

.arrow {
  font-size: 36rpx;
  color: #ccc;
}

.ai-section {
  background-color: #f8f9fa;
  padding: 30rpx;
  border-radius: 15rpx;
  margin-top: 30rpx;
}

.ai-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10rpx;
}

.ai-title {
  font-size: 30rpx;
  font-weight: 600;
}

.ai-btn {
  font-size: 28rpx;
  color: #007bff;
}

.ai-hint {
  font-size: 24rpx;
  color: #999;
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

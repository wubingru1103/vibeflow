<template>
  <view class="container">
    <view class="workshop-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">创意工坊</text>
      <view class="placeholder"></view>
    </view>
    
    <view class="banner-section">
      <view class="banner-card">
        <text class="banner-icon">🎨</text>
        <view class="banner-info">
          <text class="banner-title">新功能上线</text>
          <text class="banner-desc">现在支持4K 60帧视频创作</text>
        </view>
        <text class="banner-arrow">›</text>
      </view>
    </view>
    
    <view class="courses-section">
      <view class="section-header">
        <text class="section-title">热门课程</text>
      </view>
      <view class="courses-list">
        <view 
          v-for="course in courses" 
          :key="course.id" 
          class="course-card"
          @click="handleCourseClick(course.id)"
        >
          <image :src="course.cover" class="course-cover" mode="aspectFill" />
          <view class="course-info">
            <text class="course-title">{{ course.title }}</text>
            <view class="course-meta">
              <text class="course-author">{{ course.author }}</text>
              <text class="course-count">{{ course.views }}次学习</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <view class="tools-section">
      <view class="section-header">
        <text class="section-title">创作工具</text>
      </view>
      <view class="tools-grid">
        <view v-for="tool in tools" :key="tool.id" class="tool-item">
          <view class="tool-icon">{{ tool.icon }}</view>
          <text class="tool-name">{{ tool.name }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { navigateBack } from '@/utils/router'

const courses = [
  { id: '1', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=video%20editing%20tutorial&image_size=landscape_16_9', title: '零基础视频剪辑入门', author: '剪辑大师', views: '12.5w' },
  { id: '2', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=photography%20lighting&image_size=landscape_16_9', title: '摄影光线运用技巧', author: '光影达人', views: '8.3w' },
  { id: '3', cover: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=video%20color%20grading&image_size=landscape_16_9', title: '视频调色实战指南', author: '调色师小王', views: '6.7w' }
]

const tools = [
  { id: '1', icon: '✂️', name: '视频剪辑' },
  { id: '2', icon: '🎵', name: '音乐库' },
  { id: '3', icon: '🎨', name: '滤镜特效' },
  { id: '4', icon: '📝', name: '文字字幕' },
  { id: '5', icon: '🏷', name: '贴纸素材' },
  { id: '6', icon: '🎬', name: '转场效果' }
]

function handleBack() {
  navigateBack()
}

function handleCourseClick(courseId: string) {
  uni.showToast({ title: `课程${courseId}`, icon: 'none' })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.workshop-header {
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

.banner-section {
  padding: 20rpx;
}

.banner-card {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20rpx;
  padding: 30rpx;
}

.banner-icon {
  font-size: 64rpx;
  margin-right: 20rpx;
}

.banner-info {
  flex: 1;
}

.banner-title {
  display: block;
  font-size: 32rpx;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8rpx;
}

.banner-desc {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.banner-arrow {
  font-size: 40rpx;
  color: #fff;
}

.courses-section {
  padding: 0 20rpx;
  margin-bottom: 30rpx;
}

.section-header {
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
}

.courses-list {
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.course-card {
  display: flex;
  background-color: #fff;
  border-radius: 15rpx;
  overflow: hidden;
}

.course-cover {
  width: 200rpx;
  height: 140rpx;
  flex-shrink: 0;
}

.course-info {
  flex: 1;
  padding: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.course-title {
  font-size: 28rpx;
  font-weight: 500;
}

.course-meta {
  display: flex;
  justify-content: space-between;
}

.course-author {
  font-size: 24rpx;
  color: #999;
}

.course-count {
  font-size: 24rpx;
  color: #999;
}

.tools-section {
  padding: 0 20rpx;
}

.tools-grid {
  display: flex;
  flex-wrap: wrap;
  background-color: #fff;
  border-radius: 20rpx;
  padding: 20rpx;
}

.tool-item {
  width: calc(33.33% - 2rpx);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 0;
}

.tool-icon {
  font-size: 48rpx;
  margin-bottom: 10rpx;
}

.tool-name {
  font-size: 24rpx;
  color: #666;
}
</style>

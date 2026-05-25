<template>
  <view class="container">
    <view class="search-header">
      <view class="search-box" @click="handleSearchFocus">
        <text class="search-icon">🔍</text>
        <input 
          class="search-input" 
          placeholder="搜索用户/消息" 
          v-model="keyword"
          @confirm="handleSearch"
        />
        <view v-if="keyword" class="clear-btn" @click="handleClear">
          <text>✕</text>
        </view>
      </view>
      <view class="cancel-btn" @click="handleBack">
        <text>取消</text>
      </view>
    </view>
    
    <view v-if="!keyword" class="hot-section">
      <view class="section-header">
        <text class="section-title">热门搜索</text>
      </view>
      <view class="hot-list">
        <view 
          v-for="(item, index) in hotSearches" 
          :key="item.key" 
          class="hot-item"
          @click="handleHotSearch(item.keyword)"
        >
          <view :class="['hot-rank', { top3: index < 3 }]">
            <text>{{ index + 1 }}</text>
          </view>
          <text class="hot-keyword">{{ item.keyword }}</text>
          <text class="hot-count">{{ item.count }}</text>
        </view>
      </view>
    </view>
    
    <view v-else class="result-section">
      <view class="result-tabs">
        <view 
          v-for="tab in resultTabs" 
          :key="tab.key"
          :class="['result-tab', { active: activeTab === tab.key }]"
          @click="activeTab = tab.key"
        >
          <text>{{ tab.label }}</text>
        </view>
      </view>
      
      <scroll-view class="result-list" scroll-y>
        <view 
          v-for="user in searchResults" 
          :key="user.id" 
          class="result-item"
          @click="handleUserClick(user.id)"
        >
          <image :src="user.avatar" class="result-avatar" />
          <view class="result-content">
            <text class="result-name">{{ user.name }}</text>
            <text class="result-handle">{{ user.handle }}</text>
          </view>
          <view class="result-action">
            <text>{{ user.following ? '已关注' : '关注' }}</text>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { navigateBack, navigateTo } from '@/utils/router'
import { PageRoute } from '@/utils/pageRoutes'

const keyword = ref('')
const activeTab = ref('users')

const hotSearches = [
  { key: '1', keyword: '夏日旅行vlog', count: '1.2w' },
  { key: '2', keyword: '美食教程', count: '8.5k' },
  { key: '3', keyword: '科技数码', count: '6.3k' },
  { key: '4', keyword: '健身打卡', count: '5.1k' },
  { key: '5', keyword: '学习日常', count: '4.8k' }
]

const resultTabs = [
  { key: 'users', label: '用户' },
  { key: 'videos', label: '视频' },
  { key: 'live', label: '直播' }
]

const searchResults = [
  { id: '1', avatar: '', name: '旅行家小明', handle: '@travel_xm', following: false },
  { id: '2', avatar: '', name: '美食达人小红', handle: '@food_xh', following: true },
  { id: '3', avatar: '', name: '科技小王', handle: '@tech_wang', following: false }
]

function handleSearchFocus() {
  uni.showToast({ title: '搜索框聚焦', icon: 'none' })
}

function handleSearch() {
  uni.showToast({ title: `搜索: ${keyword.value}`, icon: 'none' })
}

function handleClear() {
  keyword.value = ''
}

function handleBack() {
  navigateBack()
}

function handleHotSearch(keywordStr: string) {
  keyword.value = keywordStr
}

function handleUserClick(userId: string) {
  navigateTo({ url: PageRoute.OTHER_PROFILE, params: { userId } })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.search-header {
  display: flex;
  align-items: center;
  padding: 60rpx 20rpx 20rpx;
  background-color: #fff;
  gap: 20rpx;
}

.search-box {
  flex: 1;
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: 30rpx;
  padding: 15rpx 20rpx;
}

.search-icon {
  font-size: 32rpx;
  margin-right: 15rpx;
}

.search-input {
  flex: 1;
  font-size: 28rpx;
}

.clear-btn {
  width: 40rpx;
  height: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #999;
}

.cancel-btn {
  font-size: 30rpx;
  color: #007bff;
}

.hot-section {
  padding: 20rpx;
}

.section-header {
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: 600;
}

.hot-list {
  background-color: #fff;
  border-radius: 15rpx;
  overflow: hidden;
}

.hot-item {
  display: flex;
  align-items: center;
  padding: 20rpx;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.hot-rank {
  width: 40rpx;
  height: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  color: #999;
  background-color: #f5f5f5;
  border-radius: 8rpx;
  margin-right: 20rpx;
  
  &.top3 {
    background-color: #ff4757;
    color: #fff;
  }
}

.hot-keyword {
  flex: 1;
  font-size: 28rpx;
}

.hot-count {
  font-size: 24rpx;
  color: #999;
}

.result-section {
  padding: 20rpx;
}

.result-tabs {
  display: flex;
  background-color: #fff;
  border-radius: 10rpx;
  padding: 10rpx;
  margin-bottom: 20rpx;
}

.result-tab {
  flex: 1;
  text-align: center;
  padding: 15rpx;
  font-size: 28rpx;
  border-radius: 8rpx;
  
  &.active {
    background-color: #007bff;
    color: #fff;
  }
}

.result-list {
  height: calc(100vh - 300rpx);
}

.result-item {
  display: flex;
  align-items: center;
  padding: 20rpx;
  background-color: #fff;
  border-radius: 15rpx;
  margin-bottom: 15rpx;
}

.result-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background-color: #eee;
  margin-right: 20rpx;
}

.result-content {
  flex: 1;
}

.result-name {
  display: block;
  font-size: 30rpx;
  font-weight: 500;
  margin-bottom: 5rpx;
}

.result-handle {
  font-size: 24rpx;
  color: #999;
}

.result-action {
  padding: 10rpx 25rpx;
  background-color: #f5f5f5;
  border-radius: 20rpx;
  font-size: 26rpx;
  color: #666;
}
</style>

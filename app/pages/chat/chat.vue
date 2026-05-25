<template>
  <view class="container">
    <view class="chat-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <view class="chat-info">
        <text class="chat-name">林小悦</text>
        <text class="chat-status">在线</text>
      </view>
      <view class="header-right">
        <view class="more-btn">
          <text>⋮</text>
        </view>
      </view>
    </view>
    
    <scroll-view class="chat-content" scroll-y>
      <view class="message-list">
        <view class="message-item received">
          <image src="" class="msg-avatar" />
          <view class="msg-bubble">
            <text>上次你发的那个旅行视频太赞了，后期用了什么软件呀？</text>
          </view>
        </view>
        
        <view class="message-item sent">
          <view class="msg-bubble">
            <text>谢谢！用的是剪映，里面的滤镜和转场都很不错</text>
          </view>
          <image src="" class="msg-avatar" />
        </view>
        
        <view class="message-item received">
          <image src="" class="msg-avatar" />
          <view class="msg-bubble">
            <text>好的，我也去试试！下次有机会一起拍视频呀</text>
          </view>
        </view>
        
        <view class="message-item sent">
          <view class="msg-bubble">
            <text>没问题！随时约～</text>
          </view>
          <image src="" class="msg-avatar" />
        </view>
      </view>
    </scroll-view>
    
    <view class="chat-input">
      <view class="input-tools">
        <text class="tool-icon">😊</text>
        <text class="tool-icon">📷</text>
      </view>
      <input 
        class="input-field" 
        placeholder="输入消息..." 
        v-model="message"
        @confirm="handleSend"
      />
      <view class="send-btn" :class="{ active: message }" @click="handleSend">
        <text>发送</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { navigateBack } from '@/utils/router'

const message = ref('')

function handleBack() {
  navigateBack()
}

function handleSend() {
  if (message.value.trim()) {
    uni.showToast({ title: '消息已发送', icon: 'success' })
    message.value = ''
  }
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.chat-header {
  display: flex;
  align-items: center;
  padding: 60rpx 20rpx 20rpx;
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

.chat-info {
  flex: 1;
  margin-left: 15rpx;
}

.chat-name {
  display: block;
  font-size: 32rpx;
  font-weight: 600;
}

.chat-status {
  font-size: 24rpx;
  color: #999;
}

.more-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
  color: #666;
}

.chat-content {
  flex: 1;
  padding: 20rpx;
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.message-item {
  display: flex;
  max-width: 80%;
  
  &.received {
    align-self: flex-start;
    
    .msg-bubble {
      background-color: #fff;
      border-radius: 0 20rpx 20rpx 20rpx;
    }
  }
  
  &.sent {
    align-self: flex-end;
    flex-direction: row-reverse;
    
    .msg-bubble {
      background-color: #007bff;
      color: #fff;
      border-radius: 20rpx 0 20rpx 20rpx;
    }
  }
}

.msg-avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  background-color: #eee;
  flex-shrink: 0;
}

.received .msg-avatar {
  margin-right: 15rpx;
}

.sent .msg-avatar {
  margin-left: 15rpx;
}

.msg-bubble {
  padding: 20rpx;
  font-size: 28rpx;
  line-height: 1.5;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.chat-input {
  display: flex;
  align-items: center;
  padding: 15rpx 20rpx;
  padding-bottom: calc(15rpx + env(safe-area-inset-bottom));
  background-color: #fff;
  gap: 15rpx;
}

.input-tools {
  display: flex;
  gap: 15rpx;
}

.tool-icon {
  font-size: 40rpx;
}

.input-field {
  flex: 1;
  height: 70rpx;
  background-color: #f5f5f5;
  border-radius: 35rpx;
  padding: 0 25rpx;
  font-size: 28rpx;
}

.send-btn {
  padding: 15rpx 30rpx;
  background-color: #ccc;
  border-radius: 35rpx;
  font-size: 28rpx;
  color: #fff;
  
  &.active {
    background-color: #007bff;
  }
}
</style>

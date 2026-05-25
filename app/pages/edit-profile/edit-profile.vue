<template>
  <view class="container">
    <view class="edit-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">编辑资料</text>
      <view class="save-btn" @click="handleSave">
        <text>保存</text>
      </view>
    </view>
    
    <scroll-view class="content" scroll-y>
      <view class="avatar-section">
        <view class="avatar-wrapper">
          <image src="" class="profile-avatar" />
          <view class="upload-btn">
            <text>📷</text>
          </view>
        </view>
        <text class="avatar-hint">点击更换头像</text>
      </view>
      
      <view class="form-section">
        <view class="form-item">
          <text class="form-label">昵称</text>
          <input class="form-input" placeholder="请输入昵称" v-model="nickname" />
        </view>
        
        <view class="form-item">
          <text class="form-label">个人简介</text>
          <textarea class="form-textarea" placeholder="介绍一下你自己..." v-model="bio" />
        </view>
        
        <view class="form-item">
          <text class="form-label">性别</text>
          <view class="gender-options">
            <view 
              :class="['gender-option', { active: gender === 'male' }]" 
              @click="gender = 'male'"
            >
              <text>男</text>
            </view>
            <view 
              :class="['gender-option', { active: gender === 'female' }]" 
              @click="gender = 'female'"
            >
              <text>女</text>
            </view>
            <view 
              :class="['gender-option', { active: gender === 'secret' }]" 
              @click="gender = 'secret'"
            >
              <text>保密</text>
            </view>
          </view>
        </view>
        
        <view class="form-item">
          <text class="form-label">生日</text>
          <view class="birthday-picker" @click="handleBirthday">
            <text>{{ birthday || '请选择生日' }}</text>
            <text class="arrow">›</text>
          </view>
        </view>
        
        <view class="form-item">
          <text class="form-label">地区</text>
          <view class="region-picker" @click="handleRegion">
            <text>{{ region || '请选择地区' }}</text>
            <text class="arrow">›</text>
          </view>
        </view>
      </view>
      
      <view class="other-section">
        <view class="other-item">
          <text class="other-label">账号与安全</text>
          <text class="arrow">›</text>
        </view>
        <view class="other-item">
          <text class="other-label">隐私设置</text>
          <text class="arrow">›</text>
        </view>
        <view class="other-item">
          <text class="other-label">绑定手机号</text>
          <text class="other-value">138****8888</text>
          <text class="arrow">›</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { navigateBack } from '@/utils/router'

const nickname = ref('林小悦 Echo')
const bio = ref('热爱生活，捕捉瞬间。视频博主 / 摄影爱好者')
const gender = ref('female')
const birthday = ref('')
const region = ref('')

function handleBack() {
  navigateBack()
}

function handleSave() {
  uni.showToast({ title: '保存成功', icon: 'success' })
  setTimeout(() => {
    navigateBack()
  }, 1000)
}

function handleBirthday() {
  uni.showToast({ title: '选择生日', icon: 'none' })
}

function handleRegion() {
  uni.showToast({ title: '选择地区', icon: 'none' })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.edit-header {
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

.save-btn {
  font-size: 30rpx;
  color: #007bff;
}

.content {
  height: calc(100vh - 120rpx);
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx;
  background-color: #fff;
  margin-bottom: 20rpx;
}

.avatar-wrapper {
  position: relative;
  margin-bottom: 20rpx;
}

.profile-avatar {
  width: 180rpx;
  height: 180rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.upload-btn {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 60rpx;
  height: 60rpx;
  background-color: #007bff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
}

.avatar-hint {
  font-size: 26rpx;
  color: #999;
}

.form-section {
  background-color: #fff;
  padding: 0 30rpx;
  margin-bottom: 20rpx;
}

.form-item {
  padding: 30rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.form-label {
  display: block;
  font-size: 28rpx;
  color: #999;
  margin-bottom: 15rpx;
}

.form-input {
  width: 100%;
  height: 80rpx;
  font-size: 32rpx;
}

.form-textarea {
  width: 100%;
  height: 150rpx;
  font-size: 30rpx;
  border: 1rpx solid #eee;
  border-radius: 10rpx;
  padding: 20rpx;
}

.gender-options {
  display: flex;
  gap: 30rpx;
}

.gender-option {
  padding: 15rpx 40rpx;
  background-color: #f5f5f5;
  border-radius: 30rpx;
  font-size: 28rpx;
  
  &.active {
    background-color: #007bff;
    color: #fff;
  }
}

.birthday-picker, .region-picker {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 32rpx;
}

.arrow {
  font-size: 36rpx;
  color: #ccc;
}

.other-section {
  background-color: #fff;
  padding: 0 30rpx;
}

.other-item {
  display: flex;
  align-items: center;
  padding: 30rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.other-label {
  flex: 1;
  font-size: 30rpx;
}

.other-value {
  font-size: 28rpx;
  color: #999;
  margin-right: 10rpx;
}
</style>

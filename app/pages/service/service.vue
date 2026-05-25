<template>
  <view class="container">
    <view class="service-header">
      <view class="back-btn" @click="handleBack">
        <text>‹</text>
      </view>
      <text class="header-title">客服中心</text>
      <view class="placeholder"></view>
    </view>
    
    <view class="service-content">
      <view class="faq-section">
        <view class="section-header">
          <text class="section-title">常见问题</text>
        </view>
        <view class="faq-list">
          <view 
            v-for="(faq, index) in faqs" 
            :key="index" 
            class="faq-item"
            @click="toggleFaq(index)"
          >
            <view class="faq-header">
              <text class="faq-question">{{ faq.question }}</text>
              <text :class="['faq-arrow', { expanded: expandedIndex === index }]">›</text>
            </view>
            <view v-if="expandedIndex === index" class="faq-answer">
              <text>{{ faq.answer }}</text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="contact-section">
        <view class="contact-card" @click="handleContact">
          <view class="contact-icon">
            <text>💬</text>
          </view>
          <view class="contact-info">
            <text class="contact-title">在线客服</text>
            <text class="contact-desc">工作日 9:00-18:00</text>
          </view>
          <text class="contact-arrow">›</text>
        </view>
        
        <view class="contact-card" @click="handlePhone">
          <view class="contact-icon">
            <text>📞</text>
          </view>
          <view class="contact-info">
            <text class="contact-title">客服热线</text>
            <text class="contact-desc">400-888-8888</text>
          </view>
          <text class="contact-arrow">›</text>
        </view>
        
        <view class="contact-card" @click="handleEmail">
          <view class="contact-icon">
            <text>📧</text>
          </view>
          <view class="contact-info">
            <text class="contact-title">邮箱反馈</text>
            <text class="contact-desc">support@vibeflow.com</text>
          </view>
          <text class="contact-arrow">›</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { navigateBack } from '@/utils/router'

const expandedIndex = ref(-1)

const faqs = [
  {
    question: '如何开通会员？',
    answer: '您可以在会员中心页面选择订阅方案，支持月度和年度会员，支付成功后即可享受会员权益。'
  },
  {
    question: '如何删除视频？',
    answer: '进入个人主页，找到要删除的视频，点击更多按钮，选择删除即可。'
  },
  {
    question: '视频审核需要多久？',
    answer: '视频审核通常在24小时内完成，审核结果会通过消息通知您。'
  },
  {
    question: '如何提现收益？',
    answer: '在创作者变现中心点击提现按钮，绑定银行卡后即可申请提现，提现金额会在3-5个工作日内到账。'
  }
]

function handleBack() {
  navigateBack()
}

function toggleFaq(index: number) {
  expandedIndex.value = expandedIndex.value === index ? -1 : index
}

function handleContact() {
  uni.showToast({ title: '正在连接在线客服...', icon: 'loading' })
}

function handlePhone() {
  uni.showToast({ title: '拨打电话中...', icon: 'none' })
}

function handleEmail() {
  uni.showToast({ title: '打开邮箱应用', icon: 'none' })
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.service-header {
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

.service-content {
  padding: 20rpx;
}

.faq-section {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 25rpx;
  margin-bottom: 20rpx;
}

.section-header {
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
}

.faq-list {
  border-top: 1rpx solid #f0f0f0;
}

.faq-item {
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.faq-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.faq-question {
  flex: 1;
  font-size: 28rpx;
}

.faq-arrow {
  font-size: 36rpx;
  color: #ccc;
  transition: transform 0.3s;
  
  &.expanded {
    transform: rotate(90deg);
  }
}

.faq-answer {
  margin-top: 15rpx;
  padding-left: 20rpx;
  font-size: 26rpx;
  color: #666;
  line-height: 1.6;
}

.contact-section {
  background-color: #fff;
  border-radius: 20rpx;
  overflow: hidden;
}

.contact-card {
  display: flex;
  align-items: center;
  padding: 25rpx 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
}

.contact-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  margin-right: 20rpx;
  background-color: #f5f5f5;
}

.contact-info {
  flex: 1;
}

.contact-title {
  display: block;
  font-size: 30rpx;
  font-weight: 500;
  margin-bottom: 5rpx;
}

.contact-desc {
  font-size: 24rpx;
  color: #999;
}

.contact-arrow {
  font-size: 36rpx;
  color: #ccc;
}
</style>

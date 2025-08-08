<template>
  <view class="container">
    <view
      class="module-container"
      v-for="(module, index) in modules"
      :key="index"
    >
      <view class="module-header">
        <text class="module-title">{{ module.title }}</text>
        <text class="module-subtitle">{{ module.englishTitle }}</text>
      </view>

      <view class="function-grid">
        <view
          class="function-item"
          v-for="(func, funcIndex) in module.functions"
          :key="funcIndex"
          @click="handleFunctionClick(func)"
        >
          <view class="function-icon-container">
            <image
              :src="func.icon"
              mode="aspectFit"
              class="function-icon"
            ></image>
          </view>
          <text class="function-name">{{ func.name }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
  import { ref } from "vue";
  import anquanqrizhi from "@/static/anquanqrizhi.png";
  import anquanxunjian from "@/static/anquanxunjian.png";
  import xuncha from "@/static/xuncha.png";
  import yanshou from "@/static/yanshou.png";
  import jiankong from "@/static/jiankong.png";
  // 功能模块数据，使用网络图片作为示例
  const modules = ref([
    {
      title: "安全",
      englishTitle: "Security",
      functions: [
        {
          name: "安全巡检",
          icon: anquanxunjian,
          route: "Securityinspection/inspectionlist",
        },
        {
          name: "安全日志",
          icon: anquanqrizhi,
          route: "securitylog/loglist",
        },
        {
          name: "定点巡查",
          icon: xuncha,
          route: "fixedpoint/Fixedpointlist",
        },
        {
          name: "支护验收",
          icon: yanshou,
          route: "acceptance/index",
        },
      ],
    },
    {
      title: "智慧物联",
      englishTitle: "Quality",
      functions: [
        {
          name: "监控",
          icon: jiankong,
          route: "Monitoring/index",
        },
      ],
    },
  ]);

  // 功能项点击处理函数
  const handleFunctionClick = (func) => {
    console.log(`点击了/pages/${func.route}`);
    uni.showToast({
      title: `点击了${func.name}`,
      icon: "none",
    });

    // 实际项目中可添加导航逻辑
    uni
      .navigateTo({
        url: `/pages/${func.route}`,
        timeout: 3000,
      })
      .catch((error) => {
        uni.showToast({
          title: "页面加载超时，请稍后重试",
          icon: "none",
        });
        console.error("导航失败:", error);
      });
  };
</script>

<style scoped>
  .container {
    padding: 20rpx;
    /* background-color: #f5f7fa; */
  }

  .page-title {
    padding: 20rpx 0;
    text-align: center;
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
  }

  .module-container {
    margin-bottom: 30rpx;
    background-color: #fff;
    border-radius: 12rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    overflow: hidden;
  }

  .module-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24rpx 30rpx;
    border-bottom: 1rpx solid #eee;
  }

  .module-title {
    font-size: 32rpx;
    font-weight: 500;
    color: #333;
  }

  .module-subtitle {
    font-size: 24rpx;
    color: #999;
  }

  .function-grid {
    display: flex;
    flex-wrap: wrap;
    padding: 15rpx;
  }

  .function-item {
    width: 33.33%;
    padding: 15rpx;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .function-icon-container {
    width: 90rpx;
    height: 90rpx;
    border-radius: 18rpx;
    background-color: #f8f9fa;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 12rpx;
  }

  .function-icon {
    width: 60rpx;
    height: 60rpx;
    border-radius: 12rpx;
  }

  .function-name {
    font-size: 26rpx;
    color: #666;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
</style>

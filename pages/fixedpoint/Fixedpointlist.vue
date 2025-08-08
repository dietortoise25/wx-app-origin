<template>
	<view class="container">
		<scroll-view class="scroll-content" scroll-y :refresher-enabled="true" lower-threshold="50"
			:refresher-triggered="isRefreshing" @refresherrefresh="onPullDownRefresh" @scrolltolower="onReachBottom">
			<view v-for="(item, index) in inspectionList" :key="index" @click="tiaozhzuan(item)"
				class="inspection-item">
				<view class="item-title">{{ item.title }}</view>
				<view class="item-info">
					<text class="info-label">巡查时间:</text>
					<text class="info-value">{{ item.time }}</text>
				</view>
				<view class="item-info">
					<text class="info-label">状态:</text>
					<text class="info-value"
						:class="item.status === '正常'? 'normal-status' : 'other-status'">{{ item.status }}</text>
				</view>
			</view>
			<view v-if="isLoading" class="loading-tip">
				<text>加载中...</text>
			</view>
			<view v-else-if="!hasMore" class="no-more-tip">
				<text>没有更多了</text>
			</view>
		</scroll-view>
		<view class="fab-container plus-btn" @click="handleAdd">

		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';

	// 模拟巡查数据
	const inspectionList = ref([{
			title: '5-2',
			time: '2024-05-08-2024-05-15',
			status: '正常'
		},
		{
			title: 'dshauihdushiu',
			time: '2024-05-08-2024-05-15',
			status: '正常'
		}
	]);

	// 模拟分页数据相关状态
	const currentPage = ref(1);
	const totalPage = ref(3);
	const isLoading = ref(false);
	const hasMore = ref(true);
	const isRefreshing = ref(true);

	// 模拟获取数据（实际应替换为接口请求）
	const fetchInspectionData = (page) => {
		return new Promise((resolve) => {
			setTimeout(() => {
				if (page === totalPage.value) {
					hasMore.value = false;
				}
				// 模拟新数据
				const newData = Array.from({
					length: 10
				}, () => ({
					title: '5-2',
					time: '2024-05-08-2024-05-15',
					status: '正常'
				}));
				inspectionList.value.push(...newData);
				resolve();
			}, 1000);
		});
	};

	const tiaozhzuan = (item) => {
		uni.navigateTo({
			url: '/pages/fixedpoint/fixedpointDetails' // 替换为实际页面路径	
		})
	}

	// 上拉加载逻辑
	const onReachBottom = async () => {
		if (isLoading.value || !hasMore.value) return;
		isLoading.value = true;
		currentPage.value++;
		await fetchInspectionData(currentPage.value);
		isLoading.value = false;
	};

	// 下拉刷新逻辑
	const onPullDownRefresh = async () => {
		// console.log(11111111111)

		isRefreshing.value = true;
		currentPage.value = 1;
		await fetchInspectionData(currentPage.value);
		isRefreshing.value = false;
	};

	// 加号按钮点击逻辑
	const handleAdd = () => {
		// 此处可添加跳转至添加页面等逻辑
		console.log('点击添加');
		// 跳转至添加页面等逻辑
		uni.navigateTo({
			url: '/pages/fixedpoint/fixedpointadd' // 替换为实际页面路径	
		})
	};
</script>

<style scoped>
	.container {}

	.scroll-content {
		height: 100%;

	}

	.inspection-item {
		padding: 20rpx;
		padding-left: 30rpx;
		border-bottom: 1rpx solid #eee;
	}

	.item-title {
		font-size: 32rpx;
		color: #333;
	}

	.item-info {
		display: flex;
		align-items: center;
		margin-top: 10rpx;
	}

	.info-label {
		color: #999;
		font-size: 28rpx;
		margin-right: 10rpx;
	}

	.info-value {
		color: #333;
		font-size: 28rpx;
	}

	.normal-status {
		color: green;
	}

	.other-status {
		color: red;
	}

	.loading-tip {
		text-align: center;
		padding: 20rpx 0;
		color: #999;
		font-size: 28rpx;
	}

	.no-more-tip {
		text-align: center;
		padding: 20rpx 0;
		color: #999;
		font-size: 28rpx;
	}

	.fab-container {
		position: fixed;
		bottom: 20rpx;
		right: 20rpx;
	}

	.fab-button {
		width: 60rpx;
		height: 60rpx;
		background-color: #fff;
		border-radius: 50%;
		box-shadow: 0 2rpx 5rpx rgba(0, 0, 0, 0.3);
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.fab-icon {
		font-size: 40rpx;
		color: #007AFF;
	}

	.fab-container {
		position: fixed;
		bottom: 20rpx;
		right: 20rpx;
	}


	.plus-btn {
		width: 60px;
		height: 60px;
		border-radius: 50%;
		background-color: #fff;
		/* 蓝色背景 */

		display: flex;
		justify-content: center;
		align-items: center;
		box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
		/* 可选：添加阴影 */
	}

	.plus-btn::before,
	.plus-btn::after {
		content: "";
		position: absolute;
		background-color: #2d8cf0;
	}

	.plus-btn::before {
		width: 24px;
		height: 2px;
	}

	.plus-btn::after {
		width: 2px;
		height: 24px;
	}
</style>
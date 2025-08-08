<template>
	<view class="container">


		<!-- 滚动列表区域 -->
		<scroll-view class="scroll-container" scroll-y @scrolltolower="loadMore">
			<view class="list-content">
				<!-- 列表项 -->
				<view class="list-item" v-for="(item, index) in listData" :key="index" @click="inspection(item)">
					<view class="item-header">
						<text class="item-title">{{ item.title }}</text>
						<text class="item-time">{{ item.time }}</text>
					</view>
					<view class="item-info">
						<text class="item-label">问题类型:</text>
						<text class="item-value">{{ item.type }}</text>
					</view>
					<view class="item-info">
						<text class="item-label">责任人:</text>
						<text class="item-value">{{ item.responsible || '未分配' }}</text>
					</view>
				</view>

				<!-- 加载更多提示 -->
				<view class="loading-more" v-if="loading">
					<text>{{ loadingText }}</text>
				</view>
			</view>
		</scroll-view>

		<!-- 悬浮按钮 -->
		<view class="fab-button plus-btn" @click="navigateToNewPage">
			<!-- <uni-fab icon="plus" class=""></uni-fab> -->
		</view>

	</view>
</template>

<script setup>
	import {
		ref,
		onMounted
	} from 'vue'

	// 数据状态
	const listData = ref([])
	const page = ref(1)
	const pageSize = ref(10)
	const total = ref(0)
	const loading = ref(false)
	const loadingText = ref('加载更多...')


	// 模拟数据
	const generateMockData = (pageNum, pageSize) => {
		const result = []
		const start = (pageNum - 1) * pageSize + 1
		const end = Math.min(start + pageSize - 1, total.value)

		for (let i = start; i <= end; i++) {
			result.push({
				title: `甘肃平凉凉静宁县生产综合用房 #${i}`,
				time: `2023-05-${Math.floor(Math.random() * 30) + 1} ${Math.floor(Math.random() * 24)}:${Math.floor(Math.random() * 60)}:${Math.floor(Math.random() * 60)}`,
				type: ['文明施工', '安全隐患', '质量问题', '进度延误'][Math.floor(Math.random() * 4)],
				responsible: ['张三', '李四', '王五', '赵六'][Math.floor(Math.random() * 4)]
			})
		}

		return result
	}



	// 加载数据
	const loadData = (pageNum = 1, isRefresh = false) => {
		return new Promise((resolve) => {
			setTimeout(() => {
				// 模拟网络请求延迟
				const mockData = generateMockData(pageNum, pageSize.value)

				if (isRefresh) {
					listData.value = mockData
				} else {
					listData.value = [...listData.value, ...mockData]
				}

				resolve()
			}, 800)
		})
	}

	// 初始化数据
	const initData = async () => {
		page.value = 1
		total.value = 50 // 假设总共有50条数据
		await loadData(1, true)
	}

	// 上拉加载更多
	const loadMore = async () => {
		if (loading.value || listData.value.length >= total.value) return

		loading.value = true
		loadingText.value = '加载更多...'

		try {
			page.value += 1
			await loadData(page.value)

			if (listData.value.length >= total.value) {
				loadingText.value = '没有更多数据了'
			}
		} catch (error) {
			page.value -= 1
			loadingText.value = '加载失败，请重试'
		} finally {
			loading.value = false
		}
	}



	// 跳转到新建页面
	const navigateToNewPage = () => {
		console.log(11111111)
		uni.navigateTo({
			url: '/pages/Securityinspection/inspectionadd' // 替换为实际页面路径
		})
	}

	const inspection = (item) => {
		uni.navigateTo({
			url: `/pages/Securityinspection/detailsofinspection?item=${encodeURIComponent(JSON.stringify(item))}`
		})
	}
	// 页面加载时初始化数据
	onMounted(() => {
		initData()
	})
</script>

<style scoped>
	.container {
		position: relative;
		height: 100vh;
		background-color: #f5f5f5;
	}



	.scroll-container {
		height: 100vh;
		/* 减去悬浮按钮的高度 */
	}

	.list-content {
		padding: 15px;
	}

	.list-item {
		background-color: #fff;
		border-radius: 8px;
		padding: 15px;
		margin-bottom: 15px;
		box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
	}

	.item-header {
		display: flex;
		/* 	justify-content: space-between;
		align-items: center; */
		flex-direction: column;
		margin-bottom: 10px;
	}

	.item-title {
		font-size: 16px;
		font-weight: 500;
		color: #333;
	}

	.item-time {
		font-size: 14px;
		color: #999;
	}

	.item-info {
		display: flex;
		align-items: center;
		margin-bottom: 5px;
	}

	.item-label {
		font-size: 14px;
		color: #666;
		width: 70px;
	}

	.item-value {
		font-size: 14px;
		color: #333;
	}

	.loading-more {
		padding: 15px;
		text-align: center;
		color: #999;
		font-size: 14px;
	}

	.fab-button {
		position: fixed;
		bottom: 20px;
		right: 20px;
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
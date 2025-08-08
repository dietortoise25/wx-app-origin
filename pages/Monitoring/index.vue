<template>
	<view class="monitor-container">
		<!-- 左侧视频列表 -->
		<view class="video-list">
			<text class="list-title">视频列表</text>
			<view v-for="(item, index) in videoPoints" :key="index" class="list-item" @click="selectVideo(index)"
				:class="{ 'active': selectedIndex === index }">
				{{ item.name }}
			</view>
		</view>

		<!-- 右侧视频控制区 -->
		<view class="video-control">
			<!-- 视频展示区 -->
			<view class="video-display">
				<video :src="selectedVideoThumbnail" mode="aspectFill" class="video-thumbnail" />
				<!-- 		<view class="video-info">
					<text class="video-name">{{ selectedVideoName }}</text>
					<text class="video-time">{{ currentTime }}</text>
				</view> -->
			</view>

			<!-- 云台控制区 -->
			<view class="ptz-control" v-if="selectedIndex ==11">
				<text class="section-title">云台控制中心</text>
				<view class="ptz-buttons">
					<view class="ptz-buttons-top">
						<button @click="ptzControl('left-up')">↖</button>
						<button @click="ptzControl('up')">↑</button>
						<button @click="ptzControl('right-up')">↗</button>
						<button @click="ptzControl('left')">←</button>
						<button @click="ptzControl('reset')">ⓗ</button>
						<button @click="ptzControl('right')">→</button>
						<button @click="ptzControl('left-down')">↙</button>
						<button @click="ptzControl('down')">↓</button>
						<button @click="ptzControl('right-down')">↘</button>
					</view>
					<view class="ptz-buttons-buttom">
						<button @click="ptzControl('focus-minus')">聚焦-</button>
						<button @click="ptzControl('zoom-minus')">缩放-</button>
						<button @click="ptzControl('focus-plus')">聚焦+</button>
						<button @click="ptzControl('zoom-plus')">缩放+</button>
					</view>


				</view>
			</view>

			<!-- 回放控制区 -->
			<view class="playback-control">
				<text class="section-title">回放中心</text>
				<view class="time-select" style="margin-top: 15rpx;">
					<!-- <text>开始时间</text> -->
					<!-- <input type="datetime" v-model="startTime" placeholder="请选择开始时间" /> -->
					<uni-datetime-picker ref="datetime" type="datetime" v-model="startTime" placeholder="请选择开始时间" />
				</view>
				<view class="time-select">
					<!-- <text>结束时间</text> -->
					<!-- <input type="datetime" v-model="endTime" placeholder="请选择结束时间" /> -->
					<uni-datetime-picker ref="datetime" type="datetime" v-model="endTime" placeholder="请选择结束时间" />
				</view>
				<view class="playback-buttons">
					<view @click="startPlayback" class="btn-start">开始</view>
					<view @click="stopPlayback" class="btn-stop">停止</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		onMounted
	} from 'vue';

	// 视频点位数据
	const videoPoints = ref([{
			name: '会议室',
			thumbnail: 'https://picsum.photos/300/200?random=1'
		},
		{
			name: '主出入口',
			thumbnail: 'https://picsum.photos/300/200?random=2'
		},
		{
			name: '南侧围墙外',
			thumbnail: 'https://picsum.photos/300/200?random=3'
		},
		{
			name: '北侧围墙外',
			thumbnail: 'https://picsum.photos/300/200?random=4'
		},
		{
			name: '南侧围墙内',
			thumbnail: 'https://picsum.photos/300/200?random=5'
		},
		{
			name: '南侧施工通道',
			thumbnail: 'https://picsum.photos/300/200?random=6'
		},
		{
			name: '钢筋捆扎区',
			thumbnail: 'https://picsum.photos/300/200?random=7'
		},
		{
			name: '东北角围墙',
			thumbnail: 'https://picsum.photos/300/200?random=8'
		},
		{
			name: '蓄水池施工区',
			thumbnail: 'https://picsum.photos/300/200?random=9'
		},
		{
			name: '东侧围墙',
			thumbnail: 'https://picsum.photos/300/200?random=10'
		},
		{
			name: '中间区域施工通道',
			thumbnail: 'https://picsum.photos/300/200?random=11'
		},
		{
			name: '塔吊球机',
			thumbnail: 'https://picsum.photos/300/200?random=12'
		}
	]);

	// 状态管理
	const selectedIndex = ref(0);
	const selectedVideoName = ref('K01791098 DS-7732N-K...');
	const selectedVideoThumbnail = ref(videoPoints.value[0].thumbnail);
	const currentTime = ref('');
	const startTime = ref('');
	const endTime = ref('');

	// 更新当前时间
	const updateTime = () => {
		const now = new Date();
		const year = now.getFullYear();
		const month = String(now.getMonth() + 1).padStart(2, '0');
		const day = String(now.getDate()).padStart(2, '0');
		const hour = String(now.getHours()).padStart(2, '0');
		const minute = String(now.getMinutes()).padStart(2, '0');
		const second = String(now.getSeconds()).padStart(2, '0');
		currentTime.value = `${year}年${month}月${day}日 ${hour}:${minute}:${second}`;
	};

	// 选择视频点位
	const selectVideo = (index) => {
		selectedIndex.value = index;
		selectedVideoName.value = videoPoints.value[index].name;
		selectedVideoThumbnail.value = videoPoints.value[index].thumbnail;
	};

	// 云台控制
	const ptzControl = (action) => {
		console.log(`执行云台控制: ${action}`);
		// 实际应用中需要调用设备API
	};

	// 回放控制
	const startPlayback = () => {
		console.log(`开始回放: ${startTime.value} 至 ${endTime.value}`);
		// 实际应用中需要调用回放API
	};

	const stopPlayback = () => {
		console.log('停止回放');
		// 实际应用中需要调用停止API
	};


	let datetime = ref(null)
	// 生命周期钩子
	onMounted(() => {
		updateTime();

	});
</script>

<style scoped lang="scss">
	.monitor-container {
		display: flex;
		height: 100vh;
		background-color: #f5f7fa;
	}

	/* 左侧视频列表样式 */
	.video-list {
		width: 170rpx;
		background-color: #fff;
		border-right: 1px solid #e6e6e6;
		padding: 10rpx;
		overflow-y: auto;
	}

	.list-title {
		font-size: 18px;
		font-weight: bold;
		color: #333;
		margin-bottom: 15px;
	}

	.list-item {
		padding: 10rpx;
		margin-bottom: 5px;
		border-radius: 4px;
		cursor: pointer;
		transition: all 0.3s;
	}

	.list-item:hover {
		background-color: #f0f2f5;
	}

	.list-item.active {
		background-color: #e6f7ff;
		color: #1890ff;
	}

	/* 右侧视频控制区样式 */
	.video-control {

		flex: 1;
		padding: 20px;
		padding-left: 10rpx;
		padding-right: 10rpx;
		overflow-y: auto;
	}

	/* 视频展示区 */
	.video-display {
		position: relative;
		margin-bottom: 25px;
		border-radius: 8px;
		overflow: hidden;
		box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
	}

	.video-thumbnail {
		width: 100%;
		height: 250px;
		object-fit: cover;
	}

	.video-info {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 12px 15px;
		background: rgba(0, 0, 0, 0.6);
		color: white;
	}

	.video-name {
		font-size: 16px;
		margin-bottom: 5px;
	}

	.video-time {
		font-size: 14px;
		color: #f0f0f0;
	}

	/* 云台控制区 */
	.ptz-control {
		background-color: #fff;
		padding: 20px;
		border-radius: 8px;
		margin-bottom: 25px;
		box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
		text-align: center;
	}

	.section-title {
		font-size: 18px;
		font-weight: bold;
		color: #333;
		margin-bottom: 15px;
		text-align: center;

	}

	.ptz-buttons {
		/* display: flex;'' */
		/* flex-wrap: wrap; */
		/* width: 60%; */
	}

	/* #ifdef  H5 */
	.ptz-buttons-top {
		padding: 30rpx;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;

		button {
			margin: 10rpx;
		}
	}

	/* #endif */

	/* #ifdef MP-WEIXIN */
	.ptz-buttons-top {
		// padding: 60rpx;
		display: flex;
		flex-wrap: wrap;

		button {
			padding: 10rpx;
			margin: 10rpx;
		}
	}

	/* #endif */


	.ptz-buttons-buttom {
		// padding: 20rpx;

		/* #ifdef MP-WEIXIN */
		// padding: 60rpx;
		/* #endif */
		display: flex;
		flex-wrap: wrap;
		justify-content: center;

		button {
			margin: 10rpx;
		}
	}

	/* 	..ptz-buttons-top button {
		margin: 15rpx;
		height: 50rpx;
		padding: 10px;
		border: 1px solid #d9d9d9;
		border-radius: 4px;
		background-color: #fff;
		font-size: 16px;
		cursor: pointer;
		transition: all 0.3s;
	}

	.ptz-buttons button:hover {
		background-color: #f5f5f5;
		border-color: #1890ff;
		color: #1890ff;
	} */

	/* 回放控制区 */
	.playback-control {
		background-color: #fff;
		padding: 20px;
		border-radius: 8px;
		box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
	}

	.time-select {
		display: flex;
		align-items: center;
		margin-bottom: 15px;
	}

	.time-select text {
		width: 80px;
		font-size: 14px;
		color: #666;
	}

	.time-select input {
		flex: 1;
		padding: 10px;
		border: 1px solid #d9d9d9;
		border-radius: 4px;
		font-size: 14px;
	}

	.playback-buttons {
		display: flex;
		justify-content: center;
		gap: 15px;
		margin-top: 20px;
	}

	.playback-buttons button {
		padding: 10px 25px;
		border-radius: 4px;
		font-size: 16px;
		cursor: pointer;
		transition: all 0.3s;
	}

	.btn-start {
		height: 40rpx;
		padding: 20rpx;
		background-color: #1890ff;
		color: white;
		border: 1px solid #1890ff;
	}


	.btn-stop {
		height: 40rpx;
		padding: 20rpx;
		background-color: #ff4d4f;
		color: white;
		border: 1px solid #ff4d4f;
	}

	.btn-stop:hover {
		background-color: #ff7875;
	}

	.buttom {
		padding: 20rpx;
		background: #1890ff;
		width: 200rpx;
	}
</style>
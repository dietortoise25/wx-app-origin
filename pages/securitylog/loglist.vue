<template>

	<view class="container">
		<view class="calendar-container">
			<uni-calendar :value="selectedDate" :type="dateType" :selected="selected" @change="handleDateChange">

			</uni-calendar>
		</view>
		<view class="filter-container">
			<uni-segmented-control style="width: 50%;" :current="filterType" :values="['全部', '我的']"
				@clickItem="onClickItem" />
			<view class="status-item">

				<view class="" style="display: flex; align-items: center;" v-for="(status, index) in statusOptions "
					:key="index">
					<view class="status-its"
						:style="`background: ${status.value ==1 ?'rgb(41, 121, 255)':'rgb(51, 190, 88)'};`">
					</view>
					<view>
						{{status.label}}
					</view>

				</view>
			</view>
		</view>
		<view class="record-list">
			<view class="record-item" v-for="(record, index) in records" :key="index" @click="logDetails(record)">
				<view class="statusss"
					:style="`background: ${record.type == 1?'rgb(41, 121, 255)':'rgb(51, 190, 88)'};`">

				</view>
				<view class="names">
					{{record.name}}
				</view>
			</view>
		</view>

		<view class="fab-container plus-btn" @click="handleAddRecord">
			+
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';

	// 日期选择相关
	const selectedDate = ref(new Date());
	const dateType = ref('month');

	const selected = ref([{
				date: '2025-05-15',
				info: "打卡"
			},
			{
				date: '2025-05-16',
				info: '补录'
			},
		]

	);
	// 过滤相关
	const filterType = ref(0);
	const statusOptions = ref([{
			label: '正常',
			value: '1',
			color: 'rgb(41, 121, 255)'
		},
		{
			label: '补录',
			value: '2',
			color: 'rgb(51, 190, 88)'
		}
	]);


	// 模拟数据
	const records = ref([{
			date: '2025-05-15',
			type: '1',
			name: '张三',
			time: '09:00'
		},
		{
			date: '2025-05-16',
			type: '2',
			name: '张晓明',
			time: '14:30'
		},
		{
			date: '2025-05-17',
			type: '2',
			name: '李建国',
			time: '10:15'
		},
		{
			date: '2025-05-18',
			type: '1',
			name: '王丽华',
			time: '08:45'
		},
		{
			date: '2025-05-19',
			type: '1',
			name: '赵志强',
			time: '16:20'
		},
		{
			date: '2025-05-20',
			type: '1',
			name: '张三',
			time: '11:00'
		}
	]);
	const onClickItem = (e) => {
		console.log(e)
		filterType.value = e.currentIndex
	}
	// 处理日期选择
	const handleDateChange = (date) => {
		console.log(date)
		console.log(filterType.value)
		// filterType.value 0 是全部 1 是自己
		records.value = []
		selectedDate.value = date;
	};


	const logDetails = (item) => {
		console.log(item)
		uni.navigateTo({
			url: '/pages/securitylog/logDetails?id=' + 1 // 替换为实际页面路径
		})
	}


	// 过滤记录
	const filteredRecords = ref([]);

	// 添加记录
	const handleAddRecord = () => {

		// filteredRecords.value = records.value
		// 这里可以添加跳转或弹出添加记录表单的逻辑
		console.log('点击添加记录');
		uni.navigateTo({
			url: '/pages/securitylog/logadd' // 替换为实际页面路径
		})
	};
</script>

<style scoped lang="scss">
	.container {
		padding: 20rpx;
	}

	.calendar-container {
		margin-bottom: 20rpx;
	}

	.date-item-today {
		background-color: #e6f7ff;
		border-radius: 50%;
		width: 80rpx;
		height: 80rpx;
		margin: 4rpx;
		transition: all 0.2s;
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
	}

	.date-item {
		width: 80rpx;
		height: 80rpx;
		margin: 4rpx;
		transition: all 0.2s;
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		cursor: pointer;
	}

	.has-record {
		background-color: #f2f2f2;
	}

	.date-num {
		font-size: 24rpx;
	}

	.date-label {
		font-size: 18rpx;
		color: #999;
	}

	.filter-container {
		display: flex;
		justify-content: space-between;
		/* width: 50%; */
		/* height: 100%; */

	}

	.status-filter {
		display: flex;
		width: 50%;
		height: 100%;

	}

	.status-item {
		width: 50%;
		margin-right: 20rpx;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: end;
	}

	.record-list {
		width: 100%;
		margin-bottom: 20rpx;
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
	}

	.record-item {
		display: flex;
		align-items: center;
		margin-left: 10rpx;
		margin: 10rpx;

		.statusss {
			width: 30rpx;
			height: 30rpx;
			border-radius: 15rpx;
			margin: 10rpx;
		}

		.names {
			font-size: 35rpx;
		}
	}

	.record-dot {
		width: 20rpx;
		height: 20rpx;
		border-radius: 50%;
		margin-right: 10rpx;
	}

	.record-name {
		font-size: 28rpx;
		color: #333;
	}

	.record-time {
		font-size: 24rpx;
		color: #999;
	}

	.record-status {
		padding: 8rpx 20rpx;
		border-radius: 40rpx;
		color: white;
		font-size: 24rpx;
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

	.status-its {
		width: 30rpx;
		height: 30rpx;
		border-radius: 15rpx;
		margin-right: 15rpx;
		margin-left: 10rpx;
		font-size: 26rpx;
	}
</style>
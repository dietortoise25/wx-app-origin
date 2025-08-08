<template>
	<view class="box">
		<view class="box_top">
			<uni-segmented-control style="width: 50%;" :current="filterType" :values="['任务', '提醒']"
				@clickItem="onClickItem" />
		</view>
		<view class=" tabs" v-if="filterType == 0">
			<uni-segmented-control v-model="activeTab" styleType="text"
				:values="['待处理', '已处理']"></uni-segmented-control>
		</view>
		<view class="tabs" v-else>
			<uni-segmented-control v-model="Reminders" styleType="text" :values="['提醒', '已提醒']"></uni-segmented-control>
		</view>
		<view class="lists" v-if="filterType == 0">
			<image style="margin-top: 100rpx;" src="@/static/meiyougengduo.png" mode=""></image>
		</view>
		<view class="lists" v-else>
			<image style="margin-top: 100rpx;" src="@/static/meiyougengduo.png" mode=""></image>
		</view>

	</view>
</template>

<script setup>
	import {
		ref
	} from "vue"
	let filterType = ref(0)
	let activeTab = ref(0)
	let Reminders = ref(0)
	const onClickItem = (e) => {
		console.log(e)
		filterType.value = e.currentIndex
	}
</script>

<style scoped lang="scss">
	.box {
		width: 100%;
		height: 100vh;
		background: #f5f5f5;

		.box_top {
			padding-top: 20rpx;
			width: 100%;
			display: flex;
			justify-content: center;

		}
	}

	.tabs {
		padding: 20rpx 70rpx 0 70rpx;
	}

	.lists {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
</style>
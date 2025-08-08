<template>
	<view class="container">
		<view class="header">
			<view class="left">
				<image class="icon" src="/static/location_icon.png" mode="aspectFit"></image>
			</view>
			<view class="center">
				<text class="title">甘肃平凉凉静宁县生产综合用房</text>
			</view>
			<view class="right">
				<text class="sub-title">位置关联</text>

			</view>
		</view>
		<uni-row class="demo-uni-row" :width="nvueWidth">
			<uni-col :span="6">
				<view class="note">巡查类型:</view>
			</uni-col>
			<uni-col :span="18">
				<view class="title">日常巡查</view>
			</uni-col>

		</uni-row>
		<uni-row class="
		" :width="750">
			<uni-col :span="6">
				<view class="note">巡检描述:</view>
			</uni-col>
			<uni-col :span="18">
				<view class="note">
					<text class="description">
						<!-- 优化排版 -->
						1、材料准备：所用主材、辅材已运至施工现场，规格、型号符合图纸要求，数量满足现场需要。
						预留预埋所需材料主要有镀锌钢管、钢塑复合管道、柔性防水套管、密闭套管、塑料管、钢板、木方、木条、钢筋条等。
						2、主要机具：套丝机、套丝板、压力案子、砂轮切割机、水平尺、钢尺、线坠
						3、作业条件：
						1) 预留洞口和预埋件的施工方案已经审查批准，并向施工人员进行了书面和口头的技术交底；
						2) 预留洞口的模盒（或管模）已按要求尺寸加工完毕；
						3) 各层水平线和墙厚度线弹好，配合土建施工；
						4) 防爆地漏排水管预埋，在土建底层钢筋绑扎完后而上层钢筋未铺设前进行，根据施工图尺寸位置确定施工点位。
						墙体预埋套管，在土建墙面钢筋绑扎完，浇注之前进行。
					</text>
				</view>

			</uni-col>

		</uni-row>



	</view>
</template>

<script setup>
	// 此处可添加页面逻辑，目前无额外逻辑
</script>

<style scoped lang="scss">
	/* 保持样式简洁，可提取公共样式 */
	.container {
		padding: 40rpx;
		padding-left: 60rpx;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.icon,
	.arrow-icon {
		width: 40rpx;
		height: 40rpx;
	}

	.title {
		font-size: 32rpx;
		font-weight: 500;
	}

	.sub-title {
		font-size: 24rpx;
		color: #999;
	}

	.description {
		line-height: 40rpx;
		font-size: 28rpx;
		color: #333;
	}
</style>
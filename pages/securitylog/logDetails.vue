<template>
	<view class="container">
		<view class="" style="padding-left: 15rpx;">


			<uni-row class="demo-uni-row">

				<uni-col :span="12">
					<view class="info-item">
						<view class="label">
							<view class="">
								日
							</view>
							<view class="">
								期
							</view>

						</view>
						<text class="value">:{{ date }}</text>
					</view>
				</uni-col>
				<uni-col :span="12">
					<view class="info-item">
						<view class="label">
							<view class="">
								星
							</view>
							<view class="">
								期
							</view>

						</view>
						<text class="value">:{{ week }}</text>
					</view>
				</uni-col>
			</uni-row>
			<uni-row class="demo-uni-row">
				<uni-col :span="12">
					<view class="info-item">
						<view class="label">最高气温</view>
						<text class="value">:{{ maxTemperature }}℃</text>
					</view>
				</uni-col>
				<uni-col :span="12">
					<view class="info-item">
						<view class="label">最低气温</view>
						<text class="value">:{{ minTemperature }}℃</text>
					</view>
				</uni-col>
			</uni-row>
		</view>
		<uni-collapse>
			<uni-collapse-item title="工程施工部位及施工进展情况" :open="true">
				<uni-easyinput type="textarea" v-model="valiFormData.constructionProgress" placeholder="请输入"
					disabled="true" />
			</uni-collapse-item>
			<uni-collapse-item title="当日主要危险性项目作业内容	" :open="true">
				<uni-easyinput type="textarea" v-model="valiFormData.dangerousTasks" placeholder="请输入"
					disabled="true" />
			</uni-collapse-item>
			<uni-collapse-item title="施工项目安全教育与安全交底情况" :open="true">
				<uni-easyinput type="textarea" v-model="valiFormData.safetyEducation" placeholder="请输入"
					disabled="true" />
			</uni-collapse-item>
			<uni-collapse-item title="施工作业队伍班前施工安全活动情况" :open="true">
				<uni-easyinput type="textarea" v-model="valiFormData.preWorkActivities" placeholder="请输入"
					disabled="true" />
			</uni-collapse-item>
			<uni-collapse-item title="现场施工安全巡视与检查情况" :open="true">
				<uni-easyinput type="textarea" v-model="valiFormData.safetyInspections" placeholder="请输入"
					disabled="true" />
			</uni-collapse-item>
			<uni-collapse-item title="季节施工防寒、防暑等措施实施情况" :open="true">
				<uni-easyinput type="textarea" v-model="valiFormData.seasonalMeasures" placeholder="请输入"
					disabled="true" />
			</uni-collapse-item>
			<uni-collapse-item title="监理通知或有关部门安全检查情况" :open="true">
				<uni-easyinput type="textarea" v-model="valiFormData.inspectionNotices" placeholder="请输入"
					disabled="true" />
			</uni-collapse-item>
			<uni-collapse-item title="停工、加班情况" :open="true">
				<uni-easyinput type="textarea" v-model="valiFormData.workStatus" placeholder="请输入" disabled="true" />
			</uni-collapse-item>
			<uni-collapse-item title="其他应记录的安全与文明施工事项" :open="true">
				<uni-easyinput type="textarea" v-model="valiFormData.otherNotes" placeholder="请输入" disabled="true" />
			</uni-collapse-item>
			<uni-collapse-item title="现场照片" :open="true">
				<!-- <uni-easyinput type="textarea" v-model="valiFormData.otherNotes" placeholder="请输入" /> -->
			</uni-collapse-item>


		</uni-collapse>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';

	const valiFormData = ref({
		Fillintime: '',
		week: '',
		temperaturemax: '',
		temperaturemin: '',
		state: "",
		climate: "",
		imageValue: [],
		constructionProgress: "",
		dangerousTasks: "",
		safetyEducation: "",
		preWorkActivities: "	",
		safetyInspections: "",
		seasonalMeasures: "",
		inspectionNotices: "",
		workStatus: "",
		otherNotes: ""

	})
	// 日期
	const date = ref('2025-05-17');
	// 星期
	const week = ref(0);
	// 最高气温
	const maxTemperature = ref(28);
	// 最低气温
	const minTemperature = ref(12);
</script>

<style scoped>
	.container {
		padding: 20rpx;
	}

	.demo-uni-row {
		padding-left: 15rpx;
	}

	.info-item {
		display: flex;
		align-items: center;
		margin-bottom: 10rpx;
	}

	.label {

		width: 120rpx;
		display: flex;
		justify-content: space-between;
		color: #666;
		font-size: 28rpx;
	}

	.value {
		color: #333;
		font-size: 28rpx;
		text-align: justify;
	}
</style>
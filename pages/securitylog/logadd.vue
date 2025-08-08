<template>


	<view class="example">
		<uni-forms ref="valiForm" :rules="rules" :modelValue="valiFormData">
			<uni-forms-item label="填写时间" required name="Fillintime">
				<uni-datetime-picker type="date" :clear-icon="false" v-model="valiFormData.Fillintime"
					@maskClick="maskClick" />
			</uni-forms-item>
			<uni-forms-item label="星期" name="week">
				<uni-easyinput type="text" v-model="valiFormData.week" placeholder="请输入" />
			</uni-forms-item>
			<uni-forms-item label="最高气温" name="temperaturemax">
				<uni-easyinput type="text" v-model="valiFormData.temperaturemax" placeholder="请输入" />
			</uni-forms-item>
			<uni-forms-item label="最低气温" name="temperaturemin">
				<uni-easyinput type="text" v-model="valiFormData.temperaturemin" placeholder="请输入" />
			</uni-forms-item>
			<uni-forms-item label="气候" name="climate" style="display: flex; align-items: center;">
				<uni-data-checkbox v-model="valiFormData.climate" :localdata="climate" />
			</uni-forms-item>
			<uni-forms-item label="状态" name="state" style="display: flex; align-items: center;">
				<uni-data-checkbox v-model="valiFormData.state" :localdata="state" />
			</uni-forms-item>

			<uni-collapse>
				<uni-collapse-item title="工程施工部位及施工进展情况" :open="true">
					<uni-easyinput type="textarea" v-model="valiFormData.constructionProgress" placeholder="请输入" />
				</uni-collapse-item>
				<uni-collapse-item title="当日主要危险性项目作业内容	" :open="true">
					<uni-easyinput type="textarea" v-model="valiFormData.dangerousTasks" placeholder="请输入" />
				</uni-collapse-item>
				<uni-collapse-item title="施工项目安全教育与安全交底情况" :open="true">
					<uni-easyinput type="textarea" v-model="valiFormData.safetyEducation" placeholder="请输入" />
				</uni-collapse-item>
				<uni-collapse-item title="施工作业队伍班前施工安全活动情况" :open="true">
					<uni-easyinput type="textarea" v-model="valiFormData.preWorkActivities" placeholder="请输入" />
				</uni-collapse-item>
				<uni-collapse-item title="现场施工安全巡视与检查情况" :open="true">
					<uni-easyinput type="textarea" v-model="valiFormData.safetyInspections" placeholder="请输入" />
				</uni-collapse-item>
				<uni-collapse-item title="季节施工防寒、防暑等措施实施情况" :open="true">
					<uni-easyinput type="textarea" v-model="valiFormData.seasonalMeasures" placeholder="请输入" />
				</uni-collapse-item>
				<uni-collapse-item title="监理通知或有关部门安全检查情况" :open="true">
					<uni-easyinput type="textarea" v-model="valiFormData.inspectionNotices" placeholder="请输入" />
				</uni-collapse-item>
				<uni-collapse-item title="停工、加班情况" :open="true">
					<uni-easyinput type="textarea" v-model="valiFormData.workStatus" placeholder="请输入" />
				</uni-collapse-item>
				<uni-collapse-item title="其他应记录的安全与文明施工事项" :open="true">
					<uni-easyinput type="textarea" v-model="valiFormData.otherNotes" placeholder="请输入" />
				</uni-collapse-item>


			</uni-collapse>
			<uni-section title="现场照片">
				<uni-file-picker v-model="valiFormData.imageValue" fileMediatype="image" mode="grid" @select="select"
					@progress="progress" @success="success" @fail="fail" />
			</uni-section>

		</uni-forms>

	</view>
	<view class="button">
		<button class="buttoms" type="primary" @click="submit()">提交</button>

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
	const state = ref([{
			text: "正常",
			value: 0
		},
		{
			text: "补卡",
			value: 1
		}
	])
	const climate = ref([{
			text: '晴',
			value: 0
		},
		{
			text: '阴',
			value: 1
		},
		{
			text: '雪',
			value: 2
		},
		{
			text: '雨',
			value: 3
		}

	])
	const rules = ref({
		Fillintime: [{
				required: true,
				message: '日期不能为空'
			},

		],
	})

	// 获取上传状态
	const select = (e) => {
		console.log('选择文件：', e)
	}
	// 获取上传进度
	const progress = (e) => {
		console.log('上传进度：', e)
	}

	// 上传成功
	const success = (e) => {
		console.log('上传成功')
	}

	// 上传失败
	const fail = (e) => {
		console.log('上传失败：', e)
	}
	const maskClick = (e) => {
		console.log(e)
	}

	const submit = () => {

	}
</script>
<style scoped lang="scss">
	.example {
		padding-top: 15rpx;
		width: 90%;
		margin: auto;
		padding-bottom: 130rpx; // 新增样式，留出底部按钮空间;
		background-color: #fff; // 背景颜色;
	}

	::v-deep .uni-forms-item__label {
		width: 180rpx !important;
	}

	::v-deep .uni-datetime-picker__container {
		z-index: 1000; // 新增样式，提高日历弹出层的层级
	}

	.button {
		width: 100%;
		border: none;
		background-color: #fff; // 背景颜色;
		position: fixed; // 固定定位
		bottom: 0;
		// z-index: 999; // 确保按钮在最上层


		.buttoms {
			width: 80%;
			height: auto;
			margin-top: 15rpx;
			margin-bottom: 15rpx;
			border: none;
		}
	}
</style>
<template>


	<view class="example">
		<uni-forms ref="valiForm" :rules="rules" :modelValue="valiFormData" disabled>
			<uni-forms-item label="巡查区域" required name="Fillintime">
                <uni-data-select
                    v-model="valiFormData.climate"
                    :localdata="climate"
                    disabled
                ></uni-data-select>
			</uni-forms-item>
			<uni-forms-item label="巡查点" name="week">
                <uni-data-select
                    v-model="valiFormData.week"
                    :localdata="climate"
                    disabled
                ></uni-data-select>
			</uni-forms-item>
			<uni-forms-item label="巡查人" name="temperaturemax">
				<uni-easyinput type="text" v-model="valiFormData.temperaturemax" placeholder="请输入" disabled />
			</uni-forms-item>
			<uni-forms-item label="巡查开始日期" name="temperaturemin">
                <uni-datetime-picker type="date" :clear-icon="false" v-model="valiFormData.Fillintime"
                @maskClick="maskClick" disabled />
			</uni-forms-item>
			<uni-forms-item label="巡查结束日期" name="climate" style="display: flex; align-items: center;">
                <uni-datetime-picker type="date" :clear-icon="false" v-model="valiFormData.Fillintime"
                @maskClick="maskClick" disabled />
			</uni-forms-item>
			<uni-forms-item label="状态" name="state" style="display: flex; align-items: center;">
				<uni-data-checkbox v-model="valiFormData.state" :localdata="state" disabled />
			</uni-forms-item>
			<uni-forms-item label="巡检照片" name="imageValue" required>
                    <uni-file-picker 
                    v-model="valiFormData.imageValue" 
                    fileMediatype="image" 
                    mode="grid" 
                    disabled
                    />
			</uni-forms-item>
		</uni-forms>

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
			text: "异常",
			value: 1
		}
	])
 
	const climate = ref([   
           { value: 0, text: "综合用房项目" },
  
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
		width: 200rpx !important;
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

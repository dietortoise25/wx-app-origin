<template>
	<view class="example">
		<!-- 基础用法，不包含校验规则 -->
		<uni-forms ref="baseForm" :modelValue="baseFormData" :rules="rules">
			<uni-forms-item label="巡检照片" required label-width="100">
				<uni-file-picker v-model="baseFormData.Picture" fileMediatype="image" mode="grid"
					@select="selectWithLimit" @progress="progress" @success="success" @fail="fail"
					:max-size="5 * 1024 * 1024" :accept="['image/jpeg', 'image/png', 'image/gif']" />
			</uni-forms-item>
			<uni-forms-item label="巡检部位" required label-width="100">
				<uni-data-select v-model="baseFormData.position" :localdata="inspectionLocationOptions"
					placeholder="请选择巡检部位" />
			</uni-forms-item>
			<uni-forms-item label="分部分项" required label-width="100">
				<uni-data-select v-model="baseFormData.Partbypart" :localdata="subItemOptions" placeholder="请选择巡检部位" />
			</uni-forms-item>
			<uni-forms-item label="违规类型" required label-width="100">
				<uni-data-select v-model="baseFormData.Typeofviolation" :localdata="violationTypeOptions"
					placeholder="请选择巡检部位" />
			</uni-forms-item>
			<uni-forms-item label="问题等级" required label-width="100">
				<uni-data-select v-model="baseFormData.Level" :localdata="issueLevelOptions" placeholder="请选择巡检部位" />
			</uni-forms-item>
			<uni-forms-item label="巡检描述" required label-width="100">
				<uni-easyinput type="textarea" v-model="baseFormData.Description" placeholder="请输入自我介绍" />
			</uni-forms-item>
			<uni-forms-item label="巡检类型" required label-width="100" style="display: flex; align-items: center;">
				<uni-data-checkbox v-model="baseFormData.Typeofinspection" :localdata="locationOpti" />
			</uni-forms-item>

			<uni-forms-item label="责任人" label-width="100" v-if="baseFormData.Typeofinspection == 0">
				<uni-data-select v-model="baseFormData.Responsibleperson" :localdata="inspectionTypeOptions"
					placeholder="请选择巡检部位" />
			</uni-forms-item>
			<uni-forms-item label="整改期限" label-width="100" v-if="baseFormData.Typeofinspection == 0">
				<uni-datetime-picker type="date" :clear-icon="false" v-model="baseFormData.Duration"
					@maskClick="maskClick" />
			</uni-forms-item>
			<uni-forms-item label="整改措施" label-width="100" v-if="baseFormData.Typeofinspection == 0">
				<uni-easyinput type="textarea" v-model="baseFormData.Rectificationmeasures" placeholder="请输入自我介绍" />
			</uni-forms-item>
			<uni-forms-item label=" 附件 " label-width="100">
				<uni-file-picker v-model="baseFormData.Attachments" fileMediatype="image" mode="grid"
					@select="selectWithLimit" @progress="progress" @success="success" @fail="fail"
					:max-size="5 * 1024 * 1024" :accept="['image/jpeg', 'image/png', 'image/gif']" />
			</uni-forms-item>
		</uni-forms>
		<!-- 提交按钮 -->


	</view>
	<view class="button">
		<button class="buttoms" type="primary" @click="submit()">提交</button>

	</view>
</template>
<script setup>
	import {
		ref
	} from 'vue';
	const baseFormData = ref({
		position: '', // 巡检部位
		Partbypart: '', // 分部分项
		Typeofviolation: '', // 违规类型
		Level: '', // 问题等级	
		Description: '', // 巡检描述
		Typeofinspection: 1, // 巡检类型
		Attachments: [], // 附件
		Duration: '', // 整改期限
		Responsibleperson: '', // 责任人
		Rectificationmeasures: '', // 整改措施
	})
	const rules = ref({
		position: [{
			required: true,
			message: '请选择巡检部位',
			trigger: 'blur'
		}],
		Partbypart: [{
			required: true,
			message: '请选择分部分项',
			trigger: 'blur'
		}],
		Typeofviolation: [{
			required: true,
			message: '请选择违规类型',
		}],
		Level: [{
			required: true,
			message: '请选择问题等级'
		}],
		Description: [{
			required: true,
			message: '请输入巡检描述',
		}],
		Picture: [{
			required: true,
			message: '请选择巡检照片'
		}],
		Attachments: [{
			required: true,
			message: '请选择附件'
		}]
	});


	const baseForm = ref(null)
	const locationOpti = ref(
		[{
			text: '隐患记录',
			value: 0
		}, {
			text: '常规巡检',
			value: 1
		}, ]
	)
	// 巡检部位选项
	const inspectionLocationOptions = ref([{
		text: '隐患记录',
		value: 0
	}, {
		text: '常规巡检',
		value: 1
	}, ]);
	// 分部分项选项
	const subItemOptions = ref([{
		text: '隐患记录',
		value: 0
	}, {
		text: '常规巡检',
		value: 1
	}, ]);
	// 违规类型选项
	const violationTypeOptions = ref([{
		text: '隐患记录',
		value: 0
	}, {
		text: '常规巡检',
		value: 1
	}, ]);
	// 问题等级选项
	const issueLevelOptions = ref([{
		text: '隐患记录',
		value: 0
	}, {
		text: '常规巡检',
		value: 1
	}, ]);
	//巡检类型选项
	const inspectionTypeOptions = ref([{
		text: '隐患记录',
		value: 0
	}, {
		text: '常规巡检',
		value: 1
	}, ]);



	const maskClick = (e) => {
		console.log('点击遮罩层：', e);
	}
	const selectWithLimit = (e) => {
		const files = e.tempFiles;
		for (let file of files) {
			if (file.size > 5 * 1024 * 1024) {
				uni.showToast({
					title: '文件大小不能超过 5MB',
					icon: 'none'
				});
				return;
			}
			if (!['image/jpeg', 'image/png', 'image/gif'].includes(file.type)) {
				uni.showToast({
					title: '仅支持 JPEG、PNG、GIF 格式的图片',
					icon: 'none'
				});
				return;
			}
		}
		console.log('选择文件：', e);
	};

	const select = selectWithLimit;
	const progress = (e) => {
		console.log('上传进度：', e);
	};
	const success = (e) => {
		console.log('上传成功：', e);
	};
	const fail = (e) => {};
	const submit = async () => {
		// 整体校验
		baseForm.value.validate().then((valid) => {
				if (valid) {
					console.log('表单数据：', baseFormData.value);
					// 提交表单数据的逻辑
					// 例如：调用接口保存表单数据
					// 可以使用 uni.request 或其他方式发送请求
				} else {
					console.log('失败', baseFormData.value);
				}
			})
			.catch(() => {
				// 处理验证错误

			});

	};
</script>

<style scoped lang="scss">
	.example {
		width: 90%;
		height: 100%;
		margin: auto;
		padding-bottom: 130rpx; // 新增样式，留出底部按钮空间;

	}

	.button {
		width: 100%;

		border: none;
		background-color: #fff; // 背景颜色;
		position: fixed; // 固定定位
		bottom: 0;
		// z-index: 99; // 确保按钮在最上层


		.buttoms {
			width: 80%;
			height: auto;
			margin-top: 15rpx;
			margin-bottom: 15rpx;
			border: none;
		}
	}

	::v-deep .uni-forms-item__label {
		width: 180rpx !important;
	}
</style>
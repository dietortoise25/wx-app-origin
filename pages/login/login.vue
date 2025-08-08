<template>
	<view class="login-container">
		<view class="login-form">
			<view class="form-item">
				<input type="text" placeholder="请输入用户名" v-model="username" />
			</view>
			<view class="form-item">
				<input type="password" placeholder="请输入密码" v-model="password" />
			</view>
			<view class="form-item">
				<button type="primary" @click="handleLogin">登录</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'LoginPage',
		data() {
			return {
				username: '',
				password: ''
			}
		},
		methods: {
			handleLogin() {
				// 这里可以添加登录逻辑
				console.log('用户名:', this.username, '密码:', this.password);
				// 示例：模拟登录成功后跳转到首页
				uni.switchTab({
					url: '/pages/todo/index'
				});
			}
		}
	}
</script>

<style scoped>
	.login-container {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 100vh;
		background-color: #f5f7fa;
	}

	.login-form {
		width: 80%;
		max-width: 400px;
	}

	.form-item {
		margin-bottom: 20px;
	}
</style>
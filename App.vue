<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	.uni-tabbar {
		padding-top: 15rpx !important;
		/* 自定义高度（rpx 适配多端），!important 确保优先级 */
	}


</style>
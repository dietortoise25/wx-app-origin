"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "inspectionlist",
  setup(__props) {
    const listData = common_vendor.ref([]);
    const page = common_vendor.ref(1);
    const pageSize = common_vendor.ref(10);
    const total = common_vendor.ref(0);
    const loading = common_vendor.ref(false);
    const loadingText = common_vendor.ref("加载更多...");
    const generateMockData = (pageNum, pageSize2) => {
      const result = [];
      const start = (pageNum - 1) * pageSize2 + 1;
      const end = Math.min(start + pageSize2 - 1, total.value);
      for (let i = start; i <= end; i++) {
        result.push({
          title: `甘肃平凉凉静宁县生产综合用房 #${i}`,
          time: `2023-05-${Math.floor(Math.random() * 30) + 1} ${Math.floor(Math.random() * 24)}:${Math.floor(Math.random() * 60)}:${Math.floor(Math.random() * 60)}`,
          type: ["文明施工", "安全隐患", "质量问题", "进度延误"][Math.floor(Math.random() * 4)],
          responsible: ["张三", "李四", "王五", "赵六"][Math.floor(Math.random() * 4)]
        });
      }
      return result;
    };
    const loadData = (pageNum = 1, isRefresh = false) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const mockData = generateMockData(pageNum, pageSize.value);
          if (isRefresh) {
            listData.value = mockData;
          } else {
            listData.value = [...listData.value, ...mockData];
          }
          resolve();
        }, 800);
      });
    };
    const initData = async () => {
      page.value = 1;
      total.value = 50;
      await loadData(1, true);
    };
    const loadMore = async () => {
      if (loading.value || listData.value.length >= total.value)
        return;
      loading.value = true;
      loadingText.value = "加载更多...";
      try {
        page.value += 1;
        await loadData(page.value);
        if (listData.value.length >= total.value) {
          loadingText.value = "没有更多数据了";
        }
      } catch (error) {
        page.value -= 1;
        loadingText.value = "加载失败，请重试";
      } finally {
        loading.value = false;
      }
    };
    const navigateToNewPage = () => {
      common_vendor.index.__f__("log", "at pages/Securityinspection/inspectionlist.vue:125", 11111111);
      common_vendor.index.navigateTo({
        url: "/pages/Securityinspection/inspectionadd"
        // 替换为实际页面路径
      });
    };
    const inspection = (item) => {
      common_vendor.index.navigateTo({
        url: `/pages/Securityinspection/detailsofinspection?item=${encodeURIComponent(JSON.stringify(item))}`
      });
    };
    common_vendor.onMounted(() => {
      initData();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.f(listData.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.title),
            b: common_vendor.t(item.time),
            c: common_vendor.t(item.type),
            d: common_vendor.t(item.responsible || "未分配"),
            e: index,
            f: common_vendor.o(($event) => inspection(item), index)
          };
        }),
        b: loading.value
      }, loading.value ? {
        c: common_vendor.t(loadingText.value)
      } : {}, {
        d: common_vendor.o(loadMore),
        e: common_vendor.o(navigateToNewPage)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-391a4fe6"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/Securityinspection/inspectionlist.js.map

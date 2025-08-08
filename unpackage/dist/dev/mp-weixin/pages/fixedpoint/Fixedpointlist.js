"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "Fixedpointlist",
  setup(__props) {
    const inspectionList = common_vendor.ref([
      {
        title: "5-2",
        time: "2024-05-08-2024-05-15",
        status: "正常"
      },
      {
        title: "dshauihdushiu",
        time: "2024-05-08-2024-05-15",
        status: "正常"
      }
    ]);
    const currentPage = common_vendor.ref(1);
    const totalPage = common_vendor.ref(3);
    const isLoading = common_vendor.ref(false);
    const hasMore = common_vendor.ref(true);
    const isRefreshing = common_vendor.ref(true);
    const fetchInspectionData = (page) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          if (page === totalPage.value) {
            hasMore.value = false;
          }
          const newData = Array.from({
            length: 10
          }, () => ({
            title: "5-2",
            time: "2024-05-08-2024-05-15",
            status: "正常"
          }));
          inspectionList.value.push(...newData);
          resolve();
        }, 1e3);
      });
    };
    const tiaozhzuan = (item) => {
      common_vendor.index.navigateTo({
        url: "/pages/fixedpoint/fixedpointDetails"
        // 替换为实际页面路径	
      });
    };
    const onReachBottom = async () => {
      if (isLoading.value || !hasMore.value)
        return;
      isLoading.value = true;
      currentPage.value++;
      await fetchInspectionData(currentPage.value);
      isLoading.value = false;
    };
    const onPullDownRefresh = async () => {
      isRefreshing.value = true;
      currentPage.value = 1;
      await fetchInspectionData(currentPage.value);
      isRefreshing.value = false;
    };
    const handleAdd = () => {
      common_vendor.index.__f__("log", "at pages/fixedpoint/Fixedpointlist.vue:105", "点击添加");
      common_vendor.index.navigateTo({
        url: "/pages/fixedpoint/fixedpointadd"
        // 替换为实际页面路径	
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.f(inspectionList.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.title),
            b: common_vendor.t(item.time),
            c: common_vendor.t(item.status),
            d: common_vendor.n(item.status === "正常" ? "normal-status" : "other-status"),
            e: index,
            f: common_vendor.o(($event) => tiaozhzuan(), index)
          };
        }),
        b: isLoading.value
      }, isLoading.value ? {} : !hasMore.value ? {} : {}, {
        c: !hasMore.value,
        d: isRefreshing.value,
        e: common_vendor.o(onPullDownRefresh),
        f: common_vendor.o(onReachBottom),
        g: common_vendor.o(handleAdd)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f32a29a7"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/fixedpoint/Fixedpointlist.js.map

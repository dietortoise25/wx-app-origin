"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
if (!Array) {
  const _easycom_uni_segmented_control2 = common_vendor.resolveComponent("uni-segmented-control");
  _easycom_uni_segmented_control2();
}
const _easycom_uni_segmented_control = () => "../../uni_modules/uni-segmented-control/components/uni-segmented-control/uni-segmented-control.js";
if (!Math) {
  _easycom_uni_segmented_control();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    let filterType = common_vendor.ref(0);
    let activeTab = common_vendor.ref(0);
    let Reminders = common_vendor.ref(0);
    const onClickItem = (e) => {
      common_vendor.index.__f__("log", "at pages/todo/index.vue:32", e);
      filterType.value = e.currentIndex;
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(onClickItem),
        b: common_vendor.p({
          current: common_vendor.unref(filterType),
          values: ["任务", "提醒"]
        }),
        c: common_vendor.unref(filterType) == 0
      }, common_vendor.unref(filterType) == 0 ? {
        d: common_vendor.o(($event) => common_vendor.isRef(activeTab) ? activeTab.value = $event : activeTab = $event),
        e: common_vendor.p({
          styleType: "text",
          values: ["待处理", "已处理"],
          modelValue: common_vendor.unref(activeTab)
        })
      } : {
        f: common_vendor.o(($event) => common_vendor.isRef(Reminders) ? Reminders.value = $event : Reminders = $event),
        g: common_vendor.p({
          styleType: "text",
          values: ["提醒", "已提醒"],
          modelValue: common_vendor.unref(Reminders)
        })
      }, {
        h: common_vendor.unref(filterType) == 0
      }, common_vendor.unref(filterType) == 0 ? {
        i: common_assets._imports_0
      } : {
        j: common_assets._imports_0
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-7167769e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/todo/index.js.map

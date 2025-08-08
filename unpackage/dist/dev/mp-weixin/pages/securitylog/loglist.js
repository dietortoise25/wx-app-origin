"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_calendar2 = common_vendor.resolveComponent("uni-calendar");
  const _easycom_uni_segmented_control2 = common_vendor.resolveComponent("uni-segmented-control");
  (_easycom_uni_calendar2 + _easycom_uni_segmented_control2)();
}
const _easycom_uni_calendar = () => "../../uni_modules/uni-calendar/components/uni-calendar/uni-calendar.js";
const _easycom_uni_segmented_control = () => "../../uni_modules/uni-segmented-control/components/uni-segmented-control/uni-segmented-control.js";
if (!Math) {
  (_easycom_uni_calendar + _easycom_uni_segmented_control)();
}
const _sfc_main = {
  __name: "loglist",
  setup(__props) {
    const selectedDate = common_vendor.ref(/* @__PURE__ */ new Date());
    const dateType = common_vendor.ref("month");
    const selected = common_vendor.ref(
      [
        {
          date: "2025-05-15",
          info: "打卡"
        },
        {
          date: "2025-05-16",
          info: "补录"
        }
      ]
    );
    const filterType = common_vendor.ref(0);
    const statusOptions = common_vendor.ref([
      {
        label: "正常",
        value: "1",
        color: "rgb(41, 121, 255)"
      },
      {
        label: "补录",
        value: "2",
        color: "rgb(51, 190, 88)"
      }
    ]);
    const records = common_vendor.ref([
      {
        date: "2025-05-15",
        type: "1",
        name: "陈文勤",
        time: "09:00"
      },
      {
        date: "2025-05-16",
        type: "2",
        name: "张晓明",
        time: "14:30"
      },
      {
        date: "2025-05-17",
        type: "2",
        name: "李建国",
        time: "10:15"
      },
      {
        date: "2025-05-18",
        type: "1",
        name: "王丽华",
        time: "08:45"
      },
      {
        date: "2025-05-19",
        type: "1",
        name: "赵志强",
        time: "16:20"
      },
      {
        date: "2025-05-20",
        type: "1",
        name: "陈文勤",
        time: "11:00"
      }
    ]);
    const onClickItem = (e) => {
      common_vendor.index.__f__("log", "at pages/securitylog/loglist.vue:118", e);
      filterType.value = e.currentIndex;
    };
    const handleDateChange = (date) => {
      common_vendor.index.__f__("log", "at pages/securitylog/loglist.vue:123", date);
      common_vendor.index.__f__("log", "at pages/securitylog/loglist.vue:124", filterType.value);
      records.value = [];
      selectedDate.value = date;
    };
    const logDetails = (item) => {
      common_vendor.index.__f__("log", "at pages/securitylog/loglist.vue:132", item);
      common_vendor.index.navigateTo({
        url: "/pages/securitylog/logDetails?id=1"
        // 替换为实际页面路径
      });
    };
    common_vendor.ref([]);
    const handleAddRecord = () => {
      common_vendor.index.__f__("log", "at pages/securitylog/loglist.vue:147", "点击添加记录");
      common_vendor.index.navigateTo({
        url: "/pages/securitylog/logadd"
        // 替换为实际页面路径
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(handleDateChange),
        b: common_vendor.p({
          value: selectedDate.value,
          type: dateType.value,
          selected: selected.value
        }),
        c: common_vendor.o(onClickItem),
        d: common_vendor.p({
          current: filterType.value,
          values: ["全部", "我的"]
        }),
        e: common_vendor.f(statusOptions.value, (status, index, i0) => {
          return {
            a: common_vendor.s(`background: ${status.value == 1 ? "rgb(41, 121, 255)" : "rgb(51, 190, 88)"};`),
            b: common_vendor.t(status.label),
            c: index
          };
        }),
        f: common_vendor.f(records.value, (record, index, i0) => {
          return {
            a: common_vendor.s(`background: ${record.type == 1 ? "rgb(41, 121, 255)" : "rgb(51, 190, 88)"};`),
            b: common_vendor.t(record.name),
            c: index,
            d: common_vendor.o(($event) => logDetails(record), index)
          };
        }),
        g: common_vendor.o(handleAddRecord)
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ab2277eb"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/securitylog/loglist.js.map

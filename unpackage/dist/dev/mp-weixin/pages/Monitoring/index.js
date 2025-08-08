"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  _easycom_uni_datetime_picker2();
}
const _easycom_uni_datetime_picker = () => "../../uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.js";
if (!Math) {
  _easycom_uni_datetime_picker();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const videoPoints = common_vendor.ref([
      {
        name: "会议室",
        thumbnail: "https://picsum.photos/300/200?random=1"
      },
      {
        name: "主出入口",
        thumbnail: "https://picsum.photos/300/200?random=2"
      },
      {
        name: "南侧围墙外",
        thumbnail: "https://picsum.photos/300/200?random=3"
      },
      {
        name: "北侧围墙外",
        thumbnail: "https://picsum.photos/300/200?random=4"
      },
      {
        name: "南侧围墙内",
        thumbnail: "https://picsum.photos/300/200?random=5"
      },
      {
        name: "南侧施工通道",
        thumbnail: "https://picsum.photos/300/200?random=6"
      },
      {
        name: "钢筋捆扎区",
        thumbnail: "https://picsum.photos/300/200?random=7"
      },
      {
        name: "东北角围墙",
        thumbnail: "https://picsum.photos/300/200?random=8"
      },
      {
        name: "蓄水池施工区",
        thumbnail: "https://picsum.photos/300/200?random=9"
      },
      {
        name: "东侧围墙",
        thumbnail: "https://picsum.photos/300/200?random=10"
      },
      {
        name: "中间区域施工通道",
        thumbnail: "https://picsum.photos/300/200?random=11"
      },
      {
        name: "塔吊球机",
        thumbnail: "https://picsum.photos/300/200?random=12"
      }
    ]);
    const selectedIndex = common_vendor.ref(0);
    const selectedVideoName = common_vendor.ref("K01791098 DS-7732N-K...");
    const selectedVideoThumbnail = common_vendor.ref(videoPoints.value[0].thumbnail);
    const currentTime = common_vendor.ref("");
    const startTime = common_vendor.ref("");
    const endTime = common_vendor.ref("");
    const updateTime = () => {
      const now = /* @__PURE__ */ new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      const hour = String(now.getHours()).padStart(2, "0");
      const minute = String(now.getMinutes()).padStart(2, "0");
      const second = String(now.getSeconds()).padStart(2, "0");
      currentTime.value = `${year}年${month}月${day}日 ${hour}:${minute}:${second}`;
    };
    const selectVideo = (index) => {
      selectedIndex.value = index;
      selectedVideoName.value = videoPoints.value[index].name;
      selectedVideoThumbnail.value = videoPoints.value[index].thumbnail;
    };
    const ptzControl = (action) => {
      common_vendor.index.__f__("log", "at pages/Monitoring/index.vue:157", `执行云台控制: ${action}`);
    };
    const startPlayback = () => {
      common_vendor.index.__f__("log", "at pages/Monitoring/index.vue:163", `开始回放: ${startTime.value} 至 ${endTime.value}`);
    };
    const stopPlayback = () => {
      common_vendor.index.__f__("log", "at pages/Monitoring/index.vue:168", "停止回放");
    };
    let datetime = common_vendor.ref(null);
    common_vendor.onMounted(() => {
      updateTime();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.f(videoPoints.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.name),
            b: index,
            c: common_vendor.o(($event) => selectVideo(index), index),
            d: selectedIndex.value === index ? 1 : ""
          };
        }),
        b: selectedVideoThumbnail.value,
        c: selectedIndex.value == 11
      }, selectedIndex.value == 11 ? {
        d: common_vendor.o(($event) => ptzControl("left-up")),
        e: common_vendor.o(($event) => ptzControl("up")),
        f: common_vendor.o(($event) => ptzControl("right-up")),
        g: common_vendor.o(($event) => ptzControl("left")),
        h: common_vendor.o(($event) => ptzControl("reset")),
        i: common_vendor.o(($event) => ptzControl("right")),
        j: common_vendor.o(($event) => ptzControl("left-down")),
        k: common_vendor.o(($event) => ptzControl("down")),
        l: common_vendor.o(($event) => ptzControl("right-down")),
        m: common_vendor.o(($event) => ptzControl("focus-minus")),
        n: common_vendor.o(($event) => ptzControl("zoom-minus")),
        o: common_vendor.o(($event) => ptzControl("focus-plus")),
        p: common_vendor.o(($event) => ptzControl("zoom-plus"))
      } : {}, {
        q: common_vendor.sr(datetime, "ae9c514c-0", {
          "k": "datetime"
        }),
        r: common_vendor.o(($event) => startTime.value = $event),
        s: common_vendor.p({
          type: "datetime",
          placeholder: "请选择开始时间",
          modelValue: startTime.value
        }),
        t: common_vendor.sr(datetime, "ae9c514c-1", {
          "k": "datetime"
        }),
        v: common_vendor.o(($event) => endTime.value = $event),
        w: common_vendor.p({
          type: "datetime",
          placeholder: "请选择结束时间",
          modelValue: endTime.value
        }),
        x: common_vendor.o(startPlayback),
        y: common_vendor.o(stopPlayback)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ae9c514c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/Monitoring/index.js.map

"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const modules = common_vendor.ref([
      {
        title: "安全",
        englishTitle: "Security",
        functions: [
          {
            name: "安全巡检",
            icon: common_assets.anquanxunjian,
            route: "Securityinspection/inspectionlist"
          },
          {
            name: "安全日志",
            icon: common_assets.anquanqrizhi,
            route: "securitylog/loglist"
          },
          {
            name: "定点巡查",
            icon: common_assets.xuncha,
            route: "fixedpoint/Fixedpointlist"
          },
          {
            name: "支护验收",
            icon: common_assets.yanshou,
            route: "acceptance/index"
          }
        ]
      },
      {
        title: "智慧物联",
        englishTitle: "Quality",
        functions: [{
          name: "监控",
          icon: common_assets.jiankong,
          route: "Monitoring/index"
        }]
      }
    ]);
    const handleFunctionClick = (func) => {
      common_vendor.index.__f__("log", "at pages/index/index.vue:72", `点击了/pages/${func.route}`);
      common_vendor.index.showToast({
        title: `点击了${func.name}`,
        icon: "none"
      });
      common_vendor.index.navigateTo({
        url: `/pages/${func.route}`,
        timeout: 3e3
      }).catch((error) => {
        common_vendor.index.showToast({
          title: "页面加载超时，请稍后重试",
          icon: "none"
        });
        common_vendor.index.__f__("error", "at pages/index/index.vue:87", "导航失败:", error);
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(modules.value, (module, index, i0) => {
          return {
            a: common_vendor.t(module.title),
            b: common_vendor.t(module.englishTitle),
            c: common_vendor.f(module.functions, (func, funcIndex, i1) => {
              return {
                a: func.icon,
                b: common_vendor.t(func.name),
                c: funcIndex,
                d: common_vendor.o(($event) => handleFunctionClick(func), funcIndex)
              };
            }),
            d: index
          };
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map

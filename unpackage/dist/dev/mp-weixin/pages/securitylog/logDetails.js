"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_col2 = common_vendor.resolveComponent("uni-col");
  const _easycom_uni_row2 = common_vendor.resolveComponent("uni-row");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_collapse_item2 = common_vendor.resolveComponent("uni-collapse-item");
  const _easycom_uni_collapse2 = common_vendor.resolveComponent("uni-collapse");
  (_easycom_uni_col2 + _easycom_uni_row2 + _easycom_uni_easyinput2 + _easycom_uni_collapse_item2 + _easycom_uni_collapse2)();
}
const _easycom_uni_col = () => "../../uni_modules/uni-row/components/uni-col/uni-col.js";
const _easycom_uni_row = () => "../../uni_modules/uni-row/components/uni-row/uni-row.js";
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_collapse_item = () => "../../uni_modules/uni-collapse/components/uni-collapse-item/uni-collapse-item.js";
const _easycom_uni_collapse = () => "../../uni_modules/uni-collapse/components/uni-collapse/uni-collapse.js";
if (!Math) {
  (_easycom_uni_col + _easycom_uni_row + _easycom_uni_easyinput + _easycom_uni_collapse_item + _easycom_uni_collapse)();
}
const _sfc_main = {
  __name: "logDetails",
  setup(__props) {
    const valiFormData = common_vendor.ref({
      Fillintime: "",
      week: "",
      temperaturemax: "",
      temperaturemin: "",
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
    });
    const date = common_vendor.ref("2025-05-17");
    const week = common_vendor.ref(0);
    const maxTemperature = common_vendor.ref(28);
    const minTemperature = common_vendor.ref(12);
    return (_ctx, _cache) => {
      return {
        a: common_vendor.t(date.value),
        b: common_vendor.p({
          span: 12
        }),
        c: common_vendor.t(week.value),
        d: common_vendor.p({
          span: 12
        }),
        e: common_vendor.t(maxTemperature.value),
        f: common_vendor.p({
          span: 12
        }),
        g: common_vendor.t(minTemperature.value),
        h: common_vendor.p({
          span: 12
        }),
        i: common_vendor.o(($event) => valiFormData.value.constructionProgress = $event),
        j: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          disabled: "true",
          modelValue: valiFormData.value.constructionProgress
        }),
        k: common_vendor.p({
          title: "工程施工部位及施工进展情况",
          open: true
        }),
        l: common_vendor.o(($event) => valiFormData.value.dangerousTasks = $event),
        m: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          disabled: "true",
          modelValue: valiFormData.value.dangerousTasks
        }),
        n: common_vendor.p({
          title: "当日主要危险性项目作业内容	",
          open: true
        }),
        o: common_vendor.o(($event) => valiFormData.value.safetyEducation = $event),
        p: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          disabled: "true",
          modelValue: valiFormData.value.safetyEducation
        }),
        q: common_vendor.p({
          title: "施工项目安全教育与安全交底情况",
          open: true
        }),
        r: common_vendor.o(($event) => valiFormData.value.preWorkActivities = $event),
        s: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          disabled: "true",
          modelValue: valiFormData.value.preWorkActivities
        }),
        t: common_vendor.p({
          title: "施工作业队伍班前施工安全活动情况",
          open: true
        }),
        v: common_vendor.o(($event) => valiFormData.value.safetyInspections = $event),
        w: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          disabled: "true",
          modelValue: valiFormData.value.safetyInspections
        }),
        x: common_vendor.p({
          title: "现场施工安全巡视与检查情况",
          open: true
        }),
        y: common_vendor.o(($event) => valiFormData.value.seasonalMeasures = $event),
        z: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          disabled: "true",
          modelValue: valiFormData.value.seasonalMeasures
        }),
        A: common_vendor.p({
          title: "季节施工防寒、防暑等措施实施情况",
          open: true
        }),
        B: common_vendor.o(($event) => valiFormData.value.inspectionNotices = $event),
        C: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          disabled: "true",
          modelValue: valiFormData.value.inspectionNotices
        }),
        D: common_vendor.p({
          title: "监理通知或有关部门安全检查情况",
          open: true
        }),
        E: common_vendor.o(($event) => valiFormData.value.workStatus = $event),
        F: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          disabled: "true",
          modelValue: valiFormData.value.workStatus
        }),
        G: common_vendor.p({
          title: "停工、加班情况",
          open: true
        }),
        H: common_vendor.o(($event) => valiFormData.value.otherNotes = $event),
        I: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          disabled: "true",
          modelValue: valiFormData.value.otherNotes
        }),
        J: common_vendor.p({
          title: "其他应记录的安全与文明施工事项",
          open: true
        }),
        K: common_vendor.p({
          title: "现场照片",
          open: true
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-7c1aba50"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/securitylog/logDetails.js.map

"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_data_select2 = common_vendor.resolveComponent("uni-data-select");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  const _easycom_uni_data_checkbox2 = common_vendor.resolveComponent("uni-data-checkbox");
  const _easycom_uni_file_picker2 = common_vendor.resolveComponent("uni-file-picker");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_data_select2 + _easycom_uni_forms_item2 + _easycom_uni_easyinput2 + _easycom_uni_datetime_picker2 + _easycom_uni_data_checkbox2 + _easycom_uni_file_picker2 + _easycom_uni_forms2)();
}
const _easycom_uni_data_select = () => "../../uni_modules/uni-data-select/components/uni-data-select/uni-data-select.js";
const _easycom_uni_forms_item = () => "../../uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.js";
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_datetime_picker = () => "../../uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.js";
const _easycom_uni_data_checkbox = () => "../../uni_modules/uni-data-checkbox/components/uni-data-checkbox/uni-data-checkbox.js";
const _easycom_uni_file_picker = () => "../../uni_modules/uni-file-picker/components/uni-file-picker/uni-file-picker.js";
const _easycom_uni_forms = () => "../../uni_modules/uni-forms/components/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_data_select + _easycom_uni_forms_item + _easycom_uni_easyinput + _easycom_uni_datetime_picker + _easycom_uni_data_checkbox + _easycom_uni_file_picker + _easycom_uni_forms)();
}
const _sfc_main = {
  __name: "fixedpointDetails",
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
    const state = common_vendor.ref([
      {
        text: "正常",
        value: 0
      },
      {
        text: "异常",
        value: 1
      }
    ]);
    const climate = common_vendor.ref([
      { value: 0, text: "综合用房项目" }
    ]);
    const rules = common_vendor.ref({
      Fillintime: [
        {
          required: true,
          message: "日期不能为空"
        }
      ]
    });
    const maskClick = (e) => {
      common_vendor.index.__f__("log", "at pages/fixedpoint/fixedpointDetails.vue:114", e);
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(($event) => valiFormData.value.climate = $event),
        b: common_vendor.p({
          localdata: climate.value,
          disabled: true,
          modelValue: valiFormData.value.climate
        }),
        c: common_vendor.p({
          label: "巡查区域",
          required: true,
          name: "Fillintime"
        }),
        d: common_vendor.o(($event) => valiFormData.value.week = $event),
        e: common_vendor.p({
          localdata: climate.value,
          disabled: true,
          modelValue: valiFormData.value.week
        }),
        f: common_vendor.p({
          label: "巡查点",
          name: "week"
        }),
        g: common_vendor.o(($event) => valiFormData.value.temperaturemax = $event),
        h: common_vendor.p({
          type: "text",
          placeholder: "请输入",
          disabled: true,
          modelValue: valiFormData.value.temperaturemax
        }),
        i: common_vendor.p({
          label: "巡查人",
          name: "temperaturemax"
        }),
        j: common_vendor.o(maskClick),
        k: common_vendor.o(($event) => valiFormData.value.Fillintime = $event),
        l: common_vendor.p({
          type: "date",
          ["clear-icon"]: false,
          disabled: true,
          modelValue: valiFormData.value.Fillintime
        }),
        m: common_vendor.p({
          label: "巡查开始日期",
          name: "temperaturemin"
        }),
        n: common_vendor.o(maskClick),
        o: common_vendor.o(($event) => valiFormData.value.Fillintime = $event),
        p: common_vendor.p({
          type: "date",
          ["clear-icon"]: false,
          disabled: true,
          modelValue: valiFormData.value.Fillintime
        }),
        q: common_vendor.p({
          label: "巡查结束日期",
          name: "climate"
        }),
        r: common_vendor.o(($event) => valiFormData.value.state = $event),
        s: common_vendor.p({
          localdata: state.value,
          disabled: true,
          modelValue: valiFormData.value.state
        }),
        t: common_vendor.p({
          label: "状态",
          name: "state"
        }),
        v: common_vendor.o(($event) => valiFormData.value.imageValue = $event),
        w: common_vendor.p({
          fileMediatype: "image",
          mode: "grid",
          disabled: true,
          modelValue: valiFormData.value.imageValue
        }),
        x: common_vendor.p({
          label: "巡检照片",
          name: "imageValue",
          required: true
        }),
        y: common_vendor.sr("valiForm", "dc7b11f0-0"),
        z: common_vendor.p({
          rules: rules.value,
          modelValue: valiFormData.value,
          disabled: true
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-dc7b11f0"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/fixedpoint/fixedpointDetails.js.map

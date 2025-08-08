"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_data_checkbox2 = common_vendor.resolveComponent("uni-data-checkbox");
  const _easycom_uni_collapse_item2 = common_vendor.resolveComponent("uni-collapse-item");
  const _easycom_uni_collapse2 = common_vendor.resolveComponent("uni-collapse");
  const _easycom_uni_file_picker2 = common_vendor.resolveComponent("uni-file-picker");
  const _easycom_uni_section2 = common_vendor.resolveComponent("uni-section");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_datetime_picker2 + _easycom_uni_forms_item2 + _easycom_uni_easyinput2 + _easycom_uni_data_checkbox2 + _easycom_uni_collapse_item2 + _easycom_uni_collapse2 + _easycom_uni_file_picker2 + _easycom_uni_section2 + _easycom_uni_forms2)();
}
const _easycom_uni_datetime_picker = () => "../../uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.js";
const _easycom_uni_forms_item = () => "../../uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.js";
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_data_checkbox = () => "../../uni_modules/uni-data-checkbox/components/uni-data-checkbox/uni-data-checkbox.js";
const _easycom_uni_collapse_item = () => "../../uni_modules/uni-collapse/components/uni-collapse-item/uni-collapse-item.js";
const _easycom_uni_collapse = () => "../../uni_modules/uni-collapse/components/uni-collapse/uni-collapse.js";
const _easycom_uni_file_picker = () => "../../uni_modules/uni-file-picker/components/uni-file-picker/uni-file-picker.js";
const _easycom_uni_section = () => "../../uni_modules/uni-section/components/uni-section/uni-section.js";
const _easycom_uni_forms = () => "../../uni_modules/uni-forms/components/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_datetime_picker + _easycom_uni_forms_item + _easycom_uni_easyinput + _easycom_uni_data_checkbox + _easycom_uni_collapse_item + _easycom_uni_collapse + _easycom_uni_file_picker + _easycom_uni_section + _easycom_uni_forms)();
}
const _sfc_main = {
  __name: "logadd",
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
        text: "补卡",
        value: 1
      }
    ]);
    const climate = common_vendor.ref([
      {
        text: "晴",
        value: 0
      },
      {
        text: "阴",
        value: 1
      },
      {
        text: "雪",
        value: 2
      },
      {
        text: "雨",
        value: 3
      }
    ]);
    const rules = common_vendor.ref({
      Fillintime: [
        {
          required: true,
          message: "日期不能为空"
        }
      ]
    });
    const select = (e) => {
      common_vendor.index.__f__("log", "at pages/securitylog/logadd.vue:133", "选择文件：", e);
    };
    const progress = (e) => {
      common_vendor.index.__f__("log", "at pages/securitylog/logadd.vue:137", "上传进度：", e);
    };
    const success = (e) => {
      common_vendor.index.__f__("log", "at pages/securitylog/logadd.vue:142", "上传成功");
    };
    const fail = (e) => {
      common_vendor.index.__f__("log", "at pages/securitylog/logadd.vue:147", "上传失败：", e);
    };
    const maskClick = (e) => {
      common_vendor.index.__f__("log", "at pages/securitylog/logadd.vue:150", e);
    };
    const submit = () => {
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(maskClick),
        b: common_vendor.o(($event) => valiFormData.value.Fillintime = $event),
        c: common_vendor.p({
          type: "date",
          ["clear-icon"]: false,
          modelValue: valiFormData.value.Fillintime
        }),
        d: common_vendor.p({
          label: "填写时间",
          required: true,
          name: "Fillintime"
        }),
        e: common_vendor.o(($event) => valiFormData.value.week = $event),
        f: common_vendor.p({
          type: "text",
          placeholder: "请输入",
          modelValue: valiFormData.value.week
        }),
        g: common_vendor.p({
          label: "星期",
          name: "week"
        }),
        h: common_vendor.o(($event) => valiFormData.value.temperaturemax = $event),
        i: common_vendor.p({
          type: "text",
          placeholder: "请输入",
          modelValue: valiFormData.value.temperaturemax
        }),
        j: common_vendor.p({
          label: "最高气温",
          name: "temperaturemax"
        }),
        k: common_vendor.o(($event) => valiFormData.value.temperaturemin = $event),
        l: common_vendor.p({
          type: "text",
          placeholder: "请输入",
          modelValue: valiFormData.value.temperaturemin
        }),
        m: common_vendor.p({
          label: "最低气温",
          name: "temperaturemin"
        }),
        n: common_vendor.o(($event) => valiFormData.value.climate = $event),
        o: common_vendor.p({
          localdata: climate.value,
          modelValue: valiFormData.value.climate
        }),
        p: common_vendor.p({
          label: "气候",
          name: "climate"
        }),
        q: common_vendor.o(($event) => valiFormData.value.state = $event),
        r: common_vendor.p({
          localdata: state.value,
          modelValue: valiFormData.value.state
        }),
        s: common_vendor.p({
          label: "状态",
          name: "state"
        }),
        t: common_vendor.o(($event) => valiFormData.value.constructionProgress = $event),
        v: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          modelValue: valiFormData.value.constructionProgress
        }),
        w: common_vendor.p({
          title: "工程施工部位及施工进展情况",
          open: true
        }),
        x: common_vendor.o(($event) => valiFormData.value.dangerousTasks = $event),
        y: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          modelValue: valiFormData.value.dangerousTasks
        }),
        z: common_vendor.p({
          title: "当日主要危险性项目作业内容	",
          open: true
        }),
        A: common_vendor.o(($event) => valiFormData.value.safetyEducation = $event),
        B: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          modelValue: valiFormData.value.safetyEducation
        }),
        C: common_vendor.p({
          title: "施工项目安全教育与安全交底情况",
          open: true
        }),
        D: common_vendor.o(($event) => valiFormData.value.preWorkActivities = $event),
        E: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          modelValue: valiFormData.value.preWorkActivities
        }),
        F: common_vendor.p({
          title: "施工作业队伍班前施工安全活动情况",
          open: true
        }),
        G: common_vendor.o(($event) => valiFormData.value.safetyInspections = $event),
        H: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          modelValue: valiFormData.value.safetyInspections
        }),
        I: common_vendor.p({
          title: "现场施工安全巡视与检查情况",
          open: true
        }),
        J: common_vendor.o(($event) => valiFormData.value.seasonalMeasures = $event),
        K: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          modelValue: valiFormData.value.seasonalMeasures
        }),
        L: common_vendor.p({
          title: "季节施工防寒、防暑等措施实施情况",
          open: true
        }),
        M: common_vendor.o(($event) => valiFormData.value.inspectionNotices = $event),
        N: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          modelValue: valiFormData.value.inspectionNotices
        }),
        O: common_vendor.p({
          title: "监理通知或有关部门安全检查情况",
          open: true
        }),
        P: common_vendor.o(($event) => valiFormData.value.workStatus = $event),
        Q: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          modelValue: valiFormData.value.workStatus
        }),
        R: common_vendor.p({
          title: "停工、加班情况",
          open: true
        }),
        S: common_vendor.o(($event) => valiFormData.value.otherNotes = $event),
        T: common_vendor.p({
          type: "textarea",
          placeholder: "请输入",
          modelValue: valiFormData.value.otherNotes
        }),
        U: common_vendor.p({
          title: "其他应记录的安全与文明施工事项",
          open: true
        }),
        V: common_vendor.o(select),
        W: common_vendor.o(progress),
        X: common_vendor.o(success),
        Y: common_vendor.o(fail),
        Z: common_vendor.o(($event) => valiFormData.value.imageValue = $event),
        aa: common_vendor.p({
          fileMediatype: "image",
          mode: "grid",
          modelValue: valiFormData.value.imageValue
        }),
        ab: common_vendor.p({
          title: "现场照片"
        }),
        ac: common_vendor.sr("valiForm", "6d5ac2c6-0"),
        ad: common_vendor.p({
          rules: rules.value,
          modelValue: valiFormData.value
        }),
        ae: common_vendor.o(($event) => submit())
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-6d5ac2c6"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/securitylog/logadd.js.map

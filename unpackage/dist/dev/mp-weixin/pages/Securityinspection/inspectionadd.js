"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_file_picker2 = common_vendor.resolveComponent("uni-file-picker");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_data_select2 = common_vendor.resolveComponent("uni-data-select");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_data_checkbox2 = common_vendor.resolveComponent("uni-data-checkbox");
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_file_picker2 + _easycom_uni_forms_item2 + _easycom_uni_data_select2 + _easycom_uni_easyinput2 + _easycom_uni_data_checkbox2 + _easycom_uni_datetime_picker2 + _easycom_uni_forms2)();
}
const _easycom_uni_file_picker = () => "../../uni_modules/uni-file-picker/components/uni-file-picker/uni-file-picker.js";
const _easycom_uni_forms_item = () => "../../uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.js";
const _easycom_uni_data_select = () => "../../uni_modules/uni-data-select/components/uni-data-select/uni-data-select.js";
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_data_checkbox = () => "../../uni_modules/uni-data-checkbox/components/uni-data-checkbox/uni-data-checkbox.js";
const _easycom_uni_datetime_picker = () => "../../uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.js";
const _easycom_uni_forms = () => "../../uni_modules/uni-forms/components/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_file_picker + _easycom_uni_forms_item + _easycom_uni_data_select + _easycom_uni_easyinput + _easycom_uni_data_checkbox + _easycom_uni_datetime_picker + _easycom_uni_forms)();
}
const _sfc_main = {
  __name: "inspectionadd",
  setup(__props) {
    const baseFormData = common_vendor.ref({
      position: "",
      // 巡检部位
      Partbypart: "",
      // 分部分项
      Typeofviolation: "",
      // 违规类型
      Level: "",
      // 问题等级	
      Description: "",
      // 巡检描述
      Typeofinspection: 1,
      // 巡检类型
      Attachments: [],
      // 附件
      Duration: "",
      // 整改期限
      Responsibleperson: "",
      // 责任人
      Rectificationmeasures: ""
      // 整改措施
    });
    const rules = common_vendor.ref({
      position: [{
        required: true,
        message: "请选择巡检部位",
        trigger: "blur"
      }],
      Partbypart: [{
        required: true,
        message: "请选择分部分项",
        trigger: "blur"
      }],
      Typeofviolation: [{
        required: true,
        message: "请选择违规类型"
      }],
      Level: [{
        required: true,
        message: "请选择问题等级"
      }],
      Description: [{
        required: true,
        message: "请输入巡检描述"
      }],
      Picture: [{
        required: true,
        message: "请选择巡检照片"
      }],
      Attachments: [{
        required: true,
        message: "请选择附件"
      }]
    });
    const baseForm = common_vendor.ref(null);
    const locationOpti = common_vendor.ref(
      [{
        text: "隐患记录",
        value: 0
      }, {
        text: "常规巡检",
        value: 1
      }]
    );
    const inspectionLocationOptions = common_vendor.ref([{
      text: "隐患记录",
      value: 0
    }, {
      text: "常规巡检",
      value: 1
    }]);
    const subItemOptions = common_vendor.ref([{
      text: "隐患记录",
      value: 0
    }, {
      text: "常规巡检",
      value: 1
    }]);
    const violationTypeOptions = common_vendor.ref([{
      text: "隐患记录",
      value: 0
    }, {
      text: "常规巡检",
      value: 1
    }]);
    const issueLevelOptions = common_vendor.ref([{
      text: "隐患记录",
      value: 0
    }, {
      text: "常规巡检",
      value: 1
    }]);
    const inspectionTypeOptions = common_vendor.ref([{
      text: "隐患记录",
      value: 0
    }, {
      text: "常规巡检",
      value: 1
    }]);
    const maskClick = (e) => {
      common_vendor.index.__f__("log", "at pages/Securityinspection/inspectionadd.vue:161", "点击遮罩层：", e);
    };
    const selectWithLimit = (e) => {
      const files = e.tempFiles;
      for (let file of files) {
        if (file.size > 5 * 1024 * 1024) {
          common_vendor.index.showToast({
            title: "文件大小不能超过 5MB",
            icon: "none"
          });
          return;
        }
        if (!["image/jpeg", "image/png", "image/gif"].includes(file.type)) {
          common_vendor.index.showToast({
            title: "仅支持 JPEG、PNG、GIF 格式的图片",
            icon: "none"
          });
          return;
        }
      }
      common_vendor.index.__f__("log", "at pages/Securityinspection/inspectionadd.vue:181", "选择文件：", e);
    };
    const progress = (e) => {
      common_vendor.index.__f__("log", "at pages/Securityinspection/inspectionadd.vue:186", "上传进度：", e);
    };
    const success = (e) => {
      common_vendor.index.__f__("log", "at pages/Securityinspection/inspectionadd.vue:189", "上传成功：", e);
    };
    const fail = (e) => {
    };
    const submit = async () => {
      baseForm.value.validate().then((valid) => {
        if (valid) {
          common_vendor.index.__f__("log", "at pages/Securityinspection/inspectionadd.vue:196", "表单数据：", baseFormData.value);
        } else {
          common_vendor.index.__f__("log", "at pages/Securityinspection/inspectionadd.vue:201", "失败", baseFormData.value);
        }
      }).catch(() => {
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(selectWithLimit),
        b: common_vendor.o(progress),
        c: common_vendor.o(success),
        d: common_vendor.o(fail),
        e: common_vendor.o(($event) => baseFormData.value.Picture = $event),
        f: common_vendor.p({
          fileMediatype: "image",
          mode: "grid",
          ["max-size"]: 5 * 1024 * 1024,
          accept: ["image/jpeg", "image/png", "image/gif"],
          modelValue: baseFormData.value.Picture
        }),
        g: common_vendor.p({
          label: "巡检照片",
          required: true,
          ["label-width"]: "100"
        }),
        h: common_vendor.o(($event) => baseFormData.value.position = $event),
        i: common_vendor.p({
          localdata: inspectionLocationOptions.value,
          placeholder: "请选择巡检部位",
          modelValue: baseFormData.value.position
        }),
        j: common_vendor.p({
          label: "巡检部位",
          required: true,
          ["label-width"]: "100"
        }),
        k: common_vendor.o(($event) => baseFormData.value.Partbypart = $event),
        l: common_vendor.p({
          localdata: subItemOptions.value,
          placeholder: "请选择巡检部位",
          modelValue: baseFormData.value.Partbypart
        }),
        m: common_vendor.p({
          label: "分部分项",
          required: true,
          ["label-width"]: "100"
        }),
        n: common_vendor.o(($event) => baseFormData.value.Typeofviolation = $event),
        o: common_vendor.p({
          localdata: violationTypeOptions.value,
          placeholder: "请选择巡检部位",
          modelValue: baseFormData.value.Typeofviolation
        }),
        p: common_vendor.p({
          label: "违规类型",
          required: true,
          ["label-width"]: "100"
        }),
        q: common_vendor.o(($event) => baseFormData.value.Level = $event),
        r: common_vendor.p({
          localdata: issueLevelOptions.value,
          placeholder: "请选择巡检部位",
          modelValue: baseFormData.value.Level
        }),
        s: common_vendor.p({
          label: "问题等级",
          required: true,
          ["label-width"]: "100"
        }),
        t: common_vendor.o(($event) => baseFormData.value.Description = $event),
        v: common_vendor.p({
          type: "textarea",
          placeholder: "请输入自我介绍",
          modelValue: baseFormData.value.Description
        }),
        w: common_vendor.p({
          label: "巡检描述",
          required: true,
          ["label-width"]: "100"
        }),
        x: common_vendor.o(($event) => baseFormData.value.Typeofinspection = $event),
        y: common_vendor.p({
          localdata: locationOpti.value,
          modelValue: baseFormData.value.Typeofinspection
        }),
        z: common_vendor.p({
          label: "巡检类型",
          required: true,
          ["label-width"]: "100"
        }),
        A: baseFormData.value.Typeofinspection == 0
      }, baseFormData.value.Typeofinspection == 0 ? {
        B: common_vendor.o(($event) => baseFormData.value.Responsibleperson = $event),
        C: common_vendor.p({
          localdata: inspectionTypeOptions.value,
          placeholder: "请选择巡检部位",
          modelValue: baseFormData.value.Responsibleperson
        }),
        D: common_vendor.p({
          label: "责任人",
          ["label-width"]: "100"
        })
      } : {}, {
        E: baseFormData.value.Typeofinspection == 0
      }, baseFormData.value.Typeofinspection == 0 ? {
        F: common_vendor.o(maskClick),
        G: common_vendor.o(($event) => baseFormData.value.Duration = $event),
        H: common_vendor.p({
          type: "date",
          ["clear-icon"]: false,
          modelValue: baseFormData.value.Duration
        }),
        I: common_vendor.p({
          label: "整改期限",
          ["label-width"]: "100"
        })
      } : {}, {
        J: baseFormData.value.Typeofinspection == 0
      }, baseFormData.value.Typeofinspection == 0 ? {
        K: common_vendor.o(($event) => baseFormData.value.Rectificationmeasures = $event),
        L: common_vendor.p({
          type: "textarea",
          placeholder: "请输入自我介绍",
          modelValue: baseFormData.value.Rectificationmeasures
        }),
        M: common_vendor.p({
          label: "整改措施",
          ["label-width"]: "100"
        })
      } : {}, {
        N: common_vendor.o(selectWithLimit),
        O: common_vendor.o(progress),
        P: common_vendor.o(success),
        Q: common_vendor.o(fail),
        R: common_vendor.o(($event) => baseFormData.value.Attachments = $event),
        S: common_vendor.p({
          fileMediatype: "image",
          mode: "grid",
          ["max-size"]: 5 * 1024 * 1024,
          accept: ["image/jpeg", "image/png", "image/gif"],
          modelValue: baseFormData.value.Attachments
        }),
        T: common_vendor.p({
          label: " 附件 ",
          ["label-width"]: "100"
        }),
        U: common_vendor.sr(baseForm, "fc3a7326-0", {
          "k": "baseForm"
        }),
        V: common_vendor.p({
          modelValue: baseFormData.value,
          rules: rules.value
        }),
        W: common_vendor.o(($event) => submit())
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-fc3a7326"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/Securityinspection/inspectionadd.js.map

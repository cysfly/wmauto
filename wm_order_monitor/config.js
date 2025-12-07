// config.js
// 全局配置

const CFG = {
    // 三个平台包名 —— 这里请按你手机实际情况改
    PKG: {
        meituan: "com.sankuai.meituan.meituanwaimaibusiness", // 美团商家（按实际包名改）
        taobao:  "com.taobao.mall",                           // 淘宝闪送/商家（示例）
        jd:      "com.jd.mrd.jingming"                        // 京东秒送/京麦（示例）
    },

    // 平台中文名
    PLATFORM_NAME: {
        meituan: "美团商家",
        taobao:  "淘宝闪送",
        jd:      "京东秒送"
    },

    // 企业微信机器人 webhook（替换成你自己的）
    wechatWebhook: "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=在这里填你的key",

    // OCR 分行用的“行高阈值”，值越小分行越细
    LINE_THRESHOLD: device.height / 60
};

module.exports = CFG;

// main_once.js
"auto";

let CFG = require("./config.js");
let cap = require("./core_capture.js");
let we = require("./core_wechat.js");
let mt = require("./platform_meituan.js");
let tb = require("./platform_taobao.js");
let jd = require("./platform_jd.js");

// 防止同名脚本重复运行
let currentEngine = engines.myEngine();
let runningEngines = engines.all();
let currentSource = String(currentEngine.getSource());
if (runningEngines.length > 1) {
    runningEngines.forEach(function (e) {
        if (e.id !== currentEngine.id && String(e.getSource()) === currentSource) {
            e.forceStop();
        }
    });
}

function runOnce() {
    console.show();

    if (!cap.initCapture()) {
        return;
    }

    let results = [];

    // ✅ 想先调好某一个平台，可以临时只保留一个
    results.push(mt.getOrderCount());
    results.push(tb.getOrderCount());
    results.push(jd.getOrderCount());

    let now = new Date();
    let dateStr = now.getFullYear() + "-" + (now.getMonth() + 1) + "-" + now.getDate();

    let msg = "【每日外卖有效订单统计】\n日期：" + dateStr + "\n\n";
    results.forEach(function (r) {
        let name = r.platform || "未知平台";
        let num = (r.num != null ? r.num : "识别失败");
        msg += name + "： " + num + "\n";
    });

    log("===== 汇总结果 =====");
    log(msg);
    toastLog(msg);

    // 发企业微信
    we.sendText(msg);
}

// 直接执行一轮
runOnce();

// 顺便导出一下，方便其它脚本 require
module.exports = {
    runOnce: runOnce
};

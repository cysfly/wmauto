// platform_taobao.js
// 淘宝闪送：打开APP → 进入订单/数据页 → 截图 + OCR

let CFG = require("./config.js");
let cap = require("./core_capture.js");
let ocr = require("./core_ocr.js");

function gotoTaobaoOrderPage() {
    toastLog("进入淘宝闪送订单/数据页…");

    // ⚠️ 以下是模板，你需要根据自己 APP 页面文字调整：
    // 例如：底部 tab 有 “订单 / 工作台 / 生意参谋 / 数据” 等

    // 1. 先点击“订单 / 订单管理 / 工作台”
    let t1 = textMatches(/订单管理|订单|工作台|首页/).findOne(8000);
    if (t1) {
        t1.click();
        sleep(3000);
    }

    // 2. 再点击“数据 / 生意参谋 / 统计”
    let t2 = textMatches(/数据|生意参谋|统计/).findOne(8000);
    if (t2) {
        t2.click();
        sleep(5000);
    }

    // 若界面比较奇葩，可改用坐标点击：
    // press(XXX, YYY, 80); sleep(3000);
}

function getOrderCount() {
    let pkg = CFG.PKG.taobao;
    let name = CFG.PLATFORM_NAME.taobao || "淘宝闪送";

    toastLog("====== 开始处理：" + name + " ======");
    if (!pkg) {
        toastLog("未配置 " + name + " 包名，跳过");
        return { platform: name, num: null };
    }

    app.launchPackage(pkg);
    sleep(6000);

    gotoTaobaoOrderPage();
    sleep(3000);

    let img = cap.captureScreenImage();
    if (!img) {
        return { platform: name, num: null };
    }

    let info = ocr.extractEffectiveOrder(img);
    img.recycle();

    toastLog("【" + name + "】有效订单数 = " + (info.num != null ? info.num : "未识别"));
    return { platform: name, num: info.num };
}

module.exports = {
    getOrderCount: getOrderCount
};

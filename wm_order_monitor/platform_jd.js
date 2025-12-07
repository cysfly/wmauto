// platform_jd.js
// 京东秒送：使用你现有的人体点击坐标进入订单/数据页 → 截图 + OCR

let CFG = require("./config.js");
let cap = require("./core_capture.js");
let ocr = require("./core_ocr.js");

// 随机整数
function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 模拟真人点击
function humanClick(x, y) {
    let fx = x + rand(-10, 10);
    let fy = y + rand(-10, 10);
    let pressTime = rand(60, 150);
    press(fx, fy, pressTime);
    sleep(rand(80, 150));
    toastLog("已模拟真人点击：" + fx + ", " + fy);
}

function gotoJdOrderPage() {
    toastLog("进入京东秒送订单/数据页…");

    // ✅ 直接使用你原来脚本里的两次点击：
    // 第一次点击
    humanClick(549, 2358);
    sleep(3000);

    // 第二次点击
    toastLog("进入第二次点击");
    humanClick(920, 1000);
    sleep(4000);

    // 如果你以后要多点几次，可以在这里加 humanClick(...)
}

function getOrderCount() {
    let pkg = CFG.PKG.jd;
    let name = CFG.PLATFORM_NAME.jd || "京东秒送";

    toastLog("====== 开始处理：" + name + " ======");
    if (!pkg) {
        toastLog("未配置 " + name + " 包名，跳过");
        return { platform: name, num: null };
    }

    app.launchPackage(pkg);
    sleep(6000);

    gotoJdOrderPage();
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

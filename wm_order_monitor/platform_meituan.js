// platform_meituan.js
// 美团商家：打开APP → 进入经营数据页 → 截图 + OCR

let CFG = require("./config.js");
let cap = require("./core_capture.js");
let ocr = require("./core_ocr.js");

function gotoMeituanOrderPage() {
    toastLog("进入美团商家经营数据页…");

    // 这里是“示例逻辑”，需要根据你自己界面微调：
    // 1. 底部 tab 找“商家中心 / 工作台”
    let t1 = textMatches(/商家中心|工作台|首页/).findOne(8000);
    if (t1) {
        t1.click();
        sleep(3000);
    }

    // 2. 找“数据中心 / 经营数据”
    let t2 = textMatches(/数据中心|经营数据|经营分析|数据/).findOne(8000);
    if (t2) {
        t2.click();
        sleep(5000);
    }

    // 如果上面都点不到，你可以直接用坐标：
    // press(XXX, YYY, 80); sleep(3000);
}

function getOrderCount() {
    let pkg = CFG.PKG.meituan;
    let name = CFG.PLATFORM_NAME.meituan || "美团商家";

    toastLog("====== 开始处理：" + name + " ======");
    if (!pkg) {
        toastLog("未配置 " + name + " 包名，跳过");
        return { platform: name, num: null };
    }

    app.launchPackage(pkg);
    sleep(6000);

    gotoMeituanOrderPage();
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

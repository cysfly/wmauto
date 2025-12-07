// main_cron.js
"auto";

// 每天目标时间（24小时制）
let TARGET_HOUR = 23;
let TARGET_MINUTE = 50;

// main_once.js 的相对路径（在同一文件夹下）
let MAIN_ONCE_PATH = files.path("./main_once.js");

console.show();
toastLog("定时任务已启动：每天 " + TARGET_HOUR + ":" + TARGET_MINUTE + " 运行 main_once.js");

while (true) {
    let now = new Date();
    let h = now.getHours();
    let m = now.getMinutes();

    if (h === TARGET_HOUR && m === TARGET_MINUTE) {
        toastLog("到点了，开始执行 main_once.js…");
        try {
            engines.execScriptFile(MAIN_ONCE_PATH);
        } catch (e) {
            toastLog("执行 main_once 出错：" + e);
        }
        // 避免这一分钟内重复触发
        sleep(61 * 1000);
    } else {
        // 每 30 秒检查一次时间
        sleep(30 * 1000);
    }
}

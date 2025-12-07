// core_capture.js
// 截图相关封装

let CFG = require("./config.js");

function initCapture() {
    toastLog("请求截图权限…");
    if (!requestScreenCapture()) {
        toastLog("请求截图权限失败");
        return false;
    }
    return true;
}

// 截整个屏幕，返回 Image 对象（记得用完要 img.recycle()）
function captureScreenImage() {
    let img = captureScreen();
    if (!img) {
        toastLog("截图失败");
        return null;
    }
    return img;
}

// 截某个区域（如果你以后要用到裁剪再用）
function captureRegion(rect) {
    let img = captureScreen();
    if (!img) {
        toastLog("截图失败");
        return null;
    }
    let clip = images.clip(img, rect.x, rect.y, rect.w, rect.h);
    img.recycle();
    return clip;
}

module.exports = {
    initCapture: initCapture,
    captureScreenImage: captureScreenImage,
    captureRegion: captureRegion
};

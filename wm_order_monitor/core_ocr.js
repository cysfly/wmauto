// core_ocr.js
// 使用 paddle.ocr，提取「有效订单 数字」

let CFG = require("./config.js");

/**
 * 把 paddle.ocr 的结果按行排好
 * 规则：先按 y 再按 x，y 差小于行阈值视为同一行
 */
function formatOcrLines(result) {
    let boxes = [];
    for (let i = 0; i < result.length; i++) {
        let r = result[i];
        let b = r.bounds; // android.graphics.Rect
        if (!b) continue;
        let cx = (b.left + b.right) / 2;
        let cy = (b.top + b.bottom) / 2;
        let words = (r.words || "").trim();
        if (!words) continue;
        boxes.push({
            words: words,
            x: cx,
            y: cy
        });
    }

    if (!boxes.length) return [];

    boxes.sort(function (a, b) {
        if (a.y === b.y) return a.x - b.x;
        return a.y - b.y;
    });

    let lines = [];
    let currentLine = [];
    let currentY = null;
    let th = CFG.LINE_THRESHOLD;

    boxes.forEach(function (box) {
        if (currentY == null) {
            currentY = box.y;
            currentLine.push(box);
            return;
        }
        if (Math.abs(box.y - currentY) <= th) {
            currentLine.push(box);
            currentY = (currentY * (currentLine.length - 1) + box.y) / currentLine.length;
        } else {
            lines.push(currentLine);
            currentLine = [box];
            currentY = box.y;
        }
    });
    if (currentLine.length) {
        lines.push(currentLine);
    }

    // 每行拼成一串文字
    return lines.map(function (line) {
        return line.map(function (b) { return b.words; }).join(" ");
    });
}

/**
 * 对一张截图 Image：
 * - 调用 paddle.ocr
 * - 按行打印
 * - 尝试匹配「有效订单 数字」
 * - 若没有“有效订单”，退化为取全局最大数字
 */
function extractEffectiveOrder(img) {
    toastLog("开始 OCR 识别…");
    let t0 = new Date().getTime();
    let result = paddle.ocr(img);
    let used = new Date().getTime() - t0;
    toastLog("OCR 完成，用时 " + used + " ms");

    if (!result || !result.length) {
        toastLog("没有识别到内容");
        return { lines: [], num: null };
    }

    let lines = formatOcrLines(result);

    log("===== 按行排版后的文字 =====");
    for (let i = 0; i < lines.length; i++) {
        log((i + 1) + " | " + lines[i]);
    }

    let allText = lines.join("\n");

    // 1️⃣ 优先匹配「有效订单 + 数字」
    let reg = /有效订单[\s:：]*([0-9]+)/;
    let m = reg.exec(allText);
    let num = null;

    if (m) {
        num = parseInt(m[1]);
        log("✅ 按『有效订单 + 数字』匹配到：" + num);
    } else {
        // 2️⃣ 没有“有效订单”字样，则取全局最大数字
        let allNums = allText.match(/\d+/g);
        if (allNums && allNums.length) {
            let maxNum = 0;
            allNums.forEach(function (n) {
                let v = parseInt(n);
                if (v > maxNum) maxNum = v;
            });
            num = maxNum;
            log("⚠️ 没看到『有效订单』，退化为取最大数字：" + num);
        } else {
            log("❌ 没有任何数字");
        }
    }

    return { lines: lines, num: num };
}

module.exports = {
    formatOcrLines: formatOcrLines,
    extractEffectiveOrder: extractEffectiveOrder
};

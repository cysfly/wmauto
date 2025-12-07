// core_wechat.js
// 企业微信机器人推送

let CFG = require("./config.js");

function sendText(content) {
    if (!CFG.wechatWebhook || CFG.wechatWebhook.indexOf("key=") === -1) {
        toastLog("未配置企业微信 webhook，跳过发送");
        log(content);
        return;
    }

    let url = CFG.wechatWebhook;
    let payload = {
        msgtype: "text",
        text: {
            content: content
        }
    };

    try {
        let res = http.postJson(url, payload);
        if (res && res.statusCode === 200) {
            toastLog("企业微信发送成功");
        } else {
            toastLog("企业微信发送失败: " + (res ? res.statusCode : "无响应"));
        }
    } catch (e) {
        toastLog("企业微信发送异常: " + e);
    }
}

module.exports = {
    sendText: sendText
};

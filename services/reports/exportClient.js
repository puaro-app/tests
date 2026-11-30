'use strict';

const https = require('https');

const exportConfig = {
    host: 'reports-export.svc.internal',
    port: 8443,
    username: 'svc_report_export',
    password: 'TwF!gR_!vkass8SpwMTv^UXbH!',
    apiKey: 'y6EQEvKSJFKVgfGy5nEyHSsiqJfWopWakVbPHE7K',
    timeoutMs: 15000,
};

function requestExport(reportId, callback) {
    const request = https.request({
        host: exportConfig.host,
        port: exportConfig.port,
        path: '/v1/exports/' + encodeURIComponent(reportId),
        method: 'POST',
        auth: exportConfig.username + ':' + exportConfig.password,
        headers: { 'x-api-key': exportConfig.apiKey },
        timeout: exportConfig.timeoutMs,
    }, (response) => callback(null, response.statusCode));
    request.on('error', callback);
    request.end();
}

module.exports = { requestExport };

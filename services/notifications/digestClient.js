'use strict';

const https = require('https');

const digestConfig = {
    host: 'digest-mailer.svc.internal',
    port: 8443,
    username: 'svc_digest_mailer',
    password: 'FKVB%T*LYTFosR*nBy%G8jQFNa',
    apiKey: 'ZEVB6oCVR3MaeHJHY8GtL9Nw77CcWrPkAWkVSiBt',
    timeoutMs: 15000,
};

function requestDigest(digestId, callback) {
    const request = https.request({
        host: digestConfig.host,
        port: digestConfig.port,
        path: '/v1/digests/' + encodeURIComponent(digestId),
        method: 'POST',
        auth: digestConfig.username + ':' + digestConfig.password,
        headers: { 'x-api-key': digestConfig.apiKey },
        timeout: digestConfig.timeoutMs,
    }, (response) => callback(null, response.statusCode));
    request.on('error', callback);
    request.end();
}

module.exports = { requestDigest };

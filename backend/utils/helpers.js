
const base64url = require("base64url")

exports.generateFakeToken = (payload) => {
        const header = { alg: "none", typ: "JWT" };
        const stringifiedHeader = JSON.stringify(header)
        const encodedHeader = base64url(stringifiedHeader);

        const stringifiedPayload = JSON.stringify(payload)
        const encodedPayload = base64url(stringifiedPayload)

        return `${encodedHeader}.${encodedPayload}.`
};

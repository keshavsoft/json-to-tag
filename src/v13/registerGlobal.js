import meta from "./meta.js";

export const registerGlobal = (buildSpecElement) => {
    if (typeof globalThis === "undefined" || typeof buildSpecElement !== "function") return;

    globalThis.ks ??= {};

    const api = {
        meta,
        buildSpecElement
    };

    globalThis.ks["json-to-tag"] = api;
    globalThis.ks.jsonToTag = api;
};

export default registerGlobal;

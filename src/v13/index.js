import registerGlobal from "./registerGlobal.js";
import { traverse } from "json-traversal";
import { buildElement } from "./element/buildElement.js";

/**
 * Compiles a JSON UI specification into DOM nodes using `json-traversal`.
 */
const buildSpecElement = (inArgs = {}) => {
    const localSpec = inArgs?.spec ?? inArgs?.inSpec ?? inArgs;
    return traverse({ inSpec: localSpec, inFunc: buildElement });
};

registerGlobal(buildSpecElement);

export { buildSpecElement };
export default buildSpecElement;

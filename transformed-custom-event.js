let __filename = "C:\\Users\\erleixu\\Desktop\\workspace\\Bebop\\vite-plugin-rsc-cjs-interop\\vite-plugin-rsc-repro\\node_modules\\@repo\\custom-event\\index.js"; let __dirname = "C:\\Users\\erleixu\\Desktop\\workspace\\Bebop\\vite-plugin-rsc-cjs-interop\\vite-plugin-rsc-repro\\node_modules\\@repo\\custom-event";
let exports = {}; const module = { exports };
function __cjs_interop__(m) { return m.__cjs_module_runner_transform ? m.default : m; }
const EventEmitter = (__cjs_interop__(await import('events')));

class CustomEvent extends EventEmitter {
    constructor(type, eventInitDict = {}) {
        super();
        this.type = type;
    }
}

module.exports = { CustomEvent };

;__vite_ssr_exportAll__(module.exports);
export default module.exports;
export const __cjs_module_runner_transform = true;

/// <reference types="vite/client" />

// Vite asset imports (?url suffix)
declare module "*.css?url" {
    const url: string;
    export default url;
}

declare module "*.ico?url" {
    const url: string;
    export default url;
}

declare module "*.svg?url" {
    const url: string;
    export default url;
}

declare module "*.png?url" {
    const url: string;
    export default url;
}

// Absolute path assets (used by Vite public dir)
declare module "/favicons/favicon.ico?url" {
    const url: string;
    export default url;
}

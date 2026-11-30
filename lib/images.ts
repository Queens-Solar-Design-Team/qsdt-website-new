// Images stored in this site (public/images/..., written as "/images/...") can go through
// next/image, which serves each one resized to the size it's shown at, as WebP/AVIF.
// Links pasted into the admin editor can point at any website; next/image would need
// every such site whitelisted in next.config.js, so those stay a plain <img>.
export const isLocalImage = (src: string) => src.startsWith('/') && !src.startsWith('//')

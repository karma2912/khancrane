// Responsive image from the generated manifest (src/assets/images/index.js).
// width/height keep the aspect ratio reserved before the file loads (no CLS).
// `priority` is for the one above-the-fold image per page; everything else
// lazy-loads (lazy images inside a display:none block are never fetched).
const Img = ({ image, sizes = "100vw", alt, priority = false, ...rest }) => (
  <img
    src={image.src}
    srcSet={image.srcSet}
    sizes={sizes}
    width={image.width}
    height={image.height}
    alt={alt}
    loading={priority ? "eager" : "lazy"}
    decoding="async"
    {...(priority ? { fetchpriority: "high" } : {})}
    {...rest}
  />
);

export default Img;

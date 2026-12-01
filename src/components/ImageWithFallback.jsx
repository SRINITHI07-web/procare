import { useState } from "react";

export default function ImageWithFallback({
  src,
  fallback,
  alt,
  className,
  ...props
}) {
  const [imageSource, setImageSource] = useState(src);

  return (
    <img
      className={className}
      src={imageSource}
      alt={alt}
      onError={() => {
        if (imageSource !== fallback) setImageSource(fallback);
      }}
      {...props}
    />
  );
}

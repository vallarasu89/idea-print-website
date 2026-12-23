import React from "react";

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  fill,
  priority,
  className = "",
  ...rest
}: OptimizedImageProps) {
  const fillClasses = fill ? "absolute inset-0 w-full h-full" : "";
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`${fillClasses} ${className}`.trim()}
      {...rest}
    />
  );
}

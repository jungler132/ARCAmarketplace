import { useEffect, useState } from "react";

type Props = {
  src?: string | null;
  alt: string;
  fallbackLabel?: string;
  className?: string;
};

export function ProductImage({
  src,
  alt,
  fallbackLabel = "ARCA",
  className,
}: Props) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const showImg = Boolean(src) && !failed;

  if (!showImg) {
    return <div className="product-card__placeholder">{fallbackLabel}</div>;
  }

  return (
    <img
      className={className}
      src={src!}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

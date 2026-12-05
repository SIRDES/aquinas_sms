"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./LoaderWithImage.module.css";

export interface LoaderWithImageProps {
  /**
   * Optional controlled visibility. When omitted, the loader stays visible
   * until the window "load" event fires (or immediately if already loaded).
   */
  open?: boolean;
  /** Image source displayed inside the loader. Defaults to "/images/aquinasLogo.png". */
  src?: string;
  /** Accessible alt text for the loader image. Defaults to "Loading...". */
  alt?: string;
  /** Width and height of the loader image in pixels. Defaults to 72. */
  size?: number;
  /** Optional DOM id for the overlay element. Defaults to "page-loader". */
  id?: string;
  /** Optional additional CSS class for the overlay container. */
  className?: string;
}

/**
 * Full-screen white loading overlay with a pulsing, rotating logo image.
 * Supports both automatic hide-on-window-load behavior and controlled `open` state.
 */
export function LoaderWithImage({
  open,
  src = "/images/aquinasLogo.png",
  alt = "Loading...",
  size = 72,
  id = "page-loader",
  className,
}: LoaderWithImageProps) {
  // const isControlled = typeof open === "boolean";
  const [windowLoaded, setWindowLoaded] = useState(false);

  // useEffect(() => {
  //   if (isControlled) return;

  //   if (document.readyState === "complete") {
  //     setWindowLoaded(true);
  //     return;
  //   }

  //   const handleLoad = () => setWindowLoaded(true);
  //   window.addEventListener("load", handleLoad);
  //   return () => window.removeEventListener("load", handleLoad);
  // }, [isControlled]);

  // const isHidden = isControlled ? !open : windowLoaded;

  const overlayClassName = [
    styles.loaderOverlay,
    open ? styles.loaderOverlayHidden : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      id={id}
      role="status"
      aria-live="polite"
      aria-busy={!open}
      aria-hidden={open}
      className={overlayClassName}
    >
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        priority
        unoptimized
        className={styles.loaderImage}
        style={{ width: size, height: size }}
      />
    </div>
  );
}

export default LoaderWithImage;

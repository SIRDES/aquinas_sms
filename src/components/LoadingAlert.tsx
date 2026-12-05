// "use client";

import React from "react";
import Image from "next/image";
import styles from "./LoaderWithImage.module.css";
import Backdrop from "@mui/material/Backdrop";
export interface LoaderWithImageProps {
  open: boolean;
}

/**
 * Full-screen white loading overlay with a pulsing, rotating logo image.
 * Supports both automatic hide-on-window-load behavior and controlled `open` state.
 */
export function LoaderWithImage({
  open,
}: LoaderWithImageProps) {

  return (
    <Backdrop
      sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 5 }}
      open={open}
    >
      <Image
        src={"/images/aquinasLogo.png"}
        alt={"Loading..."}
        width={150}
        height={150}
        // priority
        // unoptimized
        className={styles.loaderImage}
      // style={{ width: size, height: size }}
      />
    </Backdrop>
  );
}

export default LoaderWithImage;

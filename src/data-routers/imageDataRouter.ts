import type { WPDataRouter } from "cloakwp/blocks";
import { wpBlockFunctionalStyles } from "cloakwp/blocks/functional-styles";
import { ContentSourceRegistry } from "cloakwp/cms";
import { splitClassNamesStartingWith } from "@cloakui/utils";
import { cx } from "@cloakui/styles";
import { type TImageProps } from "@cloakui/types";

/** Editor resize (`width`/`height`) wins; otherwise the attachment's intrinsic size. */
const positiveDimension = (value: unknown): number | undefined => {
  const parsed =
    typeof value === "number" ? value : parseInt(String(value ?? ""), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
};

export const imageDataRouter: WPDataRouter<TImageProps> = (
  block,
): TImageProps => {
  const { classes, styles } = wpBlockFunctionalStyles(block);

  const {
    url,
    alt,
    caption,
    href,
    width,
    height,
    intrinsicWidth,
    intrinsicHeight,
    align,
    aspectRatio,
    scale,
    className: wpClassName,
    style = {},
  } = block?.attrs ?? {};

  const { layout: { flexSize } = {} } = style;

  const aspectRatioClass = {
    "1": "aspect-square",
    "4/3": "aspect-standard",
    "3/4": "aspect-portrait",
    "3/2": "aspect-classic",
    "2/3": "aspect-classic-portrait",
    "16/9": "aspect-video",
    "9/16": "aspect-tall",
    "8/7": "aspect-wide-square",
    none: "aspect-none",
  }[aspectRatio];

  const maxWidthViaClass = classes.includes("max-w-");
  const fullHeightViaClass = classes.includes("h-full");

  const [remainingClasses, marginClasses] = splitClassNamesStartingWith(
    classes,
    ["mb-", "md:mb-", "lg:mb-", "mt-", "md:mt-", "lg:mt-"],
  );

  return {
    src:
      typeof url === "string" &&
      url.startsWith("/") &&
      !url.startsWith("//") &&
      ContentSourceRegistry.has("wp")
        ? ContentSourceRegistry.get("wp").getActiveUrl().replace(/\/+$/, "") + url
        : url,
    href,
    width: positiveDimension(width) ?? positiveDimension(intrinsicWidth) ?? 800,
    height:
      positiveDimension(height) ?? positiveDimension(intrinsicHeight) ?? 400,
    alt,
    caption,
    className: cx(
      "aspect-auto",
      width && height && "w-auto",
      align == "full" && !block.context.parent
        ? "rounded-none border-0 shadow-none"
        : "rounded-lg",
      scale == "contain" ? "object-contain" : "object-cover",
      wpClassName?.split(" ").includes("is-style-rounded") && "rounded-full",
      wpClassName?.split(" ").includes("is-style-rounded-none") &&
        "rounded-none",
      aspectRatioClass,
      remainingClasses,
    ),
    cntrClassName: [
      align == "center" ? "mx-auto" : align == "right" ? "ml-auto" : "",
      marginClasses,
    ],
    cntrStyle: {
      ...styles,
      width:
        flexSize ||
        (width
          ? typeof width === "string" && width.endsWith("px")
            ? width
            : `${width}px`
          : maxWidthViaClass
            ? "fit-content"
            : "100%"),
      height: fullHeightViaClass ? "100%" : "auto",
      maxWidth: !maxWidthViaClass ? "100%" : undefined,
    },
    style: {
      ...(styles?.borderRadius ? { borderRadius: styles?.borderRadius } : {}),
      height: fullHeightViaClass ? "100%" : (height ?? "auto"), // TODO: test changing "auto" to "fit-content"
    },
  };
};

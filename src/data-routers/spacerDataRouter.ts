import type { WPDataRouter } from "cloakwp/blocks";
import { wpBlockFunctionalStyles } from "cloakwp/blocks/functional-styles";
import { type ComponentStyleProps } from "@cloakui/types";

export const spacerDataRouter: WPDataRouter<ComponentStyleProps> = (
  block,
): ComponentStyleProps => {
  const { classes, styles } = wpBlockFunctionalStyles(block);
  const { height, width } = block.attrs ?? {};

  return {
    className: classes,
    style: {
      ...styles,
      ...(!(block as any).__cloakBlockStyles && height && { height }),
      ...(!(block as any).__cloakBlockStyles && width && { width }),
    },
  };
};

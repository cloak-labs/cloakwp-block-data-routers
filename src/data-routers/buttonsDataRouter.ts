import type { WPDataRouter } from "cloakwp/blocks";
import { wpBlockFunctionalStyles } from "cloakwp/blocks/functional-styles";
import { type GenericParentComponentWithCx } from "@cloakui/types";

export const buttonsDataRouter: WPDataRouter<GenericParentComponentWithCx> = (
  block,
): Omit<GenericParentComponentWithCx, "children"> => {
  const { classes, styles } = wpBlockFunctionalStyles(block);

  return {
    className: classes,
    style: styles,
  };
};

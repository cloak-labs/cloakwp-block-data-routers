import type { WPDataRouter } from "cloakwp/blocks";
import { wpBlockFunctionalStyles } from "cloakwp/blocks/functional-styles";
import { type TSeparatorProps } from "@cloakui/types";

export const separatorDataRouter: WPDataRouter<TSeparatorProps> = (
  block,
): TSeparatorProps => {
  const { classes, styles } = wpBlockFunctionalStyles(block);
  return {
    className: [classes, block.attrs?.backgroundColor],
    style: styles,
  };
};

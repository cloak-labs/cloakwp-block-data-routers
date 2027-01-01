import { wpBlockFunctionalStyles } from "cloakwp/blocks/functional-styles";
import { cx } from "@cloakui/styles";
export const groupDataRouter = (block) => {
    const { classes, styles } = wpBlockFunctionalStyles(block);
    const { attrs: { tagName } = {} } = block;
    return {
        as: tagName,
        className: cx("bg-root", classes),
        style: styles,
    };
};

import { wpBlockFunctionalStyles } from "cloakwp/blocks/functional-styles";
export const buttonsDataRouter = (block) => {
    const { classes, styles } = wpBlockFunctionalStyles(block);
    return {
        className: classes,
        style: styles,
    };
};

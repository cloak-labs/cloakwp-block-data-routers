import { wpBlockFunctionalStyles } from "cloakwp/blocks/functional-styles";
export const listItemDataRouter = (block) => {
    const { classes, styles } = wpBlockFunctionalStyles(block);
    const { attrs: { values, content, className } = {} } = block;
    return {
        content,
        className: [classes, className],
        style: styles,
        // Nested lists (and WP < 6.1 attrs.values) — innerBlocks overwrite
        // children via nestedBlocks when present.
        children: values || null,
    };
};

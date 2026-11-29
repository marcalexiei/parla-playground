import type { FunctionalComponent, VNodeChild } from 'vue';

/** Renders rich text: a template has no way to show a vnode. */
export const Rich: FunctionalComponent<{ value: VNodeChild }> = ({ value }) => value;
Rich.props = ['value'];

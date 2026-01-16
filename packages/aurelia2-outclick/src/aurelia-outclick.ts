import { bindable, customAttribute, ICustomAttributeViewModel, INode } from '@aurelia/runtime-html';
import { inject } from '@aurelia/kernel';

@customAttribute({ name: 'outclick', defaultProperty: 'fn' })
@inject(INode)
export class Outclick implements ICustomAttributeViewModel {
    @bindable readonly fn = (event?) => ``;

    constructor(readonly element: HTMLElement) {

    }

    attached() {
        const doc = this.element?.ownerDocument ?? (globalThis as { document?: Document }).document;
        if (!doc?.addEventListener) {
            return;
        }
        doc.addEventListener('click', this.handleClick);
    }

    detached() {
        const doc = this.element?.ownerDocument ?? (globalThis as { document?: Document }).document;
        if (!doc?.removeEventListener) {
            return;
        }
        doc.removeEventListener('click', this.handleClick);
    }

    handleClick = event => {
        // Click is outside of element
        if (!this.element.contains(event.target)) {
            this.fn(event);
        }
    }
}

import {
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  Renderer2,
} from '@angular/core';
import { Label } from '../../../../models';
import { LABEL_COLORS } from './label-colors';

const BLACK = '#000';
const WHITE = '#fff';

@Directive({
  selector: '[kbLabelColoring]',
})
export class LabelColoringDirective {
  private _elRef = inject(ElementRef);
  private _renderer = inject(Renderer2);

  label = input.required<Label>({ alias: 'kbLabelColoring' });

  constructor() {
    effect(() => {
      const el = this._elRef.nativeElement;
      const color = LABEL_COLORS.get(this.label().color);
      const text = color?.light ? BLACK : WHITE;

      this._renderer.setStyle(el, 'background-color', color?.hex);
      this._renderer.setStyle(el, 'color', text);
      this._renderer.setStyle(el, 'user-select', 'none');
    });
  }
}

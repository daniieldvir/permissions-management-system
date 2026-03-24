import { NgClass } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { LucideAngularModule, LucideIconData } from 'lucide-angular';

type Variant = 'primary' | 'secondary';

@Component({
  selector: 'app-button',
  imports: [LucideAngularModule, NgClass],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  public label = input<string>();
  public icon = input<{ name: LucideIconData; size?: number }>();
  public iconSize = computed(() => this.icon()?.size ?? 18);
  public active = input<boolean>(false);
  public variant = input<Variant>('primary');
  public tooltip = input<{ text: string; position: 'above' | 'below' | 'left' | 'right' }>();
  readonly onClick = output<void>();

  public buttonClasses = computed(() => ({
    'as-icon': this.icon(),
    active: this.active(),
    primary: this.variant() === 'primary',
    secondary: this.variant() === 'secondary',
  }));

  public handleClick() {
    this.onClick.emit();
  }
}

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewField } from '../../models/ViewField.model';

@Component({
  selector: 'app-generic-view-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './generic-view-modal.component.html',
})
export class GenericViewModalComponent {

  @Input() title = 'Details';
  @Input() model: any;
  @Input() fields: ViewField[] = [];

  @Output() close = new EventEmitter<void>();

  resolveValue(field: ViewField): string {
    const value = this.model?.[field.key];
    return field.formatter ? field.formatter(value, this.model) : value ?? '-';
  }
}

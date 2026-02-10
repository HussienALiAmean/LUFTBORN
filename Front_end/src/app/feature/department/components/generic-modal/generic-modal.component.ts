import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormField } from '../../models/formfield.model';

@Component({
  selector: 'app-generic-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './generic-modal.component.html',
  styleUrl: './generic-modal.component.css'
})
export class GenericModalComponent {
  @Input() title = '';
  @Input() fields: FormField [] = [];
  @Input() model: any = {};

  @Output() submit = new EventEmitter<any>();
  @Output() close = new EventEmitter<void>();

  onSubmit() {
    this.submit.emit(this.model);
  }
}

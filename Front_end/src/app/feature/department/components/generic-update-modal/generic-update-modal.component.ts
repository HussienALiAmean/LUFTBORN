import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormField } from '../../models/formfield.model';
import { CommonModule } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-generic-update-modal',
  imports: [CommonModule,FormsModule],
  templateUrl: './generic-update-modal.component.html',
  styleUrl: './generic-update-modal.component.css'
})
export class GenericUpdateModalComponent {
  @Input() title = 'Update';
  @Input() fields: FormField[] = [];
  @Input() model: any = {};

  @Output() save = new EventEmitter<any>();
  @Output() close = new EventEmitter<void>();

  onSubmit() {
    this.save.emit(this.model);
  }
}

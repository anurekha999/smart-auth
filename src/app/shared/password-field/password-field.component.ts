import { Component, Input } from '@angular/core';
import { FormGroupDirective, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-password-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './password-field.component.html',
  styleUrls: ['./password-field.component.css']
})
export class PasswordFieldComponent {
  @Input() placeholder: string = 'Password';
  @Input() formControlName!: string;

  constructor(private formGroupDir: FormGroupDirective) {}

  get control() {
    return this.formGroupDir.control.get(this.formControlName);
  }
}

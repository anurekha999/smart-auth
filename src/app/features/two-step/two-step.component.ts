import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-two-step',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './two-step.component.html',
  styleUrls: ['./two-step.component.css']
})
export class TwoStepComponent implements OnInit {
  twoStepForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.twoStepForm = this.fb.group({
      code: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.twoStepForm.valid) {
      this.router.navigate(['/dashboard']);
    }
  }
}

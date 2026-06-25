import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  isSubmitted = false;
  private readonly formBuilder = inject(FormBuilder);

  contactForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    privacyAccepted: [false, Validators.requiredTrue],
  });

  get nameControl() {
    return this.contactForm.controls.name;
  }

  get emailControl() {
    return this.contactForm.controls.email;
  }

  get messageControl() {
    return this.contactForm.controls.message;
  }

  get privacyControl() {
    return this.contactForm.controls.privacyAccepted;
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  onSubmit(): void {
    this.isSubmitted = true;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const formData = this.contactForm.getRawValue();

    console.log('Contact form submitted:', formData);

    /*
      Hier später deinen E-Mail-Service oder dein Backend aufrufen.

      Beispiel:

      this.contactService.sendMessage(formData).subscribe({
        next: () => {
          this.contactForm.reset({
            name: '',
            email: '',
            message: '',
            privacyAccepted: false,
          });

          this.isSubmitted = false;
        },
        error: error => {
          console.error(error);
        },
      });
    */
  }
}

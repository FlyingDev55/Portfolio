import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

type SendStatus = 'idle' | 'sending' | 'success' | 'error';
type FieldName = 'name' | 'email' | 'message' | 'privacyAccepted';

/** PHP-Skript auf dem Webserver, das die Nachricht per Mail weiterleitet (siehe public/sendMail.php). */
const SEND_MAIL_ENDPOINT = 'sendMail.php';

/** Strenger als Validators.email: verlangt eine Domain mit Endung (z. B. name@domain.de). */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ERROR_MESSAGES: Record<FieldName, Record<string, string>> = {
  name: {
    required: 'Please enter your name.',
    minlength: 'Your name must be at least 2 characters long.',
  },
  email: {
    required: 'Please enter your email address.',
    pattern: 'Please enter a valid email address.',
  },
  message: {
    required: 'Please write a message.',
    minlength: 'Your message must be at least 10 characters long.',
  },
  privacyAccepted: {
    required: 'Please accept the privacy policy.',
  },
};

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly http = inject(HttpClient);
  private readonly formBuilder = inject(FormBuilder);

  protected readonly status = signal<SendStatus>('idle');

  protected readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    privacyAccepted: [false, Validators.requiredTrue],
  });

  /**
   * Fehlermeldung eines Feldes. Sie erscheint erst, wenn das Feld einmal verlassen wurde
   * (touched wird beim Blur gesetzt), also nicht schon während der Eingabe.
   */
  protected errorFor(field: FieldName): string | null {
    const control = this.form.controls[field];

    if (!control.touched || control.valid) {
      return null;
    }

    const errorKey = Object.keys(control.errors ?? {})[0];

    return ERROR_MESSAGES[field][errorKey] ?? null;
  }

  onSubmit(): void {
    if (this.form.invalid || this.status() === 'sending') {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('sending');

    const { name, email, message } = this.form.getRawValue();

    this.http
      .post(SEND_MAIL_ENDPOINT, { name, email, message }, { responseType: 'text' })
      .subscribe({
        next: () => {
          this.status.set('success');
          this.form.reset();
        },
        error: () => this.status.set('error'),
      });
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { Contact } from './contact';

describe('Contact', () => {
  let fixture: ComponentFixture<Contact>;
  let element: HTMLElement;

  const submitButton = () => element.querySelector<HTMLButtonElement>('.contact-form__submit')!;

  const typeInto = (selector: string, value: string) => {
    const field = element.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
    field.value = value;
    field.dispatchEvent(new Event('input'));
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('disables the send button while the form is empty', () => {
    expect(submitButton().disabled).toBe(true);
  });

  it('shows an error only after a field has been left', async () => {
    const nameInput = element.querySelector<HTMLInputElement>('#contact-name')!;
    const nameError = () => element.querySelector('#contact-name-error')!.textContent!.trim();

    nameInput.dispatchEvent(new Event('focus'));
    typeInto('#contact-name', 'A');
    await fixture.whenStable();
    expect(nameError()).toBe('');

    nameInput.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(nameError()).toBe('Your name must be at least 2 characters long.');
  });

  it('enables the send button when the form is filled in correctly', async () => {
    typeInto('#contact-name', 'Max Mustermann');
    typeInto('#contact-email', 'max@example.com');
    typeInto('#contact-message', 'Hello, this is a test message.');
    element.querySelector<HTMLInputElement>('.privacy__checkbox')!.click();
    await fixture.whenStable();

    expect(submitButton().disabled).toBe(false);
  });
});

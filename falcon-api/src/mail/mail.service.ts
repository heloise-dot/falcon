import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs/mailer';

@Injectable()
export class MailService {
  constructor(private mailer: MailerService) {}

  async sendWelcome(email: string, name: string) {
    await this.mailer.sendMail({
      to: email,
      subject: 'Welcome to Falcon API 🦅',
      html: `<h2>Hey ${name}!</h2><p>Your account has been created successfully. Welcome aboard!</p>`,
    });
  }

  async sendPasswordReset(email: string, token: string) {
    await this.mailer.sendMail({
      to: email,
      subject: 'Reset your password',
      html: `<p>Use this token to reset your password: <strong>${token}</strong></p><p>Expires in 1 hour.</p>`,
    });
  }
}

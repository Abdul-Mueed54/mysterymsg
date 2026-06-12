import * as React from 'react';

interface EmailTemplateProps {
  userName: string;
  otp: string;
}

export function EmailTemplate({ userName, otp }: EmailTemplateProps) {
  return (
    <div>
      <h1>Welcome, {userName}, your otp is, {otp} !</h1>
    </div>
  );
}
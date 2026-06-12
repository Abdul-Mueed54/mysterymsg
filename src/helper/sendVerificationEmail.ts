import { resend } from "@/lib/resend";
import { EmailTemplate } from "../../emails/verificationEmail";
import { ApiResponse } from "@/types/ApiResponse";
import { error } from "console";

export async function SendVerificationEmail(
  email: string,
  username: string,
  verifyCode: string,
): Promise<ApiResponse> {
  try {
    await resend.emails.send({
      from: "Acme <onboarding@resend.dev>",
      to: email,
      subject: "Mystry Message | Verification Email",
      react: EmailTemplate({ userName: username, otp: verifyCode }),
    });

    return { success: true, message: "verification email sent successfully" };
  } catch (emailError) {
    error("Error Sending Verification Email", emailError);
    return { success: false, message: "Failed to send verification email" };
  }
}

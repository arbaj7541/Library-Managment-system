import { genVerifyCodeOtpEmailTemp } from "./emailtem.js";
import { sendEmail } from "./sendEmail.js";

export async function sendVerificationCode(verificationCode, email, res) {
    try {
       const message = genVerifyCodeOtpEmailTemp(verificationCode);
       sendEmail({
        email,
        subject: "verification code (bookworm Library Managment System)",
        message,
       });
       res.status(200).json({
        success: true,
        message: "verification code sent successfuly"
       });
    } catch (error) {
        return res.status(500).json({
            success:false,
            message: "verification code faield to send",
        });
    }
    
}
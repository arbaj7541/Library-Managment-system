

export function genVerifyCodeOtpEmailTemp  (otpCode){
    return ` <div style="font-family: Arial, sans-serif; max-width:600px; margin: 0; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background-color: #000; color: #fff;"  >
    <h2 style="color: #fff; text-align: center;" >Verify your Email Adress</h2>
    <p style="font-size: 16px; color: #ccc;">Dear User</p>
    <p style="font-size: 16px; color: #ccc;">complete your registratioon or login , please use the following verification code</p>
    <div style="text-align: center;  margin: 20px 0;">
        <span style="display: inline-block; ont-size: 24px; font-weight: bold; color: #ccc;  padding: 10px 20px; border: 1px solid #fff; border-radius: 5px; background-color: #fff;">
           <strong> ${otpCode}</strong>
        </span>
    </div>
    <p style="font-size: 16px; color: #ccc;">This code is valid for 5 minutes. please do not share this code with anyone.</p>
<p style="font-size: 16px; color: #ccc; ">If you did not request this email, please ignore it.</p>
<footer style="margin-top: 20px; text-align: center; font-size: 14px; color: #666;">
    <p>Thank you , <br />Subharti university</p>
    <p  style="font-size: 1  6px; color: #ccc; ">This is an automated message. Please do not reply to this email.</p>
</footer>
   </div>`;
}

export function generateForgetPasswordEmailTemplate(resetPasswordUrl){
   return `
   <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background-color: #000; color: #fff;">
    <h2 style="color: #fff; text-align: center;">Reset Your Password</h2>
    <p style="font-size: 16px; color: #ccc;">Dear User</p>
    <p style="font-size: 16px; color: #ccc;">Your request to reset your password. please click the button below to procced:</p>
    <div style="text-align: center; margin: 20px 0;">
        <a href="${resetPasswordUrl}" style="display: inline-block; font-size: 16px; font-weight: bold; color: #000; text-decoration: none; padding: 12px 20px; border: 1px solid #fff; border-radius: 5px; background-color: #fff;">Reset Password</a>

    </div>
    <p style="font-size: 16px; color: #ccc;">if you did not request this, please ignore this email, this link will expire in 4 minutes.</p>
    <p style="font-size: 16px; color: #ccc;">if the button above doesn't work, copy amd paste the following Url into your browser:</p>
    <p style="font-size: 16px; color: #ccc;">${resetPasswordUrl}</p>
    <footer style="margin-top: 20px; text-align: center; font-style: italic; font-size: 14px; color: #666;">
        <p>Thank you, <br> subharti unuversity</p>
        <p style="font-size: 15px; color: #444;">this is an automated message. please do not reply to this email.</p>
    </footer>
</div>`
}
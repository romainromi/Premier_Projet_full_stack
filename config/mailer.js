import nodemailer from "nodemailer"
import "dotenv/config"

export const transporter = nodemailer.createTransport({
    host: process.env.BREVO_SMTP_HOST,
    port: Number(process.env.BREVO_SMTP_PORT),
    auth: {
        user: process.env.BREVO_SMTP_USER,
        pass: process.env.BREVO_SMTP_PASS
    }
})

transporter.verify((err, success) => {
    if (err) console.error("erreur SMTP" ,err.message);
    else console.log("SMTP CONNecté");    
})




export const sendVerificationMail = async (email, token) => {

    await transporter.sendMail({
        from: `Authentification API <${process.env.BREVO_SMTP_MAIL}>`,
        to: email,
        subject: "Confirmez votre email",
        html: `<h2>Bienvenue ${email} sur mon site petit con</h2>
        <p>Merci pour votre inscription, veuillez cliquer sur le lien ci-dessous pour vérifier votre email</p>
        <a href="http://localhost:5000/api/auth/verify?token=${token}">Vérifier mon email</a>
        `
    })

}

export const sendResetPasswordEmail = async (email, token) => {
    await transporter.sendMail({
        from: `Authentification API <${process.env.BREVO_SMTP_MAIL}>`,
        to: email,
        subject: "Gros con tia oublié le password !!!!!!!!!!",
        html: `<h2>Bonjour ${email}, c l'heure de changer de mdp fdp</h2>
        <p>Alors on a oublier le mot de passe, veuillez cliquer sur le lien ci-dessous pour changer le mot de passe</p> <br/>
        <a href="http://localhost:5000/api/auth/reset-password-request?token=${token}">Changer mon mot de passe</a>
        `
    })
}
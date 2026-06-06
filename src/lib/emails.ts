// Email templates for Cafe Sonne notifications

export function reservationOwnerEmail(data: {
  name: string;
  email: string;
  phone?: string;
  date: string;
  time: string;
  guests: string;
  message?: string;
}) {
  return {
    subject: `🍽️ Neue Reservierung – ${data.name} (${data.date})`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #faf7f2; padding: 40px; border-radius: 12px;">
        <div style="background: #1e3a2a; padding: 24px; border-radius: 8px; margin-bottom: 24px; text-align: center;">
          <h1 style="color: #c8973e; margin: 0; font-size: 28px;">Café Sonne</h1>
          <p style="color: rgba(255,255,255,0.6); margin: 4px 0 0; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Oberstaufen</p>
        </div>

        <h2 style="color: #1e3a2a; margin: 0 0 20px;">Neue Reservierungsanfrage</h2>

        <table style="width: 100%; border-collapse: collapse;">
          ${row("Name", data.name)}
          ${row("E-Mail", `<a href="mailto:${data.email}" style="color:#c8973e;">${data.email}</a>`)}
          ${data.phone ? row("Telefon", `<a href="tel:${data.phone}" style="color:#c8973e;">${data.phone}</a>`) : ""}
          ${row("Datum", data.date)}
          ${row("Uhrzeit", data.time + " Uhr")}
          ${row("Personen", data.guests)}
          ${data.message ? row("Anmerkungen", data.message) : ""}
        </table>

        <div style="margin-top: 24px; padding: 16px; background: #c8973e20; border-left: 4px solid #c8973e; border-radius: 4px;">
          <p style="margin: 0; color: #6b4c3b; font-size: 14px;">
            Bitte bestätigen Sie die Reservierung per E-Mail oder Telefon innerhalb von 24 Stunden.
          </p>
        </div>

        <p style="color: #6b4c3b; font-size: 12px; margin-top: 32px; text-align: center;">
          Café Sonne · Lindauer Str. 2 · 87534 Oberstaufen · 08386 4466
        </p>
      </div>
    `,
  };
}

export function reservationGuestEmail(data: {
  name: string;
  date: string;
  time: string;
  guests: string;
  locale: string;
}) {
  const isEn = data.locale === "en";
  return {
    subject: isEn
      ? `✅ Reservation request received – Café Sonne`
      : `✅ Reservierungsanfrage erhalten – Café Sonne`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #faf7f2; padding: 40px; border-radius: 12px;">
        <div style="background: #1e3a2a; padding: 24px; border-radius: 8px; margin-bottom: 24px; text-align: center;">
          <h1 style="color: #c8973e; margin: 0; font-size: 28px;">Café Sonne</h1>
          <p style="color: rgba(255,255,255,0.6); margin: 4px 0 0; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Oberstaufen</p>
        </div>

        <h2 style="color: #1e3a2a;">
          ${isEn ? `Dear ${data.name},` : `Liebe/r ${data.name},`}
        </h2>
        <p style="color: #6b4c3b; line-height: 1.7;">
          ${isEn
            ? "Thank you for your reservation request. We have received it and will confirm your booking within 24 hours."
            : "Vielen Dank für Ihre Reservierungsanfrage. Wir haben diese erhalten und werden Ihre Buchung innerhalb von 24 Stunden bestätigen."}
        </p>

        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          ${row(isEn ? "Date" : "Datum", data.date)}
          ${row(isEn ? "Time" : "Uhrzeit", data.time + " Uhr")}
          ${row(isEn ? "Guests" : "Personen", data.guests)}
        </table>

        <p style="color: #6b4c3b; line-height: 1.7;">
          ${isEn
            ? "If you have any questions, please call us at <strong>08386 4466</strong>."
            : "Bei Fragen erreichen Sie uns unter <strong>08386 4466</strong>."}
        </p>

        <p style="color: #6b4c3b; font-size: 12px; margin-top: 32px; text-align: center;">
          Café Sonne · Lindauer Str. 2 · 87534 Oberstaufen · 08386 4466
        </p>
      </div>
    `,
  };
}

export function contactOwnerEmail(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}) {
  return {
    subject: `📧 Neue Nachricht – ${data.name}${data.subject ? ` (${data.subject})` : ""}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #faf7f2; padding: 40px; border-radius: 12px;">
        <div style="background: #1e3a2a; padding: 24px; border-radius: 8px; margin-bottom: 24px; text-align: center;">
          <h1 style="color: #c8973e; margin: 0; font-size: 28px;">Café Sonne</h1>
          <p style="color: rgba(255,255,255,0.6); margin: 4px 0 0; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Oberstaufen</p>
        </div>

        <h2 style="color: #1e3a2a; margin: 0 0 20px;">Neue Kontaktnachricht</h2>

        <table style="width: 100%; border-collapse: collapse;">
          ${row("Name", data.name)}
          ${row("E-Mail", `<a href="mailto:${data.email}" style="color:#c8973e;">${data.email}</a>`)}
          ${data.subject ? row("Betreff", data.subject) : ""}
          ${row("Nachricht", `<div style="white-space:pre-wrap;">${data.message}</div>`)}
        </table>

        <p style="color: #6b4c3b; font-size: 12px; margin-top: 32px; text-align: center;">
          Café Sonne · Lindauer Str. 2 · 87534 Oberstaufen · 08386 4466
        </p>
      </div>
    `,
  };
}

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding: 10px 16px; background: white; border-bottom: 1px solid #f0ebe0; font-size: 13px; color: #6b4c3b; width: 140px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">${label}</td>
      <td style="padding: 10px 16px; background: white; border-bottom: 1px solid #f0ebe0; font-size: 14px; color: #1e3a2a;">${value}</td>
    </tr>
  `;
}

// src/lib/emailTemplate.ts

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface ReplyEmailTemplateParams {
  recipientName: string;
  contactId: number;
  originalSubject: string;
  replySubject: string;
  message: string;
  senderName?: string;
  portfolioUrl?: string;
}

export function buildReplyEmailTemplate({
  recipientName,
  contactId,
  originalSubject,
  replySubject,
  message,
  senderName = "Dhymas Nanda Yusuf",
  portfolioUrl = "https://dhymasnanda-d94a54.netlify.app/",
}: ReplyEmailTemplateParams): { text: string; html: string } {
  const safeName = escapeHtml(recipientName.trim() || "there");
  const safeOriginalSubject = escapeHtml(originalSubject.trim());
  const safeReplySubject = escapeHtml(replySubject.trim());
  const safeSenderName = escapeHtml(senderName.trim());
  const safePortfolioUrl = escapeHtml(portfolioUrl.trim());
  const safeMessageHtml = escapeHtml(message.trim()).replace(/\r?\n/g, "<br />");

  const text = [
    `Halo ${recipientName.trim()},`,
    "",
    message.trim(),
    "",
    "--",
    `Balasan untuk pesan #${contactId}: ${originalSubject.trim()}`,
    `Subjek: ${replySubject.trim()}`,
    `Dari: ${senderName.trim()} (${portfolioUrl.trim()})`,
  ].join("\n");

  const html = `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeReplySubject}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
            <!-- Header -->
            <tr>
              <td style="background-color:#0f172a;padding:24px 28px;">
                <p style="margin:0 0 6px 0;font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#93c5fd;">
                  Portfolio Inquiry Reply
                </p>
                <h1 style="margin:0;font-size:18px;font-weight:600;line-height:1.4;color:#ffffff;">
                  ${safeReplySubject}
                </h1>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:28px;">
                <p style="margin:0 0 16px 0;font-size:15px;line-height:1.6;color:#0f172a;">
                  Halo <strong>${safeName}</strong>,
                </p>

                <div style="margin:0 0 24px 0;font-size:15px;line-height:1.7;color:#334155;">
                  ${safeMessageHtml}
                </div>

                <!-- Reference Box -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #3b82f6;border-radius:10px;">
                  <tr>
                    <td style="padding:14px 16px;font-size:12px;line-height:1.6;color:#475569;">
                      <div style="font-weight:600;color:#0f172a;margin-bottom:2px;">
                        Referensi Pesan #${contactId}
                      </div>
                      <div>Subjek awal: ${safeOriginalSubject}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:20px 28px;background-color:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;line-height:1.6;color:#64748b;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td>
                      <div style="font-weight:600;color:#0f172a;">${safeSenderName}</div>
                      <div>Balas langsung email ini untuk melanjutkan diskusi.</div>
                    </td>
                    <td align="right" valign="middle">
                      <a href="${safePortfolioUrl}" style="display:inline-block;padding:8px 14px;background-color:#0f172a;color:#ffffff;text-decoration:none;border-radius:8px;font-size:12px;font-weight:500;">
                        Lihat Portfolio
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { text, html };
}
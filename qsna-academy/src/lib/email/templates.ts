import { escapeHtml } from "@/lib/email/resend";

type Field = { label: string; value: string };
type Section = { title: string; fields: Field[] };

type EnquiryTemplateInput = {
  title: string;
  intro: string;
  submittedAt: string;
  sections: Section[];
};

function renderField(field: Field) {
  return `
    <tr>
      <td style="padding:10px 0;width:180px;vertical-align:top;font-size:13px;font-weight:700;color:#174c3a;">${escapeHtml(field.label)}</td>
      <td style="padding:10px 0;vertical-align:top;font-size:14px;line-height:22px;color:#24312d;">${escapeHtml(field.value)}</td>
    </tr>`;
}

function renderSection(section: Section) {
  const rows = section.fields.map(renderField).join("");
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:18px;border:1px solid #e6ece8;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:14px 18px;background:#f4f8f6;border-bottom:1px solid #e6ece8;">
          <h2 style="margin:0;font-size:15px;line-height:22px;color:#174c3a;font-family:Georgia,'Times New Roman',serif;">${escapeHtml(section.title)}</h2>
        </td>
      </tr>
      <tr>
        <td style="padding:6px 18px 10px 18px;background:#ffffff;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
        </td>
      </tr>
    </table>`;
}

export function renderEnquiryEmail(input: EnquiryTemplateInput) {
  const sections = input.sections
    .filter((section) => section.fields.length > 0)
    .map(renderSection)
    .join("");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:#f6f4ef;font-family:Arial,Helvetica,sans-serif;color:#24312d;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(input.intro)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f4ef;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:720px;background:#ffffff;border:1px solid #e3ddd1;border-radius:24px;overflow:hidden;">
            <tr>
              <td style="padding:28px 28px 22px 28px;background:linear-gradient(135deg,#174c3a,#123d2f);color:#ffffff;">
                <p style="margin:0 0 10px 0;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:#d8c28a;font-weight:700;">Quran &amp; Sunnah Nexus Academy</p>
                <h1 style="margin:0;font-size:30px;line-height:36px;font-family:Georgia,'Times New Roman',serif;color:#fffaf0;">${escapeHtml(input.title)}</h1>
                <p style="margin:14px 0 0 0;font-size:14px;line-height:22px;color:#edf4f1;">${escapeHtml(input.intro)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 28px 10px 28px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #eadfbf;background:#fbf7ee;border-radius:14px;">
                  <tr>
                    <td style="padding:14px 16px;font-size:13px;line-height:20px;color:#5a4a1f;">
                      <strong style="color:#174c3a;">Submitted:</strong> ${escapeHtml(input.submittedAt)}
                    </td>
                  </tr>
                </table>
                ${sections}
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px 28px 28px;">
                <p style="margin:0;padding-top:16px;border-top:1px solid #e6ece8;font-size:12px;line-height:20px;color:#66736d;">
                  This enquiry was submitted through the QSNA website. Reply directly to the sender where a reply-to address is available.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    "Quran & Sunnah Nexus Academy",
    input.title,
    "",
    input.intro,
    `Submitted: ${input.submittedAt}`,
    "",
    ...input.sections.flatMap((section) => [
      section.title,
      ...section.fields.map((field) => `- ${field.label}: ${field.value}`),
      "",
    ]),
  ].join("\n");

  return { html, text };
}

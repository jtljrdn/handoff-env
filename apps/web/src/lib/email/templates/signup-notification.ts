import { brand, paragraph, renderBaseEmail } from './base'

function escape(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function detailRow(label: string, value: string): string {
  return `<tr>
    <td style="padding:8px 0;font-size:12px;line-height:1.5;color:${brand.text3};text-transform:uppercase;letter-spacing:0.08em;width:80px;vertical-align:top;">
      ${escape(label)}
    </td>
    <td style="padding:8px 0 8px 16px;font-size:14px;line-height:1.55;color:${brand.text};word-break:break-word;">
      ${escape(value)}
    </td>
  </tr>`
}

export function renderSignupNotificationEmail(input: {
  email: string
  name?: string | null
}): { subject: string; html: string } {
  const subject = `New Handoff signup: ${input.email}`

  const rows =
    detailRow('Email', input.email) +
    (input.name ? detailRow('Name', input.name) : '')

  const detailsTable = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:16px 0 24px 0;border-top:1px solid ${brand.border};">
    ${rows}
  </table>`

  const html = renderBaseEmail({
    title: subject,
    preheader: `New Handoff signup: ${input.email}`,
    heading: 'New signup',
    bodyHtml:
      paragraph('Someone just created a Handoff account.') + detailsTable,
  })

  return { subject, html }
}

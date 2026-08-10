import { getFromAddress, getResend } from './client'
import { renderSignupNotificationEmail } from './templates/signup-notification'
import { logger, errCtx } from '#/lib/logger'

const log = logger.child({ scope: 'email.signup-notify' })

const DEFAULT_NOTIFY_ADDRESS = 'jordan@jtlee.dev'

export async function sendSignupNotificationEmail(input: {
  email: string
  name?: string | null
}): Promise<void> {
  const to = process.env.SIGNUP_NOTIFY_EMAIL ?? DEFAULT_NOTIFY_ADDRESS

  const { subject, html } = renderSignupNotificationEmail({
    email: input.email,
    name: input.name,
  })

  const resend = getResend()
  const { error } = await resend.emails.send({
    from: getFromAddress(),
    to,
    subject,
    html,
    replyTo: input.email,
  })

  if (error) {
    log.error(
      'send_failed',
      errCtx(error, {
        to,
        errMessage: error.message ?? JSON.stringify(error),
      }),
    )
    throw new Error(
      `[Handoff] Failed to send signup notification to ${to}: ${error.message ?? JSON.stringify(error)}`,
    )
  }
  log.info('sent', { to, email: input.email })
}

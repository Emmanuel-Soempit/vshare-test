import sgMail from '@sendgrid/mail'

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
}

export interface EmailTemplate {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail(template: EmailTemplate): Promise<void> {
  if (!process.env.SENDGRID_API_KEY) {
    console.warn('SendGrid API key not configured, email not sent')
    return
  }

  try {
    await sgMail.send({
      to: template.to,
      from: process.env.SENDGRID_FROM_EMAIL || 'noreply@vmap.app',
      subject: template.subject,
      html: template.html,
      text: template.text,
    })
  } catch (error) {
    console.error('Failed to send email:', error)
    throw new Error('Failed to send email')
  }
}

export function createTaskReminderEmail(
  to: string,
  taskTitle: string,
  dueDate: Date,
  mapTitle: string
): EmailTemplate {
  return {
    to,
    subject: `Task Reminder: ${taskTitle}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Task Reminder</h2>
        <p>Hello,</p>
        <p>This is a reminder that your task <strong>"${taskTitle}"</strong> is due on ${dueDate.toLocaleDateString()}.</p>
        <p>This task is part of your vision map: <strong>"${mapTitle}"</strong></p>
        <p>Don't forget to update your progress!</p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
        <p style="color: #666; font-size: 12px;">
          This email was sent from VMAP (Vision Mapping). 
          <a href="${process.env.NEXT_PUBLIC_APP_URL}">Visit your dashboard</a>
        </p>
      </div>
    `,
    text: `Task Reminder: ${taskTitle}\n\nThis is a reminder that your task "${taskTitle}" is due on ${dueDate.toLocaleDateString()}.\n\nThis task is part of your vision map: "${mapTitle}"\n\nDon't forget to update your progress!\n\nVisit your dashboard: ${process.env.NEXT_PUBLIC_APP_URL}`,
  }
}

export function createWeeklyDigestEmail(
  to: string,
  userName: string,
  completedTasks: number,
  upcomingTasks: number,
  maps: Array<{ title: string; progress: number }>
): EmailTemplate {
  return {
    to,
    subject: `Weekly Progress Digest - ${completedTasks} tasks completed`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Weekly Progress Digest</h2>
        <p>Hello ${userName},</p>
        <p>Here's your weekly progress summary:</p>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #28a745;">Completed Tasks: ${completedTasks}</h3>
          <h3 style="color: #ffc107;">Upcoming Tasks: ${upcomingTasks}</h3>
        </div>
        
        <h3>Your Vision Maps Progress:</h3>
        <ul>
          ${maps.map(map => `
            <li>
              <strong>${map.title}</strong> - ${map.progress}% complete
            </li>
          `).join('')}
        </ul>
        
        <p>Keep up the great work! 🎉</p>
        
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
        <p style="color: #666; font-size: 12px;">
          This email was sent from VMAP (Vision Mapping). 
          <a href="${process.env.NEXT_PUBLIC_APP_URL}">Visit your dashboard</a>
        </p>
      </div>
    `,
    text: `Weekly Progress Digest\n\nHello ${userName},\n\nHere's your weekly progress summary:\n\nCompleted Tasks: ${completedTasks}\nUpcoming Tasks: ${upcomingTasks}\n\nYour Vision Maps Progress:\n${maps.map(map => `- ${map.title} - ${map.progress}% complete`).join('\n')}\n\nKeep up the great work! 🎉\n\nVisit your dashboard: ${process.env.NEXT_PUBLIC_APP_URL}`,
  }
}

export function createMapInvitationEmail(
  to: string,
  inviterName: string,
  mapTitle: string,
  invitationToken: string
): EmailTemplate {
  const invitationUrl = `${process.env.NEXT_PUBLIC_APP_URL}/invite/${invitationToken}`
  
  return {
    to,
    subject: `You've been invited to collaborate on "${mapTitle}"`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Collaboration Invitation</h2>
        <p>Hello,</p>
        <p><strong>${inviterName}</strong> has invited you to collaborate on their vision map: <strong>"${mapTitle}"</strong></p>
        <p>Click the button below to accept the invitation and start collaborating:</p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${invitationUrl}" 
             style="background: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
            Accept Invitation
          </a>
        </div>
        
        <p>Or copy and paste this link into your browser:</p>
        <p style="word-break: break-all; color: #666;">${invitationUrl}</p>
        
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
        <p style="color: #666; font-size: 12px;">
          This email was sent from VMAP (Vision Mapping). 
          <a href="${process.env.NEXT_PUBLIC_APP_URL}">Learn more about VMAP</a>
        </p>
      </div>
    `,
    text: `Collaboration Invitation\n\nHello,\n\n${inviterName} has invited you to collaborate on their vision map: "${mapTitle}"\n\nAccept the invitation by visiting: ${invitationUrl}\n\nThis email was sent from VMAP (Vision Mapping). Learn more: ${process.env.NEXT_PUBLIC_APP_URL}`,
  }
}


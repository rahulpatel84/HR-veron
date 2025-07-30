import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, companyName, serviceType, message } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !serviceType || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get Slack webhook URL from environment variables
    const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL;
    
    // For development: if no Slack webhook is configured, log the submission locally
    if (!slackWebhookUrl) {
      console.log('📝 Contact form submission received (no Slack webhook configured):');
      console.log(`Name: ${firstName} ${lastName}`);
      console.log(`Email: ${email}`);
      console.log(`Phone: ${phone}`);
      console.log(`Company: ${companyName || 'Not provided'}`);
      console.log(`Service: ${serviceType}`);
      console.log(`Message: ${message}`);
      console.log(`Timestamp: ${new Date().toISOString()}`);
      console.log('---');
      
      return NextResponse.json(
        { message: 'Contact form submitted successfully' },
        { status: 200 }
      );
    }

    // Format the message for Slack
    const slackMessage = {
      text: "🆕 New Contact Form Submission",
      blocks: [
        {
          type: "header",
          text: {
            type: "plain_text",
            text: "🆕 New Contact Form Submission"
          }
        },
        {
          type: "section",
          fields: [
            {
              type: "mrkdwn",
              text: `*Name:*\n${firstName} ${lastName}`
            },
            {
              type: "mrkdwn",
              text: `*Email:*\n${email}`
            }
          ]
        },
        ...(companyName ? [{
          type: "section",
          fields: [
            {
              type: "mrkdwn",
              text: `*Company:*\n${companyName}`
            },
            {
              type: "mrkdwn",
              text: `*Service of Interest:*\n${serviceType}`
            }
          ]
        }] : [{
          type: "section",
          fields: [
            {
              type: "mrkdwn",
              text: `*Service of Interest:*\n${serviceType}`
            }
          ]
        }]),
        {
          type: "section",
          fields: [
            {
              type: "mrkdwn",
              text: `*Phone:*\n${phone}`
            }
          ]
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `*Message:*\n${message}`
          }
        },
        {
          type: "divider"
        },
        {
          type: "context",
          elements: [
            {
              type: "mrkdwn",
              text: `📅 Submitted: ${new Date().toLocaleString()}`
            }
          ]
        }
      ]
    };

    // Send to Slack
    const slackResponse = await fetch(slackWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(slackMessage),
    });

    if (!slackResponse.ok) {
      console.error('Failed to send message to Slack:', slackResponse.statusText);
      return NextResponse.json(
        { error: 'Failed to send notification' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Contact form submitted successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 
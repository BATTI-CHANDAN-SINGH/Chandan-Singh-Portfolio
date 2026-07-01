# Integrations

This directory contains integrations with external services and APIs. Each integration is a self-contained module that abstracts the complexity of communicating with third-party services.

## Integration Types

### 1. GitHub Integration
**Purpose**: Repository management, issue tracking, CI/CD integration
**API**: GitHub REST API v3 / GraphQL

**Features**:
- Create/update repositories
- Manage issues and pull requests
- Access commit history
- Trigger workflows
- Monitor repository health

**Setup**:
```env
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx
GITHUB_API_URL=https://api.github.com
```

**Example Usage**:
```typescript
import { GithubClient } from './github/client';

const github = new GithubClient(process.env.GITHUB_TOKEN);

// Get repository details
const repo = await github.getRepository('owner/repo-name');

// List issues
const issues = await github.listIssues('owner/repo-name', { state: 'open' });

// Create pull request
const pr = await github.createPullRequest('owner/repo-name', {
  title: 'Fix bug',
  head: 'feature-branch',
  base: 'main'
});
```

### 2. Google Calendar Integration
**Purpose**: Sync calendar events, schedule meetings
**API**: Google Calendar API

**Features**:
- Create/update events
- List events by date range
- Add attendees
- Send invitations
- Receive notifications

**Setup**:
```env
GOOGLE_CLIENT_ID=xxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxxxxxxxxxxx
GOOGLE_CALENDAR_ID=primary
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google/callback
```

**Example Usage**:
```typescript
import { GoogleCalendarClient } from './google-calendar/client';

const calendar = new GoogleCalendarClient({
  clientId: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET
});

// Create event
const event = await calendar.createEvent({
  title: 'Team Meeting',
  startTime: new Date('2026-07-15T10:00:00'),
  endTime: new Date('2026-07-15T11:00:00'),
  attendees: ['colleague@example.com'],
  description: 'Weekly sync'
});

// List events
const events = await calendar.listEvents({
  timeMin: new Date(),
  timeMax: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  maxResults: 10
});
```

### 3. Microsoft Outlook Integration
**Purpose**: Exchange calendar and email integration
**API**: Microsoft Graph API

**Features**:
- Sync Outlook calendar
- Send/read emails
- Manage contacts
- Create reminders

**Setup**:
```env
MICROSOFT_CLIENT_ID=xxxxx
MICROSOFT_CLIENT_SECRET=xxxxx
MICROSOFT_TENANT=common
MICROSOFT_REDIRECT_URI=http://localhost:3000/auth/microsoft/callback
```

### 4. Zoom Integration
**Purpose**: Video conferencing, meeting management
**API**: Zoom REST API

**Features**:
- Create meetings
- List meetings
- Get meeting details
- Manage participants

**Setup**:
```env
ZOOM_ACCOUNT_ID=xxxxx
ZOOM_CLIENT_ID=xxxxx
ZOOM_CLIENT_SECRET=xxxxx
ZOOM_WEBHOOK_SECRET=xxxxx
```

**Example Usage**:
```typescript
import { ZoomClient } from './zoom/client';

const zoom = new ZoomClient({
  accountId: process.env.ZOOM_ACCOUNT_ID,
  clientId: process.env.ZOOM_CLIENT_ID,
  clientSecret: process.env.ZOOM_CLIENT_SECRET
});

// Create meeting
const meeting = await zoom.createMeeting({
  topic: 'Project Planning',
  startTime: new Date('2026-07-20T14:00:00'),
  duration: 60,
  settings: { join_before_host: true }
});

// Get join URL
const joinUrl = meeting.join_url;
```

### 5. Microsoft Teams Integration
**Purpose**: Team communication, message posting, bot interactions
**API**: Microsoft Teams Bot Framework, Graph API

**Features**:
- Post messages to teams
- Send adaptive cards
- Receive events
- Interactive buttons

**Setup**:
```env
TEAMS_BOT_ID=xxxxx
TEAMS_BOT_PASSWORD=xxxxx
TEAMS_WEBHOOK_URL=https://outlook.webhook.office.com/...
```

### 6. Slack Integration
**Purpose**: Team notifications, bot commands, message posting
**API**: Slack Web API

**Features**:
- Post messages
- React to messages
- Interactive buttons and modals
- Bot commands
- Event subscriptions

**Setup**:
```env
SLACK_BOT_TOKEN=xoxb-xxxxxxxxxxxxxxxxxxxxx
SLACK_SIGNING_SECRET=xxxxxxxxxxxxx
SLACK_APP_ID=A0XXXXXX
```

**Example Usage**:
```typescript
import { SlackClient } from './slack/client';

const slack = new SlackClient(process.env.SLACK_BOT_TOKEN);

// Post message
await slack.postMessage({
  channel: '#announcements',
  text: 'New project created',
  blocks: [
    {
      type: 'section',
      text: { type: 'mrkdwn', text: '*Project Announcement*\nNew project: Q3 Planning' }
    }
  ]
});

// React to message
await slack.addReaction({
  name: 'thumbsup',
  channel: 'C123456',
  timestamp: '1234567890.123456'
});
```

### 7. Custom Workspace APIs
**Purpose**: Internal workspace integrations
**Features**:
- Workspace notifications
- Custom workflows
- Analytics events

## Directory Structure

```
integrations/
├── github/
│   ├── client.ts           # GitHub API client
│   ├── types.ts            # TypeScript types
│   ├── auth.ts             # OAuth flow
│   └── webhooks.ts         # Webhook handlers
│
├── google-calendar/
│   ├── client.ts
│   ├── types.ts
│   ├── auth.ts
│   └── sync.ts
│
├── outlook/
│   ├── client.ts
│   ├── types.ts
│   ├── auth.ts
│   └── sync.ts
│
├── zoom/
│   ├── client.ts
│   ├── types.ts
│   └── webhooks.ts
│
├── teams/
│   ├── bot.ts
│   ├── client.ts
│   ├── adaptive-cards.ts
│   └── webhooks.ts
│
├── slack/
│   ├── client.ts
│   ├── bot.ts
│   ├── commands.ts
│   ├── interactive.ts
│   └── events.ts
│
└── workspace/
    ├── notifications.ts
    ├── analytics.ts
    └── workflows.ts
```

## Using Integrations

### In Backend Services

```typescript
// backend/notification-service/src/services/notificationService.ts
import { SlackClient } from '@integrations/slack';
import { EmailClient } from '@integrations/email';

class NotificationService {
  private slack: SlackClient;
  private email: EmailClient;

  constructor() {
    this.slack = new SlackClient(process.env.SLACK_BOT_TOKEN);
    this.email = new EmailClient(process.env.SENDGRID_API_KEY);
  }

  async notifyTeam(message: string, userId: string) {
    // Send to Slack
    await this.slack.postMessage({
      channel: '#notifications',
      text: message
    });

    // Send email
    const user = await getUserById(userId);
    await this.email.send({
      to: user.email,
      subject: 'Team Notification',
      body: message
    });
  }
}
```

### In AI Services

```python
# ai-services/agent-service/tools/slack_tool.py
from integrations.slack import SlackClient

slack = SlackClient(api_key=os.getenv("SLACK_BOT_TOKEN"))

def post_to_slack(channel: str, message: str):
    """Agent tool to post messages to Slack"""
    result = slack.post_message(
        channel=channel,
        text=message
    )
    return {"success": result.ok, "ts": result.ts}
```

## Authentication Patterns

### OAuth 2.0 Flow (Google Calendar, Outlook)

```typescript
import { Router } from 'express';
import { GoogleCalendarClient } from './google-calendar/client';

const router = Router();
const calendar = new GoogleCalendarClient({...});

// Step 1: Redirect to Google
router.get('/auth/google', (req, res) => {
  const authUrl = calendar.getAuthUrl(req.session.id);
  res.redirect(authUrl);
});

// Step 2: Handle callback
router.get('/auth/google/callback', async (req, res) => {
  const { code } = req.query;
  const tokens = await calendar.exchangeCode(code);
  req.session.googleTokens = tokens;
  res.redirect('/dashboard');
});
```

### API Key Authentication (Slack, Zoom)

```typescript
const slack = new SlackClient(process.env.SLACK_BOT_TOKEN);
const zoom = new ZoomClient({
  clientId: process.env.ZOOM_CLIENT_ID,
  clientSecret: process.env.ZOOM_CLIENT_SECRET
});
```

### Service Account (Google Cloud)

```typescript
const serviceAccount = require('./service-account.json');
const calendar = new GoogleCalendarClient({
  type: 'service_account',
  credentials: serviceAccount
});
```

## Error Handling

```typescript
try {
  const meeting = await zoom.createMeeting(meetingData);
} catch (error) {
  if (error instanceof ZoomAuthError) {
    // Handle auth failure
    console.error('Zoom authentication failed');
  } else if (error instanceof ZoomRateLimitError) {
    // Handle rate limiting
    console.error('Rate limited, retry after:', error.retryAfter);
  } else {
    // Handle other errors
    console.error('Zoom error:', error.message);
  }
}
```

## Webhooks

Many integrations use webhooks for real-time events:

```typescript
// backend/gateway-service/src/routes/webhooks.ts
router.post('/webhooks/github', githubWebhookHandler);
router.post('/webhooks/slack', slackEventHandler);
router.post('/webhooks/zoom', zoomEventHandler);

function slackEventHandler(req: Request, res: Response) {
  // Verify request signature
  if (!slack.verifySignature(req)) {
    return res.status(401).send('Unauthorized');
  }

  const { type, event } = req.body;

  if (type === 'url_verification') {
    res.json({ challenge: req.body.challenge });
  } else if (type === 'event_callback') {
    handleSlackEvent(event);
    res.status(200).send('OK');
  }
}
```

## Testing Integrations

```typescript
// Test file
import { SlackClient } from './client';

describe('SlackClient', () => {
  it('should post message successfully', async () => {
    const slack = new SlackClient('xoxb-test-token');
    const result = await slack.postMessage({
      channel: '#test',
      text: 'Test message'
    });
    expect(result.ok).toBe(true);
  });
});
```

## Rate Limiting

Most APIs have rate limits. Handle gracefully:

```typescript
async function withRetry(fn: () => Promise<any>, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.status === 429) {
        // Rate limited, wait and retry
        const delay = Math.pow(2, i) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw error;
      }
    }
  }
}
```

## Environment Variables Template

```env
# GitHub
GITHUB_TOKEN=ghp_...
GITHUB_WEBHOOK_SECRET=...

# Google Calendar
GOOGLE_CLIENT_ID=...apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=...
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google/callback

# Microsoft
MICROSOFT_CLIENT_ID=...
MICROSOFT_CLIENT_SECRET=...
MICROSOFT_TENANT=common

# Zoom
ZOOM_ACCOUNT_ID=...
ZOOM_CLIENT_ID=...
ZOOM_CLIENT_SECRET=...

# Slack
SLACK_BOT_TOKEN=xoxb-...
SLACK_SIGNING_SECRET=...

# Workspace
WORKSPACE_API_KEY=...
```

---

For more information, see the [CoDev Unified Developer Workspace README](../README.md)

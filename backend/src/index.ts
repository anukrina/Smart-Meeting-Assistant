import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API Endpoints for Smart Meeting Assistant

// 1. getUpcomingMeetings() - Fetches upcoming meetings from user's calendar
app.get('/api/meetings/upcoming', async (req, res) => {
  try {
    // Mock data - replace with actual Google Calendar API integration
    const upcomingMeetings = [
      {
        id: 'meeting-1',
        title: 'Project Planning Meeting',
        date: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
        duration: 60,
        attendees: ['user1@example.com', 'user2@example.com'],
        description: 'Quarterly project planning and review',
        location: 'Conference Room A'
      },
      {
        id: 'meeting-2',
        title: 'Client Presentation',
        date: new Date(Date.now() + 172800000).toISOString(), // Day after tomorrow
        duration: 90,
        attendees: ['client@company.com'],
        description: 'Present new product features',
        location: 'Virtual Meeting'
      }
    ];
    
    res.json({ success: true, meetings: upcomingMeetings });
  } catch (error) {
    console.error('Error fetching upcoming meetings:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch meetings' });
  }
});

// 2. retrieveRelatedDocuments(meetingId) - Retrieves documents linked to the meeting
app.get('/api/meetings/:meetingId/documents', async (req, res) => {
  try {
    const { meetingId } = req.params;
    
    // Mock data - replace with actual Google Drive/Notion API integration
    const relatedDocuments = [
      {
        id: 'doc-1',
        title: 'Meeting Agenda',
        type: 'google-doc',
        url: 'https://docs.google.com/document/d/example1',
        lastModified: new Date().toISOString(),
        summary: 'Detailed agenda for the project planning meeting'
      },
      {
        id: 'doc-2',
        title: 'Previous Meeting Notes',
        type: 'notion-page',
        url: 'https://notion.so/example2',
        lastModified: new Date().toISOString(),
        summary: 'Notes from last week\'s planning session'
      },
      {
        id: 'doc-3',
        title: 'Project Timeline',
        type: 'google-sheet',
        url: 'https://sheets.google.com/example3',
        lastModified: new Date().toISOString(),
        summary: 'Updated project timeline and milestones'
      }
    ];
    
    res.json({ success: true, documents: relatedDocuments });
  } catch (error) {
    console.error('Error retrieving documents:', error);
    res.status(500).json({ success: false, error: 'Failed to retrieve documents' });
  }
});

// 3. generateSummary(content) - Processes data to produce concise summary
app.post('/api/summaries/generate', async (req, res) => {
  try {
    const { content, meetingId } = req.body;
    
    // Mock AI summarization - replace with actual OpenAI GPT integration
    const summary = {
      meetingId,
      summary: `Key points from ${meetingId || 'the meeting'}: \n\n` +
        `• Main objectives discussed\n` +
        `• Action items assigned to team members\n` +
        `• Decisions made and rationale\n` +
        `• Next steps and deadlines`,
      actionItems: [
        {
          id: 'action-1',
          task: 'Review project timeline',
          assignee: 'Team Lead',
          dueDate: new Date(Date.now() + 86400000).toISOString(),
          priority: 'high'
        },
        {
          id: 'action-2',
          task: 'Prepare presentation materials',
          assignee: 'Marketing Team',
          dueDate: new Date(Date.now() + 172800000).toISOString(),
          priority: 'medium'
        }
      ],
      keyPoints: [
        'Project is on track for Q4 delivery',
        'Budget approval received',
        'New team member onboarding scheduled'
      ],
      generatedAt: new Date().toISOString()
    };
    
    res.json({ success: true, summary });
  } catch (error) {
    console.error('Error generating summary:', error);
    res.status(500).json({ success: false, error: 'Failed to generate summary' });
  }
});

// OAuth endpoints for secure authentication
app.get('/api/auth/google', (req, res) => {
  // Google OAuth2 authorization endpoint
  res.json({ message: 'Google OAuth2 endpoint - implement OAuth flow' });
});

app.get('/api/auth/notion', (req, res) => {
  // Notion OAuth endpoint
  res.json({ message: 'Notion OAuth endpoint - implement OAuth flow' });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});
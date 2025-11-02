# Candidate Code

A modern platform for managing and tracking coding challenges for job candidates. Built with Next.js, TypeScript, Drizzle ORM, and PostgreSQL.

## Demo


[![Demo Video](https://img.youtube.com/vi/RXuY7Y0dp98/maxresdefault.jpg)](https://youtu.be/RXuY7Y0dp98)

**[▶️ Watch the full demo on YouTube](https://youtu.be/RXuY7Y0dp98)**

## Features

- 🔐 **Secure Authentication** - User login with session management
- 📝 **Challenge Management** - Create and manage coding challenges
- 👥 **Candidate Tracking** - Send challenges to candidates and track their progress
- ⏰ **Time Limits** - Set time limits for starting and completing challenges
- 📧 **Email Notifications** - Automatic email notifications via Resend
- 🔗 **Unique Links** - Each candidate gets a unique, secure link to access their challenge
- 📊 **Real-time Status** - Track candidate progress with real-time status updates
- 🎨 **Modern UI** - Beautiful, responsive interface built with Tailwind CSS and shadcn/ui

## Live Demo

Visit the live application: [https://candidatecode.vercel.app](https://candidatecode.vercel.app)

### Demo Credentials

- **Email:** `admin@admin.com`
- **Password:** `admin`

## How to Use

### 1. Login

Navigate to [https://candidatecode.vercel.app](https://candidatecode.vercel.app) and login with the demo credentials above.

### 2. Create a Challenge

1. Click on **"New Challenge"** in the navigation bar
2. Fill in the challenge details.
3. Click **"Create Challenge"**

### 3. Send Challenge to a Candidate

1. Navigate to your newly created challenge
2. Click **"Send to Candidate"**
3. Enter the candidate's details.
4. Click **"Send to Candidate"**

### 4. Candidate Receives Email

The candidate will receive an email notification (powered by **Resend**) containing:
- A welcome message with their name
- Challenge details
- A **unique, secure link** to access the challenge
- Time limit information

### 5. Candidate Views Challenge

When the candidate clicks the link, they can:
- View the challenge description
- See their remaining time to start
- Click **"Start Challenge"** to begin
- Once started, access the instructions and repository
- Track their time remaining to complete
- Submit the challenge when finished

### 6. Track Progress

As an admin, you can:
- View all your challenges in the dashboard
- See all candidates assigned to each challenge
- Monitor their status (notified, started, completed)
- Track timestamps for all actions

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Email**: Resend + React Email
- **Authentication**: Custom session-based auth
- **Deployment**: Vercel

## Future Improvements

Given more time, I would implement the following features:

### 1. **Automatic Repository Cloning**
- When a challenge is created, automatically clone the GitHub repository
- Store the cloned repo in a cloud storage service (e.g., AWS S3, Vercel Blob)
- Use GitHub API to automate the cloning process
- Cache repository templates for faster setup

### 2. **Unique Repository per Candidate**
- When a candidate is assigned, create a unique cloned repository for them
- Use GitHub API to create a private fork or new repository
- Generate unique access tokens for each candidate
- Automatically add the candidate as a collaborator with appropriate permissions
- Name repositories with a unique identifier (e.g., `challenge-name-candidate-token`)

### 3. **Push Detection & Monitoring**
- Implement GitHub webhooks to detect when candidates push code
- Store commit history and track progress in real-time
- Display commit timeline in the admin dashboard
- Show code diff and changes made by the candidate
- Track number of commits, files changed, and lines added/removed
- Real-time notifications when candidates push new code

### 4. **Advanced Analytics**
- Time spent on different parts of the challenge
- Commit frequency and patterns analysis
- Code complexity metrics (cyclomatic complexity, maintainability index)
- Candidate comparison dashboard with charts
- Success rate tracking per challenge
- Average completion times and benchmarks

### 5. **Team Collaboration**
- Multiple reviewers per candidate
- Internal notes and ratings system
- Collaborative decision-making tools
- Interview scheduling integration
- Team member permissions and roles
- Shared candidate evaluation forms

### 6. **Enhanced Notifications**
- Slack/Discord integration for team notifications
- Real-time push notifications in the web app
- Customizable email templates per organization
- Digest emails with daily/weekly summaries
- Candidate reminder emails before deadlines

### 7. **Repository Management**
- Automatic cleanup of old repositories after evaluation period
- Storage optimization and cost tracking
- Repository templates library for common challenges
- Version control for challenge repositories
- Automatic archiving of completed challenges
- Repository health checks and maintenance alerts

### 8. **Testing Integration**
- Automated test execution on candidate submissions
- Test coverage reporting with visual indicators
- Performance benchmarking against baseline
- Security vulnerability scanning
- Automated grading based on test results
- Integration with popular testing frameworks
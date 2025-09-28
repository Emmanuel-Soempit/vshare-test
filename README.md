# VMAP - Vision Mapping Demo

A comprehensive vision mapping application built with Next.js 14, allowing users to create, share, and export vision maps with drag-and-drop functionality.

## 🚀 Features

### Core Functionality
- **Interactive Map Editor**: Canvas/SVG-based editor with drag-and-drop nodes
- **Node Types**: Vision → Milestones → Tasks hierarchy
- **Rich Node Data**: Title, description, owner, due date, budget, status, progress
- **Real-time Collaboration**: Share maps with team members
- **Export Options**: PDF and PNG export functionality

### Templates
- **Personal Goals**: Life development and personal growth
- **Family Planning**: Family goals and financial planning
- **Business Strategy**: Company vision and strategic planning

### Sharing & Visibility
- **Private Maps**: Personal use only
- **Invite-only**: Share with specific collaborators
- **Public Maps**: Shareable via public URLs

### Notifications
- **Email Reminders**: Task due date notifications
- **Weekly Digests**: Progress summaries
- **Collaboration Invites**: Team member invitations

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js (Email/OTP)
- **Styling**: TailwindCSS + shadcn/ui
- **State Management**: Zustand
- **Email Service**: SendGrid
- **Export**: html2canvas + jsPDF
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- SendGrid account (for email notifications)
- Git

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd vmap
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Copy the environment template and configure your variables:

```bash
cp env.example .env.local
```

Update `.env.local` with your configuration:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/vmap"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# SendGrid
SENDGRID_API_KEY="your-sendgrid-api-key"
SENDGRID_FROM_EMAIL="noreply@yourdomain.com"

# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Database Setup

Initialize and migrate your database:

```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# (Optional) Seed the database
npx prisma db seed
```

### 5. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
vmap/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication
│   │   │   ├── maps/          # Map CRUD operations
│   │   │   └── reminders/     # Email notifications
│   │   ├── map/[id]/          # Public map viewing
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── ui/                # shadcn/ui components
│   │   ├── MapEditor.tsx      # Main map editor
│   │   ├── MapViewer.tsx      # Public map viewer
│   │   └── TemplateSelector.tsx # Template selection
│   └── lib/                   # Utilities and configurations
│       ├── auth.ts            # NextAuth configuration
│       ├── prisma.ts          # Database client
│       ├── store.ts           # Zustand state management
│       ├── templates.ts       # Template definitions
│       ├── export.ts          # Export functionality
│       └── email.ts           # Email service
├── prisma/
│   └── schema.prisma          # Database schema
├── public/                    # Static assets
└── README.md
```

## 🎨 Usage

### Creating a Vision Map

1. **Choose a Template**: Select from Personal, Family, or Business templates
2. **Add Nodes**: Click "Add Node" to create Vision, Milestone, or Task nodes
3. **Edit Nodes**: Click the edit icon to modify node details
4. **Connect Nodes**: Drag nodes to create hierarchical relationships
5. **Export**: Use PNG or PDF export buttons to save your map

### Node Types

- **Vision**: High-level goals and aspirations
- **Milestones**: Key achievements and checkpoints
- **Tasks**: Specific actionable items

### Sharing Maps

- **Private**: Only you can access
- **Invite-only**: Share with specific collaborators via email
- **Public**: Accessible via public URL (e.g., `/map/[id]`)

## 🔧 API Endpoints

### Maps
- `GET /api/maps` - List user's maps
- `POST /api/maps` - Create new map
- `GET /api/maps/[id]` - Get specific map
- `PUT /api/maps/[id]` - Update map
- `DELETE /api/maps/[id]` - Delete map

### Reminders
- `POST /api/reminders` - Create reminder
- `GET /api/reminders` - Process scheduled reminders (cron)

### Authentication
- `GET /api/auth/[...nextauth]` - NextAuth.js endpoints

## 🚀 Deployment

### Vercel Deployment

1. **Connect Repository**: Link your GitHub repository to Vercel
2. **Environment Variables**: Add all environment variables in Vercel dashboard
3. **Database**: Set up PostgreSQL database (recommend Vercel Postgres or Supabase)
4. **Deploy**: Vercel will automatically deploy on push to main branch

### Environment Variables for Production

```env
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="https://your-domain.vercel.app"
NEXTAUTH_SECRET="your-production-secret"
SENDGRID_API_KEY="your-sendgrid-key"
SENDGRID_FROM_EMAIL="noreply@yourdomain.com"
NEXT_PUBLIC_APP_URL="https://your-domain.vercel.app"
```

### Database Migration

```bash
# Run migrations in production
npx prisma migrate deploy
```

## 🔐 Authentication

The app uses NextAuth.js with email/OTP authentication:

1. User enters email address
2. Receives magic link via email
3. Clicks link to authenticate
4. Session is established

## 📧 Email Notifications

Configure SendGrid for email functionality:

1. Create SendGrid account
2. Generate API key
3. Set up domain authentication
4. Configure environment variables

Email types:
- **Task Reminders**: Due date notifications
- **Weekly Digests**: Progress summaries
- **Collaboration Invites**: Team member invitations

## 🧪 Development

### Database Management

```bash
# View database in Prisma Studio
npx prisma studio

# Reset database
npx prisma migrate reset

# Generate new migration
npx prisma migrate dev --name migration-name
```

### Code Quality

```bash
# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

## 🎯 Roadmap

- [ ] Real-time collaboration with WebSockets
- [ ] Advanced node customization
- [ ] Mobile app (React Native)
- [ ] Integration with project management tools
- [ ] Advanced analytics and reporting
- [ ] Team workspaces
- [ ] API for third-party integrations

---

Built with ❤️ using Next.js 14 and modern web technologies.
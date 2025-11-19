# PubQuery - Student Pub Events in Stockholm

A React + TypeScript application for discovering student pub events in Stockholm, powered by Sanity CMS.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Sanity

Create `.env` file:
```env
VITE_SANITY_PROJECT_ID=5ktxsesc
VITE_SANITY_DATASET=production
```

### 3. Set Up CORS

Go to [Sanity Manage](https://sanity.io/manage) → Select project `5ktxsesc` → API → CORS Origins

Add these origins:
- `http://localhost:5173` (for local development)
- `http://localhost:3333` (for local studio)
- Your production domain when deploying

### 4. Run the App

**Development:**
```bash
npm run dev                 # Start React app (localhost:5173)
```

**Sanity Studio:**
```bash
cd studio && npm run dev    # Start studio (localhost:3333)
```

## Content Management

### Adding Content in Sanity Studio

1. Start the studio: `cd studio && npm run dev`
2. Visit http://localhost:3333
3. Create content in this order:
   - **Organization** (e.g., THS, SUS)
   - **Venue** (e.g., Nymble, Kistan)
   - **Pub Event** (link organization + venue, set `visible: true`, date in future)
   - **Dinner Event** (optional)

**Important:**
- Documents must be **published** (not drafts) to appear in the app
- Pub events must have `visible: true` and a future date

### Content Types

- **Organizations** - Student organizations hosting events
- **Venues** - Physical locations for events
- **Pub Events** - Pub events with pricing, attendance, etc.
- **Dinner Events** - Dinner/sitting events with signup info

## Available Scripts

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint
npm run format           # Format code with Prettier

# Sanity Studio
npm run studio           # Start studio locally
npm run studio:deploy    # Deploy studio to Sanity hosting
npm run studio:build     # Build studio
```

## Project Structure

```
pubquery/
├── src/
│   ├── components/      # React components
│   ├── pages/           # Page components
│   ├── lib/
│   │   ├── sanity.ts           # Sanity client config
│   │   └── sanity-queries.ts   # GROQ queries
│   ├── types/           # TypeScript types
│   └── utils/           # Utility functions
├── studio/
│   ├── schemaTypes/     # Sanity content schemas
│   └── sanity.config.ts # Studio configuration
└── public/              # Static assets
```

## Troubleshooting

### Events Not Showing?

**Check:**
1. CORS origins configured in Sanity project settings
2. Event has `visible: true` in Sanity Studio
3. Event date is in the future
4. Event is published (not a draft)
5. Organization and Venue references are set
6. Browser console for errors (F12)

### Environment Variables Not Loading?

Restart dev server after changing `.env`:
```bash
# Stop server (Ctrl+C)
npm run dev
```

### CORS Errors?

Add your domain to CORS origins at https://sanity.io/manage

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Sanity CMS** - Content management
- **React Router** - Routing
- **date-fns** - Date utilities

## Migration Script

To import existing data from an API, see `scripts/migrate-to-sanity.ts`

## License

Private project

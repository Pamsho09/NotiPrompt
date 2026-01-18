# Teleprompter Notion

A professional teleprompter connected to Notion that allows you to read and control content from your Notion database with autoscroll, customizable controls, and fullscreen mode.

## 🚀 Features

- **Notion Integration**: Query and filter content from your Notion database
- **Smart Autoscroll**: Adjustable speed with automatic end-of-page detection
- **Customizable Controls**:
  - Scroll speed (5-220)
  - Font size (22-84)
  - Line height (1.2-2.2)
  - Horizontal margin (0-200px)
  - Mirror mode
- **Fullscreen Mode**: Clean interface with floating controls at the bottom
- **Advanced Filters**: By text, tags, status, type, and "ready" state
- **Block Conversion**: Transforms Notion blocks to formatted plain text
- **Custom Hooks**: Modular architecture with reusable logic

## 📋 Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun
- Notion account with API key
- Configured Notion database

## 🔧 Installation

1. **Clone the repository**:
```bash
git clone <your-repo>
cd telepromnter-notion
```

2. **Install dependencies**:
```bash
npm install
```

3. **Configure environment variables**:

Create a `.env.local` file in the project root:

```env
# Notion integration token
NOTION_TOKEN=secret_your_token_here

# Your Notion database ID
NOTION_DATABASE_ID=your_database_id_here

# Optional: enable debug logs
DEBUG_NOTION=1
```

### How to get NOTION_TOKEN:

1. Go to [https://www.notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Click "+ New integration"
3. Give it a name and select the workspace
4. Copy the "Internal Integration Token"

### How to get NOTION_DATABASE_ID:

1. Open your database in Notion
2. Click "..." (menu) → "Copy link to view"
3. The ID is in the URL: `https://notion.so/<workspace>/<DATABASE_ID>?v=...`
4. Copy only the DATABASE_ID part (32 hexadecimal characters)

### Configure permissions in Notion:

1. Open your database in Notion
2. Click "..." (menu) → "Connections" → "Connect to"
3. Select your created integration

## 🎯 Database Structure

Your Notion database should have these properties:

| Property | Type | Description |
|----------|------|-------------|
| `Title` or `Post` or `Name` | Title | Item title |
| `Content` | Rich Text | Main content |
| `Tags` | Multi-select | Tags for filtering |
| `Status` | Status or Select | Item status |
| `Type` | Select | Content type |
| `Ready` | Checkbox | Marks if ready |
| `Publish Date` | Date | Publication date |

## 🏃 Running

### Development mode:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production:
```bash
npm run build
npm start
```

### Linting:
```bash
npm run lint
```

## 📁 Project Structure

```
telepromnter-notion/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── notion/
│   │   │       ├── query/
│   │   │       │   └── route.ts      # API: query Notion items
│   │   │       └── blocks/
│   │   │           └── route.ts      # API: get page blocks
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                  # Main page
│   ├── components/
│   │   ├── FiltersSidebar.tsx        # Filters and item list
│   │   ├── TeleprompterControls.tsx  # Teleprompter controls
│   │   └── TeleprompterStage.tsx     # Display area
│   ├── hooks/
│   │   ├── useBlockContent.ts        # Hook: block fetching
│   │   ├── useFilters.ts             # Hook: filter state
│   │   ├── useItemsQuery.ts          # Hook: items query
│   │   └── useTeleprompter.ts        # Hook: controls and autoscroll
│   ├── types/
│   │   └── item.ts                   # Shared types
│   └── util/
│       └── notion.ts                 # Notion utilities (blocks → text)
├── .env.local                        # Environment variables (don't commit)
├── package.json
├── tsconfig.json
└── README.md
```

## 🔌 API Endpoints

### `GET /api/notion/query`

Query items from the Notion database with filters.

**Query Parameters:**
- `q` - Text search in title/content
- `tag` - Filter by tag
- `status` - Filter by status
- `type` - Filter by type
- `ready` - Only items marked as ready (`ready=1`)
- `pageSize` - Page size (1-100, default: 50)
- `start_cursor` - Pagination cursor

**Response:**
```json
{
  "items": [...],
  "next_cursor": "...",
  "has_more": true
}
```

### `GET /api/notion/blocks`

Get block content from a Notion page.

**Query Parameters:**
- `pageId` - Page ID (required)
- `preserveMarks` - Preserve markdown formatting (`true`/`false`)
- `trimExtraBlankLines` - Clean extra whitespace (default: `true`)

**Response:**
```json
{
  "content": "...",
  "has_more": false,
  "next_cursor": null
}
```

## 🎨 Application Usage

### Filter Panel (Left)
- **Search**: Search in title and content
- **Filters**: By tag, status, type
- **Ready Only**: Show only marked items
- **Item List**: Click to select

### Teleprompter Controls (Top/Floating)
- **▶ Play / ⏸ Pause**: Start/pause autoscroll
- **⟲ Reset**: Reset position to start
- **⇄ Mirror**: Enable mirror mode (horizontal flip)
- **⛶ Fullscreen**: Fullscreen mode
- **Speed**: Adjust scroll speed
- **Font**: Adjust font size
- **Line Height**: Adjust spacing between lines
- **Margin**: Adjust horizontal padding

### Keyboard Shortcuts
- `ESC` - Exit fullscreen
- Manual scroll interrupts autoplay

## 🏗️ Custom Hooks

### `useFilters()`
Manages the state of all search filters.

### `useItemsQuery(params)`
Queries items from Notion with filter parameters.

### `useTeleprompter()`
Controls playback, speed, font, margins, fullscreen, and autoscroll.

### `useBlockContent()`
Fetches detailed block content from Notion for an item.

## 🛠️ Technologies

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19
- **Language**: TypeScript 5
- **Styling**: CSS-in-JS inline styles
- **API**: Notion API v2022-06-28
- **Deployment**: Vercel-ready

## 🐛 Troubleshooting

### Error: "NOTION_TOKEN is missing"
Make sure you have the `.env.local` file with the correct variables.

### Error: "Notion API request failed"
- Verify that the integration has access to the database
- Confirm that the `NOTION_DATABASE_ID` is correct
- Check the integration permissions

### Items don't load
- Review your database structure
- Verify that properties match the expected ones
- Enable `DEBUG_NOTION=1` to see detailed logs

### Autoscroll doesn't work
- Make sure you have selected content
- Verify that the element with `id="stage"` exists

## 📝 Development Notes

- The project uses **strict TypeScript** without `any` types
- Architecture based on **custom hooks** for reusability
- API routes with **robust error handling**
- **Fully typed** components with React.CSSProperties

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is for private use.

## 🙋 Support

For issues or questions, open an issue in the repository.

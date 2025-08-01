# DevConnect - Developer Directory

A modern web application for connecting developers and showcasing their profiles. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 📋 **View Developer Profiles**: Browse through a comprehensive list of developer profiles
- ➕ **Add New Developers**: Easy-to-use form for adding new developer profiles
- ✏️ **Edit Developer Profiles**: Modify existing developer information and details
- 👤 **Individual Developer Pages**: Detailed view of each developer's information, skills, and contact details
- 🗑️ **Delete Profiles**: Remove developer profiles when needed (optional feature)
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- ⚡ **Fast Performance**: Built with Next.js for optimal loading speeds

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Ready for Vercel, Netlify, or any Node.js hosting platform

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

```bash
npm run build
npm run start
```

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── api/            # API routes
│   ├── developer/      # Individual developer pages
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # Reusable UI components
├── lib/               # Utility functions and data
└── types/             # TypeScript type definitions
```

## Features in Detail

### Developer Profiles
Each developer profile includes:
- Personal information (name, email, location)
- Professional details (experience level, bio)
- Technical skills
- Social links (GitHub, LinkedIn, Portfolio)
- Profile avatar

### API Endpoints
- `GET /api/developers` - Fetch all developers
- `POST /api/developers` - Add a new developer
- `PUT /api/developers?id=<id>` - Update an existing developer
- `DELETE /api/developers?id=<id>` - Delete a developer

## Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ for the developer community

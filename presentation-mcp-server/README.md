# Presentation MCP Server

Professional PowerPoint presentation generator for Claude Code with designer-quality output.

## Features

- **Professional Templates**: Modern Minimal, Corporate Blue, and Creative Gradient designs
- **Multiple Slide Layouts**: Title, bullets, two-column, section, and blank slides
- **Data Visualization**: Bar, column, line, pie, and area charts
- **Image Support**: Local files and URLs with flexible positioning
- **AI-Powered Content**: Natural language to professional slides
- **Designer Quality**: Consistent typography, colors, spacing, and alignment

## Installation

1. Navigate to the plugin directory:
```bash
cd presentation-mcp-server
```

2. Install dependencies:
```bash
npm install
```

3. Build the TypeScript project:
```bash
npm run build
```

## Configuration

Add the MCP server to your Claude Code configuration file.

### For Windows:
Edit `%APPDATA%\Claude\claude_desktop_config.json` or `.claude/mcp_settings.json`:

```json
{
  "mcpServers": {
    "presentation": {
      "command": "node",
      "args": ["C:\\Users\\adminlocal\\Documents\\Plugin Clode Code\\presentation-mcp-server\\dist\\index.js"]
    }
  }
}
```

### For macOS/Linux:
Edit `~/.claude/mcp_settings.json`:

```json
{
  "mcpServers": {
    "presentation": {
      "command": "node",
      "args": ["/path/to/presentation-mcp-server/dist/index.js"]
    }
  }
}
```

## Usage

Once configured, you can use natural language with Claude Code to create presentations:

### Create a Presentation
```
Create a presentation titled "Q2 2026 Results" with the corporate blue template
```

### Add Slides
```
Add a bullet slide with title "Key Achievements" and content:
- Revenue increased 52%
- Launched 3 new products
- Expanded to 5 new markets
```

### Add Charts
```
Add a bar chart showing quarterly revenue: Q1: 2.5M, Q2: 3.8M, Q3: 4.2M, Q4: 5.1M
```

### Add Images
```
Add an image from ./logo.png centered on the slide
```

### Save Presentation
```
Save the presentation to ./Q2_Results.pptx
```

## Available Tools

### create_presentation
Creates a new presentation with a title slide.

**Parameters:**
- `title` (required): Presentation title
- `author` (optional): Author name (default: "Claude Code")
- `template` (optional): Template name - modern-minimal, corporate-blue, creative-gradient
- `outputPath` (optional): Output file path

**Returns:** Presentation ID for use with other tools

### add_slide
Adds a slide with specified layout and content.

**Parameters:**
- `presentationId` (required): ID from create_presentation
- `slideType` (required): title, bullets, two-column, section, or blank
- `title` (optional): Slide title
- `content` (optional): Slide content (supports markdown bullets)
- `subtitle` (optional): Subtitle for title/section slides
- `template` (optional): Template name

### add_chart
Adds a chart slide with data visualization.

**Parameters:**
- `presentationId` (required): Presentation ID
- `chartType` (required): bar, column, line, pie, or area
- `title` (optional): Chart title
- `data` (required): Array of data series with name, labels, and values
- `template` (optional): Template name

**Example data:**
```json
[
  {
    "name": "Revenue",
    "labels": ["Q1", "Q2", "Q3", "Q4"],
    "values": [2.5, 3.8, 4.2, 5.1]
  }
]
```

### add_image
Adds an image slide.

**Parameters:**
- `presentationId` (required): Presentation ID
- `imagePath` (required): Local file path or URL
- `title` (optional): Slide title
- `position` (optional): center, left, or right
- `x`, `y`, `w`, `h` (optional): Custom positioning
- `template` (optional): Template name

### save_presentation
Saves the presentation to a file.

**Parameters:**
- `presentationId` (required): Presentation ID
- `outputPath` (optional): Output file path

### list_templates
Lists all available templates.

## Templates

### Modern Minimal
Clean, professional design with generous whitespace and subtle colors. Perfect for corporate presentations and business proposals.

### Corporate Blue
Traditional business template with blue color scheme. Ideal for formal presentations and executive reports.

### Creative Gradient
Vibrant, modern design with gradient accents. Great for creative pitches and innovative product launches.

## Development

### Build
```bash
npm run build
```

### Watch Mode
```bash
npm run watch
```

### Start Server
```bash
npm start
```

## File Structure

```
presentation-mcp-server/
├── src/
│   ├── index.ts                    # MCP server entry point
│   ├── tools/
│   │   ├── create-presentation.ts  # Presentation creation
│   │   ├── add-slide.ts           # Slide management
│   │   ├── add-chart.ts           # Chart generation
│   │   └── add-image.ts           # Image handling
│   ├── templates/
│   │   ├── modern-minimal.ts      # Modern Minimal template
│   │   ├── corporate-blue.ts      # Corporate Blue template
│   │   ├── creative-gradient.ts   # Creative Gradient template
│   │   └── template-registry.ts   # Template management
│   ├── generators/
│   │   ├── content-generator.ts   # Content parsing
│   │   └── layout-engine.ts       # Layout calculations
│   └── utils/
│       ├── color-schemes.ts       # Color definitions
│       └── typography.ts          # Typography styles
├── dist/                          # Compiled JavaScript
├── package.json
├── tsconfig.json
└── README.md
```

## Troubleshooting

### Server not connecting
- Verify the path in your MCP settings is correct
- Ensure the project is built (`npm run build`)
- Check that Node.js is installed and in your PATH

### Images not loading
- Verify image file paths are correct
- For URLs, ensure you have internet connectivity
- Check file permissions for local images

### Charts not displaying correctly
- Ensure data arrays have matching lengths for labels and values
- Verify numeric values are valid numbers, not strings

## License

MIT

## Support

For issues and feature requests, please contact the development team or file an issue in the project repository.

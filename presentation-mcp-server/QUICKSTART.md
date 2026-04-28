# Quick Start Guide

## Installation Steps

1. **Build the plugin** (already done):
   ```bash
   cd presentation-mcp-server
   npm install
   npm run build
   ```

2. **Configure Claude Code**:
   
   Add this configuration to your Claude Code MCP settings file:
   
   **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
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

3. **Restart Claude Code** to load the new MCP server

## Quick Test

Once configured, try these commands in Claude Code:

### Example 1: Simple Presentation
```
Create a presentation titled "My First Presentation" with modern minimal template
```

### Example 2: Add Content Slides
```
Add a bullet slide with title "Key Points" and content:
- First important point
- Second important point
- Third important point
```

### Example 3: Add a Chart
```
Add a bar chart showing sales data:
Q1: 100, Q2: 150, Q3: 200, Q4: 250
```

### Example 4: Save the Presentation
```
Save the presentation to ./my_presentation.pptx
```

## Available Templates

- **modern-minimal**: Clean, professional design (default)
- **corporate-blue**: Traditional business template
- **creative-gradient**: Vibrant, modern design

## Slide Types

- **title**: Title slide with main title and subtitle
- **bullets**: Content slide with bullet points
- **two-column**: Two-column layout for comparisons
- **section**: Section divider slide
- **blank**: Empty slide for custom content

## Chart Types

- **bar**: Horizontal bar chart
- **column**: Vertical column chart
- **line**: Line chart for trends
- **pie**: Pie chart for proportions
- **area**: Area chart for cumulative data

## Tips

1. Use natural language - Claude will understand your intent
2. You can create multiple presentations in one session
3. Images can be local files or URLs
4. All slides follow the template's design system automatically
5. Save your presentation when done to generate the .pptx file

## Troubleshooting

**Plugin not showing up?**
- Verify the path in your config matches the actual location
- Restart Claude Code after adding the configuration
- Check that the build completed successfully

**Errors when creating presentations?**
- Ensure you have write permissions in the output directory
- For images, verify file paths are correct
- For URLs, check your internet connection

## Next Steps

Check the full [README.md](README.md) for detailed documentation on all features and API reference.

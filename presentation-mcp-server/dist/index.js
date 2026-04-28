#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { presentationManager } from './tools/create-presentation.js';
import { slideManager } from './tools/add-slide.js';
import { chartManager } from './tools/add-chart.js';
import { imageManager } from './tools/add-image.js';
import { templateRegistry } from './templates/template-registry.js';
const server = new Server({
    name: 'presentation-mcp-server',
    version: '1.0.0'
}, {
    capabilities: {
        tools: {}
    }
});
const tools = [
    {
        name: 'create_presentation',
        description: 'Create a new PowerPoint presentation with professional design template',
        inputSchema: {
            type: 'object',
            properties: {
                title: {
                    type: 'string',
                    description: 'Presentation title'
                },
                author: {
                    type: 'string',
                    description: 'Author name (optional, defaults to "Claude Code")'
                },
                template: {
                    type: 'string',
                    description: 'Template name: modern-minimal, corporate-blue, or creative-gradient (optional, defaults to modern-minimal)',
                    enum: ['modern-minimal', 'corporate-blue', 'creative-gradient']
                },
                outputPath: {
                    type: 'string',
                    description: 'Output file path (optional, auto-generated from title if not provided)'
                }
            },
            required: ['title']
        }
    },
    {
        name: 'add_slide',
        description: 'Add a slide to an existing presentation with specified layout and content',
        inputSchema: {
            type: 'object',
            properties: {
                presentationId: {
                    type: 'string',
                    description: 'Presentation ID returned from create_presentation'
                },
                slideType: {
                    type: 'string',
                    description: 'Type of slide layout',
                    enum: ['title', 'bullets', 'two-column', 'section', 'blank']
                },
                title: {
                    type: 'string',
                    description: 'Slide title (optional)'
                },
                content: {
                    type: 'string',
                    description: 'Slide content - supports markdown bullets. For two-column, separate with | or use left: and right: prefixes'
                },
                subtitle: {
                    type: 'string',
                    description: 'Subtitle for title or section slides (optional)'
                },
                template: {
                    type: 'string',
                    description: 'Template name (optional, defaults to modern-minimal)',
                    enum: ['modern-minimal', 'corporate-blue', 'creative-gradient']
                }
            },
            required: ['presentationId', 'slideType']
        }
    },
    {
        name: 'add_chart',
        description: 'Add a chart slide with data visualization',
        inputSchema: {
            type: 'object',
            properties: {
                presentationId: {
                    type: 'string',
                    description: 'Presentation ID'
                },
                chartType: {
                    type: 'string',
                    description: 'Type of chart',
                    enum: ['bar', 'column', 'line', 'pie', 'area']
                },
                title: {
                    type: 'string',
                    description: 'Chart title (optional)'
                },
                data: {
                    type: 'array',
                    description: 'Chart data series',
                    items: {
                        type: 'object',
                        properties: {
                            name: {
                                type: 'string',
                                description: 'Series name'
                            },
                            labels: {
                                type: 'array',
                                items: { type: 'string' },
                                description: 'Data labels (x-axis)'
                            },
                            values: {
                                type: 'array',
                                items: { type: 'number' },
                                description: 'Data values (y-axis)'
                            }
                        },
                        required: ['name', 'labels', 'values']
                    }
                },
                template: {
                    type: 'string',
                    description: 'Template name (optional)',
                    enum: ['modern-minimal', 'corporate-blue', 'creative-gradient']
                }
            },
            required: ['presentationId', 'chartType', 'data']
        }
    },
    {
        name: 'add_image',
        description: 'Add an image slide to the presentation',
        inputSchema: {
            type: 'object',
            properties: {
                presentationId: {
                    type: 'string',
                    description: 'Presentation ID'
                },
                imagePath: {
                    type: 'string',
                    description: 'Local file path or URL to image'
                },
                title: {
                    type: 'string',
                    description: 'Slide title (optional)'
                },
                position: {
                    type: 'string',
                    description: 'Image position preset (optional, defaults to center)',
                    enum: ['center', 'left', 'right']
                },
                x: {
                    type: 'string',
                    description: 'Custom x position (optional, overrides position preset)'
                },
                y: {
                    type: 'string',
                    description: 'Custom y position (optional)'
                },
                w: {
                    type: 'string',
                    description: 'Custom width (optional)'
                },
                h: {
                    type: 'string',
                    description: 'Custom height (optional)'
                },
                template: {
                    type: 'string',
                    description: 'Template name (optional)',
                    enum: ['modern-minimal', 'corporate-blue', 'creative-gradient']
                }
            },
            required: ['presentationId', 'imagePath']
        }
    },
    {
        name: 'save_presentation',
        description: 'Save the presentation to a file',
        inputSchema: {
            type: 'object',
            properties: {
                presentationId: {
                    type: 'string',
                    description: 'Presentation ID'
                },
                outputPath: {
                    type: 'string',
                    description: 'Output file path (optional, uses path from create_presentation if not provided)'
                }
            },
            required: ['presentationId']
        }
    },
    {
        name: 'list_templates',
        description: 'List all available presentation templates',
        inputSchema: {
            type: 'object',
            properties: {}
        }
    }
];
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return { tools };
});
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    try {
        const { name, arguments: args } = request.params;
        switch (name) {
            case 'create_presentation': {
                const result = presentationManager.createPresentation(args);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2)
                        }
                    ]
                };
            }
            case 'add_slide': {
                const result = slideManager.addSlide(args);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2)
                        }
                    ]
                };
            }
            case 'add_chart': {
                const result = chartManager.addChart(args);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2)
                        }
                    ]
                };
            }
            case 'add_image': {
                const result = await imageManager.addImage(args);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2)
                        }
                    ]
                };
            }
            case 'save_presentation': {
                const { presentationId, outputPath } = args;
                const path = await presentationManager.savePresentation(presentationId, outputPath);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify({
                                success: true,
                                message: `Presentation saved to ${path}`,
                                path
                            }, null, 2)
                        }
                    ]
                };
            }
            case 'list_templates': {
                const templates = templateRegistry.list().map(t => ({
                    name: t.name,
                    displayName: t.displayName
                }));
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify({ templates }, null, 2)
                        }
                    ]
                };
            }
            default:
                throw new Error(`Unknown tool: ${name}`);
        }
    }
    catch (error) {
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        success: false,
                        error: error instanceof Error ? error.message : String(error)
                    }, null, 2)
                }
            ],
            isError: true
        };
    }
});
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('Presentation MCP Server running on stdio');
}
main().catch((error) => {
    console.error('Server error:', error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map
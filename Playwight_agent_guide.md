Playwright Test Agents
Official Documentation: https://playwright.dev/docs/test-agents
Introduction
Playwright Test Agents are AI-powered assistants introduced in Playwright that automate the complete
test automation workflow. Instead of manually creating, maintaining, and fixing test scripts, these agents
perform the work using natural language prompts.
Playwright provides three built-in Test Agents:
Planner – Explores the application and creates a test plan.
Generator – Converts the test plan into Playwright test scripts.
Healer – Executes the tests and automatically repairs failing tests.
Playwright Test Agent Workflow
┌──────────────────────────────┐
│ Playwright Planner │
│ Explore Application │
│ Create Test Plan (.md) │
└──────────────┬───────────────┘
│
▼
┌──────────────────────────────┐
│ Playwright Generator │
│ Convert Test Plan │
│ into Playwright Tests │
└──────────────┬───────────────┘
│
▼
┌──────────────────────────────┐
│ Playwright Healer │
│ Run Tests │
│ Detect Failures │
│ Auto Repair Tests │
└──────────────────────────────┘
Environment Setup
Prerequisites
Before using Playwright Test Agents, make sure the following software is installed.
1. Install Visual Studio Code
Install the latest version of Visual Studio Code.
2. Enable GitHub Copilot
Playwright Test Agents currently work inside VS Code using GitHub Copilot.
3. Install Playwright
Install Playwright along with the required browsers.
npm init playwright@latest
4. Install Playwright Test Agents
Run the following command inside your Playwright project:
npx playwright init-agents --loop=vscode
After the installation completes, Playwright automatically:
Installs the Test Agents
Installs the Playwright MCP Server
Creates the required configuration files
Updates the project structure
Agent 1 – Playwright Test Planner
Purpose
The Planner Agent explores your web application and generates a detailed test plan in Markdown
format.

of 8
−

+
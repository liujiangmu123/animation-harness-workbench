---
name: manage-storyboard-projects
description: Open the local Codex Storyboard workbench and create, find, inspect, or advance storyboard projects through MCP. Use when the user mentions @codex-storyboard, asks to open the storyboard app, create or inspect a video project, generate a script, check production progress, choose a visual style, extract a style from an image, or search the SFX library.
---

# Manage Storyboard Projects

Use the `codex_storyboard_mcp` tools. Do not edit `.storyboard-data` directly and do not use browser automation for project operations.

## Open

Call `open_storyboard`. Return its clickable local URL. The plugin launcher starts the current workbench on port 3107 when needed.

## Projects

1. Call `list_projects` when the project id is unknown.
2. Call `create_project` to create a project. Use `generateScript: false` when the user wants to review the empty project first; otherwise allow the default script generation.
3. Call `generate_script` for a new or rewritten script. Use `mode: science` for science explainers.
4. Call `get_project` for shot details and `get_pipeline_status` for the next production step.

## Libraries

- Call `list_styles` before choosing a `styleId`.
- Call `extract_style` only when the user supplied a reference image and requested extraction.
- Call `search_sfx` for sound-effect discovery.

Keep results concise. Never claim that a project, script, or style was created until the MCP tool succeeds.

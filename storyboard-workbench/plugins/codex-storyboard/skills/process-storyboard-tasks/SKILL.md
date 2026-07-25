---
name: process-storyboard-tasks
description: Process Codex Storyboard asset and final-render tasks through MCP. Use when the user mentions @codex-storyboard and asks to list, claim, generate, retry, complete, fail, or return storyboard assets, process the Codex task queue, generate one shot, or create a final video render.
---

# Process Storyboard Tasks

Process exactly one task at a time:

1. Call `list_tasks`, then `claim_next_task`.
2. Call `get_task` and read the complete task JSON before generating.
3. Put `rejectionReason` first when present. Treat every `cast` appearance, wardrobe, and trait as locked. Append `style.promptKit.styleSuffix` verbatim.
4. Follow `narration`, `beats`, `shotMotion`, and seam specifications. Beats override prose timing notes.
5. Write only to `assets/<shotId>/` for an asset task or `renders/` for a final-render task. Never overwrite an existing asset.
6. Verify the output file, then call `complete_task`. On failure, call `fail_task` with the failed step and a concrete recovery action.

Do not claim a second task until the current task is completed or failed. Do not process tasks assigned to an unavailable generator.

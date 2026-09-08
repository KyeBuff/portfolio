---
name: create-component
description: Create an accessible Astro Preact component from a Figma design.
---

# Create an Astro Preact Component

Create a production-ready, accessible Astro component using Preact for interactive behavior. Follow this workflow exactly.

## 1. Gather requirements before building

Ask the user these questions before inspecting the design or writing files:

1. What should the component be called? Require a valid PascalCase component name, and use that name consistently for the Astro and Preact files.
2. What is the Figma Layer link for the component? Ask for the link to the specific Figma layer or frame, not only the file URL. Use the connected Figma MCP tools to inspect the design, including its layout, typography, colors, spacing, states, assets, and responsive behavior.
3. Are there any other requirements before we begin? Wait for the answer. Capture behavior, content, breakpoints, browser support, data/API needs, localization, analytics, keyboard interactions, and any project-specific constraints.

Do not create or modify component files until all three answers are available. If the user does not have a Figma link, explain that the design cannot be pulled from Figma MCP and ask whether they want to proceed from a written description instead. Do not invent missing design details without confirming them.

## 2. Create a worktree and inspect the local project

After requirements are confirmed:

- Call `EnterWorktree` to create an isolated worktree for this component, passing a `name` that includes the component name (e.g. `component-<component-name>`). Do this before any files are inspected or written. This switches the session into the new worktree for the remainder of the workflow.
- Inspect the existing Astro and Preact setup, package scripts, TypeScript configuration, and nearby component conventions.
- Check whether Preact and the Astro Preact integration are already configured. Reuse the existing setup and patterns; do not add a second framework or duplicate configuration.
- Inspect the Figma layer with Figma MCP. If the MCP call fails, report the failure and ask for a replacement link or permission to continue from the available requirements.
- Resolve the component’s output path before writing. All new or changed implementation files must be inside this worktree. Preserve the project’s established folder structure.

## 3. Build the component

Implement the component as an Astro wrapper with a Preact component only where client-side interaction is needed. Keep static content server-rendered when possible. Follow the project’s existing TypeScript, styling, naming, and import conventions.

The implementation must satisfy WCAG 2.2 AA:

- Use semantic HTML and the correct heading, landmark, list, form, and button elements.
- Provide an accessible name and role for every interactive control. Prefer native controls over ARIA recreations.
- Make the complete keyboard workflow usable, with logical focus order, visible focus indicators, no keyboard trap, and sensible Escape behavior for dismissible UI.
- Use ARIA only when native HTML cannot express the behavior. Keep expanded, selected, pressed, disabled, and current states synchronized with the UI.
- Associate labels, descriptions, validation messages, and errors programmatically. Do not rely on color, hover, placeholder text, or visual position alone to convey meaning.
- Meet AA contrast requirements for text, meaningful graphics, controls, and focus indicators. Ensure content remains usable at 200% zoom and reflow does not require two-dimensional scrolling at narrow widths.
- Provide useful text alternatives for meaningful images and mark decorative images appropriately. Ensure motion, animations, and transitions do not hide or replace essential content.
- Respect `prefers-reduced-motion: reduce`: disable or substantially reduce non-essential animation and smooth scrolling. Do not remove required state changes or feedback. Make the default interaction usable without motion as well.
- Ensure touch targets and spacing are practical, text can resize without clipping, and dynamic updates are announced appropriately without excessive live-region noise.

When the design conflicts with WCAG 2.2 AA, preserve the accessible behavior and document the necessary visual deviation in the implementation notes or final response.

## 4. Validate before finishing

- Run the project’s relevant typecheck, lint, build, and focused test commands.
- Verify the component at narrow and wide viewports, with keyboard-only navigation, visible focus, zoom/text resizing, and reduced motion enabled.
- Check the browser accessibility tree or an equivalent automated accessibility check when available.
- Confirm that no files outside the worktree created in step 2 were created or modified by this skill.
- Summarize the created files, the Figma layer used, any assumptions, accessibility decisions, validation performed, and any unresolved requirements. Note that the work remains in the worktree until the user asks to exit it (`ExitWorktree`, keeping or removing it).

Never claim that a Figma design was inspected, an accessibility check passed, or a command succeeded unless it was actually performed.

# OS Week Material Links Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the three operating-systems attachments to Week 2 and Week 3 of the OS course schedule without changing the existing real-analysis work.

**Architecture:** Keep the attachments in Astro's existing `public/static_files` directory and add root-relative Markdown links in the OS course MDX file. Add one focused Node test that verifies both the week-to-file mapping and the existence of every linked attachment.

**Tech Stack:** Astro 4, MDX, Node.js built-in test runner

---

### Task 1: Add a failing OS material-link test

**Files:**
- Create: `test/os-material-links.test.mjs`
- Read: `src/content/courses/OS-2026-fall.mdx`
- Read: `public/static_files/2024210214023 徐嘉宁.docx`
- Read: `public/static_files/2024210214023_徐嘉宁_实验一.docx`
- Read: `public/static_files/实验一：进程调度.zip`

- [ ] **Step 1: Write the focused test**

```js
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const coursePage = readFileSync(
  new URL('../src/content/courses/OS-2026-fall.mdx', import.meta.url),
  'utf8',
);

const weeklyMaterials = [
  {
    week: '2. 了解 Linux 命令',
    links: ['/static_files/2024210214023%20徐嘉宁.docx'],
  },
  {
    week: '3. 进程调度实验',
    links: [
      '/static_files/2024210214023_徐嘉宁_实验一.docx',
      '/static_files/实验一：进程调度.zip',
    ],
  },
];

test('publishes OS materials under their assigned weeks', () => {
  for (const { week, links } of weeklyMaterials) {
    assert.equal(coursePage.includes(week), true, `${week} must appear in the schedule`);

    for (const link of links) {
      assert.equal(coursePage.includes(link), true, `${link} must be linked from its week`);
      assert.equal(
        existsSync(new URL(`../public${decodeURIComponent(link)}`, import.meta.url)),
        true,
        `${link} must exist in public/static_files`,
      );
    }
  }
});
```

- [ ] **Step 2: Run the test and verify the missing Week 3 entry fails**

Run: `node --test test/os-material-links.test.mjs`

Expected: FAIL because `src/content/courses/OS-2026-fall.mdx` does not yet contain `3. 进程调度实验` or any of the three attachment links.

### Task 2: Link the files from the OS schedule

**Files:**
- Modify: `src/content/courses/OS-2026-fall.mdx:13-14`
- Test: `test/os-material-links.test.mjs`

- [ ] **Step 1: Replace the two schedule entries with linked Week 2/3 entries**

```md
1. 操作系统概述｜环境初始化
2. 了解 Linux 命令｜[课程资料](/static_files/2024210214023%20徐嘉宁.docx)
3. 进程调度实验｜[实验报告](/static_files/2024210214023_徐嘉宁_实验一.docx)｜[实验代码](/static_files/实验一：进程调度.zip)
```

Use `%20` for the space in the first URL while keeping the actual filename unchanged. Update the corresponding first expected test link to `/static_files/2024210214023%20徐嘉宁.docx`; when checking that file, decode the URL path before resolving it under `public`.

- [ ] **Step 2: Run the focused test**

Run: `node --test test/os-material-links.test.mjs`

Expected: PASS with one passing test and zero failures.

- [ ] **Step 3: Commit the OS page, test, attachments, and plan only**

```powershell
git add -- 'src/content/courses/OS-2026-fall.mdx' 'test/os-material-links.test.mjs' 'public/static_files/2024210214023 徐嘉宁.docx' 'public/static_files/2024210214023_徐嘉宁_实验一.docx' 'public/static_files/实验一：进程调度.zip' 'docs/superpowers/plans/2026-10-23-os-week-material-links.md'
git diff --cached --check
git commit -m "feat: add OS weekly materials"
```

Expected: the commit includes only the OS page, the OS test, the three OS attachments, and this implementation plan. The real-analysis page and PDF remain untracked/unstaged as applicable.

### Task 3: Verify and push

**Files:**
- Verify: `src/content/courses/OS-2026-fall.mdx`
- Verify: `dist/`

- [ ] **Step 1: Run the full test suite**

Run: `npm test`

Expected: all Node tests pass with zero failures.

- [ ] **Step 2: Build the production site**

Run: `npm run build`

Expected: Astro exits successfully and generates the site in `dist/`.

- [ ] **Step 3: Confirm build output contains the links and attachments**

```powershell
rg -n "2024210214023|实验一：进程调度" dist
Test-Path -LiteralPath 'dist/static_files/2024210214023 徐嘉宁.docx'
Test-Path -LiteralPath 'dist/static_files/2024210214023_徐嘉宁_实验一.docx'
Test-Path -LiteralPath 'dist/static_files/实验一：进程调度.zip'
```

Expected: the generated OS page contains all three link targets, and every `Test-Path` call prints `True`.

- [ ] **Step 4: Verify scope and push `main`**

```powershell
git status --short
git show --stat --oneline HEAD
git push origin main
```

Expected: the status still shows only the pre-existing real-analysis work outside the commit, the latest commit contains only the planned OS files, and `origin/main` advances successfully.

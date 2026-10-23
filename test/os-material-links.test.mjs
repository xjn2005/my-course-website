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

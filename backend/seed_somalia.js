/* Disabled: the old script deleted every package. Import reviewed destination data into an isolated database using an explicit, non-destructive migration. */
console.error('Destructive seeding disabled. See docs/PHASE1.md.');
process.exitCode = 1;

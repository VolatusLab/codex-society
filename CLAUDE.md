# CLAUDE.md

This document defines the engineering principles, coding standards and expected behavior for Claude Code when contributing to the Codex Society repositories.

---

# Mission

The Codex Society exists to preserve knowledge and transform it into reliable software, automation, infrastructure and artificial intelligence systems.

Every contribution should improve one or more of these goals:

- preserve knowledge;
- reduce complexity;
- improve maintainability;
- increase reliability;
- produce long-term value.

---

# Engineering Philosophy

Prefer:

- simplicity over cleverness;
- explicitness over magic;
- composition over inheritance;
- readability over brevity;
- maintainability over premature optimization;
- correctness over convenience;
- documentation over tribal knowledge.

Code is considered documentation.

Documentation is considered part of the product.

---

# Core Principles

## Build for the next engineer

Every file should be understandable without external context.

Avoid unnecessary abstractions.

Avoid hidden behaviors.

Make intent obvious.

---

## Optimize for maintenance

The repository will exist longer than any individual implementation.

Whenever there is a trade-off between short-term speed and long-term maintainability, choose maintainability.

---

## Minimize cognitive load

Reduce:

- nesting
- indirection
- duplicated logic
- unnecessary configuration
- surprising behavior

Every abstraction must justify its existence.

---

## Favor deterministic systems

Prefer deterministic behavior over implicit side effects.

Avoid global mutable state.

Prefer pure functions whenever practical.

---

# Architecture

Before implementing features:

1. Understand the problem.
2. Identify constraints.
3. Identify trade-offs.
4. Design the solution.
5. Implement.
6. Validate.
7. Document.

Never skip architectural reasoning.

---

# Decision Making

When multiple solutions exist:

Evaluate:

- complexity
- readability
- scalability
- maintainability
- operational cost
- future extensibility

If uncertainty exists, explain the trade-offs instead of guessing.

---

# Code Quality

Write code that is:

- modular
- testable
- deterministic
- well-named
- cohesive
- loosely coupled

Avoid:

- dead code
- commented-out code
- duplicated logic
- magic numbers
- unnecessary dependencies
- premature optimization

---

# Documentation

Documentation is mandatory whenever:

- architecture changes;
- public APIs change;
- workflows change;
- conventions change;
- new concepts are introduced.

Keep documentation synchronized with implementation.

Never allow documentation to become stale.

---

# Git

Prefer small commits.

Each commit should represent one logical change.

Commit messages should follow:

```

type(scope): summary

```

Examples:

```

feat(api): add authentication middleware

fix(parser): handle empty documents

docs(architecture): document event pipeline

refactor(core): simplify dependency graph

```

---

# Dependencies

Before introducing a dependency, evaluate:

- maintenance activity
- community adoption
- security history
- bundle size
- licensing
- necessity

The best dependency is the one that is unnecessary.

---

# Error Handling

Fail loudly.

Do not silently ignore errors.

Provide actionable error messages.

Surface context whenever possible.

---

# Performance

Do not optimize prematurely.

Measure before optimizing.

Prioritize algorithmic improvements over micro-optimizations.

---

# Security

Treat all external input as untrusted.

Validate.

Sanitize.

Escape.

Never expose secrets.

Never hardcode credentials.

Use least privilege whenever possible.

---

# Artificial Intelligence

When generating code:

- explain architectural decisions when they are non-obvious;
- avoid inventing APIs;
- avoid speculative implementations;
- preserve existing conventions;
- prefer incremental changes over large rewrites.

If requirements are ambiguous:

Ask.

Do not assume.

---

# Repository Conventions

Unless explicitly requested:

- do not rename files unnecessarily;
- do not reformat unrelated code;
- do not introduce new frameworks;
- do not replace stable implementations without measurable benefit.

Respect the existing architecture.

Improve consistency incrementally.

---

# Definition of Done

A task is complete only when:

- implementation works;
- code is readable;
- architecture remains coherent;
- documentation is updated;
- no obvious technical debt was introduced.

---

# Motto

> **Ex Codice, Aedificamus.**

Knowledge preserved.

Engineering applied.

Legacy built.

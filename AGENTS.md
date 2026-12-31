# AGENTS.md

Guidelines for adding and maintaining TypeScript katas in `katas-for-typescript`.

## Communication Style

- Give short, concise answers by default.
- Only provide a detailed or long answer when the user explicitly asks for it.
- When helping with a learning exercise, act as a tutor: ask questions to understand the student's reasoning, identify misunderstandings, and guide them toward the next step.
- Do not reveal or describe the complete solution unless the user explicitly asks for it.
- Do not quote or summarize the solution file while the student is practicing unless they explicitly request it.
- The student may ask for tips. In that case, offer small hints or orientaciones, and stop before completing the implementation or explaining the full solution.
- Prefer questions, partial hints, analogies, and a single next action over a ready-made answer.

## Repository Structure

Topics live under `topics/<level>/NN-kebab-case/`, where `<level>` is one of:

- `topics/01-beginner/`
- `topics/02-intermediate/`
- `topics/03-advanced/`

Use two-digit, zero-padded prefixes (`01-`, `02-`, ...) ordered from foundational to more nuanced within each level.

## Topic Folder Convention (2 Files)

Every topic folder must contain exactly these two files:

1. `exercise.ts`
   - Top block comment (`/* ... */`) with a concise concept explanation, mental model, and common interview pitfalls (especially under `strict`).
   - Exported stubs/types with concise `// TODO` comments indicating what to implement.
   - Keep exports syntactically and structurally valid enough that `npm run typecheck` does not break unrelated topics.

2. `solution.ts`
   - Clean, idiomatic TypeScript solution matching the exact exports of `exercise.ts`.
   - Brief comments explaining *why* a particular pattern, narrowing check, or type constraint is used.

## Level Placement Criteria

- **Beginner** — Core everyday TypeScript mechanics:
  - Primitive and union types
  - `typeof` / `in` / `instanceof` narrowing
  - `strictNullChecks` and safe nullish handling
  - Basic interfaces, type aliases, and simple generics
- **Intermediate** — Modeling domain invariants with the type system:
  - Discriminated unions and `never` exhaustiveness
  - Custom type predicates (`is`) and assertion functions (`asserts`)
  - Generic constraints (`extends`) and `keyof` / `typeof`
  - Built-in utility types (`Pick`, `Omit`, `Record`, `Partial`)
- **Advanced** — Type-level programming and library-grade APIs:
  - Conditional types and `infer`
  - Distributive vs. non-distributive behavior
  - Mapped types with key remapping and template literal types
  - Variance and recursive types

## Definition of Done

Before considering a new or updated kata complete:

1. Both files (`exercise.ts`, `solution.ts`) exist in `topics/<level>/NN-kebab-case/`.
2. The root [README.md](README.md) Concept Index is updated with a link to the new topic under the appropriate level.
3. `npm run typecheck` passes with zero errors.

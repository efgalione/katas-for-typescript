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

Use two-digit, zero-padded prefixes (`01-`, `02-`, ...) ordered from foundational to more nuanced within each level. When adding a topic, choose the next available prefix instead of inserting a duplicate or reusing an existing one.

## Local Setup and Validation

- Install dependencies once with `npm install`.
- Use `npm run typecheck` as the repository-wide validation command.
- Run validation after every new or updated kata. Fix only errors caused by the current change; do not modify unrelated topics to hide pre-existing failures.
- Use Node.js and npm compatible with the versions declared in `package.json`; do not change dependencies unless the task explicitly requires it.

## Topic Folder Convention (2 Files)

Every topic folder must contain exactly these two files:

1. `exercise.ts`
   - Top block comment (`/* ... */`) with a concise concept explanation, mental model, and common interview pitfalls (especially under `strict`).
   - Exported stubs/types with concise `// TODO` comments indicating what to implement.
   - Keep exports syntactically and structurally valid enough that `npm run typecheck` does not break unrelated topics.

2. `solution.ts`
   - Clean, idiomatic TypeScript solution matching the exact exports of `exercise.ts`.
   - Brief comments explaining *why* a particular pattern, narrowing check, or type constraint is used.

Keep the two kata files focused on the same API and learning concept. Do not add runtime test frameworks or extra source files without an explicit repository need.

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

Order katas from direct language mechanics to domain modeling, and from domain modeling to library-grade type-level abstractions.

## Practice and Tutoring Rules

- When a user is solving an exercise, treat the relevant `exercise.ts` as the only implementation target unless they explicitly ask to edit the solution.
- Do not modify or reveal `solution.ts` during practice.
- Prefer hints in this order: clarify the concept, point to the relevant control-flow or type narrowing, suggest one small next step, and only then offer more detail.
- Do not complete the implementation or reveal the full solution unless the user explicitly asks.
- Explain `// TODO` items and edge cases through questions and examples instead of simply replacing the TODO with code.

## Definition of Done

Before considering a new or updated kata complete:

1. Both files (`exercise.ts`, `solution.ts`) exist in `topics/<level>/NN-kebab-case/`.
2. The root [README.md](README.md) Concept Index is updated with a link to the new topic under the appropriate level.
3. `npm run typecheck` passes with zero errors.

# 🥷 Katas for TypeScript

Use these concise TypeScript katas to prepare for interviews:
- Follow a suggested prep path tailored to your goals.
- Browse topics by difficulty: Beginner, Intermediate, or Advanced.

## 🎯 Why TypeScript?

TypeScript is a **structural type system** layered on top of JavaScript:

- **Structural typing**
  - Compatibility is determined by the *shape* of values (their properties and types), not by explicit class or interface names.
  - Two types with identical members are assignable to each other even if declared separately.
- **Compile-time checks**
  - TypeScript verifies types, nullability, exhaustiveness, and contracts statically before your code ever runs.
- **Erased at runtime**
  - All type annotations, `interface`s, `type` aliases, and generics are completely stripped during compilation.
  - There is zero runtime type overhead—and no runtime type safety unless you write runtime checks (type guards, `typeof`, `in`, schema validation).

## ⚙️ Configuration

Install dependencies once:

```bash
npm install
```

> [!IMPORTANT]
> This repository uses `strict: true` in `tsconfig.json`, enabling checks like `strictNullChecks` and `noImplicitAny`.

## ✍️ How to Practice

1. Open a topic's `exercise.ts`, read its goal and mental-model notes, then implement the `// TODO` stubs.
2. Run the TypeScript compiler across the repository to verify types:

```bash
npx tsc
```

3. Compare your implementation against `solution.ts`.

> [!NOTE]
> This is intentionally not an npm script, so you learn to use the TypeScript compiler directly.  
> `noEmit` is `true` in `tsconfig.json`, so the compiler checks types without generating JavaScript files.

## 🧭 Interview Prep Paths

Use these short paths to focus your practice by role. They are suggested starting points, not strict definitions of what each level should know. To explore other topics or build your own path, browse the [Concept Index](#-concept-index).

### Junior

1. [Narrowing and unions](topics/01-beginner/01-narrowing-and-unions)
2. [Strict null and indexed access](topics/01-beginner/02-strict-null-and-indexed-access)
3. [Basic generics](topics/01-beginner/05-basic-generics)
4. [Discriminated unions and exhaustiveness](topics/02-intermediate/01-discriminated-unions-and-exhaustiveness)

### Senior

1. [Type predicates and assertions](topics/02-intermediate/02-type-predicates-and-assertions)
2. [Utility types](topics/02-intermediate/04-utility-types)
3. [Conditional types and `infer`](topics/03-advanced/01-conditional-types-and-infer)
4. [Variance and function types](topics/03-advanced/04-variance-and-function-types)
5. [Recursive and branded types](topics/03-advanced/05-recursive-and-branded-types)

## 📚 Concept Index

Browse the katas by difficulty below.

<details>
<summary>🌱 Beginner</summary>

- [01-narrowing-and-unions](topics/01-beginner/01-narrowing-and-unions) — `typeof`, `in`, truthiness, and union type narrowing
- [02-strict-null-and-indexed-access](topics/01-beginner/02-strict-null-and-indexed-access) — `strictNullChecks`, safe `Record` lookups, and `??` vs `||`
- [03-interfaces-type-aliases-and-readonly](topics/01-beginner/03-interfaces-type-aliases-and-readonly) — `interface` vs `type`, intersections, and shallow `readonly`
- [04-literal-types-and-as-const](topics/01-beginner/04-literal-types-and-as-const) — Literal unions, `as const`, and readonly tuples
- [05-basic-generics](topics/01-beginner/05-basic-generics) — Generic functions and preserving input-output types

</details>

<details>
<summary>🧭 Intermediate</summary>

- [01-discriminated-unions-and-exhaustiveness](topics/02-intermediate/01-discriminated-unions-and-exhaustiveness) — Tagged unions and exhaustive checks
- [02-type-predicates-and-assertions](topics/02-intermediate/02-type-predicates-and-assertions) — Custom `is` type guards and `asserts` functions
- [03-keyof-typeof-and-indexed-access](topics/02-intermediate/03-keyof-typeof-and-indexed-access) — `keyof`, `typeof`, and `T[K]` indexed access
- [04-utility-types](topics/02-intermediate/04-utility-types) — `Pick`, `Omit`, `Partial`, and `Record` for domain DTOs
- [05-function-overloads-and-unknown](topics/02-intermediate/05-function-overloads-and-unknown) — `unknown` vs `any` and overloaded call signatures

</details>

<details>
<summary>🚀 Advanced</summary>

- [01-conditional-types-and-infer](topics/03-advanced/01-conditional-types-and-infer) — Conditional types, `infer`, and recursion
- [02-mapped-types-and-key-remapping](topics/03-advanced/02-mapped-types-and-key-remapping) — Modifiers (`-readonly`, `-?`) and `as` key remapping
- [03-template-literal-types](topics/03-advanced/03-template-literal-types) — Template literal unions, `Uncapitalize`, and recursive string parsing
- [04-variance-and-function-types](topics/03-advanced/04-variance-and-function-types) — Covariance, contravariance, and `UnionToIntersection`
- [05-recursive-and-branded-types](topics/03-advanced/05-recursive-and-branded-types) — `DeepReadonly` and nominal `unique symbol` branded IDs

</details>

> [!TIP]
> With a kata exercise open in Agent Chat, try these prompts:
>
> 1. “What TypeScript concepts does this exercise test?”
> 2. “What common pitfalls should I watch for?”
> 3. “Walk me through a tricky case in this exercise step by step.”

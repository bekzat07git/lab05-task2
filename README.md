# Lab 5.2 — User Search (Typed State & Events)

This project demonstrates typed state and event handlers in React with TypeScript:

- `User` interface describes user objects and is reused from the types definition.
- `useState<User[]>(INITIAL_DATA)` and `useState<User[]>([])` use generics for arrays.
- `handleSearch` uses `React.ChangeEvent<HTMLInputElement>` for the input change event.
- `handleClear` uses `React.MouseEvent<HTMLButtonElement>` for the button click event.

All event handlers are strongly typed, no `any` is used, and TypeScript runs with `"strict": true`.


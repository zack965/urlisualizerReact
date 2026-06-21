# URL Analyzer

A lightweight, fully type-safe React + TypeScript component that breaks down any URL into its individual components — protocol, host, port, path segments, query parameters, and hash fragment — and displays them in a clean, card-based UI built with **shadcn/ui**.

## Features

- 🔗 **Full URL Parsing** — Uses the native `URL` Web API to reliably parse any well-formed URL.
- 🧩 **Component Breakdown** — Displays protocol, origin, host, hostname, port, username/password (if present).
- 📁 **Path Segmentation** — Splits the pathname into individual segments and renders them as badges.
- ❓ **Query Parameter Extraction** — Parses all query string parameters into a readable key/value table.
- # **Hash/Fragment Detection** — Surfaces the URL fragment identifier, if any.
- 🛡️ **Type-Safe** — Written in TypeScript with explicit interfaces for all parsed data, props, and event handlers. No `any` types.
- 🎨 **shadcn/ui Components** — Built with `Input`, `Button`, `Card`, `Badge`, `Table`, and `Alert` for a consistent, accessible design system.
- ⌨️ **Keyboard Support** — Press `Enter` in the input field to trigger analysis without clicking the button.
- 🧯 **Graceful Error Handling** — Invalid URLs are caught and shown as a dismissible alert instead of crashing the UI.

## How It Works

1. The user types a URL into the input field (the `https://` scheme is automatically prepended if omitted).
2. Clicking **Analyze** (or pressing `Enter`) triggers `parseUrl()`, which:
   - Instantiates a native `URL` object from the input.
   - Extracts all top-level components (`protocol`, `host`, `port`, etc.).
   - Splits `pathname` into an array of non-empty segments.
   - Iterates over `URLSearchParams` to build a list of query key/value pairs.
3. The parsed result is stored in component state and rendered across four sections:
   - **Overview** — protocol, origin, host, hostname, port, credentials.
   - **Path** — full pathname plus individual path segments as badges.
   - **Query Parameters** — raw query string plus a table of parsed key/value pairs.
   - **Hash / Fragment** — the `#fragment` portion of the URL, if present.
4. If the input is empty or cannot be parsed as a valid URL, an error alert is shown instead.

## Tech Stack

| Layer       | Tool / Library          |
|-------------|--------------------------|
| Framework   | React (functional components + hooks) |
| Language    | TypeScript                |
| Styling     | Tailwind CSS (utility classes) |
| UI Library  | shadcn/ui (`Input`, `Button`, `Card`, `Badge`, `Table`, `Alert`) |
| Parsing     | Native Web `URL` API      |

## Type Definitions

```ts
interface QueryParam {
  key: string;
  value: string;
}

interface ParsedUrl {
  href: string;
  protocol: string;
  username: string;
  password: string;
  host: string;
  hostname: string;
  port: string;
  origin: string;
  pathname: string;
  pathSegments: string[];
  search: string;
  queryParams: QueryParam[];
  hash: string;
}
```

## Usage

```tsx
import App from "./App";

export default function Page() {
  return <App />;
}
```

Simply type or paste a URL (e.g. `https://example.com/products/shoes?color=red&size=42#reviews`) into the input field and click **Analyze** to see it broken down into its components.

## Prerequisites

- React 18+
- TypeScript
- Tailwind CSS configured in the project
- shadcn/ui components installed and available at:
  - `@/components/ui/input`
  - `@/components/ui/button`
  - `@/components/ui/card`
  - `@/components/ui/badge`
  - `@/components/ui/table`
  - `@/components/ui/alert`

## File Structure

```
.
└── App.tsx   # Main component: input, button, and parsed URL visualization
```

## Notes

- URLs without a scheme (e.g. `example.com/path`) are automatically prefixed with `https://` before parsing.
- Parsing relies entirely on the browser's native `URL` constructor — no external parsing libraries are required.
- The component is self-contained and has no external state dependencies, making it easy to drop into any React + Tailwind + shadcn/ui project.
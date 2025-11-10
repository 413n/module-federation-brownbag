---
# try also 'default' to start simple
theme: apple-basic
# random image from a curated Unsplash collection by Anthony
# like them? see https://unsplash.com/collections/94734566/slidev
background: https://cdn.jsdelivr.net/gh/slidevjs/slidev-covers@main/static/UqV3Chmk8v4.webp
# some information about your slides (markdown enabled)
title: Why you shouldn't use microfrontends
info: |
  "Why you shouldn't use microfrontends" by @413n
# apply UnoCSS classes to the current slide
class: text-center
# https://sli.dev/features/drawing
drawings:
  persist: false
addons:
  - excalidraw
# slide transition: https://sli.dev/guide/animations.html#slide-transitions
transition: fade
# enable MDC Syntax: https://sli.dev/features/mdc
mdc: true
# duration of the presentation
duration: 35min

layout: center
layoutClass: gap-16
---

# Why you shouldn't use microfrontends

A practical journey through microfrontends and module federation

---
layout: two-cols
layoutClass: gap-16
---

# Agenda

<Toc maxDepth="1" class="text-sm" />

---
layout: center
---

# What is a Microfrontend?

---

# What is a Microfrontend?

A microfrontend is an architectural style where a frontend application is split into smaller, independently developed and deployed parts, similar to how microservices work on the backend.

<div v-click>

## Basically it's like microservices, but for frontend

</div>

<!-- Who knows -->

---
layout: two-cols
---

# Microfrontend Approaches

## 1. iframe Approach

<div v-click>

- **Isolation:** Complete isolation between applications
- **Pros:** True separation, no style conflicts
- **Cons:** 
  - Communication complexity (postMessage)
  - Performance overhead
  - SEO challenges
  - UX limitations (scroll, focus)

</div>

::right::

## 2. SPA Approach

<div v-click>

- **Integration:** Multiple SPAs loaded in the same page
- **Pros:** Better performance, native integration
- **Cons:**
  - Shared dependencies management
  - Version conflicts
  - Bundle size issues
  - Runtime coordination needed

</div>

---

# The Microservices Analogy

<div grid="~ cols-2 gap-4" class="mt-8">

<div v-click>

## Backend Microservices

- Independent services
- Own database
- Own deployment pipeline
- API contracts
- Service discovery

</div>

<div v-click>

## Frontend Microfrontends

- Independent applications
- Own bundle
- Own deployment pipeline
- Component contracts
- Module federation

</div>

</div>

<div v-click class="mt-8 text-center">

**Same principles, different execution**

</div>

---
transition: slide-up
level: 2
---

# Why you shouldn't use microfrontends

<div v-click>

## The Reality Check

</div>

---
layout: two-cols
---

# Problem 1: Monorepo Alternative

<div v-click>

**Why split when you can share?**

- Shared components
- Shared utilities
- Shared types
- Single build pipeline
- Easier refactoring
- Better DX

</div>

::right::

<div v-click>

## When Monorepo Works Better

- Small to medium teams
- Tightly coupled features
- Shared design system
- Need for atomic commits
- Faster development cycles

</div>

---
layout: two-cols
---

# Problem 2: Dependency Hell

<div v-click>

## The Nightmare

- Multiple versions of React
- Duplicate dependencies
- Bundle size explosion
- Version conflicts
- Runtime errors
- Shared dependency management complexity

</div>

::right::

<div v-click>

```json
{
  "react": "^19.1.0",  // Shell
  "react": "^18.2.0", // Remote 1
  "react": "^19.0.0"  // Remote 2
}
```

**Which version wins?**

</div>

---

# Problem 3: Complexity Overhead

<div grid="~ cols-3 gap-4" class="mt-8">

<div v-click>

## Development

- Multiple repos
- Multiple build processes
- Cross-repo debugging
- Environment management

</div>

<div v-click>

## Deployment

- Coordinated releases
- Version compatibility
- Rollback complexity
- Testing across boundaries

</div>

<div v-click>

## Maintenance

- Dependency updates
- Security patches
- Breaking changes
- Documentation sync

</div>

</div>

---
transition: slide-up
level: 2
---

# Why we used microfrontends

<div v-click>

## The EPD Post Use Case

</div>

---
layout: default
---

# Real-World Scenario: EPD Post

<div v-click>

## The Challenge

- Multiple teams working on different features
- Need for independent deployments
- Different technology stacks (React, Vue)
- Legacy system integration
- Team autonomy requirements

</div>

<div v-click class="mt-8">

## The Solution

Microfrontends with Module Federation allowed us to:

- Deploy features independently
- Use different frameworks
- Maintain team boundaries
- Integrate legacy systems gradually

</div>

---
layout: two-cols
---

# When Microfrontends Make Sense

<div v-click>

## ✅ Good Use Cases

- Large organizations
- Multiple autonomous teams
- Different tech stacks needed
- Legacy system integration
- Independent release cycles
- Clear domain boundaries

</div>

::right::

<div v-click>

## ❌ Bad Use Cases

- Small teams
- Tightly coupled features
- Single technology stack
- No clear boundaries
- Limited resources
- Premature optimization

</div>

---
transition: slide-up
level: 2
---

# Module Federation

<div v-click>

## The Modern Solution

</div>

---
layout: default
---

# Module Federation vs Traditional Bundles

<div grid="~ cols-2 gap-8" class="mt-8">

<div v-click>

## Traditional Bundles

```javascript
// Everything bundled together
import Component from './Component'
```

- Static imports
- All code in one bundle
- No runtime flexibility
- Tight coupling

</div>

<div v-click>

## Module Federation

```javascript
// Runtime import from remote
const Component = lazy(() => 
  import('@brownbag/react/Card')
)
```

- Dynamic imports
- Shared dependencies
- Runtime composition
- Loose coupling

</div>

</div>

---
layout: default
---

# How Module Federation Works

<div v-click>

## The Architecture

```
┌─────────────┐
│    Shell    │  (Host)
│  (React)    │
└──────┬──────┘
       │
       ├───► @brownbag/react (Remote)
       │    - Card
       │    - Calendar
       │    - Chart
       │
       └───► @brownbag/vue (Remote)
            - FinancialTable
```

</div>

<div v-click class="mt-8">

**Each remote exposes modules that the host can consume at runtime**

</div>

---
layout: two-cols
---

# Module Federation Configuration

## Host Configuration

```typescript {all|13-30|31-46|all}
import { federation } from "@module-federation/vite";

federation({
  name: "host",
  remotes: {
    "@brownbag/react": {
      type: "module",
      name: "@brownbag/react",
      entry: "http://localhost:5174/remoteEntry.js",
      entryGlobalName: "remote",
      shareScope: "default",
    },
    "@brownbag/vue": {
      type: "module",
      name: "@brownbag/vue",
      entry: "http://localhost:5173/remoteEntry.js",
      entryGlobalName: "remote",
      shareScope: "default",
    },
  },
  shared: {
    react: {
      requiredVersion: dependencies.react,
      singleton: true,
    },
  },
})
```

::right::

## Remote Configuration

```typescript {all|19-26|all}
federation({
  name: "@brownbag/react",
  filename: "remoteEntry.js",
  exposes: {
    "./Card": "./src/components/card/Card.tsx",
    "./Calendar": "./src/components/calendar/Calendar.tsx",
    "./LinearChart": "./src/components/linear-chart/LinearChart.tsx",
  },
  shared: {
    react: {
      requiredVersion: dependencies.react,
      singleton: true,
    },
  },
})
```

---
transition: slide-up
level: 2
---

# Hands On: Import - Lazy - Runtime

<div v-click>

## The Three Patterns

</div>

---
layout: default
---

# Pattern 1: Static Import (Traditional)

```typescript
// Static import - bundled at build time
import Card from "./components/Card.tsx";

function App() {
  return <Card />;
}
```

<div v-click class="mt-4">

**Limitations:**
- Code is always included in bundle
- No runtime flexibility
- Tight coupling

</div>

---
layout: default
---

# Pattern 2: Lazy Import (React.lazy)

```typescript {all|2|6-7|8|all}
import { lazy } from "react";
import LazyComponent from "./LazyComponent.tsx";

const Card = () => {
  // @ts-ignore
  const Component = lazy(async () => 
    import("@brownbag/react/Card")
  );
  return <LazyComponent component={Component} />;
};
```

<div v-click class="mt-4">

**Benefits:**
- Code splitting
- Lazy loading
- Better initial load time
- Runtime import from remote

</div>

---
layout: default
---

# Pattern 3: Runtime Dynamic Import

```typescript {all|9-15|16-22|29-35|all}
import { useEffect, useState } from "react";

const FinancialTable = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadElement = async () => {
      try {
        // Runtime import
        await import("@brownbag/vue/FinancialTable");
        if (mounted) setLoaded(true);
      } catch (err) {
        console.error("Failed to load", err);
      }
    };
    loadElement();
  }, []);

  return (
    <LazyCustomElement
      tagName="vue-financial-table"
      loaded={loaded}
    />
  );
};
```

<div v-click class="mt-4">

**Use Case:** Custom elements, Vue components, conditional loading

</div>

---
layout: two-cols
---

# LazyComponent Wrapper

```typescript {all|8-11|13-22|all}
import React, {
  type ComponentType,
  type LazyExoticComponent,
  Suspense,
} from "react";

type LazyComponentProps = {
  component: LazyExoticComponent<ComponentType<any>>;
  fallback?: React.ReactNode;
};

const LazyComponent: React.FC<LazyComponentProps> = ({
  component: RemoteComponent,
  fallback = <div>Loading...</div>,
}) => {
  return (
    <Suspense fallback={fallback}>
      <RemoteComponent />
    </Suspense>
  );
};
```

::right::

<div v-click>

## Why the Wrapper?

- Consistent error handling
- Loading states
- Reusable pattern
- Type safety
- Suspense integration

</div>

---
layout: default
---

# Complete Example: Shell App

```typescript {all|1-4|6-15|17-23|25-32|all}
import Card from "./components/Card.tsx";
import Calendar from "./components/Calendar.tsx";
import Chart from "./components/Chart.tsx";
import FinancialTable from "./components/FinancialTable.tsx";

function App() {
  return (
    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 10 }}>
      <h1>Shell</h1>
      <div style={{ display: "flex", gap: 10 }}>
        <Calendar />  {/* React remote */}
        <Chart />     {/* React remote */}
        <FinancialTable />  {/* Vue remote */}
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        <Card />  {/* React remote */}
      </div>
    </div>
  );
}
```

<div v-click class="mt-4">

**All components loaded from different remotes at runtime!**

</div>

---
transition: slide-up
level: 2
---

# Extra: Rolldown Native

<div v-click>

## The Future of Module Federation

</div>

---
layout: default
---

# What is Rolldown?

<div v-click>

## Native Rust-based Bundler

- **Performance:** Written in Rust for speed
- **Compatibility:** Drop-in replacement for Rollup
- **Module Federation:** Native support planned
- **Future:** Potential standard for MF builds

</div>

<div v-click class="mt-8">

## Current Status

- Early development
- Performance improvements
- Better tree-shaking
- Faster builds

</div>

---
layout: default
---

# Rolldown + Module Federation

<div v-click>

## The Promise

```typescript
// Future configuration might look like:
import { rolldown } from '@rolldown/vite'
import { federation } from '@module-federation/rolldown'

export default {
  plugins: [
    rolldown(),
    federation({
      // Native, faster implementation
    })
  ]
}
```

</div>

<div v-click class="mt-8">

**Benefits:**
- Faster build times
- Better performance
- Native Rust implementation
- Improved developer experience

</div>

---
layout: center
class: text-center
---

# Key Takeaways

<div v-click class="mt-8 text-left max-w-2xl mx-auto">

1. **Microfrontends are not always the answer**
   - Consider monorepo first
   - Evaluate team size and needs

2. **Module Federation solves real problems**
   - Runtime composition
   - Shared dependencies
   - Independent deployments

3. **Use the right pattern**
   - Lazy imports for React components
   - Runtime imports for custom elements
   - Proper error handling

4. **The future is bright**
   - Rolldown native support
   - Better tooling
   - Improved performance

</div>

---
layout: center
class: text-center
---

# Questions?

<div class="mt-12">

Thank you!

</div>

<div class="mt-8 text-sm opacity-75">

Slides created with [Slidev](https://sli.dev)

</div>

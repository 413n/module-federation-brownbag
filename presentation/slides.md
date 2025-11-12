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

<!-- Joke on title. <br/> <br/> I'm trying to convince you to not use them. Of course, I'm not saying you should never use them. <br/> <br/> Mention that this is basically the lessons learned from the Post Windseeker project. -->

---
layout: two-cols
layoutClass: gap-16
---

# Agenda

<Toc maxDepth="1" class="text-sm" />

---
layout: center
class: text-center
---

# What is the Microfrontend architecture?

<!-- A microfrontend is an approach to frontend development where an application is split into distinct, independently built and deployed modules that come together to form a cohesive user experience. -->

---
level: 2
layout: center
class: text-center
---


<img src="/draw-example-1.svg" class="w-[450px] h-auto mt-8" />

<!-- Image representation. Each part is independent -->

---
level: 2
layout: center
class: text-center
---

### Basically it's
## Microservices, but for Frontend

---

<div grid="~ cols-2 gap-4" class="mt-8">

# Microservices

# Microfrontends

</div>

<div grid="~ cols-2 gap-4" class="mt-8">

<div v-click>

- One purpose service
- Own database
- Own deployment pipeline
- Own server / container
- API contracts (OpenAPI)

</div>

<div v-click>

- One purpose application
- Own bundle
- Own deployment pipeline
- Own server / container
- Component contracts (TypeScript)

</div>

</div>

<!-- Let's see an overview of the differences between microservices and microfrontends. -->




---
layout: center
class: text-center
---

# Okay, but how would you ACTUALLY use it?

---
layout: center
class: text-center
---

# iframes

<div v-click>

### REALLY?

</div>

---

# iframes

<div v-click>

Complete isolation between applications

</div>

<div v-click>

Pros:
+ True separation
+ No style conflicts

</div>

<div v-click>

Cons:
- Communication complexity (postMessage)
- Routing complexity
- SEO challenges
- UX limitations (scroll, focus, responsiveness)

</div>

---
layout: two-cols
---

# SPA

<div v-click>

One or many SPAs loaded in the same page

</div>

<div v-click>

Pros (than iframes):
+ Better performance
+ More customization options

</div>

<div v-click>

Cons:
- Shared dependencies management
- Version conflicts
- Bundle size issues

</div>

::right::

<img src="/draw-example-2.svg" class="w-[450px]" />

TODO: ADD IMAGE OF EXPLANATION

<!-- For each React SPA, the bundle of each app contains the React library and IS NOT reused -->

---

# Module Federation

<div v-click>

One or many modules (entire apps or single components) loaded in the same page

</div>

<div v-click>

Pros (than SPAs):
+ Better performance (Lazy loading)
+ Composability
+ Shared dependencies

</div>

<div v-click>

Cons:
- Flexibility of granularity
- Integration complexity

</div>

<!-- Better performance: Lazy loading and code splitting 
Composability: Granular loading and composition of components
-->

---
level: 2
layout: center
class: text-center
---

# When you should NOT use microfrontends?

<!-- Okay SO... -->

---
level: 2
layout: center
class: text-center
---

### When you should NOT use microfrontends?

<br>

# Single team

---
level: 2
layout: center
class: text-center
---

### When you should NOT use microfrontends?

<br>

# Strong need to have independent modules



---

# The hidden complexity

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
layout: center
class: text-center
---

# Module Federation

TODO: NOTE ON WHAT WE USED AT POST

---
level: 2
layout: center
class: text-center
---

<img src="/draw-example-3.svg" class="w-[450px] h-auto mt-8" />

<!-- Image representation. Each part is independent. <br/> <br/> With module federation, the shell and the react app could share the React version -->

TODO: Change urls to different domain with different libraries versions

---
level: 2
layout: default
---


# Importing a component from a remote module

<div v-click class="mt-12">

```typescript 
import { lazy, Suspense } from "react";

const LazyCard = () => {
  const Component = lazy(async () => 
    await import("@brownbag/react/Card")
  );

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Component />
    </Suspense>
  );
};
```

</div>
<div v-click class="mt-12">

**Benefits:**
- Code splitting
- Lazy loading
- Better initial load time
- Runtime import from remote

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

Mention Fabrizzio

</div>

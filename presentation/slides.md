---
theme: apple-basic
title: Why you shouldn't use microfrontends
info: |
  "Why you shouldn't use microfrontends" by @413n
drawings:
  persist: false
addons:
  - excalidraw
transition: fade
mdc: true
duration: 35min

level: 2
layout: center
class: text-white text-center bg-[#006ec7]
---

# Why you shouldn't use microfrontends

<img src="/adesso.png" class="absolute bottom-4 left-0 w-[200px] h-auto mt-8 grayscale brightness-300" />

<!-- Hello everyone, welcome to my tech talk about microfrontends.
<br/> <br/>
and Yes, the title is correct. <br>
Today I will try to convince you to NOT use microfrontends. <br>
BUT if you really think it may be a good idea, you will find interesting what we learned while using microfrontends on a new Swiss Post project. <br>
Don't expect to leave with a clear yes or no. You will leave with more questions than answers.
<br><br>
 -->

---
level: 2
---

# Alessandro Narciso

- Working at `adesso` since 2022
- I like frontend and UX design
- Cats lover
- TODO

---
level: 2
layout: two-cols
layoutClass: gap-16
---

# Agenda

<Toc maxDepth="1" class="text-base" />

---
layout: center
class: text-center
---

# What is the Microfrontend architecture?

<!-- A microfrontend is an architecture that aims to split an application into separated modules that can be developed and deployed independently. -->


---
layout: center
class: text-center
---

# What is the Microfrontend architecture?
<br>

<p class="text-xl">

## ❝ An architectural style where <br>  independently deliverable frontend applications  <br> are composed into a greater whole. ❞ <br> 
### ~ Martin Fowler
</p>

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
title: Microservices vs Microfrontends
---

<div grid="~ cols-2 gap-4">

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
- Runtime invocation 

</div>

<div v-click>

- One application/feature/component
- Own bundle
- Own deployment pipeline
- Own server / container
- Component contracts (TypeScript)
- Runtime import

</div>

</div>

<!-- Let's see an overview of the differences between microservices and microfrontends. -->

---
layout: center
class: text-center
---

# How would you ACTUALLY implement microfrontends?

<!-- Okay, BUT ... -->

---
level: 2
layout: center
class: text-center
---

# iframes

<div v-click>

### REALLY?

<div class="flex flex-row justify-center absolute bottom-0 left-0 right-0">
<img src="/cat1.gif" class="w-[200px] h-auto mt-8" />
</div>

</div>

---
level: 2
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
level: 2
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

<div v-click>

<img src="/draw-example-2.svg" class="w-[450px]" />

</div>

<!-- For each React SPA, the bundle of each app contains the React library and IS NOT reused. Conflicts of library versions may occur -->

---
level: 2
layout: two-cols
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


::right::

<div v-click>

<img src="/draw-example-2.svg" class="w-[450px]" />

</div>

<!-- Better performance: Lazy loading and code splitting 
Composability: Granular loading and composition of components
Isolation between modules versions
-->

---
level: 2
layout: center
class: text-center
---

# When should you consider microfrontend?

<!-- Okay so, also based on the lessons we learned at Post, let's see when I can recommend it or when instead I would probably push you off of the idea to implement it -->

---
level: 2
layout: center
class: text-center
---

# Key factors to take in consideration

<div class="flex flex-row gap-16 mt-16">
<div v-click class="flex-1">

  ## Teams
</div>
<div v-click class="flex-1">

  ## Modules
</div>
<div v-click class="flex-1">

  ## Releases
</div>
<div v-click class="flex-1">

  ## Reusability
</div>
</div>


<!-- 
[click] Teams: how many teams will work on the frontend and how they are scoped 
[click] Modules: how many modules (applicatioins, features or components) 
[click] Releases: how will the modules be released
[click] Reusability: how will the modules be reused across applications
 -->


---
level: 2
layout: center
class: text-center
---

# How many teams will be working on the frontend?

<div class="flex flex-row gap-8 mt-16">

<div class="flex-1">
  <div v-click>

  # One team
  </div>
  <div v-click>
  Probably not worth
  </div>
</div>


<div class="flex-1">
  <div v-click>

  # More than one team?
  </div>
  <div v-click>

  Well, it depends™️
  </div>
</div>

</div>


---
level: 2
layout: center
class: text-center
---

# How do you expect teams working on the modules?

<div class="flex flex-row gap-6 mt-16">


<div class="flex-1">
  <div v-click>

  # One team per module
  </div>
  <div v-click>
  Probably worth
  </div>
</div>

<div class="flex-1">
  <div v-click>

  # One team on many modules
  </div>
  <div v-click>
  Probably not worth
  </div>
</div>

</div>


---
level: 2
layout: center
class: text-center
---

# How do you expect to release your modules?

<div class="flex flex-row gap-8 mt-16">

<div class="flex-1">
  <div v-click>

  # All together
  </div>
  <div v-click>
  Not worth
  </div>
</div>


<div class="flex-1">
  <div v-click>

  # Independently
  </div>
  <div v-click>

  Probably worth
  </div>
</div>

</div>


---
level: 2
layout: center
class: text-center
---

# Do you need your modules to be shared across applications?

<div class="flex flex-row gap-8 mt-16">

<div class="flex-1">

  <div v-click>

  # No
  </div>

  <div v-click>

  Probably not worth
  </div>
</div>


<div class="flex-1">

  <div v-click>

  # Yes
  </div>

  <div v-click>

  Well, it depends™️
  </div>
</div>

</div>


---
level: 2
layout: center
class: text-center
---

# Practical examples


---
level: 2
---

<div class="flex flex-col gap-2">
<div v-click>

### Teams
# 3 teams working on single features
</div>
<div v-click>

### Modules
# 1 web application with many features
</div>
<div v-click>

### Releases
# Each team release independently
</div>
<div v-click>

### Reusability
# No need to share components outside of these projects
</div>

<div v-click class="text-green-400 mt-8">

## WORTH
</div>
</div>

---
level: 2
---

<div class="flex flex-col gap-2">
<div v-click>

### Teams
# 1 team working on all projects
</div>
<div v-click>

### Modules
# 3 web applications, multiple features and 1 component library
</div>
<div v-click>

### Releases
# The team release all together
</div>
<div v-click>

### Reusability
# Maybe in the future some modules will be shared
</div>

<div v-click class="text-red-400 mt-8">

## PROBABLY NOT WORTH
</div>
</div>

---
layout: center
class: text-center
---

# The hidden complexity

---
level: 2
---

# The hidden complexity
<div class="flex flex-col gap-8 mt-16">
<div v-click>

## Infrastructure
</div>
<div v-click>

## CI/CD support
</div>
<div v-click>

## Modules versioning with breaking changes
</div>
<div v-click>

## End-to-end testing
</div>
</div>

<!-- 
Infrastructure: because every module needs a separate server/container<br>
CI/CD support: because every module needs a separate CI/CD pipeline to be deployed independently <br>
Modules versioning with breaking changes: because every module needs to be retrocompatible with the other modules. Otherwise you will get runtime errors <br>
End-to-end testing: because every module since it's independent may fail to integrate correctly with the other modules <br>
 -->

---
layout: center
class: text-center
---

# Module Federation

<!-- This is what we used at Swiss Post to implement microfrontends. Between all options, this is what we choose. -->

---
level: 2
layout: center
class: text-center
---

<img src="/draw-example-3.svg" class="w-[450px] h-auto mt-8" />

<!-- Image representation. Each part is independent. <br/> <br/> With module federation, the shell and the react app could share the React version without the need of downloading again the React bundle and allows multiple version to co-exist -->


---
layout: center
class: text-center
---

# How do you use module federation?

<div v-click>
- Defining the remote modules we want to use
</div>
<div v-click>
- Define what we expose from each remote module
</div>
<div v-click>
- Import the module
</div>

<!-- Let's see an example of how to use module federation. -->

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

# Code deep dive

---
level: 2
layout: center
class: text-center
---

# Thank you!

TODO: Add cat image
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

hideInToc: true
level: 3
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
hideInToc: true
layout: two-cols
---

# Alessandro Narciso

<div class="flex flex-col gap-6 mt-12">

  <div v-click>

  ## Working at `adesso` since 2022
  </div>
  <div v-click>

  ## I like frontend and UX design
  </div>
  <div v-click>

  ## Cats lover
  </div>
</div>

::right::

<img src="/avatar.png" class="w-[150px] absolute top-12 right-12 rounded-xl" />


---
hideInToc: true
---

# Agenda

<Toc maxDepth="1" class="text-2xl mt-12" />

---
layout: center
class: text-center
---

# What is the microfrontend architecture?

<!-- A microfrontend is an architecture that aims to split an application into separated modules that can be developed and deployed independently. -->


---
hideInToc: true
layout: center
class: text-center
---

# What is the microfrontend architecture?
<br>

<div class="text-xl">

## ❝ An architectural style where <br>  independently deliverable frontend applications  <br> are composed into a greater whole. ❞ <br> 
### ~ Martin Fowler
</div>

---
hideInToc: true
layout: center
class: text-center
---

<img src="/draw-example-1.svg" class="w-[450px] h-auto mt-8" />

<!-- Image representation. Each part is independent -->

---
hideInToc: true
layout: center
class: text-center
---

### Basically it's
## Microservices, but for Frontend

---
title: Microservices vs Microfrontends
layout: two-cols
---

# Microservices

<br>
<v-click>

- One purpose service
</v-click>
<v-click at="3">

- Own database
</v-click>
<v-click at="5">

- Own deployment pipeline
</v-click>
<v-click at="7">

 - Own server / container
 </v-click>
<v-click at="9">

 - API contracts (OpenAPI) 
</v-click>
<v-click at="11">

 - Runtime invocation
 </v-click>

::right::

# Microfrontends

<br>
<v-click at="2">

 - One application/feature/component
</v-click>
<v-click at="4">

 - Own bundle
</v-click>
<v-click at="6">

 - Own deployment pipeline
</v-click>
<v-click at="8">

 - Own server / container
</v-click>
<v-click at="10">

 - Component contracts (TypeScript) 
</v-click>
<v-click at="12">

 - Runtime import
</v-click>

<!-- Let's see an overview of the differences between microservices and microfrontends. -->

---
layout: center
class: text-center
---

# How do you implement microfrontends?

<!-- Okay, BUT ... -->

---
hideInToc: true
layout: center
class: text-center
---

# iframes

<div v-click>

### WHAAAT?

<img src="/cat2.jpg" class="w-[300px] h-auto mt-12" />

</div>

---
hideInToc: true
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
hideInToc: true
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

<!-- For each React SPA, the bundle of each app contains the React library and IS NOT reused. Conflicts of library versions may occur -->

---
hideInToc: true
layout: two-cols
---

# Module Federation

<div v-click>

One or many modules (entire apps, features or single components) loaded in the same page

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

<img src="/draw-example-2.svg" class="w-[450px]" />

<!-- Better performance: Lazy loading and code splitting 
Composability: Granular loading and composition of components
Isolation between modules versions
-->

---
hideInToc: true
layout: center
class: text-center
---

# When should you consider microfrontend?

<!-- Okay so, also based on the lessons we learned at Post, let's see when I can recommend it or when instead I would probably push you off of the idea to implement it -->

---
hideInToc: true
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
hideInToc: true
layout: center
class: text-center
---

# How many teams will be working on the frontend?

<div class="flex flex-row gap-8 mt-16">

<div class="flex-1">
  <div v-click>

  # One team
  </div>
  <div v-click class="text-red-400">
  Probably not worth
  </div>
</div>


<div class="flex-1">
  <div v-click>

  # More than one team?
  </div>
  <div v-click class="text-amber-400">

  Well, it depends™️
  </div>
</div>

</div>


---
hideInToc: true
layout: center
class: text-center
---

# How do you expect teams working on the modules?

<div class="flex flex-row gap-6 mt-16">


<div class="flex-1">
  <div v-click>

  # One team <br> per module
  </div>
  <div v-click class="text-green-400">
  Probably worth
  </div>
</div>

<div class="flex-1">
  <div v-click>

  # One team <br> on many modules
  </div>
  <div v-click class="text-red-400">
  Probably not worth
  </div>
</div>

</div>


---
hideInToc: true
layout: center
class: text-center
---

# How do you expect to release your modules?

<div class="flex flex-row gap-8 mt-16">

<div class="flex-1">
  <div v-click>

  # All together
  </div>
  <div v-click class="text-red-400">
  Not worth
  </div>
</div>


<div class="flex-1">
  <div v-click>

  # Independently
  </div>
  <div v-click class="text-green-400">

  Probably worth
  </div>
</div>

</div>


---
hideInToc: true
layout: center
class: text-center
---

# Do you need your modules to be shared across applications?

<div class="flex flex-row gap-8 mt-16">

<div class="flex-1">
  <div v-click>

  # No
  </div>
  <div v-click class="text-red-400">

  Probably not worth
  </div>
</div>

<div class="flex-1">
  <div v-click>

  # Yes
  </div>
  <div v-click class="text-amber-400">

  Well, it depends™️
  </div>
</div>

</div>


---
hideInToc: true
layout: center
class: text-center
---

# Practical examples


---
hideInToc: true
---

<div class="flex flex-col gap-2">
<div v-click>

### Teams
# 3 teams working on their own features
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
# Features don't need to be shared across other applications
</div>

<div v-click class="text-green-400 mt-8">

## PROBABLY WORTH
</div>
</div>

---
hideInToc: true
---

<div class="flex flex-col gap-2">
<div v-click>

### Teams
# 1 team working on all modules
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
hideInToc: true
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
hideInToc: true
layout: center
class: text-center
---

<img src="/draw-example-3.svg" class="w-[450px] h-auto mt-8" />

<!-- Image representation. Each part is independent. <br/> <br/> With module federation, the shell and the react app could share the React version without the need of downloading again the React bundle and allows multiple version to co-exist -->

---
hideInToc: true
layout: center
class: text-center
---

# How do you use module federation?

---
hideInToc: true
---

# How do you use module federation?

<div class="flex flex-col gap-8 mt-16">
<div v-click>

## 1. Defining the remote modules we want to use
</div>
<div v-click>

## 2. Define what we expose from each remote module
</div>
<div v-click>

## 3. Import the module
</div>
</div>

<!-- Let's see an example of how to use module federation. -->


---
hideInToc: true
layout: default
---

# Define the remote modules we want to use

<div class="mt-8">

```typescript {1|6-23|8|8-14|15-21}{lines:true}
// shell/vite.config.ts
export default defineConfig(({ mode }) => {
	return {
		plugins: [
      // ...
			federation({
				remotes: {
					"@brownbag/react": {
						type: "module",
						name: "@brownbag/react",
						entry: "http://localhost:5001/remoteEntry.js",
						entryGlobalName: "remote",
						shareScope: "default",
					},
					"@brownbag/vue": {
						type: "module",
						name: "@brownbag/vue",
						entry: "http://localhost:5002/remoteEntry.js",
						entryGlobalName: "remote",
						shareScope: "default",
					},
				},
        // ...
```

</div>


---
hideInToc: true
---

# Define what we expose from each remote module

<div class="mt-8">

```typescript {1|6-15|7|11-15|9-10}{lines:true}
// react-remote/vite.config.ts
export default defineConfig(({ mode }) => {
	return {
		plugins: [
      // ...
			federation({
				name: "@brownbag/react",
				filename: "remoteEntry.js",
        // Not importing any remote modules
				remotes: {},
				exposes: {
					"./Card": "./src/components/card/Card.tsx",
					"./Calendar": "./src/components/calendar/Calendar.tsx",
					"./LinearChart": "./src/components/linear-chart/LinearChart.tsx",
				},
        // ...
```

</div>

---
hideInToc: true
---

# Importing a component from a remote module

<div class="mt-12">

```typescript  {1|5-7|10-12}{lines:true}
// shell/src/components/LazyCard.tsx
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


---
layout: center
class: text-center
---

# Code deep dive


<img src="/cat3.jpg" class="w-[300px] mt-16" />


---
hideInToc: true
layout: center
class: text-center
---

# Questions?

---
hideInToc: true
layout: center
class: text-center
---

<img src="/cat4.jpg" class="w-[300px] mt-16" />
<script setup lang="ts">
import FadeDemo from "../.vitepress/theme/components/FadeDemo.vue";
</script>

# Introduction

VanisherJS makes a web page, or one part of it, slowly disappear by a date you choose.

You give it a deadline. As the deadline gets closer, the content becomes more transparent. When the deadline arrives, the content is invisible and can no longer be clicked.

Drag the slider to see it:

<div class="vp-raw demo">
  <FadeDemo />
</div>

## What people use it for

- A client site with an unpaid invoice
- An offer that ends on a certain day
- An event page that closes after registration
- A trial that is about to run out

## Is it right for you?

VanisherJS is a visual effect. It works well as a reminder that time is running out.

It is not a lock. The content stays in the page source, and a visitor can bring it back with browser tools. To really block access, [do it on your server](/guide/configuration#security).

## Where to start

| You have             | Start here                              |
| -------------------- | --------------------------------------- |
| A plain HTML site    | [Script tag](/examples/script-tag-demo) |
| A JavaScript project | [Quick start](/guide/quick-start)       |
| A React app          | [React](/examples/react)                |
| A Next.js app        | [Next.js](/examples/next)               |

<style scoped>
.demo {
  margin: 32px 0 40px;
}

.demo .fade-demo {
  margin: 0;
}
</style>

---
title: "The Art of UI: Developing a Floating Line Under the Menu"
slug: the-art-of-ui-developing-a-floating-line-under-the-menu
date: 2021-06-25
lang: en
tags: ["development", "ui"]
description: "Sometimes in accordance with the design idea it is required that you should not only draw a line under the hovered menu item, but that line should also “flow” from one item to another."
cover: /media/articles/the-art-of-ui-developing-a-floating-line-under-the-menu.webp
published: true
crossposts:
  medium: { url: https://vitaliy-kirenkov.medium.com/sliding-underline-in-navigation-b95399fc4601 }
---
## TL;DR

[CodePen](https://codepen.io/vitaliy_kirenkov/full/oNZKZON) with the result.

## Introduction

Hi everyone!

Sometimes in accordance with the design idea it is required that you should not only draw a line under the hovered menu item, but that line should also “flow” from one item to another.

Previously to accomplish that I used the [Lavalamp](https://nixbox.com/projects/jquery-lavalamp/demos/original.html) plugin.

The majority of examples I met before:

- used jQuery;
- worked with fixed sizes;
- had an extra empty element in DOM.

My solution:

- contains minimum JavaScript;
- menu options can have dynamic width and there is no bound to their quantity;
- a separate “sliding” element **is not** added in DOM.

## HTML

HTML contains standard menu markup:

```html
<nav class="menu">
  <ul class="menu__list">
    <li class="menu__item"><a href="#" class="menu__link">About me</a></li>
    <li class="menu__item"><a href="#" class="menu__link">Education</a></li>
    <li class="menu__item"><a href="#" class="menu__link">Work experience</a></li>
    <li class="menu__item"><a href="#" class="menu__link">Contacts</a></li>
  </ul>
</nav>
```

## CSS

All the magic happens here, in the CSS. The problem of “extra” empty DOM element solved by the pseudo-element.

BUT!

You cannot set pseudo-elements styles from JavaScript. One can set [custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*) instead. They are block scoped and obey CSS-cascade. In other words, they forward deeper. Thus, if you set properties for the `.menu__list` they will be available to its pseudo-elements and other descendant blocks.

If markup is skipped, then key underline styles in CSS:

```css
.menu__list {
  --underline-width: 0; /* initial width */
  --underline-offset-x: 0; /* initial position */
}
```

Pseudo-element styles:

```css
.menu__list::before {
  width: var(--underline-width); /* width setting */
  transform: translateX(var(--underline-offset-x)); /* position setting */
  transition: transform 0.5s, width 0.5s; /* sliding smoothness */
}
```

It only remains to do the following in script:

- to check the width of the menu option that was hovered over;
- to check left offset of the menu option along the Х axis;
- set the received values to the wrapper (`.menu__list`).

## JavaScript

First of all, we cache menu in the variable:

```js
const menu = document.querySelector('.menu__list');
```

Then we need to add mouseover listener to the menu and check whether the cursor points to the link or not:

```js
menu.addEventListener('mouseover', (event) => {
  if (event.target.classList.contains('menu__link')) {
    /* …doSmth… */
  }
});
```

Inside, we get the values and set them to the corresponding property:

```js
menu.addEventListener('mouseover', (event) => {
  if (event.target.classList.contains('menu__link')) {
    menu.style.setProperty('--underline-width', `${event.target.offsetWidth}px`);
    menu.style.setProperty('--underline-offset-x', `${event.target.offsetLeft}px`);
  }
});
```

Now add another listener, which resets underline width when cursor leaves the menu:

```js
menu.addEventListener('mouseleave', () => {
  menu.style.setProperty('--underline-width', '0')
});
```

## Conclusion

[CodePen](https://codepen.io/vitaliy_kirenkov/full/oNZKZON), where everything is gathered together (with markup).

If you liked this article, subscribe to my [Telegram-channel](https://t.me/joinchat/p4x0YBB7tEA4NDNi) where I publish best practices and share valuable insights on a regular basis.

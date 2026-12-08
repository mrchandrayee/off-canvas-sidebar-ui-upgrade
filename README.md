# Off-Canvas Sidebar UI Upgrade

Runnable HTML/CSS/JavaScript reconstruction of the uploaded 13.67-second video.

## Video content recreated
- Title: OFF-CANVAS SIDEBAR UI UPGRADE
- Basic Off-Canvas Sidebar: Menu heading, close control, Home, About Us, Services, Blog, Contact Us.
- Premium Off-Canvas Sidebar: blur/dim backdrop, right-side sliding panel, About Us, Services, Blog, active Contact Us, expandable More section, Help Center, Privacy, Settings, Appearance/Light Mode switch, John Doe / Premium Member profile.

## Original code snippets readable in the video

HTML structure:
```html
<div class="demo-stage premium-stage">
  <div class="premium-backdrop"></div>
  <aside class="offcanvas premium-sidebar">
    <div class="sidebar-header">...</div>
    <nav class="sidebar-nav premium-nav">
      <a href="#" class="nav-item active">
        <span class="nav-icon">...</span>
        <span class="nav-label">Home</span>
        <i class="nav-arrow">...</i>
      </a>
    </nav>
    <div class="more-section"></div>
    <div class="theme-section"></div>
    <aside class="sidebar-profile"></aside>
  </aside>
</div>
```

CSS declarations transcribed:
```css
.premium-backdrop {
  background: rgba(23, 27, 56, 0.5);
  -webkit-backdrop-filter: blur(6px);
}

.premium-sidebar {
  color: var(--side-text);
  background: var(--side-bg);
  scrollbar-color: #a9a9f5 transparent;
  scrollbar-width: thin;
  transition: transform 0.48s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.48s;
}

.offcanvas.is-open {
  transform: translateX(0);
  visibility: visible;
  pointer-events: auto;
}

.premium-sidebar[data-theme="dark"] {
  --side-bg: #151827;
  --side-text: #f1f2ff;
  --side-muted: #9b9db7;
  --side-hover: #24253c;
  --side-border: #2b3045;
}
```

JavaScript lines transcribed:
```js
sidebar.classList.add("is-open");
backdrop.classList.add("is-visible");
sidebar.dataset.open = "true";
trigger.setAttribute("aria-expanded", "true");
```

## Functionality
- Basic and Premium menus open and close independently.
- Click backdrop or press Escape to close.
- Premium More submenu expands/collapses.
- Light/Dark mode switch changes sidebar theme.
- Navigation items show active state.
- Profile demo action updates its subtitle.
- Keyboard focus and accessible labels included.

## Run
No npm install or build step:
```bash
python3 -m http.server 8000
```
Open http://localhost:8000

The source editor text is tiny in some regions. Readable HTML/CSS/JS snippets above are retained; remaining lines are completed as a working reconstruction. This is a front-end demo and does not connect to a backend or authentication service.

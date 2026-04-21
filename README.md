# Horizon UI - Professional Component System 🌌

Horizon UI is a high-fidelity React component library designed for enterprise-grade dashboards and SaaS applications. It combines the power of **Framer Motion** for physics-based animations with **Lucide Icons** for polished iconography.

## 🌟 Philosophy
- **Accessibility First**: Semantic HTML and focus management.
- **Micro-Interactions**: Subtle spring animations and magnetic hover states.
- **Design Consistency**: Standardized spacing, shadows, and color tokens.
- **Dark Mode Support**: First-class support for theme switching.

---

## 🚀 Installation

Horizon UI requires `framer-motion` and `lucide-react` as peer dependencies.

```bash
# Clone the system
git clone <repository-url>

# Install core and dependencies
npm install framer-motion lucide-react api-hooks
```

---

## 🛠️ Design System

| Token | Description |
| :--- | :--- |
| `--brand` | The primary interactive color (#6366f1). |
| `--radius-lg` | Standard radius for containers (14px). |
| `--shadow-md` | Layered shadow for interactive components. |

---

## 📦 Core Components

### 1. Button
Advanced action triggers with built-in loading management.
- **Props**: `variant`, `size`, `icon`, `loading`, `fullWidth`.
- **States**: Hover, Active, Disabled, Loading.

### 2. Card
Multi-purpose containers with support for media, tags, and footer actions.
- **Props**: `title`, `description`, `caption`, `image`, `tag`, `avatar`, `onClick`.

### 3. Modal
High-performance dialogs using React Portals and AnimatePresence.
- **Props**: `isOpen`, `onClose`, `title`, `description`, `maxWidth`.

---

## 📖 Component usage

### Elegant Button
```jsx
import Button from './components/Button/Button';
import { Settings } from 'lucide-react';

<Button 
  variant="primary" 
  icon={Settings} 
  loading={isSaving}
  onClick={saveData}
>
  Save Configuration
</Button>
```

### Profile Card
```jsx
import Card from './components/Card/Card';

<Card 
  image="https://..." 
  tag="New"
  title="Component Library"
  description="Built for scalability."
  avatar="https://..."
/>
```

---

## 🎨 Development Guidelines

1. **Theming**: Use the `data-theme` attribute on the `html` element to toggle between `light` and `dark`.
2. **Animation**: All animations are powered by Framer Motion. Edit component `variants` to adjust spring physics.
3. **Icons**: Use the Lucide React library for all iconography to maintain visual consistency.

---

Built with precision for the Phase 3 React Assignment.

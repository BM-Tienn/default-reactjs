# Default ReactJS Project - Enterprise React Boilerplate

> Một template React.js chuẩn doanh nghiệp được thiết kế với kiến trúc modular, state management hiện đại và các best practices cho ứng dụng scale lớn.

## 📋 Tổng Quan Dự Án

### 🎯 Mục Đích

Default ReactJS Project là một React boilerplate template được thiết kế để cung cấp:

- **Kiến trúc chuẩn hóa**: Container/Presentational pattern với Redux Toolkit
- **TypeScript hỗ trợ đầy đủ**: Type safety và developer experience tối ưu
- **Công cụ phát triển hiện đại**: Vite, ESLint, Prettier và code generators
- **Production-ready**: Docker deployment và CI/CD workflows

### ✨ Tính Năng Chính

- ⚡ **Vite Development Server** với Hot Module Replacement
- 🏗️ **Component Architecture** theo Container/Presentation pattern
- 🌐 **State Management** với Redux Toolkit + Redux Saga
- 🎨 **Multi-layered Styling** (Ant Design + Styled Components + Tailwind CSS)
- 🌍 **Internationalization** với React-i18next
- 🛡️ **Route Protection** và authentication guards
- 📱 **Responsive Design** với mobile-first approach
- 🧪 **Testing Setup** với Jest và React Testing Library
- 🚀 **Code Generation** với Plop.js
- 📦 **Production Build** với optimization và code splitting

---

## 🚀 Bắt Đầu Nhanh

### Yêu Cầu Hệ Thống

```bash
Node.js >= 10.13.0
npm >= 6.4.1
```

### Cài Đặt

```bash
# Clone repository
git clone <repository-url>
cd default-reactjs

# Cài đặt dependencies
npm install
```

### Phát Triển

```bash
# Khởi động development server
npm start                    # Vite dev server (http://localhost:5555)
npm run debug               # Với HMR debugging enabled

# Xem preview production build
npm test                    # Preview built application
```

### Build Production

```bash
# Build cho production
npm run build               # Standard production build
npm run build-profile       # Với bundle analyzer
npm run start:prod          # Build và serve locally
```

---

## 🏗️ Kiến Trúc Dự Án

### 📂 Cấu Trúc Thư Mục

```
default-reactjs/
├── 📁 public/                    # Static assets
│   ├── manifest.json            # PWA manifest
│   ├── meta.json               # Version metadata
│   └── robots.txt              # SEO robots file
├── 📁 src/                       # Source code chính
│   ├── 📁 app/                   # Application logic
│   │   ├── 📁 components/        # Reusable UI components
│   │   │   ├── Avatar/           # User avatar component
│   │   │   ├── ContentEditable/  # Inline editing
│   │   │   ├── DangerouslySetHtmlContent/ # Safe HTML rendering
│   │   │   ├── DialogContainer/  # Modal dialogs
│   │   │   ├── FormContainer/    # Form wrappers
│   │   │   ├── LanguageSelector/ # Language switcher
│   │   │   ├── LoadingContainer/ # Loading states
│   │   │   ├── OverlayThumb/     # Image overlay
│   │   │   ├── RouteGuard/       # Route protection
│   │   │   ├── Search/           # Search component
│   │   │   ├── SelectContainer/  # Select dropdown
│   │   │   ├── SvgContainer/     # SVG wrapper
│   │   │   ├── TableContainer/   # Data tables
│   │   │   ├── ThemeToggle/      # Dark/light theme toggle
│   │   │   ├── UploadDropzone/   # File upload
│   │   │   └── Wysiwyg/         # Rich text editor
│   │   ├── 📁 containers/        # Smart components với business logic
│   │   │   ├── App/             # Root container với routing
│   │   │   ├── Dashboard/       # Main dashboard
│   │   │   ├── Healthcheck/     # System health monitoring
│   │   │   ├── Notfound/        # 404 error page
│   │   │   └── PrivacyPolicies/ # Legal pages
│   │   └── 📁 services/         # API services
│   │       └── authenApi.ts     # Authentication API
│   ├── 📁 contexts/             # React contexts
│   │   └── ThemeContext.tsx    # Theme context provider
│   ├── 📁 locales/              # Internationalization
│   │   ├── en/translation.json  # English translations
│   │   ├── vi/translation.json  # Vietnamese translations
│   │   ├── i18n.ts             # i18n configuration
│   │   └── types.ts            # Translation type definitions
│   ├── 📁 store/                # Redux store
│   │   ├── configureStore.ts    # Store configuration
│   │   └── reducers.ts         # Root reducer
│   ├── 📁 styles/               # Global styles
│   │   ├── StyleConstants.ts    # Ant Design theme configuration
│   │   ├── custom-styles.ts     # Custom component styles
│   │   ├── global-styles.ts     # Global styled-components
│   │   ├── global.css          # Global CSS
│   │   ├── media.ts            # Responsive breakpoints
│   │   └── normalize.css       # CSS normalization
│   ├── 📁 types/                # TypeScript definitions
│   │   ├── RootState.ts        # Redux state types
│   │   └── customType.ts       # Custom type definitions
│   ├── 📁 utils/                # Utility functions
│   │   ├── @reduxjs/           # Redux toolkit utilities
│   │   ├── hooks/              # Custom React hooks
│   │   │   ├── useDebounce.tsx # Debounce hook
│   │   │   └── useDetectMobile.tsx # Mobile detection
│   │   ├── types/              # TypeScript type utilities
│   │   ├── axios.ts            # HTTP client setup
│   │   ├── constants.ts        # Application constants
│   │   ├── cookies.ts          # Cookie management
│   │   ├── debounce.ts         # Debounce utility
│   │   ├── helper.tsx          # Helper functions
│   │   ├── history.ts          # Browser history
│   │   ├── loadable.tsx        # Code splitting utility
│   │   ├── localStorage.ts     # Local storage utilities
│   │   ├── performance.ts      # Performance monitoring
│   │   ├── progressRouter.ts   # Progress router
│   │   └── redux-injectors.ts  # Redux injectors
│   └── index.tsx               # Application entry point
├── 📁 internals/                # Development tools
│   ├── 📁 generators/           # Plop.js code generators
│   │   ├── component/          # Component generator
│   │   ├── slice/              # Redux slice generator
│   │   ├── utils/              # Utility generator
│   │   ├── paths.ts            # Generator paths
│   │   └── plopfile.ts         # Generator configuration
│   └── ts-node.tsconfig.json   # TypeScript Node configuration
├── .babel-plugin-macrosrc.js   # Babel macros configuration
├── .eslintrc.cjs               # ESLint configuration
├── .prettierrc                 # Prettier configuration
├── .stylelintrc                # Stylelint configuration
├── commitlint.config.js        # Commit message linting
├── craco.config.js             # CRACO configuration
├── index.html                  # HTML entry point
├── netlify.toml                # Netlify deployment config
├── package.json                # Dependencies và scripts
├── postcss.config.mts          # PostCSS configuration
├── tailwind.config.ts          # Tailwind CSS setup
├── tsconfig.json              # TypeScript configuration
├── tsconfig.node.json         # TypeScript Node configuration
├── vite.config.mts            # Vite build configuration
└── README.md                  # Documentation
```

### 🧩 Container/Presentation Pattern

Dự án sử dụng kiến trúc Container/Presentation để tách biệt concerns:

**📦 Containers** (`src/app/containers/`):

- Quản lý business logic và state
- Kết nối với Redux store
- Xử lý side effects với Redux Saga
- Có các files: `index.tsx`, `slice.ts`, `saga.ts`, `selectors.ts`, `types.ts`

**🎨 Components** (`src/app/components/`):

- Tập trung vào UI rendering
- Nhận data qua props
- Reusable và testable
- Có các files: `index.tsx`, `styled.tsx`, `Loadable.tsx`

### 🔄 State Management Flow

```mermaid
graph TB
    A[User Interaction] --> B[Component]
    B --> C[Dispatch Action]
    C --> D[Redux Saga]
    D --> E[API Call]
    E --> F[Saga Effect]
    F --> G[Dispatch Success/Error]
    G --> H[Reducer Update]
    H --> I[Component Re-render]
```

### 🛡️ Route Protection System

Hệ thống bảo vệ route với authentication:

- **`PublicRoute`**: Cho phép truy cập không cần authentication
- **`ProtectedRoute`**: Yêu cầu authentication, redirect đến login nếu chưa đăng nhập
- **Route Configuration**: Định nghĩa trong `src/app/containers/App/components/Router.tsx`

```typescript
// Ví dụ route configuration
<ProtectedRoute path="/dashboard-secure" component={Dashboard} />
<PublicRoute path="/dashboard" component={Dashboard} />
<PublicRoute path="/healthcheck" component={Healthcheck} />
```

---

## 🎨 Hệ Thống Styling

### Multi-layered Approach

1. **🏗️ Ant Design**: Component library chính

   - Pre-built components với dark theme
   - Configuration trong `src/styles/StyleConstants.ts`

2. **💅 Styled Components**: Component-scoped styling

   - CSS-in-JS với theme support
   - Type-safe styling với TypeScript

3. **🌊 Tailwind CSS**: Utility-first classes

   - Rapid prototyping và responsive design
   - Configuration trong `tailwind.config.ts`

4. **🌐 Global Styles**: Base styles và normalization
   - CSS reset với `sanitize.css`
   - Custom global styles

### Theme Configuration

Dark theme mặc định với customization:

```typescript
export const THEME_CONFIG = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#0c64ff',
    colorText: '#ffffff',
    borderRadius: 8,
    fontSize: 12,
  },
  // Component-specific overrides...
};
```

---

## 🌍 Internationalization (i18n)

### Setup và Configuration

Hỗ trợ đa ngôn ngữ với React-i18next:

- **Ngôn ngữ hỗ trợ**: English (en), Vietnamese (vi)
- **Auto-detection**: Dựa trên browser settings
- **Dynamic switching**: Thay đổi ngôn ngữ runtime
- **Type-safe**: TypeScript support cho translation keys

### Cách Sử Dụng

```typescript
// Trong component
import { useTranslation } from 'react-i18next';

const MyComponent = () => {
  const { t } = useTranslation();

  return <h1>{t('welcome.title')}</h1>;
};
```

### Cấu Trúc Translation Files

```json
// src/locales/en/translation.json
{
  "welcome": {
    "title": "Welcome to React Boilerplate",
    "subtitle": "A highly scalable, offline-first foundation"
  }
}
```

---

## ⚙️ Code Generation với Plop.js

### Tạo Components Mới

```bash
npm run generate
```

CLI interactive sẽ hỗ trợ tạo:

1. **📱 React Component**:

   - Functional component với TypeScript
   - Styled components file
   - Loadable wrapper cho code splitting
   - Index file với proper exports

2. **🏪 Redux Slice**:
   - Redux Toolkit slice với actions
   - Saga file cho side effects
   - Selectors với reselect
   - TypeScript type definitions

### Component Generator Template

Khi tạo component mới, generator sẽ tạo structure:

```
NewComponent/
├── index.tsx          # Main component file
├── styled.tsx         # Styled components
└── Loadable.tsx       # Code splitting wrapper
```

---

## 🧪 Testing Strategy

### Testing Framework

- **Jest**: Testing framework chính
- **React Testing Library**: Component testing utilities
- **Coverage Requirements**: 90% cho branches, functions, lines, statements

### Test Structure

```bash
# Chạy tests
npm run test:generators    # Test code generators
npm run checkTs           # TypeScript type checking
```

### Coverage Configuration

```json
{
  "collectCoverageFrom": [
    "src/**/*.{js,jsx,ts,tsx}",
    "!src/**/*/*.d.ts",
    "!src/**/*/Loadable.{js,jsx,ts,tsx}",
    "!src/**/*/types.ts"
  ],
  "coverageThreshold": {
    "global": {
      "branches": 90,
      "functions": 90,
      "lines": 90,
      "statements": 90
    }
  }
}
```

---

## 🔧 Development Workflow

### Available Scripts

#### 🚀 Development

| Command         | Description                   |
| --------------- | ----------------------------- |
| `npm start`     | Khởi động Vite dev server     |
| `npm run debug` | Development với HMR debugging |

#### 🏗️ Build & Deploy

| Command                 | Description                     |
| ----------------------- | ------------------------------- |
| `npm run build`         | Production build với TypeScript |
| `npm run build-profile` | Build với bundle analyzer       |
| `npm run start:prod`    | Build và serve production       |

#### 🔍 Code Quality

| Command            | Description              |
| ------------------ | ------------------------ |
| `npm run lint`     | ESLint source code       |
| `npm run lint:fix` | Auto-fix linting issues  |
| `npm run lint:css` | Stylelint CSS files      |
| `npm run prettify` | Format code với Prettier |
| `npm run checkTs`  | TypeScript type checking |

#### 📦 Release Management

| Command             | Description                      |
| ------------------- | -------------------------------- |
| `npm run release`   | Tạo release với standard-version |
| `npm run changelog` | Generate changelog               |

### Git Hooks với Husky

- **Pre-commit**: TypeScript check + lint-staged
- **Commit-msg**: Commitlint validation
- **Prepare-commit-msg**: Devmoji integration

### Code Quality Standards

- **ESLint**: Airbnb configuration với React rules
- **Prettier**: Code formatting
- **Stylelint**: CSS/SCSS linting
- **TypeScript**: Strict mode enabled

---

## 🐳 Deployment

### Docker Deployment

```bash
# Build Docker image
docker build -t react-app .

# Run container
docker run -it -p 80:80 -d --name react-app react-app
```

### Netlify Deployment

Configuration trong `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Production Optimizations

- **Code Splitting**: Automatic với React.lazy và Loadable components
- **Bundle Analysis**: Available với `npm run build-profile`
- **Compression**: Gzip compression enabled
- **Caching**: Service worker configuration
- **Progressive Web App**: PWA manifest included

---

## 🛠️ Tech Stack Chi Tiết

### Core Framework

- **React 18.2.0**: Component-based UI với concurrent features
- **TypeScript 4.9.5**: Static type checking
- **Vite 5.4.3**: Build tool và dev server

### State Management

- **Redux Toolkit 1.8.5**: Modern Redux với less boilerplate
- **Redux Saga 1.3.0**: Side effect management
- **Reselect**: Memoized selectors

### Styling & UI

- **Ant Design 5.20.2**: Component library
- **Styled Components 5.3.11**: CSS-in-JS
- **Tailwind CSS 3.4.10**: Utility-first CSS
- **Sanitize.css**: CSS normalization

### Development Tools

- **ESLint 8.0.0**: Code linting với React rules
- **Prettier 2.7.1**: Code formatting
- **Stylelint 14.12.0**: CSS/SCSS linting
- **Plop 2.7.6**: Interactive code generator
- **Husky 8.0.1**: Git hooks management
- **Lint-staged 13.0.3**: Pre-commit linting
- **Commitlint**: Conventional commits validation
- **Standard-version**: Automated versioning
- **Cross-env 7.0.3**: Cross-platform environment variables
- **DevMoji 2.3.0**: Emoji commits

### Build & Bundling

- **Vite 5.4.3**: Lightning-fast build tool và dev server
- **@vitejs/plugin-react-swc 3.7.0**: React plugin với SWC
- **TypeScript 4.9.5**: Static type checking
- **PostCSS 8.4.45**: CSS processing
- **Autoprefixer 10.4.20**: CSS vendor prefixing
- **Rollup Plugin Visualizer 5.12.0**: Bundle analysis
- **Vite Plugin Compression2 1.3.0**: Gzip compression
- **Vite Plugin SVGr 4.2.0**: SVG as React components
- **Vite Plugin Node Polyfills 0.22.0**: Node.js polyfills

### Testing & Quality Assurance

- **Jest**: Testing framework với coverage reporting
- **React Testing Library 13.4.0**: Component testing utilities
- **Jest Styled Components 7.1.1**: Styled components testing
- **Coverage Requirements**: 90% cho branches, functions, lines, statements
- **TypeScript Strict Mode**: Enhanced type checking

### Performance & Optimization

- **Code Splitting**: Automatic với React.lazy và Loadable components
- **Bundle Analysis**: Rollup plugin visualizer
- **CDN Integration**: External dependencies via CDN
- **Compression**: Gzip và Brotli compression
- **Tree Shaking**: Dead code elimination
- **Minification**: ESBuild minification
- **Source Maps**: Optional source map generation

### Advanced Features

- **3D Visualization**: Matterport SDK integration
- **Service Worker**: PWA support với offline capabilities
- **Lazy Loading**: React.lazy và Loadable components
- **Hot Module Replacement**: Instant feedback during development
- **Environment Variables**: Vite environment plugin
- **Babel Macros**: Compile-time code transformation
- **File Upload**: React Dropzone với drag & drop
- **WYSIWYG Editor**: SunEditor integration
- **Excel Processing**: XLSX file handling
- **Notification System**: Reapop toast notifications
- **Theme Context**: React context for theme management
- **Mobile Detection**: Custom hooks for responsive behavior

---

## 🧩 Available Components & Utilities

### 🎨 UI Components

- **Avatar**: User profile pictures với fallback
- **ContentEditable**: Inline text editing
- **DangerouslySetHtmlContent**: Safe HTML rendering
- **DialogContainer**: Modal dialogs với Ant Design
- **FormContainer**: Form wrappers với validation
- **LanguageSelector**: Multi-language switcher với flags
- **LoadingContainer**: Animated loading states
- **OverlayThumb**: Image overlays với effects
- **RouteGuard**: Authentication-based route protection
- **Search**: Advanced search functionality
- **SelectContainer**: Enhanced select dropdowns
- **SvgContainer**: SVG component wrapper
- **TableContainer**: Data tables với sorting/filtering
- **ThemeToggle**: Dark/light mode switcher
- **UploadDropzone**: Drag & drop file uploads
- **Wysiwyg**: Rich text editor với SunEditor

### 🔧 Custom Hooks

- **useDebounce**: Debounced value updates
- **useDetectMobile**: Mobile device detection

### 🌐 Utilities

- **Axios Configuration**: Pre-configured HTTP client
- **Cookie Management**: Secure cookie utilities
- **Local Storage**: Type-safe localStorage wrapper
- **Performance Monitoring**: Performance tracking utilities
- **Helper Functions**: Common utility functions
- **Progress Router**: Route transition progress
- **Redux Injectors**: Dynamic reducer injection

---

## 📚 Best Practices

### Component Development

1. **Functional Components**: Sử dụng hooks thay vì class components
2. **TypeScript**: Proper typing cho props và state
3. **Memoization**: React.memo cho performance optimization
4. **Code Splitting**: Lazy loading với Loadable components

### State Management

1. **Redux Toolkit**: Sử dụng createSlice cho reducers
2. **Saga Pattern**: Centralized side effect management
3. **Selectors**: Reselect cho derived state
4. **Immutability**: Immer integration trong RTK

### Styling Guidelines

1. **Component Scoping**: Styled components cho component-specific styles
2. **Utility Classes**: Tailwind cho common patterns
3. **Theme Consistency**: Ant Design theme tokens
4. **Responsive Design**: Mobile-first approach

### Performance Optimization

1. **Code Splitting**: Route-based và component-based
2. **Bundle Analysis**: Regular monitoring với build-profile
3. **Memoization**: useMemo và useCallback khi cần thiết
4. **Image Optimization**: Proper formats và lazy loading

---

## 🤝 Contributing

### Development Setup

1. Fork repository
2. Install dependencies: `npm install`
3. Create feature branch: `git checkout -b feature/amazing-feature`
4. Commit changes: `npm run commit` (uses commitizen)
5. Push branch và create Pull Request

### Commit Convention

Sử dụng conventional commits với devmoji:

```
feat: ✨ add new component generator
fix: 🐛 resolve routing issue
docs: 📝 update README
```

---

## 📄 License

MIT License - xem [LICENSE.md](LICENSE.md) để biết thêm chi tiết.

---

## 🔗 Resources

- [React Documentation](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Ant Design](https://ant.design/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)

---

<div align="center">
  <strong>🚀 Built với ❤️ để tạo ra ứng dụng React chất lượng cao</strong>
</div>

---

**Keywords**: TypeScript, React.js, Redux Toolkit, Redux Saga, Vite, Ant Design, Styled Components, Tailwind CSS, i18n, PWA, 3D Visualization, Matterport SDK, Code Generation, Hot Module Replacement, Enterprise Architecture

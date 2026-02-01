# PostHub - React Native Posts Reader

A production-ready React Native mobile application that displays posts from a public API with search, infinite scrolling, and offline support.

## Features

- **3 Screens**: Home (posts list), Post Detail (with comments), Search
- **Infinite Scrolling**: Automatically loads more posts as you scroll
- **Search**: Client-side search with debounce optimization
- **Offline Support**: Data persists across app restarts using AsyncStorage
- **Pull-to-Refresh**: Swipe down to refresh posts
- **App Lifecycle Handling**: Saves state when app goes to background

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React Native CLI | 0.83.1 | Core framework |
| TypeScript | Latest | Type safety |
| Redux Toolkit | 2.11.x | State management |
| React Redux | 9.x | React bindings |
| React Navigation | 7.x | Navigation |
| AsyncStorage | 2.2.x | Local persistence |

## Project Structure

```
PostHub/
├── src/
│   ├── api/                    # API service layer
│   ├── components/             # Reusable UI components
│   ├── hooks/                  # Custom React hooks
│   ├── navigation/             # Navigation setup
│   ├── screens/                # Screen components
│   ├── store/                  # Redux store & slices
│   ├── types/                  # TypeScript interfaces
│   ├── utils/                  # Utility functions
│   └── App.tsx                 # Root component
├── index.js                    # Entry point
└── package.json
```

## Prerequisites

- Node.js 18+ (LTS)
- JDK 17+ (for Android)
- Xcode 15+ (for iOS)
- Android Studio with Android SDK

## Setup & Run

### 1. Install Dependencies

```bash
cd PostHub
yarn install
```

### 2. Install iOS Pods (macOS only)

```bash
cd ios && pod install && cd ..
```

### 3. Run the App

**iOS:**
```bash
yarn ios
```

**Android:**
```bash
yarn android
```

## Key Technical Decisions

### 1. Redux Toolkit over Vanilla Redux
Less boilerplate with `createSlice` and `createAsyncThunk`. Built-in Immer enables immutable state updates with mutable syntax.

### 2. Native Stack Navigator
Uses native navigation APIs for smoother transitions and better performance compared to JS-based navigators.

### 3. Client-Side Search
With only 100 posts, client-side filtering is faster than API calls. Uses 300ms debounce to optimize performance.

### 4. FlatList Optimizations
- `React.memo` for list items
- `getItemLayout` for consistent heights
- `keyExtractor` with unique IDs
- `windowSize` and `maxToRenderPerBatch` tuning
- `removeClippedSubviews` for Android

### 5. App Lifecycle Handling
Uses `AppState` listener to detect background/foreground transitions and save data to AsyncStorage automatically.

### 6. Pagination Strategy
Fetches 10 posts per page using JSONPlaceholder's `_start` and `_limit` parameters.

## Improvements with More Time

1. **FlashList**: Replace FlatList with Shopify's FlashList for even better performance
2. **Unit Tests**: Add comprehensive Jest tests for components and Redux logic
3. **Error Boundaries**: Implement React error boundaries for graceful error handling
4. **Skeleton Loaders**: Add shimmer/skeleton loading states for better UX
5. **Offline Queue**: Queue actions made offline and sync when connection restores
6. **Dark Mode**: Add system-aware dark mode support
7. **Animations**: Add subtle micro-animations for better user engagement
8. **Accessibility**: Improve VoiceOver/TalkBack support with proper labels

## API

Uses [JSONPlaceholder](https://jsonplaceholder.typicode.com):
- `GET /posts` - List of posts (with pagination)
- `GET /posts/{id}` - Single post
- `GET /posts/{id}/comments` - Comments for a post

## License

MIT

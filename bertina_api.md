## List of Bertina search engine

#### autocomplete url:

```
https://search.bertina.ir/api/autocomplete?q=%D8%A8%D8%A7%D8%B1%D8%A7&limit=10
```

#### search url:

```
https://search.bertina.ir/search?q=%D8%A8%D8%A7%D8%B1%D8%A7%D9%86+%D9%85%DB%8C%D8%A8%D8%A7%D8%B1%D8%AF+%D8%A7%D9%85%D8%B4%D8%A8+%D8%A7%D9%85%DB%8C%D8%AF&_rsc=vusbg
```

#### CORS Check

```bash
curl -I \
-X GET \
-H "Origin: https://bealman.ir" \
-H "Content-Type: application/json" \
"https://search.bertina.ir/api/autocomplete?q=hello&limit=10"
```

#### Google Search filter

```bash
(lr:lang_fa OR cr:countryIR)
# OR
site:.ir
# OR
-site:.com
# Final
(cr:countryIR OR site:.ir OR lr:lang_fa)
```

#### Prompt

```md
Build a modern, responsive, RTL (Right-to-Left) web application in Persian (Farsi) with a mobile-first design approach. The UI should be clean, minimal, and inspired by Google-like simplicity, combined with modern news and service platforms.

## 🌈 Design System & Theme

- Language: Persian (RTL layout)
- Mobile-first responsive design
- Calm and modern color palette:
  - Primary: Soft Blue (#3B82F6)
  - Secondary: Light Gray (#F3F4F6)
  - Accent: Indigo (#6366F1)
  - Text: Dark Gray (#111827)

- Support both Light Mode and Dark Mode
- Use a modern Persian-friendly font (e.g., Vazirmatn or IRANSans)
- Smooth transitions and subtle shadows
- Clean card-based UI with rounded corners

---

## 🏠 Home Page (Landing Page)

- Centered search input (similar to Google homepage)
- Below search bar: a section showing **4 latest news items**
- News cards:
  - Some cards include image + text
  - Some cards include only text
  - If text is long → show truncated preview + "مشاهده بیشتر"
  - Clicking "مشاهده بیشتر" opens a modal with full news content

- Below news section: a button "مشاهده همه اخبار" that navigates to News Page

---

## 📰 News Page

- Display list/grid of news cards (modern news website layout)
- Support:
  - Short text news
  - Long text news (no modal needed here)
  - Image + text news

- Clean, readable typography
- Proper spacing and hierarchy

---

## 🔍 Search Results Page

- Inspired by Google search results layout
- Top section:
  - AI-generated answer box based on search query
  - Must properly render special characters like:
    - \n (line breaks)
    - \u200c (zero-width non-joiner)

- Below: tab system with 3 tabs:
  1. All (web results + AI answer)
  2. Images
  3. Videos

- Web results:
  - Title (clickable)
  - URL
  - Description

- Images tab:
  - Grid gallery

- Videos tab:
  - Video cards (thumbnail + title)

---

## 🛍 Services Page

- Display list of business services as cards
- Each card includes:
  - Image
  - Title
  - Description
  - Price (optional)
  - Button: "مشاهده / خرید"

- Top of page:
  - Search form (filter services)

- Also include:
  - Form for submitting a new service:
    - Title
    - Description
    - Price
    - Image URL
    - Link

---

## 🌐 Useful Websites Page

- Categorized list of useful websites
- Each category contains multiple website cards
- Each card includes:
  - Name
  - Description
  - Link

- Include a search input to filter websites

---

## ⚙️ Settings Page

- User preferences panel:
  - Toggle Light / Dark mode
  - Font size control (small / medium / large)
  - Search filter option:
    - Only Iranian websites
    - All websites

- Settings should feel modern and intuitive

---

## ✨ UX & UI Details

- Smooth animations and transitions
- Skeleton loading states
- Clean spacing and alignment
- Accessible design
- Consistent component system

---

## ⚙️ Technical Expectations

- Component-based architecture
- Reusable UI components
- State management for:
  - Search
  - Theme
  - Settings

- Proper routing between pages

---

## 🎯 Overall Goal

Create a polished, modern Persian search platform that combines:

- Google-like search experience
- News platform
- Service marketplace
- Directory of useful websites
- Customizable user settings

The design should feel fast, minimal, and user-friendly, with a strong focus on readability and RTL usability.
```

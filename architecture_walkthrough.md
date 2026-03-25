# SmartEstate — Screenshots & Architecture

---

## 🖥️ Page Screenshots

### 1. Home Page
![Home Page](file:///C:/Users/ajayd/.gemini/antigravity/brain/0196025a-a4a4-47b2-9281-fcf80c47c3dd/page_home_webp_1773200716106.png)

---

### 2. Properties Listing
![Properties](file:///C:/Users/ajayd/.gemini/antigravity/brain/0196025a-a4a4-47b2-9281-fcf80c47c3dd/page_properties_webp_1773200739711.png)

---

### 3. Price Trends
![Price Trends](file:///C:/Users/ajayd/.gemini/antigravity/brain/0196025a-a4a4-47b2-9281-fcf80c47c3dd/page_price_trends_webp_1773200766024.png)

---

### 4. Add Listing
![Add Listing](file:///C:/Users/ajayd/.gemini/antigravity/brain/0196025a-a4a4-47b2-9281-fcf80c47c3dd/page_add_listing_webp_1773200775768.png)

---

### 5. Auth (Login / Register)
![Auth](file:///C:/Users/ajayd/.gemini/antigravity/brain/0196025a-a4a4-47b2-9281-fcf80c47c3dd/page_auth_webp_1773200785363.png)

---

### 6. User Dashboard
![Dashboard](file:///C:/Users/ajayd/.gemini/antigravity/brain/0196025a-a4a4-47b2-9281-fcf80c47c3dd/page_dashboard_webp_1773200794193.png)

> **Note:** Property Details and Virtual Tour pages require the Spring Boot backend (port 8080) + PostgreSQL to be running. Start them to view live property cards.

---

## 🏗️ System Architecture

### High-Level Overview

```mermaid
graph TB
    subgraph Client["🌐 Browser (React + Vite)"]
        UI["React UI\n(JSX Pages)"]
        Router["React Router v6"]
        Fetch["Fetch / Axios\nAPI Calls"]
    end

    subgraph Frontend["Frontend — Port 5173"]
        Home["/ Home"]
        Props["/properties"]
        PropDetail["/properties/:id"]
        AddList["/add-listing"]
        Auth["/auth"]
        Dash["/dashboard"]
        Trends["/price-trends"]
        Tour["/virtual-tour/:id"]
    end

    subgraph Backend["☕ Spring Boot — Port 8080"]
        AuthCtrl["AuthController\n/api/auth"]
        PropCtrl["PropertyController\n/api/properties"]
        FavCtrl["FavoriteController\n/api/favorites"]
        AICtrl["AIController\n/api/ai/search"]
        CORS["SimpleCorsFilter\n(CORS Config)"]
    end

    subgraph DB["🐘 PostgreSQL"]
        UsersCol["users table"]
        PropsCol["properties table"]
        FavsCol["favorites table"]
    end

    UI --> Router
    Router --> Home & Props & PropDetail & AddList & Auth & Dash & Trends & Tour
    UI --> Fetch
    Fetch -->|HTTP REST| CORS
    CORS --> AuthCtrl & PropCtrl & FavCtrl & AICtrl
    AuthCtrl --> UsersCol
    PropCtrl --> PropsCol
    FavCtrl --> FavsCol
    AICtrl --> PropsCol
```

---

### API Endpoints

| Method | Endpoint | Controller | Description |
|--------|----------|------------|-------------|
| `POST` | `/api/auth/register` | AuthController | Register new user |
| `POST` | `/api/auth/login` | AuthController | Login + JWT token |
| `GET` | `/api/properties` | PropertyController | List all properties |
| `POST` | `/api/properties` | PropertyController | Add new listing |
| `GET` | `/api/properties/{id}` | PropertyController | Get single property |
| `GET` | `/api/favorites/{userId}` | FavoriteController | Get user's favorites |
| `POST` | `/api/favorites` | FavoriteController | Save a favorite |
| `DELETE` | `/api/favorites/{id}` | FavoriteController | Remove a favorite |
| `POST` | `/api/ai/search` | AIController | AI vibe-based property search |

---

### Data Models

```mermaid
erDiagram
    USER {
        Long id PK
        string username
        string email
        string password
    }
    PROPERTY {
        Long id PK
        string title
        string description
        double price
        string location
        double area
        int bedrooms
        int bathrooms
        string imageUrl
        string type
        string purpose
        string status
        Long userId FK
    }
    FAVORITE {
        Long id PK
        Long userId FK
        Long propertyId FK
    }

    USER ||--o{ PROPERTY : "lists"
    USER ||--o{ FAVORITE : "saves"
    PROPERTY ||--o{ FAVORITE : "saved in"
```

---

### Frontend Page → Backend API Map

```mermaid
flowchart LR
    Home["🏠 Home"] -->|GET /api/properties| Props_DB["Properties DB"]
    Properties["📋 Properties"] -->|GET /api/properties| Props_DB
    PropDetails["🏡 Property Details"] -->|GET /api/properties/:id| Props_DB
    AddListing["➕ Add Listing"] -->|POST /api/properties| Props_DB
    Auth["🔐 Auth"] -->|POST /api/auth/login\nPOST /api/auth/register| Users_DB["Users DB"]
    Dashboard["📊 Dashboard"] -->|GET /api/favorites/:userId| Favs_DB["Favorites DB"]
    PriceTrends["📈 Price Trends"] -->|GET /api/properties| Props_DB
    VirtualTour["🎡 Virtual Tour"] -->|GET /api/properties/:id| Props_DB
    AISearch["🧠 AI Search"] -->|POST /api/ai/search| Props_DB
```

---

### Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Vite, React Router v6, Lucide Icons |
| **Backend** | Spring Boot 3, Spring Data JPA, Spring Security |
| **Database** | PostgreSQL (local, port 5432) |
| **Auth** | JWT-based authentication |
| **AI Feature** | Custom vibe-matching engine (keyword + score ranking) |
| **Maps** | Google Maps API (embedded in Virtual Tour & Property Details) |
| **Styling** | Vanilla CSS with CSS custom properties |

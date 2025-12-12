# NestJS Full-Stack Assignment - Project Plan

## Project Overview
Build a full-stack web application using NestJS backend with MongoDB for data persistence, featuring a dynamic chart plotting interface and RESTful CRUD APIs.

---

## Phase 1: Environment Setup (Day 1)

### 1.1 Development Environment
- [ ] Install Node.js (v18+ LTS recommended)
- [ ] Install NPM/Yarn package manager
- [ ] Install MongoDB Community Edition locally
- [ ] Setup MongoDB Compass (GUI tool for MongoDB)
- [ ] Install IDE (VS Code recommended with extensions):
  - ESLint
  - Prettier
  - REST Client or Thunder Client
- [ ] Install Postman for API testing

### 1.2 Project Initialization
```bash
# Install NestJS CLI globally
npm i -g @nestjs/cli

# Create new NestJS project
nest new chart-data-app

# Install required dependencies
npm install @nestjs/mongoose mongoose
npm install class-validator class-transformer
npm install @nestjs/serve-static
```

---

## Phase 2: Backend Development (Day 2-3)

### 2.1 Project Structure
```
src/
├── app.module.ts
├── main.ts
├── chart-data/
│   ├── chart-data.module.ts
│   ├── chart-data.controller.ts
│   ├── chart-data.service.ts
│   ├── schemas/
│   │   └── chart-data.schema.ts
│   └── dto/
│       ├── create-chart-data.dto.ts
│       └── update-chart-data.dto.ts
└── public/
    └── index.html (frontend files)
```

### 2.2 MongoDB Schema Design
```typescript
ChartDataSchema {
  _id: ObjectId
  datasetName: string
  xAxisData: number[]
  yAxisData: number[]
  chartType: string (line, bar, scatter)
  createdAt: Date
  updatedAt: Date
}
```

### 2.3 API Endpoints to Implement

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chart-data` | Create new dataset |
| GET | `/api/chart-data` | Get all datasets |
| GET | `/api/chart-data/:id` | Get dataset by ID |
| PUT | `/api/chart-data/:id` | Update dataset |
| DELETE | `/api/chart-data/:id` | Delete dataset |

### 2.4 Backend Tasks
- [ ] Configure MongoDB connection in `app.module.ts`
- [ ] Create Mongoose schema for chart data
- [ ] Implement DTOs with validation decorators
- [ ] Create service layer with CRUD operations
- [ ] Implement controller with proper routing
- [ ] Add error handling and validation
- [ ] Enable CORS for frontend communication

---

## Phase 3: Frontend Development (Day 3-4)

### 3.1 Technology Stack
- HTML5
- CSS3 (or Tailwind/Bootstrap)
- TypeScript (compiled to JavaScript)
- Chart.js or Plotly.js for visualization

### 3.2 Frontend Features
- [ ] Input form for X-axis and Y-axis data
  - Accept comma-separated values or JSON array
  - Validate input data
- [ ] Chart type selector (line, bar, scatter)
- [ ] Real-time chart rendering
- [ ] Dataset management UI:
  - List all saved datasets
  - Load existing dataset
  - Update dataset
  - Delete dataset
- [ ] Responsive design

### 3.3 Static File Serving
```typescript
// Configure in app.module.ts
ServeStaticModule.forRoot({
  rootPath: join(__dirname, '..', 'public'),
})
```

---

## Phase 4: Integration & Testing (Day 4-5)

### 4.1 API Testing with Postman
- [ ] Create Postman collection with all endpoints
- [ ] Test CREATE operation
- [ ] Test READ operations (all & by ID)
- [ ] Test UPDATE operation
- [ ] Test DELETE operation
- [ ] Test validation errors
- [ ] Export Postman collection

### 4.2 Frontend Testing
- [ ] Test chart rendering with sample data
- [ ] Test form validation
- [ ] Test API integration from UI
- [ ] Test CRUD operations from webpage
- [ ] Cross-browser testing

### 4.3 End-to-End Testing
- [ ] Create dataset via API → Verify in MongoDB
- [ ] Create dataset via UI → Verify in MongoDB
- [ ] Update from UI → Verify changes in API
- [ ] Delete from API → Verify removal in UI

---

## Phase 5: Documentation & Demo Preparation (Day 5)

### 5.1 Code Documentation
- [ ] Add JSDoc comments to services
- [ ] Document API endpoints with Swagger/OpenAPI
- [ ] Create README.md with:
  - Setup instructions
  - API documentation
  - Sample requests/responses
  - Screenshots

### 5.2 Demo Preparation
- [ ] Prepare sample datasets
- [ ] Create demo script showing:
  - Webpage functionality
  - Chart plotting
  - API calls via Postman
  - MongoDB data verification
- [ ] Record screen demo (optional)

---

## Sample Data Ideas

### Option 1: Sales Data
```
X-axis: Months (1-12)
Y-axis: Revenue ($1000s)
```

### Option 2: Temperature Data
```
X-axis: Days (1-30)
Y-axis: Temperature (°C)
```

### Option 3: Student Performance
```
X-axis: Student IDs (1-20)
Y-axis: Scores (0-100)
```

### Option 4: Dynamic Data
- Generate random data on demand
- Real-time updates (websockets - bonus)

---

## Technical Requirements Checklist

- [x] NestJS framework usage (mandatory)
- [x] TypeScript implementation
- [x] MongoDB local setup
- [x] CRUD API endpoints
- [x] Web interface for data input
- [x] Chart plotting functionality
- [x] Postman API demonstration
- [x] Proper routing and NestJS flow

---

## Bonus Features (If Time Permits)

- [ ] Authentication/Authorization
- [ ] Data export (CSV/JSON)
- [ ] Multiple chart types
- [ ] Chart customization (colors, labels)
- [ ] API rate limiting
- [ ] Unit tests for services
- [ ] E2E tests
- [ ] Docker containerization
- [ ] Deployment to cloud platform

---

## Deliverables

1. **Source Code** - Complete NestJS project
2. **Database** - MongoDB with sample data
3. **Postman Collection** - All API endpoints documented
4. **README.md** - Setup and usage instructions
5. **Demo Video/Screenshots** - Showing both webpage and API access
6. **Documentation** - API documentation and architecture overview

---

## Success Criteria

✅ Application runs without errors  
✅ MongoDB connection established  
✅ All CRUD operations working  
✅ Charts render correctly with input data  
✅ API accessible via Postman  
✅ Proper NestJS architecture followed  
✅ Code is clean and well-organized  
✅ Documentation is complete

---

## Timeline Summary

- **Day 1**: Environment setup
- **Day 2**: Backend API development
- **Day 3**: Frontend development
- **Day 4**: Integration and testing
- **Day 5**: Documentation and demo preparation

**Total Estimated Time**: 5 days (adjustable based on experience level)
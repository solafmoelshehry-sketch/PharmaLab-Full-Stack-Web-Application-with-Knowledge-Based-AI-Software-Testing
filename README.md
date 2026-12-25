# PharmaLab – Interactive 3D Pharmaceutical Virtual Laboratory & Learning Platform

## **PROJECT OVERVIEW**

PharmaLab is a **FULL-STACK WEB-BASED 3D INTERACTIVE PHARMACEUTICAL VIRTUAL LABORATORY** and educational simulation platform designed for pharmacy students.

The project combines **WEB DEVELOPMENT, KNOWLEDGE-BASED ARTIFICIAL INTELLIGENCE, AND SOFTWARE VERIFICATION & TESTING** to provide an interactive learning environment that simulates practical pharmaceutical experiments.

## **SYSTEM ARCHITECTURE**

- **FRONTEND:** HTML5, CSS3, Vanilla JavaScript (ES6 Modules), Three.js (r128), OrbitControls, First-Person Navigation, Raycasting, and HTML5 Canvas Charts.
- **BACKEND:** Node.js and Express.js REST API.
- **DATABASE:** Persistent JSON Database with browser localStorage fallback.

## **INCLUDED MODULES**

### **1. AUTHENTICATION & STUDENT PROFILE**
- Multi-student accounts.
- Student ID and profile management.
- Persistent sessions.
- Individual learning progress.

### **2. DYNAMIC DASHBOARD**
- Completed and remaining experiments.
- Average scores and lab time.
- Overall progress tracking.
- Recent results and recommended experiments.

### **3. 3D VIRTUAL PHARMACEUTICAL LABORATORY**
An interactive 3D laboratory environment built using **THREE.JS**, featuring:

- Realistic laboratory room and equipment.
- **4 INTERACTIVE WORKSTATIONS:**
  - Weighing Station.
  - Solution Preparation Station.
  - Formulation Station.
  - Quality Control Station.
- **20+ DISTINCT 3D EQUIPMENT MODELS.**
- Orbit and First-Person Navigation Modes.
- Interactive equipment and workstation exploration.

### **4. INTERACTIVE PRACTICAL EXPERIMENTS**

The platform includes **6 FULL INTERACTIVE PHARMACEUTICAL SIMULATIONS:**

1. **POWDER WEIGHING:** Accurate weighing, tare operations, and dose validation.
2. **SOLUTION PREPARATION:** Concentration calculations, dissolving, and dilution.
3. **CREAM EMULSION PREPARATION:** Oil and aqueous phases, heating, and emulsification.
4. **SUSPENSION PREPARATION:** Trituration, levigation, and geometric dilution.
5. **TABLET DISINTEGRATION TEST:** Temperature control, live timing, and pass/fail evaluation.
6. **DISSOLUTION TESTING:** Drug release monitoring, live charts, and acceptance evaluation.

### **5. LEARNING CENTER**
- **9 STRUCTURED PHARMACEUTICAL LEARNING MODULES.**
- Pharmaceutical theories and formulas.
- Equipment guides.
- Interactive self-assessment quizzes.

### **6. KNOWLEDGE-BASED ARTIFICIAL INTELLIGENCE (AI)**

The project incorporates a **KNOWLEDGE-BASED AI COMPONENT** using **PROTÉGÉ** to represent pharmaceutical knowledge and support logical reasoning.

- **KNOWLEDGE REPRESENTATION:** Organizing pharmaceutical concepts and their relationships using Ontology.
- **ONTOLOGY DEVELOPMENT:** Defining classes, properties, and relationships within the pharmaceutical knowledge domain.
- **LOGICAL REASONING:** Applying logical rules to analyze represented pharmaceutical knowledge.
- **INFERENCE:** Deriving new knowledge from existing facts and relationships.
- **LOGICAL QUERIES:** Supporting knowledge-based queries through ontology reasoning.

### **7. MY REPORTS & ANALYTICS**
- Complete experiment attempt history.
- Performance charts and statistics.
- Weak-area diagnostics.
- CSV and Printable PDF report export.

## **TECHNOLOGIES & TOOLS**

- **HTML5**
- **CSS3**
- **JAVASCRIPT (ES6)**
- **THREE.JS**
- **NODE.JS**
- **EXPRESS.JS**
- **JSON DATABASE**
- **PROTÉGÉ**
- **NODE.JS TEST RUNNER**

## **SOFTWARE VERIFICATION & TESTING**

The project includes an automated testing suite under the `test/` directory.

- **UNIT TESTING:** Testing individual validation functions and application logic.
- **API INTEGRATION TESTING:** Verifying communication between application components through REST API endpoints.
- **SYSTEM TESTING:** Evaluating overall application behavior.
- **DEFECT TRACKING:** Identifying and fixing defects.
- **REGRESSION TESTING:** Ensuring existing functionality remains correct after fixes.

The test suite uses **NODE.JS BUILT-IN `node:test`** and includes isolated API testing with a temporary JSON database.

## **HOW TO RUN**

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Open the application in your browser:

```text
http://localhost:3000
```

### **RUN TESTS**

Run all tests:

```bash
npm test
```

Run unit tests only:

```bash
npm run test:unit
```

Run API tests:

```bash
npm run test:api
```

## **PROJECT STRUCTURE**

- **public/** – Frontend files and interactive interface.
- **server/** – Backend server and validation logic.
- **data/** – Application database.
- **test/** – Unit and API testing files.

## **CONCLUSION**

**PharmaLab** combines **FULL-STACK WEB DEVELOPMENT, 3D SIMULATION, KNOWLEDGE-BASED ARTIFICIAL INTELLIGENCE, AND SOFTWARE VERIFICATION** in one educational platform.

It provides pharmacy students with an interactive environment to explore pharmaceutical concepts, perform practical simulations, access structured learning materials, and benefit from ontology-based knowledge reasoning.

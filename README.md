# 🌌 ChronoGrid: Neural University Scheduler

**ChronoGrid** is a high-performance, AI-integrated university scheduling ecosystem designed for complex academic environments. It transforms the chaotic process of timetable generation into an optimized, collision-free "Grid" using advanced heuristics and a real-time Neural Resolver.

![ChronoGrid Hero Design](https://images.unsplash.com/photo-1517433447755-d1c335029721?q=80&w=2000&auto=format&fit=crop)

---

## 🚀 The Neural Advantage

Unlike traditional static schedulers, **ChronoGrid** treats university data as a living relational network. 

### 🧠 The Neural Resolver (Gemini AI)
At the heart of the platform lies the **Neural Resolver**. When the system encounters unavoidable scheduling bottlenecks (e.g., room scarcity combined with faculty constraints), it leverages the **Gemini 1.5-Flash** engine to:
- **Audit Conflicts**: Perform deep-reasoning on overlapping sessions.
- **Synthesize Fixes**: Suggest optimal "Relocation Packages" that satisfy both hard and soft constraints.
- **Interactive Resolution**: Administrators can chat with the schedule, asking for optimizations in natural language.

### ⚡ Deterministic Optimization
While the AI handles complex reasoning, our core engine uses high-speed deterministic algorithms for speed:
- **Greedy Synthesis**: Rapidly builds the initial schedule matrix by prioritizing strict faculty unavailability.
- **Local Search Refinement**: Iteratively swaps sessions to minimize soft-constraint violations (e.g., maximizing room utilization efficiency).

---

## 🛠 Feature Suite

### 📡 Live Command Dashboard
- **System Occupancy Heatmaps**: Visualize average weekly room utilization.
- **Faculty Load Matrix**: Real-time tracking of teacher hours vs. academic capacity.
- **Collision Audit**: A live stream of identified scheduling errors across the entire campus.

### 🏛 Infrastructure Management
- **Relational Mapping**: Deep correlation between Buildings, Rooms, and Departments.
- **Capacity Guard**: Ensures no session exceeds the physical limitations of the assigned laboratory or theatre.

### 📤 Premium Reporting
- **Unified CSV Matrix**: Generate high-fidelity Excel-ready reports with one click.
- **Binary Export**: High-speed aggregation of thousands of relational records into flat-file formats.

---

## 💻 Tech Stack

- **Frontend**: Nuxt 3 (Vue 3, Tailwind CSS, DaisyUI)
- **Backend**: Nitro Server Engine (Node.js)
- **Identity & Data**: Supabase (PostgreSQL + Realtime Subscriptions)
- **Intelligence**: Google Gemini 1.5-Flash (Neural Logic & Chat)

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+
- Supabase Project (Database + Auth)
- Google AI Studio API Key (Gemini)

### Installation
1. Clone the repository
   ```bash
   git clone https://github.com/your-username/chronogrid-neural.git
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Configure Env
   Create a `.env` file with the following:
   ```env
   SUPABASE_URL=your_url
   SUPABASE_KEY=your_key
   GEMINI_API_KEY=your_gemini_key
   ```
4. Initialize the Grid
   ```bash
   npm run dev
   ```

---

*ChronoGrid is built for the intersection of Human Intelligence and Machine Precision.*

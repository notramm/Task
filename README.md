# Frontend Developer Technical Tasks

This repository contains solutions to frontend developer technical tasks completed as part of an interview/hiring process. All tasks are implemented using **React** and demonstrate fundamental frontend development skills.

---

## 🎯 Overview

This project showcases five key frontend development tasks that test core competencies including UI development, state management, API integration, debugging, and component reusability. Each task is implemented as a standalone component demonstrating best practices in React development.

---

## 🛠️ Technologies Used

- **React** (v18+)
- **JavaScript (ES6+)**
- **CSS3**
- **HTML5**
- **Fetch API** for data fetching
- **React Hooks** (useState, useEffect)

---

## ✅ Tasks Completed

### Task 1: Task Management Application
A fully functional todo list with add, complete, and delete operations.

**Features:**
- Add new tasks
- Mark tasks as complete/incomplete
- Delete tasks
- Empty state handling
- Input validation

### Task 2: User Registration Form with Validation
A registration form with comprehensive client-side validation.

**Features:**
- Name, Email, Password, and Confirm Password fields
- Real-time validation
- Error messages for each field
- Email format validation using regex
- Password matching logic
- Form reset on successful submission

### Task 3: API Data Fetch + Search Filter
Recipe listing application with API integration and search functionality.

**Features:**
- Fetch data from external API (dummyjson.com/recipes)
- Loading state indicator
- Error handling
- Display data in card layout
- Real-time search filter by recipe name
- Case-insensitive search

### Task 4: UI Bug Fix Task
A counter application demonstrating common React bugs and their fixes.

**Bugs Fixed:**
1. Direct state mutation (not using setState)
2. Wrong operator in decrement function
3. Incorrect reset value
4. Inconsistent button styling
5. Wrong initial state value

### Task 5: Reusable Modal Component
A flexible, reusable modal component used in multiple contexts.

**Features:**
- Customizable title and content via props
- Close on ESC key press
- Close on overlay click
- Proper event propagation handling
- Clean component architecture
- Multiple modal instances support

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/frontend-technical-tasks.git
cd frontend-technical-tasks
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start the development server**
```bash
npm start
# or
yarn start
```

4. **Open in browser**
```
http://localhost:3000
```

---

## 📁 Project Structure

```
frontend-technical-tasks/
├── public/
├── src/
│   ├── components/
│   │   ├── Modal/
│   │   │   ├── Modal.jsx
│   │   │   └── Modal.css
│   │   └── ...
│   ├── tasks/
│   │   ├── Task1-TodoList/
│   │   │   └── App.jsx
│   │   ├── Task2-RegistrationForm/
│   │   │   └── App.jsx
│   │   ├── Task3-RecipeFetch/
│   │   │   └── App.jsx
│   │   ├── Task4-BugFix/
│   │   │   └── App.jsx
│   │   └── Task5-ReusableModal/
│   │       └── App.jsx
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

---

## 📝 Task Details

### Task 1: Task Management Application

**Implementation Highlights:**
- State managed using `useState` hook
- Task object structure: `{ id, text, completed }`
- Unique IDs generated using `Date.now()`
- Immutable state updates using spread operator and array methods
- Keyboard support (Enter key to add task)

**Code Snippet:**
```javascript
const addTask = () => {
  const newTask = {
    id: Date.now(),
    text: input,
    completed: false
  };
  setTasks([...tasks, newTask]);
  setInput('');
};
```

**Key Concepts:**
- Controlled components
- Array manipulation (map, filter)
- Conditional rendering
- Event handling

---

### Task 2: User Registration Form

**Implementation Highlights:**
- Single state object for all form fields
- Centralized validation function
- Regex email validation: `/\S+@\S+\.\S+/`
- Password matching logic
- Inline error display

**Code Snippet:**
```javascript
const validateForm = () => {
  let newErrors = {};
  
  if (!formData.email.trim()) {
    newErrors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = "Email format is invalid";
  }
  
  return Object.keys(newErrors).length === 0;
};
```

**Key Concepts:**
- Form handling
- Input validation
- Regular expressions
- Computed property names
- Error state management

---

### Task 3: API Data Fetch + Search Filter

**Implementation Highlights:**
- Async/await for API calls
- Try-catch error handling
- Separate state for original and filtered data
- Real-time search with case-insensitive matching
- Loading and error states

**Code Snippet:**
```javascript
const fetchRecipes = async () => {
  try {
    setLoading(true);
    const response = await fetch("https://dummyjson.com/recipes");
    if (!response.ok) throw new Error("API Error");
    const data = await response.json();
    setRecipes(data.recipes);
    setFilteredRecipes(data.recipes);
  } catch (err) {
    setError("Failed to load recipes");
  } finally {
    setLoading(false);
  }
};
```

**Key Concepts:**
- API integration
- useEffect for side effects
- Async operations
- Loading states
- Array filtering

---

### Task 4: UI Bug Fix Task

**Bugs Fixed:**

1. **Direct State Mutation**
   - ❌ `count = count + 1`
   - ✅ `setCount(count + 1)`

2. **Wrong Operator**
   - ❌ `setCount(count + 1)` in decrement
   - ✅ `setCount(count - 1)`

3. **Wrong Reset Value**
   - ❌ `setCount(10)`
   - ✅ `setCount(0)`

4. **Inconsistent Styling**
   - ❌ Inline styles on one button
   - ✅ Consistent CSS classes

5. **Wrong Initial State**
   - ❌ `useState(10)`
   - ✅ `useState(0)`

**Key Concepts:**
- State immutability
- Debugging skills
- React re-rendering
- Functional state updates

---

### Task 5: Reusable Modal Component

**Implementation Highlights:**
- Props-based configuration (`isOpen`, `onClose`, `title`, `children`)
- ESC key listener with cleanup
- Event propagation control (`stopPropagation`)
- Conditional rendering
- Multiple modal instances

**Code Snippet:**
```javascript
useEffect(() => {
  const handleEscape = (e) => {
    if (e.key === 'Escape') onClose();
  };
  
  if (isOpen) {
    document.addEventListener('keydown', handleEscape);
  }
  
  return () => document.removeEventListener('keydown', handleEscape);
}, [isOpen, onClose]);
```

**Key Concepts:**
- Component reusability
- Props and children
- useEffect cleanup
- Event listeners
- Event bubbling

---

## 📸 Screenshots

### Task 1: Task Management
![Project Screenshot](https://github.com/notramm/Task/blob/main/assets/task1.png)
```

### Task 2: Registration Form
```
![alt text](https://github.com/notramm/Task/blob/main/assets/task2.png)
```

### Task 3: Recipe Fetch
```
![alt text](https://github.com/notramm/Task/blob/main/assets/task3.png)
```

### Task 4: Bug Fix Counter
```
![alt text](https://github.com/notramm/Task/blob/main/assets/task4.png)
```

### Task 5: Reusable Modal
```
![alt text](https://github.com/notramm/Task/blob/main/assets/task5.png)
```
**Last Updated:** February 2026

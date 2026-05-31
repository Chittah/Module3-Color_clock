# Project Description
The Digital Clock Application is a React-based web application that displays the current date and time in real time. This application updates every second using React Hooks. 
# Installation Prerequisites
npm create vite@latest color-clock --template react
    - Type 'y' if prompted to install create-vite
    - Select 'React' as the framework
    - Select 'JavaScript' as the variant
**Navigate to the project directory**
cd color-clock

**Install Dependencies** 
npm install
npm install date-fns@2.30.0

**Running the Application**
npm run dev
http://localhost:5173


# Project Structure
digital-clock-app/
│
├── public/
│ 
├── src/ 
│     ├── App.jsx 
|     ├── App.css 
|     └── main.jsx 
│ 
├── package.json 
├── package-lock.json 
└── README.md
# How the Application works
- It uses React's useState hook to store the current date and time. 
``const [currentTime, setCurrentTime] = useState(new Date());``
- It uses useEffect to create a timer that updates the state every second.
 ``useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);``
- The date-fns library is used to format the date and time into raedable formats
Examples:

format(currentTime, "h:mm:ss a")

Output:

10:45:30 PM
format(currentTime, "EEEE, MMMM d, yyyy")

Output:

Sunday, May 31, 2026

# Future Enhancements
- Multiple timezone support
- Alarm and reminder functionality
- Weather Intergration
# Author
Developed as a React learning project to demonstrate real-time state updates responsive user interface design, and React Hooks. 
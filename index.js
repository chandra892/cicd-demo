const express = require('express');
const app = express();
const port = 3000;

// Set EJS as the view engine to render lists dynamically
app.set('view engine', 'ejs');
app.use(express.static('public'));


app.get('/', (req, res) => {
  // Nested list of courses for CS students
  const csCourses = [
    { category: 'Core Courses', subjects: ['Data Structures', 'Operating Systems', 'Algorithms'] },
    { category: 'Specialized Track', subjects: ['Cloud Computing', 'Cybersecurity', 'AI & ML'] },
    { category: 'Web Development', subjects: ['Node.js', 'React', 'Database Management'] }
  ];

  // Pass the list to the index.ejs file
  res.render('index', { courses: csCourses });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

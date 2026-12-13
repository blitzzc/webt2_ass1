const path = require('path');
const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.urlencoded({ extended: true}));

function calculateBMI(weight, height) {
  return weight/ (height*height)
}

function getBMICategory(bmi) {
  if (bmi < 18.5) {
    return "Underweight";
  } else if (18.5 <= bmi && bmi < 25) {
    return "Normalweight";
  } else if (25 <= bmi && bmi < 30) {
    return "Overweight";
  } else {
    return "Obese";
  }
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/about', (req, res) => {
  console.log(req.method);
  console.log(req.url);

  res.send('This application calculates your Body Mass Index');
});

app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body?.weight);
  const height = Number(req.body?.height);

  if (
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0
  ) {
    return res.status(400).send('Please enter valid weight and height')
  }

  const bmi = calculateBMI(weight, height);
  const category = getBMICategory(bmi);

  res.send(`Your BMI is ${bmi.toFixed(2)}. Category: ${category}`);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
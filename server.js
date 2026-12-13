const path = require('path');
const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.urlencoded({ extended: true}));

app.use(express.static(path.join(__dirname, 'public')));

function calculateBMI(weight, height) {
    const heightInMeters = height / 100;
    return weight / (heightInMeters ** 2);
}

function getBMICategory(bmi) {
  if (bmi < 18.5) {
    return {
      name: 'Underweight',
      className: 'underweight'
    };
  } else if (18.5 <= bmi && bmi < 25) {
    return {
      name: 'Normal weight',
      className: 'normal'
    }
  } else if (25 <= bmi && bmi < 30) {
    return {
      name: 'Overweight',
      className: 'overweight'
    }
  } else {
    return {
      name: 'Obese',
      className: 'obese'
    }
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
    return res.status(400).send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Invalid Input</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1 class="error">Invalid Input</h1>

                <p>Weight and height must be positive numbers.</p>

                <a href="/">Try Again</a>
            </div>
        </body>
        </html>
    `);
}

  const bmi = calculateBMI(weight, height);
  const category = getBMICategory(bmi);

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <link rel="stylesheet" href="/style.css">
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BMI Result</title>
    </head>
    <body>
        <div class="container">
            <h1>Your BMI Result</h1>

            <h2 class="${category.className}">
                ${bmi.toFixed(2)}
            </h2>

            <p class="${category.className}">
                ${category.name}
            </p>

            <a href="/">Calculate Again</a>
        </div>
    </body>
    </html>
`);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
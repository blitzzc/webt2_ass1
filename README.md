# BMI Calculator

**Bekzat Mazikenov · SE-2511**

Assignment 1 · Server-Side Programming Fundamentals with Node.js

The goal was to build an Express application that accepts measurements through an HTML form, validates them on the server and returns a color-coded Body Mass Index (BMI) result.

## Run locally

Install Node.js with npm, then run these commands in a terminal.

```sh
git clone https://github.com/blitzzc/webt2_ass1.git
cd webt2_ass1
npm ci
node server.js
```

Open [localhost:3000](http://localhost:3000/) and enter weight in **kilograms** and height in **centimeters**. Press `Ctrl+C` in the terminal to stop the server.

## Implementation

### 1. Set up Express and serve the form

I initialized the project with `npm init -y`, installed Express and configured [server.js](server.js) to listen on port 3000. `GET /about` returns a short description of the calculator. The `GET /` handler sends [index.html](index.html). Express serves [style.css](public/style.css) from the public directory at `/style.css`. On screens up to 480 pixels wide, the layout uses a smaller heading and less padding.

![Calculator form at 390 pixels wide with 63 kg and 177 cm entered](screenshots/form.png)

### 2. Read the form and calculate BMI

The form sends `weight=63&height=177` to `POST /calculate-bmi`. The middleware `express.urlencoded({ extended: true })` parses these fields into `req.body`. The handler converts both strings to numbers and checks that each value is finite and greater than zero.

For valid input, `calculateBMI()` divides the height by 100 before squaring it. For example, 177 cm is 1.77 m, so **63 / (1.77 × 1.77) ≈ 20.11**.

![The server returns 20.11 and Normal weight for 63 kg and 177 cm](screenshots/normal.png)

### 3. Classify the result and apply colors

`getBMICategory()` returns a label and a CSS class. The server inserts both into the result page using a template literal. It checks the full BMI value before formatting the displayed number with `toFixed(2)`.

| Category | BMI range | Test input | Displayed BMI |
| --- | --- | --- | ---: |
| Underweight | Below 18.5 | 50 kg, 180 cm | 15.43 |
| Normal weight | 18.5 to below 25 | 63 kg, 177 cm | 20.11 |
| Overweight | 25 to below 30 | 85 kg, 180 cm | 26.23 |
| Obese | 30 or higher | 100 kg, 175 cm | 32.65 |

The assignment leaves small gaps near 24.9 and 29.9. I used continuous ranges so every BMI falls into one category. I checked the boundaries with a height of 200 cm and weights of 74, 100 and 120 kg. The server classified 18.50 as Normal weight, 25.00 as Overweight and 30.00 as Obese.

| Underweight | Overweight | Obese |
| --- | --- | --- |
| ![Blue result of 15.43](screenshots/underweight.png) | ![Amber result of 26.23](screenshots/overweight.png) | ![Red result of 32.65](screenshots/obese.png) |

### 4. Handle invalid input

Both fields use `required`, `min="0.01"` and `step="any"`. To test the server independently of browser validation, I sent requests with zero, negative, missing, empty, non-numeric and infinite values. Each returned **HTTP 400 Bad Request**. The error page provides a **Try Again** link back to the form.

To reproduce the negative weight test in PowerShell, run this command in a second terminal while the server is running.

```powershell
curl.exe -i -d "weight=-1&height=177" http://localhost:3000/calculate-bmi
```

The following excerpt shows the request data, response status and relevant HTML from the negative weight test.

![HTTP 400 response excerpt for a negative weight](screenshots/validation.png)

## Reflection

The most useful debugging example was the result of `0.00` when I entered 177 for height. The formula expected meters, so squaring 177 made the denominator 10,000 times too large. I labeled the input in centimeters and moved the conversion into `calculateBMI()`. Testing the same measurements again gave 20.11. This helped me trace a value from the HTML field through the server calculation to the displayed result.


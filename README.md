## Frontend Mentor - Tip calculator app solution

This is my solution to the [Tip calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX). This challenge helped me practice my React skills by building a functional tip calculator.

---

### The challenge

My goal was to build a fully responsive tip calculator that:

- Adapts its layout for different screen sizes, from mobile to desktop.
- Provides clear hover and focus states for all interactive elements.
- Accurately calculates the tip and total cost per person based on user input.

---

## My Process

### Built with

- **React** - A JavaScript library for building user interfaces.
- **Tailwind CSS** - A utility-first CSS framework for rapid styling.
- **React Hooks (`useState`, `useEffect`)** - For managing component state and side effects.
- **Mobile-first workflow**

---

### What I learned

This project was a great way to solidify my understanding of **state management in React**. I learned how to handle multiple pieces of state (`billAmount`, `tipPercentage`, `peopleAmount`) and how to **trigger calculations only when specific user actions occur**.

The primary challenge was ensuring the total amount per person only updated after a tip amount was clicked, not on every input change. I solved this by using the **`useEffect` hook**. This allowed me to control when the calculations are performed, preventing unnecessary re-renders.

Here's an example of how I implemented this conditional logic:

```javascript
// A state variable to act as a trigger
const [isCalculated, setIsCalculated] = useState(false);
// The useEffect hook checks when the calculation should be performed
useEffect(() => {
  if (isCalculated) {
    const tipAmount = billAmount * (tipPercentage / 100);
    setIsCalculated(false);
  }
}, [isCalculated, billAmount, tipPercentage, peopleAmount]);
// This handler is passed to the tip percentage component
const handleSetPercentage = (percentage) => {
  setTipPercentage(percentage);
  setIsCalculated(true);
};
```

### Continued development

I plan to continue practicing with React Hooks to better understand how to manage complex component logic. I also want to explore more advanced ways to handle forms and input validation to create more robust applications.

### Useful resources

- React Docs - The official React documentation was my primary resource for understanding hooks.
- Tailwind CSS Docs - A fantastic resource for learning how to use the utility classes for styling.

### Author

- Frontend Mentor - @pheight-89

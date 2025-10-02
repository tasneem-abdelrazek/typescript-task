class Counter {
  counter: number;

  constructor() {
    this.counter = 0;
  }

  increase(): void {
    this.counter += 1;
    this.updateDisplay();
  }

  decrease(): void {
    this.counter -= 1;
    this.updateDisplay();
  }

  reset(): void {
    this.counter = 0;
    this.updateDisplay();
  }

  updateDisplay(): void {
    const counterDisplay = document.getElementById("counter-value");
    if (counterDisplay) {
      counterDisplay.textContent = this.counter.toString();
    }
  }
}

// 
const myCounter = new Counter();

// 
const increaseBtn = document.getElementById("increase-btn");
const decreaseBtn = document.getElementById("decrease-btn");
const resetBtn = document.getElementById("reset-btn");

increaseBtn?.addEventListener("click", () => myCounter.increase());
decreaseBtn?.addEventListener("click", () => myCounter.decrease());
resetBtn?.addEventListener("click", () => myCounter.reset());

// 
myCounter.updateDisplay();

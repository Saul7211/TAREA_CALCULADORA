import { LitElement, html } from "lit";

export class BasicaCalculadora extends LitElement {

  static properties = {
    displayValue: { type: String },
    firstOperand: { type: Number },
    waitingForSecondOperand: { type: Boolean },
    operator: { type: String }
  };

  constructor() {
    super();
    this.displayValue = "";
    this.firstOperand = null;
    this.waitingForSecondOperand = false;
    this.operator = null;
  }

  inputDigit(num) {
    if (this.waitingForSecondOperand) {
      this.displayValue = String(num);
      this.waitingForSecondOperand = false;
    } else {
      this.displayValue += String(num);
    }
  }

  inputDecimal() {
    if (!this.displayValue.includes(".")) {
      this.displayValue += ".";
    }
  }

  clearAll() {
    this.displayValue = "";
    this.firstOperand = null;
    this.operator = null;
  }

  handleOperator(nextOperator) {
    const inputValue = parseFloat(this.displayValue);
    if (isNaN(inputValue)) return;

    if (this.firstOperand == null) {
      this.firstOperand = inputValue;
    } else if (this.operator) {
      const result = this.performCalculation(this.firstOperand, inputValue, this.operator);
      this.displayValue = String(result);
      this.firstOperand = result;
    }

    this.operator = nextOperator;
    this.waitingForSecondOperand = true;
  }

  handleEquals() {
    if (!this.operator) return;
    const result = this.performCalculation(
      this.firstOperand,
      parseFloat(this.displayValue),
      this.operator
    );
    this.displayValue = String(result);
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecondOperand = true;
  }

  performCalculation(a, b, op) {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return b === 0 ? "Err" : a / b;
      default: return b;
    }
  }

  render() {
    return html`
        <link rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"/>

      <div class="bg-light text-dark p-4 rounded-3 shadow border border-dark border-3 mx-auto" style="width: 750px;">



        
        <input 
          class="form-control form-control-lg text-end bg-light mb-3"
          placeholder="Ingrese un número"
          .value=${this.displayValue}
          disabled
        />

        
        <div class="row g-2">
  <div class="col-3"><button class="btn btn-warning w-100 border border-dark border-2 rounded-1" @click=${() => this.inputDigit(1)}>1</button></div>
  <div class="col-3"><button class="btn btn-warning w-100 border border-dark border-2 rounded-1" @click=${() => this.inputDigit(2)}>2</button></div>
  <div class="col-3"><button class="btn btn-warning w-100 border border-dark border-2 rounded-1" @click=${() => this.inputDigit(3)}>3</button></div>
  <div class="col-3"><button class="btn btn-danger  w-100 border border-dark border-2 rounded-1" @click=${() => this.handleOperator("+")}>+</button></div>

  <div class="col-3"><button class="btn btn-warning w-100 border border-dark border-2 rounded-1" @click=${() => this.inputDigit(4)}>4</button></div>
  <div class="col-3"><button class="btn btn-warning w-100 border border-dark border-2 rounded-1" @click=${() => this.inputDigit(5)}>5</button></div>
  <div class="col-3"><button class="btn btn-warning w-100 border border-dark border-2 rounded-1" @click=${() => this.inputDigit(6)}>6</button></div>
  <div class="col-3"><button class="btn btn-danger  w-100 border border-dark border-2 rounded-1" @click=${() => this.handleOperator("-")}>-</button></div>

  <div class="col-3"><button class="btn btn-warning w-100 border border-dark border-2 rounded-1" @click=${() => this.inputDigit(7)}>7</button></div>
  <div class="col-3"><button class="btn btn-warning w-100 border border-dark border-2 rounded-1" @click=${() => this.inputDigit(8)}>8</button></div>
  <div class="col-3"><button class="btn btn-warning w-100 border border-dark border-2 rounded-1" @click=${() => this.inputDigit(9)}>9</button></div>
  <div class="col-3"><button class="btn btn-danger  w-100 border border-dark border-2 rounded-1" @click=${() => this.handleOperator("*")}>*</button></div>

  <div class="col-3"><button class="btn btn-warning w-100 border border-dark border-2 rounded-1" @click=${() => this.inputDigit(0)}>0</button></div>
  <div class="col-3"><button class="btn btn-success w-100 border border-dark border-2 rounded-1" @click=${() => this.handleEquals()}>=</button></div>
  <div class="col-3"><button class="btn btn-danger w-100 border border-dark border-2 rounded-1" @click=${() => this.handleOperator("/")}>/</button></div>
  <div class="col-3"><button class="btn btn-primary border border-dark border-2 rounded-1 w-100" @click=${() => this.clearAll()}>Borrar</button></div>
</div>


      </div>
    `;
  }
}

customElements.define("basica-calculadora", BasicaCalculadora);

function calc() {
	let oper = prompt(
		"Please enter a 2 number equation to solve with a space after each number and operator"
	);
	let items = oper.split(" ");
	let a = +items[0];
	let b = +items[2];

	switch (items[1]) {
		case "+":
			result = a + b;
			return result;
		case "-":
			result = a - b;
			return result;
		case "*":
			result = a * b;
			return result;
		case "/":
			result = a / b;
			return result;
		default:
			return "Invalid operator";
	}
}

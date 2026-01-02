const bankAccount = {
  ownerName: "User",
  accountNumber: 123456789,
  balance: 0,
  deposit() {
    const amount = prompt("the amount of money you want to deposit");
    const check = confirm(`You want to deposit ${amount}`);
    if (check) {
      this.balance += amount;
    }
  },
  withdraw() {
    const amount = prompt("the amount of money you want to withdraw");
    const check = confirm(`You want to withdraw ${amount}`);
    if (check) {
      this.balance -= amount;
    }
  },
};

bankAccount.deposit();

bankAccount.withdraw();

//? 2

const weather = {
  temperature: prompt("Tempetature?"),
  humidity: "",
  windSpeed: "",
  weatherTempetarure() {
    if (this.temperature < 0) {
      alert(true);
    }
    if (this.temperature >= 0) {
      alert(false);
    }
  },
};

weather.weatherTempetarure();

//? Створіть об’єкт "user", який буде мати властивості "name", "email", "password". Додайте метод "login", який буде перевіряти правильність введеного email та password.

const user = {
  name: "",
  email: "user@gmail.com",
  password: "userPasswword",
  login() {
    const inputEmail = prompt("Enter your email:");
    if (inputEmail !== this.email) {
      alert("Wrong email");
    }

    const inputPassword = prompt("Enter your password:");
    if (inputPassword !== this.password) {
      alert("Wrong password");
    }
  },
};

user.login();

//? Створіть об'єкт "movie" з властивостями "title", "director", "year", "rating". Додайте до об'єкту метод, який повертає "true", якщо рейтинг фільму вище 8, та "false", якщо рейтинг фільму 8 або нижче. Вивести значення властивостей в консоль.

const movie = {
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  rating: 8.8,
  ratingCheck() {
    if (this.rating > 8) {
      alert(true);
    }
    if (this.rating <= 8) {
      alert(false);
    }
  },
};

movie.ratingCheck();

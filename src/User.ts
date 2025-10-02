class User {
  name: string;
  email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  getDetails(): string {
    return `Name: ${this.name}, Email: ${this.email}`;
  }

  updateEmail(newEmail: string): void {
    this.email = newEmail;
    console.log(`Email updated successfully to: ${this.email}`);
  }
}

// 
const user1 = new User("Tasneem", "tasneem@gmail.com");
const user2 = new User("Omar", "omar@gmail.com");

console.log("User1 Details:", user1.getDetails());

console.log("Before update:", user2.getDetails());
user2.updateEmail("omar.new@gmail.com");
console.log("After update:", user2.getDetails());

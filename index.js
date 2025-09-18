const { Observable } = require("rxjs");
const { map,filter } = require("rxjs/operators");

const users = {
  data: [
    {
      status: "active",
      age: 12,
    },
    {
      status: "inactive",
      age: 22,
    },
    {
      status: "active",
      age: 18,
    },
    {
      status: "active",
      age: 25,
    },
    {
      status: "active",
      age: 15,
    },
    {
      status: "inactive",
      age: 52,
    }
  ],
};

const observable = new Observable((subscriber) => {
  subscriber.next(users);
}).pipe(
  map((value) => {
    console.log("First map: ", value);
    return value.data
  }),
  map((value) => {
    console.log("Second map got the 1 operator: ", value);
    return value.filter((usr)=> usr.status === "active")
  }),
    map((value) => {
    console.log("Third map got from 2 operator:", value);
    return value
  })

)

const observer = {
  next: (value) => console.log("Observer value got: " + value),
  error: (err) => console.error("Error: ", err),
  complete: () => console.log("Completed"),
};
observable.subscribe(observer);

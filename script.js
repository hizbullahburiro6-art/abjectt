// const user = { name: "Hizbullah", age: 25 };

// console.log(user.name)

// const toyota = {
//     model: "land cruiser",
//     year: 2020,
//     color: "white",
//     drive: function () {
//         console.log(`You drive the ${this.color}`);
//     }
// }

//   toyota.drive();

  // const bike = {
  //   model: "Cd70",
  //   year: 2025,
  //   color: "black",
  //   ride: function () {
  //       console.log('you ride the' + ' ' + this.model);

  //   }
  // }
  //   bike.ride();
 
class car {
  constructor( make , model, variant,){
    this.make = make;
    this.model = model;
    this.variant = variant;
  }

  start(){
    console.log(
      `the car ${this.model} by ${this.make} (${this.variant}) is STARTING!!!`
      
    )
  }
  
  
}  
const toyota = new car("Toyots", "Land Cruiser", "2020");
toyota.start();   
 

class animal {
  constructor(animal, nasal, grass,) {
    this.      animal = animal;
    this.nasal = nasal;
    this.grass = grass;

  }
}

eating(){
  console.log(
  `the ${this.animal} is eatig ${this.grass} from (${this.nasal})`
  )
}






    // const Hizbullah = {
    //     name : "Hizbullah",
    //     age: "18",
    //     city: "Sukkur",
    //     class: "cs",
    //     introduction : function() {
    //         console.log("my name is" + ' ' + this.name + ',' + ' ' + "i am " + this.age  )
    //     }

    // }
    //  Hizbullah.introduction();
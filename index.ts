interface Vehicule{
    make: string,
    model :string,
    year :number,
    start :()=> void
}

    class Car implements Vehicule {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start() {
    console.log("Moteur de la voiture démarré");
  }
}

const myCar = new Car("Toyota", "Corolla", 2022);

myCar .start();

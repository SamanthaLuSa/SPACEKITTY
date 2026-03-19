class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
    this.load.image("fondo","fondo.jpg");
     this.load.image("fondoinicio","fondoinicio.jpg");  //se agregaron los fondos para la pantalla de inicio y la de gameOver 
      this.load.image("fondoPerdiste","FondoPerdiste.png");
    this.load.image("gato1","gatito1.png");
    this.load.image("gato2","gatito2.png");
    this.load.image("gato3","gatito3.png");
    this.load.image("pipe","cristal.png");
    this.load.audio("MUSICAFONDO", "MUSICAFONDO.mp3"); // se agrego musica 

    this.load.audio("golpe", "golpe.mp3"); //sonido de golpe 
}

create(){



this.add.image(this.scale.width / 2,this.scale.height / 2 ,"fondoinicio")
.setDisplaySize(this.scale.width,this.scale.height);

this.add.text(60,200," EL GATO \n ESPACIAL",{ //SE CAMBIO EL NOMBRE 
    fontSize:"45px",
    fill:"#ffffff",
        fontStyle: "bold",
        stroke: "#a943c5", //SE CAMBIO EL STROKE
        strokeThickness: 6,
    
});
    let boton = this.add.text(
        this.scale.width / 2,
        this.scale.height / 2 + 80,
        "Play", //se cambiaron los colores y tamaños de el boton de
            {
                fontSize: "25px",
                color: "#c245eb",
                backgroundColor: "#470258",
                stroke: "#d2f6ff",
                fontStyle: "bold",
                strokeThickness: 3,
                padding: { x: 20, y: 10 }
            }
        ).setOrigin(0.5);

        boton.setInteractive();
        boton.on("pointerdown", () => {
            this.scene.start("Juego");
        });
    }
}
class GameOver extends Phaser.Scene{

    constructor(){
        super("GameOver");
    }
create(data){
//efecto de camara
this.cameras.main.fadeIn(300, 0, 0, 0);
let ancho = this.scale.width;
let alto = this.scale.height;
this.add.image(ancho / 2, alto / 2,"fondoPerdiste") // SE PUSO EL FONDO 
.setDisplaySize(this.scale.width,this.scale.height);
this.add.text(ancho / 2, alto * 0.35," GAME OVER",{
    fontSize:"45px",
    fill:"#062061",
        fontStyle: "bold",
        stroke: "#ffffff",
        strokeThickness: 6,
}).setOrigin(0.5);
this.add.text(ancho / 2, alto * 0.50,"Puntos: " + data.puntos,{ 
    fontSize:"30px",
    fill:"#ffffff",
        fontStyle: "bold",
        stroke: "#ff0095",
        strokeThickness: 6,
}).setOrigin(0.5);

// MENSAJE SEGÚN PUNTAJE
let mensaje = "";
if(data.puntos <= 5){
mensaje = "Apenas vas empezando";
}
else if(data.puntos <= 10){
mensaje = "¡Vas mejorando!";
}
else if(data.puntos <= 15){
mensaje = "¡Buen intento!";
}
else if(data.puntos <= 20){
 mensaje = "¡Eres pro!";
}
else if(data.puntos <= 25){
mensaje = "¡LEYENDA!";
}

// mostrar mensaje
this.add.text(ancho / 2, alto * 0.58, mensaje,{
    fontSize:"20px",
    fill:"#ffffff",
    fontStyle: "bold",
    stroke: "#000000",
    strokeThickness: 5
}).setOrigin(0.5);
this.add.text(ancho / 2, alto * 0.65,"JUGAR DE NUEVO",{
    fontSize:"20px",
    fill:"#ffffff",
        fontStyle: "bold",
        stroke: "#5702cf",
        strokeThickness: 6,
        backgroundColor: "rgb(88, 15, 171)"
}).setOrigin(0.5);

this.input.once("pointerdown",()=>{   
         this.scene.start("Juego");
        });
    }
}
class Heroi {
    constructor (nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }


atacar() {
        let ataque;

        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "um ataque desconhecido";
        }

        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

const heroi1 = new Heroi("Aznable", 30, "guerreiro");
const heroi2 = new Heroi("Magion", 70, "mago");
const heroi3 = new Heroi("Tenzin", 40, "monge");
const heroi4 = new Heroi("Kaizen", 20, "ninja");

heroi1.atacar();  
heroi2.atacar();  
heroi3.atacar();  
heroi4.atacar();
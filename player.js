//script principal

const { sleep } = require('./utils');
const { Musica } = require('./musica');
const { Parte } = require('./parte');

const foiAssim = new Musica('Foi Assim', 'Sotan');

foiAssim.addParte(
    new Parte(' E foi assim \n Quando eu te vi a primeira vez \n Você duvidava da minha cara \n Me chamava de canalha \n Mas hoje o tempo passou \n E olha só o que a gente fez',
        11500, 'estrofe1')
);

foiAssim.addParte(
    new Parte(' E quando eu vi \n Num piscar de olhos, me entreguei \n Agora não penso mais em nada \n Além de te ter em casa, virou minha namorada \n Que me chama de meu bem',
        12500, 'estrofe2')
);

foiAssim.addParte(
    new Parte(' Eu fui \n Sem querer mudei, já não sou tão só \n Sei que eu sou ruim, mas sem você já fui pior \n Se eu esqueci de mim, foi pra conhecer nós \n É simples assim, se é amor não dói',
        24500, 'estrofe3')
);

foiAssim.addParte(
    new Parte(' Vou até a porta da sua casa \n Toco a campainha, flores escondidas \n Para dar pra minha companhia \n Minha companheira, minha prometida \n Quero todo dia, te busco na sexta e te levo na quinta \n E volta a fita!',
        12000, 'estrofe4')
);

foiAssim.addParte(
    new Parte(' Pela avenida, luz brilham só não mais que a sua \n Só não mais que a cura, que cê trouxe pra minha vida \n Pega o beck, pila, a calcinha tira e vem por cima \n Fala meu nome no ouvido com a voz fina \n E quem diria?',
        11400, 'estrofe5')
);

foiAssim.addParte(
    new Parte(' Logo eu \n Que não valia nada, tenho tudo \n Uma mina foda, com o pensamento maduro \n Que não tem medo do mundo mas me abraça no escuro \n Que fala que a vida é linda e minha vida é te ter junto',
        12500, 'estrofe6')
);

foiAssim.addParte(
    new Parte(' Tem mó cara de malvada, mas tem o coração puro \n Penso em você a cada segundo \n A cada mina que me cerca, pela fama e pelo lucro \n Encontrei você dizendo que não liga se eu for duro \n Ai não deu e foi assim',
        13700, 'estrofe7')
);

foiAssim.addParte(
    new Parte(' Quando eu te vi a primeira vez \n Você duvidava da minha cara \n Me chamava de canalha \n Mais hoje o tempo passou \n E olha só oque a gente fez',
        9800, 'estrofe8')
);

foiAssim.addParte(
    new Parte(' E quando eu vi \n Num piscar de olhos, me entreguei \n Agora não penso mais em nada \n Além de te ter em casa, virou minha namorada \n Que me chama de meu bem',
        12000, 'estrofe9')
);

foiAssim.addParte(
    new Parte(' Eu fui \n Sem querer mudei, já não sou tão só \n Sei que eu sou ruim, mas sem você já fui pior \n Se eu esqueci de mim, foi pra conhecer nós \n É simples assim (é simples assim) \n Se é amor não dói',
        24000, 'estrofe10')
);

async function play() {
    try {
        console.log(foiAssim.nome + ' por ' + foiAssim.artista);
        await sleep(0); //introdução
        //estrofe1
        for (let i = 0; i < foiAssim.partes.length; i++) {
            console.log('Parte: ' + foiAssim.partes[i].tag);
            console.log(foiAssim.partes[i].letra);
            // imprimir palavra da letra. 
            await sleep(foiAssim.partes[i].tempoEspera);
        }
    } catch (error) {

    }
}

play();
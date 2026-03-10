//fetch('https://dog.ceo/api/breeds/image/random')
//.then(resposta =>resposta.json())
//.then(dados =>{
    //console.log("✅  dados completos da API:",dados);

    //console.log("🗺️ URL da imagem", dados.message);
//})
async function testarAPI(){ 

    const resposta = await fetch ('https://dog.ceo/api/breeds/image/random')

    const dados = await resposta.json();

    console.log('📦 Resposta da API', dados);
    console.log("🐶 Imagem do cachorro", dados.message);
    
}


testarAPI();

async function buscarHusky() {
    try {
        const resposta = await fetch("https://dog.ceo/api/breed/husky/images/random");
        const dados = await resposta.json();
        console.log("🐺 Husky:", dados.message);

    } catch (erro) {
        console.error("Erro ao buscar imagem:", erro);
    }
}

buscarHusky();
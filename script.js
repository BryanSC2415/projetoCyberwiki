const paginas = [
    { nome: "V", categoria: "Personagens", descricao: "Mercenário protagonista de Cyberpunk 2077." },
    { nome: "Johnny Silverhand", categoria: "Personagens", descricao: "Lenda do rock e ex terrorista" },
    { nome: "Panam Palmer", categoria: "Personagens", descricao: "Membro da tribo de nômades Aldecaldos." },
    { nome: "Jackie Welles", categoria: "Personagens", descricao: "Melhor amigo de V, mercenário leal à família" },
    { nome: "Dexter DeShawn", categoria: "Personagens", descricao: "Arranjador carismático que arma o assalto ao Konpeki" },
    { nome: "T-Bug", categoria: "Personagens", descricao: "Netrunner que dá suporte digital à equipe do golpe" },
    { nome: "Viktor Vektor", categoria: "Personagens", descricao: "Ripperdoc de confiança e amigo próximo de V" },
    { nome: "Misty Olszewski", categoria: "Personagens", descricao: "Dona da Misty's Esoterica e namorada de Jackie" },
    { nome: "Rogue Amendiares", categoria: "Personagens", descricao: "Dona do Afterlife e ex-parceira de Johnny" },
    { nome: "Alt Cunningham", categoria: "Personagens", descricao: "Netrunner que criou o Soulkiller, ex de Johnny, agora IA na Rede" },
    { nome: "Judy Alvarez", categoria: "Personagens", descricao: "Técnica em braindance e idealista que protege os marginalizados" },
    { nome: "River Ward", categoria: "Personagens", descricao: "Detetive do DPNV que cruza o caminho de V" },
    { nome: "Kerry Eurodyne", categoria: "Personagens", descricao: "Antigo companheiro de Johnny na SAMURAI, ator e idolatrado" },
    { nome: "Evelyn Parker", categoria: "Personagens", descricao: "Cliente que encomendou o golpe e desaparece" },
    { nome: "Saburo Arasaka", categoria: "Personagens", descricao: "Fundador e CEO da Arasaka, morto na noite do assalto" },
    { nome: "Yorinobu Arasaka", categoria: "Personagens", descricao: "Filho mais novo de Saburo, assassina o pai na noite do golpe" },
    { nome: "Hanako Arasaka", categoria: "Personagens", descricao: "Filha de Saburo e netrunner que propõe aliança a V" },
    { nome: "Goro Takemura", categoria: "Personagens", descricao: "Guarda-costas de Saburo que se volta contra Yorinobu" },
    { nome: "Adam Smasher", categoria: "Personagens", descricao: "Executor cibernético da Arasaka que matou Johnny" },
    { nome: "Anders Hellman", categoria: "Personagens", descricao: "Cientista responsável pelo Relic, alvo de V e Panam" },
    { nome: "Delamain", categoria: "Personagens", descricao: "IA que comanda a frota de táxis Delamain" },
    { nome: "Songbird (Song So Mi)", categoria: "Personagens", descricao: "Netrunner de elite e conselheira da President Myers" },
    { nome: "Solomon Reed", categoria: "Personagens", descricao: "Agente veterano da FIA em Dogtown, dublado por Idris Elba" },
    { nome: "Rosalind Myers", categoria: "Personagens", descricao: "Presidenta dos EUA, cujas escolhas definem Dogtown" },
    { nome: "Kurt Hansen", categoria: "Personagens", descricao: "Líder da milícia Barghest que controla Dogtown" },
    { nome: "Alex (Alena Xenakis)", categoria: "Personagens", descricao: "Agente infiltrada da FIA em Dogtown, antiga parceira de Reed, disfarçada como bartender" },
    { nome: "Mr. Hands", categoria: "Personagens", descricao: "Fixer onipotente de Pacifica e Dogtown, opera via holograma e busca controlar o distrito" },
    { nome: "Aurore Cassel (Skylight)", categoria: "Personagens", descricao: "Netrunner de elite, metade da dupla Skylight, aparece na operação Black Sapphire" },
    { nome: "Aymeric", categoria: "Personagens", descricao: "Irmão de Aurore e parceiro na dupla de netrunners Skylight" },
    { nome: "Stella Ramos", categoria: "Personagens", descricao: "Contato local em Dogtown que ajuda V na missão 'Aguardando Dodger'" },
    { nome: "Saul Bright", categoria: "Personagens", descricao: "Líder do clã Aldecaldos e tio de Panam, figura paterna dos nômades" },
    { nome: "Wakako Okada", categoria: "Personagens", descricao: "Fixer japonesa que integra a equipe do assalto ao Konpeki" },
    { nome: "Myron Reed", categoria: "Personagens", descricao: "Filho de Solomon Reed, jovem com habilidades excepcionais em Dogtown" },
    { nome: "Fingers (Finn Gerstatt)", categoria: "Personagens", descricao: "Ripperdoc sórdido da Jig-Jig Street que vende cromo barato em Japantown" },



    { nome: "Maelstrom", categoria: "Gangues", descricao: "Gangue conhecida por modificações cibernéticas." },
    { nome: "Garras de Tigre", categoria: "Gangues", descricao: "Uma das gangues de Night City." },
    { nome: "Valentinos", categoria: "Gangues", descricao: "Gangue latina de Heywood, antiga gangue de Jackie, com forte código de honra e lealdade familiar" },
    { nome: "Rua 6", categoria: "Gangues", descricao: "Fundada por veteranos da 4ª Guerra Corporativa em Santo Domingo, agora egoísta e hipócrita" },
    { nome: "Animais", categoria: "Gangues", descricao: "Gangue de Pacifica que usa esteroides e força bruta em vez de cromo para intimidar" },
    { nome: "Moxes", categoria: "Gangues", descricao: "Gangue de profissionais do sexo, punks e minorias, criada em memória de Lizzie Borden" },
    { nome: "Garotos Vodus", categoria: "Gangues", descricao: "Netrunners haitianos de Pacifica, ligados à cultura vodu, guardiões da Blackwall" },
    { nome: "Aldecaldos", categoria: "Gangues", descricao: "Clã nômade mais antigo e respeitado das Badlands, família de Panam, liderado por Saul Bright" },
    { nome: "Wraiths", categoria: "Gangues", descricao: "Maior tribo nômade das Badlands, rivais dos Aldecaldos" },
    { nome: "Saqueadores", categoria: "Gangues", descricao: "Saqueadores que sequestram pessoas para roubar cyberware, operam em Pacifica" },
    { nome: "Barghest", categoria: "Gangues", descricao: "Milícia de Kurt Hansen que controla Dogtown em Phantom Liberty" },


    { nome: "Arasaka", categoria: "Corporações", descricao: "Uma das maiores megacorporações do mundo." },
    { nome: "Militech", categoria: "Corporações", descricao: "Corporação especializada em tecnologia militar." },
    { nome: "Biotechnica", categoria: "Corporações", descricao: "Gigante de biotecnologia, detentora do CHOOH2 e mãe da All Foods" },
    { nome: "All Foods", categoria: "Corporações", descricao: "Subsidiária da Biotechnica, produtora de carne sintética; sua fábrica abandonada é palco da missão 'The Pickup'" },
    { nome: "Kang Tao", categoria: "Corporações", descricao: "Fabricante chinês de smart guns, arma mais letal e disputada em Night City" },
    { nome: "Kendachi", categoria: "Corporações", descricao: "Fabricante japonês de armas avançadas, incluindo monoblades e lança-chamas" },
    { nome: "Kiroshi Opticals", categoria: "Corporações", descricao: "Líder em implantes ópticos e sensores visuais, presente em praticamente todo cyberware de visão" },
    { nome: "Delamain", categoria: "Corporações", descricao: "Frota de táxis autônomos controlada por IA, ícone de Night City" },
    { nome: "Trauma Team International", categoria: "Corporações", descricao: "Serviço médico de emergência privado, onipresente e lucrativo em Night City" },
    { nome: "NetWatch", categoria: "Corporações", descricao: "Divisão de segurança da Rede, caça a cyberpsychos e invasores digitais" },
    { nome: "Zetatech", categoria: "Corporações", descricao: "Fabricante californiana de hardware, drones e gunships" },
    { nome: "Raven Microcybernetics", categoria: "Corporações", descricao: "Líder de mercado em cibernética e implantes corporais" },
    { nome: "Arch", categoria: "Corporações", descricao: "Fabricante de veículos de alta performance, incluindo a moto de Jackie" },
    { nome: "Petrochem", categoria: "Corporações", descricao: "Maior produtora de CHOOH2 nos EUA, baseada em Dallas" },



    { nome: "Mantis Blades", categoria: "Cyberware", descricao: "Lâminas cibernéticas instaladas nos braços." },
    { nome: "Sandevistan", categoria: "Cyberware", descricao: "Implante que aumenta a velocidade de reação." },
    { nome: "Gorilla Arms", categoria: "Cyberware", descricao: "Braços cibernéticos de força bruta que esmagam inimigos com um único golpe" },
    { nome: "Berserk", categoria: "Cyberware", descricao: "Implante que concede invulnerabilidade temporária, dano aumentado e imunidade a queda" },
    { nome: "Kerenzikov", categoria: "Cyberware", descricao: "Permite mirar e atirar durante deslize ou esquiva, com slowdown temporal embutido" },
    { nome: "Monowire", categoria: "Cyberware", descricao: "Fio cibernético de alcance longo que corta inimigos à distância" },
    { nome: "Kiroshi Optics", categoria: "Cyberware", descricao: "Implante ocular da Kiroshi com zoom extremo e revelação de inimigos; o The Oracle é o topo" },
    { nome: "Blood Pump", categoria: "Cyberware", descricao: "Bomba de sangue que injeta adrenalina, restaurando vida em combate" },
    { nome: "Optical Camo", categoria: "Cyberware", descricao: "Camuflagem óptica que torna V invisível por alguns segundos, essencial para builds furtivas" },
    { nome: "Chitin", categoria: "Cyberware", descricao: "Armadura subdérmica icônica com regeneração de vida escalada pelo atributo Corpo" },
    { nome: "Axolotl", categoria: "Cyberware", descricao: "Reduz o cooldown de todos os cyberwares ao eliminar um inimigo, central para builds de cyberware" },
    { nome: "Quantum Tuner", categoria: "Cyberware", descricao: "O implante mais poderoso do jogo; aumenta dano e reinicia o cooldown de Berserk, Sandevistan ou Optical Camo" },
    { nome: "Reinforced Tendons", categoria: "Cyberware", descricao: "Tendões reforçados que permitem duplo salto e maior velocidade de movimento" },
    { nome: "Titanium Bones", categoria: "Cyberware", descricao: "Esqueleto de titânio que adiciona vida, armadura e capacidade de carga" },
    { nome: "Heal-on-Kill", categoria: "Cyberware", descricao: "Restaura vida a cada inimigo neutralizado, essencial para builds de sobrevivência" },
    { nome: "Memory Boost", categoria: "Cyberware", descricao: "Recupera RAM a cada kill, permitindo mais quickhacks consecutivos" },
    { nome: "Epimorphic Skeleton", categoria: "Cyberware", descricao: "Esqueleto bio-imitativo que adiciona vida máxima e armadura passiva" },
    { nome: "NetWatch Netdriver", categoria: "Cyberware", descricao: "Cyberdeck icônico da NetWatch, exclusivo de Phantom Liberty, com quickhacks avançados" },
    { nome: "Zetatech Berserk", categoria: "Cyberware", descricao: "Variação lendária do Berserk com controle de recuo e dano de aterrissagem" },
    { nome: "Militech \"Apogee\" Sandevistan", categoria: "Cyberware", descricao: "Sandevistan lendário que dilata o tempo em 85% com bônus de crítico e headshot" },



    { nome: "Quadra Type-66", categoria: "Veículos", descricao: "Um dos carros conhecidos de Night City." },
    { nome: "Dingo", categoria: "Veículos", descricao: "Veículo militar blindado, onipresente em Night City" },
    { nome: "Mallet", categoria: "Veículos", descricao: "Caminhão militar pesado, usado pela NCPD e forças armadas" },
    { nome: "Akimbo", categoria: "Veículos", descricao: "Esportivo rápido e popular, um dos carros mais acessíveis e versáteis" },
    { nome: "Inafune", categoria: "Veículos", descricao: "Sedan de luxo japonês, símbolo de status e riqueza" },
    { nome: "Lian Li", categoria: "Veículos", descricao: "Esportivo de alta velocidade, um dos carros mais rápidos do jogo" },
    { nome: "Dune", categoria: "Veículos", descricao: "Off-road robusto, ideal para terrenos difíceis e viagens" },
    { nome: "V6D", categoria: "Veículos", descricao: "Veículo militar de combate, blindado e armado" },
    { nome: "T-Dove", categoria: "Veículos", descricao: "Hoverbike leve e ágil, popular entre mercenários" },
    { nome: "Raptor", categoria: "Veículos", descricao: "Hoverbike de alta performance, uma das mais rápidas do jogo" },
    { nome: "888", categoria: "Veículos", descricao: "Hoverbike de elite, icônica e associada ao estilo de vida de Night City" },
    { nome: "P-2000", categoria: "Veículos", descricao: "Moto esportiva clássica, popular entre os riders de Night City" },
    { nome: "Arch", categoria: "Veículos", descricao: "Moto de alta performance, a mesma marca da moto de Jackie Welles" },
    { nome: "Mantis", categoria: "Veículos", descricao: "Moto ágil e leve, popular para navegação urbana" },
    { nome: "Outlaw", categoria: "Veículos", descricao: "Moto robusta com armadura, ideal para confrontos" },
    { nome: "Volkl", categoria: "Veículos", descricao: "Carro esportivo de alta performance, rival do Akimbo" },
    { nome: "Pegasus", categoria: "Veículos", descricao: "Hoverbike militar, blindada e armada" },


    
    { nome: "Afterlife", categoria: "Locais", descricao: "Bar famoso frequentado por mercenários." },
    { nome: "Konpeki Plaza", categoria: "Locais", descricao: "Local do assalto à Arasaka, onde o Relic foi roubado e Johnny foi ferido" },
    { nome: "Arasaka Tower", categoria: "Locais", descricao: "Sede da Arasaka em Watson, alvo final do jogo e local de confronto com Yorinobu" },
    { nome: "Dogtown", categoria: "Locais", descricao: "Distrito abandonado de Pacifica, palco exclusivo de Phantom Liberty" },
    { nome: "Pacifica", categoria: "Locais", descricao: "Distrito decadente e violento, lar do Afterlife e do clã Aldecaldos" },
    { nome: "Watson", categoria: "Locais", descricao: "Distrito corporativo de alto padrão, sede da Arasaka e área mais rica da cidade" },
    { nome: "Heywood", categoria: "Locais", descricao: "Distrito residencial onde V e Jackie começam a história, frequentado pela comunidade latina" },
    { nome: "Westbrook", categoria: "Locais", descricao: "Distrito industrial e portuário, berço da comunidade nômade e da Militech" },
    { nome: "Sinojima", categoria: "Locais", descricao: "Distrito chinês com forte influência de triadas, conhecido pelo mercado negro" },
    { nome: "Japantown", categoria: "Locais", descricao: "Distrito japonês com lojas de cromo, restaurantes e a Jig-Jig Street" },
    { nome: "City Center", categoria: "Locais", descricao: "Centro financeiro e comercial, sede da NCPD e das grandes corporações" },
    { nome: "Lizzie's", categoria: "Locais", descricao: "Bar em Pacifica frequentado por mercenários, ponto de encontro e missões secundárias" },
    { nome: "MedTech (Clínica do Viktor)", categoria: "Locais", descricao: "Clínica do Viktor Vektor em Watson, onde V instala cyberware" },
    { nome: "Misty's Esoterica", categoria: "Locais", descricao: "Loja de esoterismo em Heywood, dona Misty Olszewski, namorada de Jackie" },
    { nome: "NCPD HQ", categoria: "Locais", descricao: "Sede da polícia de Night City, palco de missões e confrontos" },
    { nome: "Aldecaldos' Camp", categoria: "Locais", descricao: "Acampamento nômade dos Aldecaldos em Westbrook, base de Panam e Saul Bright" },



    { nome: "Malorian 9", categoria: "Armas", descricao: "Pistola compacta e confiável, uma das mais comuns em Night City" },
    { nome: "Arasaka Pistol", categoria: "Armas", descricao: "Pistola icônica da Arasaka, símbolo de status e poder corporativo" },
    { nome: "Kang Tao 88", categoria: "Armas", descricao: "Smart gun da Kang Tao, mira e dispara automaticamente, uma das mais letais do jogo" },
    { nome: "Militech Punisher", categoria: "Armas", descricao: "Pistola da Militech com dano elevado e confiabilidade excepcional" },
    { nome: "Lancer 9 Bee", categoria: "Armas", descricao: "Pistola leve e ágil, popular entre mercenários e policiais" },
    { nome: "P90", categoria: "Armas", descricao: "Subfusão de alta cadência, icônica e onipresente em Night City" },
    { nome: "Tec-15", categoria: "Armas", descricao: "Subfusão versátil e acessível, uma das mais populares do jogo" },
    { nome: "Militech Saber", categoria: "Armas", descricao: "Subfusão da Militech com dano e cadência excepcionais" },
    { nome: "Arasaka Ryujin", categoria: "Armas", descricao: "Subfusão icônica da Arasaka, símbolo de elite corporativa" },
    { nome: "M202 Havoc", categoria: "Armas", descricao: "Shotgun devastadora, uma das armas mais poderosas do jogo" },
    { nome: "Militech Sawed-Off", categoria: "Armas", descricao: "Shotgun compacta da Militech, letal em curta distância" },
];   


const formulario = document.getElementById("search-form");
const campoPesquisa = document.getElementById("search-input");
const botoesCategoria = document.querySelectorAll(".category-card");

const secaoResultados = document.getElementById("results-section");
const tituloResultados = document.getElementById("results-title");
const listaResultados = document.getElementById("results-list");
const mensagemVazia = document.getElementById("no-results");
const botaoLimpar = document.getElementById("clear-filter");


function mostrarResultados(resultados, titulo) {

    secaoResultados.classList.remove("hidden");
    tituloResultados.textContent = titulo;

    listaResultados.innerHTML = "";

    if (resultados.length === 0) {
        mensagemVazia.classList.remove("hidden");
        return;
    }

    mensagemVazia.classList.add("hidden");

    resultados.forEach(function(pagina) {

        const card = document.createElement("div");

        card.className = "bg-zinc-900 border border-zinc-800 p-5 hover:border-yellow-400 transition";

        card.innerHTML = `
            <p class="text-yellow-400 text-sm mb-2">${pagina.categoria}</p>
            <h4 class="text-xl font-semibold">${pagina.nome}</h4>
            <p class="text-zinc-400 text-sm mt-2">${pagina.descricao}</p>
        `;

        listaResultados.appendChild(card);
    });
}

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const pesquisa = campoPesquisa.value.toLowerCase().trim();

    const resultados = paginas.filter(function(pagina) {

        return pagina.nome.toLowerCase().includes(pesquisa) ||
               pagina.descricao.toLowerCase().includes(pesquisa);

    });

    mostrarResultados(resultados, "Resultados da pesquisa");
});

botoesCategoria.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const categoria = botao.dataset.category;

        const resultados = paginas.filter(function(pagina) {
            return pagina.categoria === categoria;
        });

        campoPesquisa.value = "";

        mostrarResultados(resultados, categoria);
    });

});

botaoLimpar.addEventListener("click", function() {

    campoPesquisa.value = "";
    secaoResultados.classList.add("hidden");

});

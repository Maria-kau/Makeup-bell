// --- 0. VARIÁVEIS DO CARRINHO ---
let carrinhoItens = [];
const listaCarrinhoContainer = document.getElementById('lista-carrinho');
const totalCarrinhoElement = document.getElementById('total-carrinho');

// --- 1. LISTA DE PRODUTOS ---
const produtos = [
    {
        id: "baton",
        tipo: "Batons",
        nome: "Batom Líquido Matte Vermelho",
        preco: "R$ 39,90",
        precoNumerico: 39.90,
        imagem: "img/produtos/batons/baton_vermelho.png"
    },
    {
        id: "baton",
        tipo: "Batons",
        nome: "Batom Líquido Matte nude",
        preco: "R$ 39,90",
        precoNumerico: 39.90,
        imagem: "img/produtos/batons/baton_nude.png"
    },
    {
        id: "baton",
        tipo: "Batons",
        nome: "Batom Líquido Matte Pesego Coral",
        preco: "R$ 39,90",
        precoNumerico: 39.90,
        imagem: "img/produtos/batons/baton_pesego_coral.png"
    },
    {
        id: "baton",
        tipo: "Batons",
        nome: "Batom Líquido Matte Vinho",
        preco: "R$ 39,90",
        precoNumerico: 39.90,
        imagem: "img/produtos/batons/baton_vinho.png"
    },
    {
        id: "baton",
        tipo: "Batons",
        nome: "Batom Líquido Matte Rosa Queimado",
        preco: "R$ 39,90",
        precoNumerico: 39.90,
        imagem: "img/produtos/batons/baton_rosa_queimado.png"
    },
    {
        id: "baton",
        tipo: "Batons",
        nome: "Batom Líquido Matte Amexa",
        preco: "R$ 39,90",
        precoNumerico: 39.90,
        imagem: "img/produtos/batons/baton_amexa.png"
    },
    //bases
    {
        id: "bases",
        tipo: "Bases",
        nome: "Base Líquida Matte Cor 01",
        preco: "R$ 49,90",
        precoNumerico: 49.90,
        imagem: "img/produtos/bases/base_cor01.png"
    },
    {
        id: "bases",
        tipo: "Bases",
        nome: "Base Líquida Matte Cor 04",
        preco: "R$ 49,90",
        precoNumerico: 49.90,
        imagem: "img/produtos/bases/base_cor04.png"
    },
    {
        id: "bases",
        tipo: "Bases",
        nome: "Base Líquida Matte Cor 06",
        preco: "R$ 49,90",
        precoNumerico: 49.90,
        imagem: "img/produtos/bases/base_cor06.png"
    },
    {
        id: "bases",
        tipo: "Bases",
        nome: "Base Líquida Matte Cor 09",
        preco: "R$ 49,90",
        precoNumerico: 49.90,
        imagem: "img/produtos/bases/base_cor09.png"
    },
    {
        id: "bases",
        tipo: "Bases",
        nome: "Base Líquida Matte Cor 12",
        preco: "R$ 49,90",
        precoNumerico: 49.90,
        imagem: "img/produtos/bases/base_cor12.png"
    }
];

const productGrid = document.getElementById('productGrid');

function exibirProdutos(listaParaMostrar) {
    if (!productGrid) return;

    productGrid.innerHTML = '';

    if (listaParaMostrar.length === 0) {
        productGrid.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: #666;'>Nenhum produto encontrado.</p>";
        return;
    }

    listaParaMostrar.forEach((produto) => {
        const produtoCard = document.createElement('div');
        produtoCard.classList.add('product-card');

        produtoCard.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <div class="product-info">
                <span class="product-type">${produto.tipo}</span>
                <h3>${produto.nome}</h3>
                <span class="product-price">${produto.preco}</span>
                <button class="btn-add-cart">
                    <i class="bi bi-cart-fill"></i> Adicionar ao Carrinho
                </button>
            </div>
        `;

        productGrid.appendChild(produtoCard);

        // Adiciona o evento de clique corretamente dentro do loop para cada card criado
        const btnAdd = produtoCard.querySelector('.btn-add-cart');
        btnAdd.addEventListener('click', () => {
            adicionarAoCarrinho(produto);
        });
    });
}

exibirProdutos(produtos);


// --- FUNÇÕES DO CARRINHO ---
function adicionarAoCarrinho(produto) {
    carrinhoItens.push(produto);
    console.log("Adicionado ao carrinho:", produto.nome);
    atualizarCarrinhoDOM();
}

function atualizarCarrinhoDOM() {
    if (!listaCarrinhoContainer) return;

    listaCarrinhoContainer.innerHTML = '';
    let total = 0;

    carrinhoItens.forEach((item, index) => {
        total += item.precoNumerico;

        const itemDiv = document.createElement('div');
        itemDiv.classList.add('carrinho-item');
        itemDiv.innerHTML = `
            <p>${item.nome} - ${item.preco}</p>
            <button onclick="removerDoCarrinho(${index})">Remover</button>
        `;
        listaCarrinhoContainer.appendChild(itemDiv);
    });

    if (totalCarrinhoElement) {
        totalCarrinhoElement.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }
}

function removerDoCarrinho(index) {
    carrinhoItens.splice(index, 1);
    atualizarCarrinhoDOM();
}


// --- 2. CONTROLE DO MENU DROPDOWN ---
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
    dropdown.addEventListener('click', function (e) {
        this.classList.toggle('active');
    });
});


// --- 3. CONTROLE DA BARRA DE PESQUISA ---
const searchToggle = document.getElementById('searchToggle');
const searchBox = document.getElementById('searchBox');
const searchInput = document.getElementById('searchInput');

searchToggle.addEventListener('click', function () {
    searchBox.classList.toggle('active');
    if (searchBox.classList.contains('active')) {
        searchInput.focus();
    }
});

searchInput.addEventListener('input', function () {
    const termo = searchInput.value.toLowerCase();

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo) ||
        produto.tipo.toLowerCase().includes(termo)
    );

    exibirProdutos(filtrados);
});


// --- 4. FILTRO DO MENU DE PRODUTOS ---
const produtoLinks = document.querySelectorAll('.dropdown-menu a');

produtoLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);

        if (targetId === 'todos-os-produtos') {
            exibirProdutos(produtos);
            return;
        }

        const filtrados = produtos.filter(produto => produto.id === targetId);
        exibirProdutos(filtrados);
    });
});


// --- CONTROLE DE ABRIR E FECHAR O CARRINHO ---
const abrir_carrinho = document.getElementById("abrir-carrinho");
const fecha_carrinho = document.getElementById("fechar-carrinho");
const carrinho = document.getElementById("carrinho");

abrir_carrinho.addEventListener('click', () => {
    carrinho.classList.toggle('active');
});
fecha_carrinho.addEventListener('click', () => {
    carrinho.classList.remove('active');
    console.log("fechou");
});
function enviarwhats(event){
    event.preventDefault();
    const nome = document.getElementById("nome").value;
    const mensagem = document.getElementById("mensagem").value;
    const telefone = '5585999758068';

    // 👇 Trocado de aspas simples (') para crase (`)
    const texto = `Olá, me chamo ${nome}, ${mensagem}`;
    const msmFormatada = encodeURIComponent(texto);

    // 👇 Trocado de aspas simples (') para crase (`) aqui também
    const url = `https://wa.me/${telefone}?text=${msmFormatada}`;
    
    window.open(url, '_blank'); 
}




// --- 2. CONTROLE DO MENU MOBILE ---
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const mobileMenu = document.getElementById('mobileMenu');

function fecharMenuMobile() {
    if (mobileMenu) {
        mobileMenu.classList.remove('active');
    }

    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    document.body.classList.remove('menu-open');
}

function abrirMenuMobile() {
    if (!mobileMenu) return;

    mobileMenu.classList.add('active');

    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'true');
    }

    document.body.classList.add('menu-open');
}

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function (event) {
        event.stopPropagation();
        const aberto = mobileMenu.classList.contains('active');

        if (aberto) {
            fecharMenuMobile();
        } else {
            abrirMenuMobile();
        }
    });
}

if (menuClose) {
    menuClose.addEventListener('click', fecharMenuMobile);
}

if (mobileMenu) {
    const menuLinks = mobileMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', fecharMenuMobile);
    });
}

document.addEventListener('click', function (event) {
    if (!mobileMenu || !mobileMenu.classList.contains('active')) return;

    const clicouNoMenu = mobileMenu.contains(event.target);
    const clicouNoToggle = menuToggle && menuToggle.contains(event.target);

    if (!clicouNoMenu && !clicouNoToggle) {
        fecharMenuMobile();
    }
});

window.addEventListener('resize', function () {
    if (window.innerWidth > 900) {
        fecharMenuMobile();
    }
});
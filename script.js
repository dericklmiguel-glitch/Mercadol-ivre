// 1. Base de dados atualizada com categorias
const produtos = [
    { id: 1, nome: "Fone De Ouvido Qkz Ak6 Profissional", preco: 32.71, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ9OBfffEVxVeh0mXSZds_i78vC49mMspKzjAcwcc-tJtHKB4Sck_Zpct0DvnOpOtRtDDstaJmEpPQjjQAmMqYYpVZ2mAe3HdG7FWtWq1u_vDrc-QNVLNq5X0OlTvdmoIM8U1gOT3aD3A&usqp=CAc", full: true, categoria: "Eletrônicos" },
    { id: 2, nome: "Samsung Smart TV 50 polegadas", preco: 1799.90, img: "https://i.zst.com.br/thumbs/12/34/34/1971653385.jpg", full: true, categoria: "Eletrônicos" },
    { id: 3, nome: "Bola Campo Adidas Copa Do Mundo 2026", preco: 325.00, img: "https://grupooscar.vteximg.com.br/arquivos/ids/8141283/Adidas-Bola-JD8031-Branco-Vermelho-Verde-Azul-Sint_3__01.jpg?v=638967478128700000", full: true, categoria: "Esportes" },
    { id: 4, nome: "Clash Desodorante Colônia 100ml oBoticário", preco: 129.00, img: "https://images.tcdn.com.br/img/img_prod/752601/clash_desodorante_colonia_100ml_oboticario_7794_1_3d214c2e4266bd6794d2a3d7769dffb5.jpg", full: true, categoria: "Beleza" },
    { id: 5, nome: "Pulseira Banho de Prata Groumet 6mm", preco: 186.90, img: "https://www.impetuosa.com.br/produtos/7124-1-pulseira-banho-de-prata-groumet-6mm.webp", full: true, categoria: "Beleza" },
    { id: 6, nome: "Óleo de Soja Soya 900ml ", preco: 8.00, img: "https://destro.fbitsstatic.net/img/p/oleo-de-soja-soya-900ml-77934/264488.jpg?w=500&h=500&v=202501231555&qs=ignore", full: true, categoria: "Compras" },
    { id: 7, nome: "Lenços Umedecidos Pampers 48 Toalhas", preco: 116.00, img: "https://product-data.raiadrogasil.io/images/17547833.webp", full: true, categoria: "Bebês" }
];

const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const catLinks = document.querySelectorAll('.cat-link'); // Seleciona todos os itens da categoria

// Função de exibição (já existente no seu código)
function displayProducts(lista) {
    grid.innerHTML = "";
    if (lista.length === 0) {
        grid.innerHTML = "<p style='grid-column: 1/-1; text-align: center; padding: 50px;'>Nenhum produto encontrado.</p>";
        return;
    }
    lista.forEach(p => {
        const card = `
            <div class="card">
                <img src="${p.img}">
                <div class="card-info">
                    <p class="card-title">${p.nome}</p>
                    <p class="card-price">R$ ${p.preco.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
                    ${p.full ? '<p class="full-tag">⚡ FULL</p>' : '<p style="font-size:12px; color:#00a650">Frete grátis</p>'}
                </div>
            </div>`;
        grid.innerHTML += card;
    });
}

// NOVO: Função para filtrar por categoria
function filtrarPorCategoria(e) {
    const categoriaSelecionada = e.target.getAttribute('data-cat');
    
    // 1. Remove a classe 'active' de todos e adiciona no clicado
    catLinks.forEach(link => link.classList.remove('active'));
    e.target.classList.add('active');

    // 2. Lógica de filtro
    if (categoriaSelecionada === "todos") {
        displayProducts(produtos);
    } else {
        const produtosFiltrados = produtos.filter(p => p.categoria === categoriaSelecionada);
        displayProducts(produtosFiltrados);
    }
}

// Eventos
catLinks.forEach(link => link.addEventListener('click', filtrarPorCategoria));

// Sistema de Pesquisa (já existente)
searchInput.addEventListener('input', () => {
    const termo = searchInput.value.toLowerCase();
    const filtrados = produtos.filter(p => p.nome.toLowerCase().includes(termo));
    displayProducts(filtrados);
});

// Inicializar
displayProducts(produtos);
let carrinho = [];

// Elementos do DOM
const cartModal = document.getElementById("cartModal");
const cartBtn = document.getElementById("cartBtn");
const closeBtn = document.querySelector(".close");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalValue = document.getElementById("cartTotalValue");
const cartCountEl = document.getElementById('cartCount');

// 1. Abrir/Fechar Modal
cartBtn.onclick = () => {
    renderCart();
    cartModal.style.display = "block";
}
closeBtn.onclick = () => cartModal.style.display = "none";
window.onclick = (event) => { if (event.target == cartModal) cartModal.style.display = "none"; }

// 2. Adicionar ao Carrinho
function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    carrinho.push(produto);
    atualizarContador();
    alert(`${produto.nome} adicionado!`);
}

// 3. Remover do Carrinho
function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    renderCart();
    atualizarContador();
}

// 4. Atualizar Contador do Header
function atualizarContador() {
    cartCountEl.innerText = carrinho.length;
}

// 5. Renderizar Itens no Modal
function renderCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (carrinho.length === 0) {
        cartItemsContainer.innerHTML = "<p>Seu carrinho está vazio.</p>";
    } else {
        carrinho.forEach((item, index) => {
            total += item.preco;
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <img src="${item.img}">
                    <div style="flex:1">
                        <p style="font-size:14px">${item.nome}</p>
                        <p><strong>R$ ${item.preco.toFixed(2)}</strong></p>
                        <button class="btn-remove" onclick="removerDoCarrinho(${index})">Remover</button>
                    </div>
                </div>
            `;
        });
    }
    cartTotalValue.innerText = `R$ ${total.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
}

// 6. Finalizar Compra
document.getElementById('checkoutBtn').onclick = () => {
    if (carrinho.length > 0) {
        alert("Compra realizada com sucesso! Obrigado por comprar no Mercado Livre.");
        carrinho = [];
        atualizarContador();
        cartModal.style.display = "none";
    } else {
        alert("Adicione produtos antes de finalizar.");
    }
}

// Garanta que a função displayProducts use a chamada correta
function displayProducts(lista) {
    grid.innerHTML = "";
    lista.forEach(p => {
        grid.innerHTML += `
            <div class="card">
                <img src="${p.img}">
                <div class="card-info">
                    <p class="card-title">${p.nome}</p>
                    <p class="card-price">R$ ${p.preco.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
                    <button class="btn-add" onclick="adicionarAoCarrinho(${p.id})">Adicionar</button>
                </div>
            </div>`;
    });
}

// Inicializa
displayProducts(produtos);
const express = require('express');
const app = express();

app.use(express.json());

let produtos = [
    // --- GELATOS TRADICIONAIS ---
    { id: 1, nome: "Gelato de Chocolate", preco: 18.00, categoria: "Gelatos Tradicionais" },
    { id: 2, nome: "Gelato de Morango", preco: 18.00, categoria: "Gelatos Tradicionais" },
    { id: 3, nome: "Gelato de Baunilha", preco: 17.00, categoria: "Gelatos Tradicionais" },
    { id: 4, nome: "Gelato de Coco", preco: 19.00, categoria: "Gelatos Tradicionais" },
    { id: 5, nome: "Gelato de Limão Siciliano", preco: 20.00, categoria: "Gelatos Tradicionais" },

    // --- GELATOS ESPECIAIS ---
    { id: 6, nome: "Gelato Pistache Premium", preco: 24.00, categoria: "Gelatos Especiais" },
    { id: 7, nome: "Gelato de Nutella", preco: 23.00, categoria: "Gelatos Especiais" },
    { id: 8, nome: "Gelato Cookies & Cream", preco: 22.00, categoria: "Gelatos Especiais" },
    { id: 9, nome: "Gelato de Frutas Vermelhas", preco: 22.00, categoria: "Gelatos Especiais" },
    { id: 10, nome: "Gelato Caramelo Salgado", preco: 23.00, categoria: "Gelatos Especiais" },

    // --- BEBIDAS ---
    { id: 11, nome: "Milkshake de Chocolate", preco: 20.00, categoria: "Bebidas" },
    { id: 12, nome: "Milkshake de Morango", preco: 20.00, categoria: "Bebidas" },
    { id: 13, nome: "Refrigerante", preco: 8.00, categoria: "Bebidas" },
    { id: 14, nome: "Água Mineral", preco: 5.00, categoria: "Bebidas" },
    { id: 15, nome: "Café Espresso", preco: 7.00, categoria: "Bebidas" },

    // --- SOBREMESAS ---
    { id: 16, nome: "Brownie com Gelato", preco: 28.00, categoria: "Sobremesas" },
    { id: 17, nome: "Waffle com Gelato", preco: 30.00, categoria: "Sobremesas" },
    { id: 18, nome: "Petit Gateau com Gelato", preco: 32.00, categoria: "Sobremesas" },
    { id: 19, nome: "Banana Split", preco: 27.00, categoria: "Sobremesas" },
    { id: 20, nome: "Taça Especial da Casa", preco: 35.00, categoria: "Sobremesas" }
];

// 1. Rota para listar todos os produtos
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

// 2. Rota para listar apenas as categorias (sem repetir nomes)
app.get('/categoria', (req, res) => {
    const categoriasUnicas = [...new Set(produtos.map(p => p.categoria))];
    res.json(categoriasUnicas);
});

// 3. Rota para buscar produtos de uma categoria específica
app.get('/produtos/categoria/:nomeCategoria', (req, res) => {
    const { nomeCategoria } = req.params;
    const produtosFiltrados = produtos.filter(
        p => p.categoria.toLowerCase() === nomeCategoria.toLowerCase()
    );
    res.json(produtosFiltrados);
});

// 4. Rota para criar um novo produto
app.post('/produtos', (req, res) => {
    const { nome, preco, categoria } = req.body;
    
    if (!nome || !preco || !categoria) {
        return res.status(400).json({ message: "Nome, preço e categoria são obrigatórios." });
    }

    const novoProduto = {
        id: produtos.length > 0 ? produtos[produtos.length - 1].id + 1 : 1, 
        nome,
        preco,
        categoria
    };

    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});

// 5. Rota para atualizar um produto existente
app.put("/produtos/:id", (req, res) => {
    const { id } = req.params;
    const { nome, preco, categoria } = req.body;
    const produtoIndex = produtos.findIndex(p => p.id === parseInt(id));
    
    if (produtoIndex !== -1) {
        produtos[produtoIndex] = { id: parseInt(id), nome, preco, categoria };
        res.json(produtos[produtoIndex]);
    } else {
        res.status(404).json({ message: "Produto não encontrado" });
    }
});

// 6. Rota para deletar um produto  
app.delete("/produtos/:id", (req, res) => {
    const { id } = req.params;
    const produtoIndex = produtos.findIndex(p => p.id === parseInt(id));
    
    if (produtoIndex !== -1) {
        produtos.splice(produtoIndex, 1);
        res.status(204).send();
    } else {
        res.status(404).json({ message: "Produto não encontrado" });
    }
});

app.listen(3000, () => {
    console.log('Servidor da Gelateria rodando em http://localhost:3000');
}); 
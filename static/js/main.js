document.addEventListener('DOMContentLoaded', () => {
    const readBtn = document.getElementById('readBtn');
    const readOneBtn = document.getElementById('readOneBtn');
    const createUpdateBtn = document.getElementById('createUpdateBtn');
    const deleteBtn = document.getElementById('deleteBtn');

    const produtoIdInput = document.getElementById('produtoId');
    const produtoNomeInput = document.getElementById('produtoNome');
    const produtoPrecoInput = document.getElementById('produtoPreco');
    const produtoCategoriaInput = document.getElementById('produtoCategoria');
    const apiResponsePre = document.getElementById('apiResponse');

    // URL base da sua API
    const API_URL = 'http://127.0.0.1:8000/items/';

    const displayResponse = (data) => {
        apiResponsePre.textContent = JSON.stringify(data, null, 2);
    };

    const handleErrors = (response) => {
        if (!response.ok) {
            throw new Error(`Erro na rede: ${response.statusText}`);
        }
        return response.json();
    };

    // Consultar todos os produtos (GET)
    readBtn.addEventListener('click', async () => {
        try {
            const response = await fetch(API_URL);
            const data = await handleErrors(response);
            displayResponse(data);
        } catch (error) {
            displayResponse({ error: error.message });
        }
    });

    // Consultar um produto específico (GET)
    readOneBtn.addEventListener('click', async () => {
        const id = produtoIdInput.value;
        if (!id) {
            displayResponse({ error: "Por favor, insira um ID para consultar." });
            return;
        }

        try {
            const response = await fetch(`${API_URL}/${id}`);
            const data = await handleErrors(response);
            displayResponse(data);
        } catch (error) {
            displayResponse({ error: error.message });
        }
    });

    // Adicionar ou atualizar um produto (POST ou PUT)
    createUpdateBtn.addEventListener('click', async () => {
        const id = produtoIdInput.value;
        const nome = produtoNomeInput.value;
        const preco = parseFloat(produtoPrecoInput.value); // Converte para número
        const categoria = produtoCategoriaInput.value;

        if (!nome || isNaN(preco)) {
            displayResponse({ error: "Nome e Preço são obrigatórios." });
            return;
        }

        const produtoData = {
            "nome": nome,
            "preco": preco,
            "categoria": categoria
        };

        try {
            const method = id ? 'PUT' : 'POST';
            const url = id ? `${API_URL}/${id}` : API_URL;

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(produtoData)
            });

            const responseData = await handleErrors(response);
            displayResponse(responseData);
        } catch (error) {
            displayResponse({ error: error.message });
        }
    });

    // Deletar um produto (DELETE)
    deleteBtn.addEventListener('click', async () => {
        const id = produtoIdInput.value;
        if (!id) {
            displayResponse({ error: "Por favor, insira um ID para deletar." });
            return;
        }

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            const responseData = await handleErrors(response);
            displayResponse(responseData);
        } catch (error) {
            displayResponse({ error: error.message });
        }
    });
});
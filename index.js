require('dotenv').config();
console.log('🔥 ESTE É O INDEX.JS CORRETO 🔥');

const express = require('express');
const axios = require('axios');
const crypto = require('crypto');

        console.log('PARTNER ID:', process.env.SHOPEE_PARTNER_ID);
        console.log('ENV PORT:', process.env.PORT);
        console.log('ENV PARTNER:', process.env.SHOPEE_PARTNER_ID);
        console.log('PARTNER KEY:', process.env.SHOPEE_PARTNER_KEY);

 
const app = express();
app.use(express.json());

// rota de saúde
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// rota para atualizar estoque
app.post('/update-stock', async (req, res) => {
    console.log('🔥 ENTROU NA ROTA update-stock 🔥');

    try {
        // 1. Pegue as variáveis DIRETAMENTE do process.env aqui dentro
        // Usamos nomes diferentes (ex: _key) para garantir que não haja conflito
        const _partnerId = process.env.SHOPEE_PARTNER_ID;
        const _partnerKey = process.env.SHOPEE_PARTNER_KEY;
        const _shopId = process.env.SHOPEE_SHOP_ID;
        const _accessToken = process.env.SHOPEE_ACCESS_TOKEN;

        // 2. Log de verificação interna (vai imprimir no console quando você bater no Postman)
        console.log('VERIFICAÇÃO INTERNA - KEY:', _partnerKey);

        const { item_id, model_id = 0, stock } = req.body;

        if (!_partnerKey) {
            return res.status(500).json({ error: 'Chave não encontrada no escopo da rota' });
        }

        const timestamp = Math.floor(Date.now() / 1000);
        const path = '/api/v2/product/update_stock';
        const baseString = `${_partnerId}${path}${timestamp}${_accessToken}${_shopId}`;

        // 3. Forçamos o cast para String por segurança
        const sign = crypto
            .createHmac('sha256', String(_partnerKey))
            .update(baseString)
            .digest('hex');

        // ... resto do seu código (payload e res.json)

        const payload = {
            item_id: Number(item_id),
            stock_list: [
                {
                    model_id: Number(model_id),
                    seller_stock: [
                        {
                            location_id: '-',
                            stock: Number(stock)
                        }
                    ]
                }
            ]
        };

        return res.json({
            success: true,
            sign,
            payload
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: 'Erro interno',
            details: error.message
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando na porta ${PORT} e aceitando conexões externas`);
});
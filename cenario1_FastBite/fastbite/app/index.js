const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Rota principal
app.get('/', (req, res) => {
    res.json({
        message: 'Bem-vindo à FastBite!',
        status: 'online',
        timestamp: new Date().toISOString(),
        service: 'FastBite API'
    });
});

// Rota de saúde para verificar se o container está funcionando
app.get('/health', (req, res) => {
    res.json({ 
        status: 'healthy', 
        service: 'node-app',
        timestamp: new Date().toISOString()
    });
});

// Rota de exemplo para cardápio
app.get('/menu', (req, res) => {
    res.json({
        items: [
            { id: 1, name: 'Salada Caesar', price: 25.90 },
            { id: 2, name: 'Wrap de Frango', price: 18.90 },
            { id: 3, name: 'Suco Detox', price: 12.90 }
        ]
    });
});

app.listen(PORT, () => {
    console.log(`FastBite app running on port ${PORT}`);
});
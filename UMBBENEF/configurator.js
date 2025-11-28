// Данные автомобилей
const carData = {
    benefactor: [
        { name: "Brioso R/A", price: 25000, type: "Компакт", image: "https://img.gta5-mods.com/q95/images/autolvce-brioso-grotti-brioso-standard/e70dbd-Image8.jpg" },
        { name: "Dubsta", price: 85000, type: "SUV", image: "https://img.gta5-mods.com/q75/images/benefactor-dubsta-add-on-tuning-lods/b1a700-dubsta221696.jpg" },
        { name: "Dubsta 2", price: 120000, type: "SUV Раритет", image: "https://i.imgur.com/dubsta2.jpg" },
        { name: "Feltzer", price: 65000, type: "Родстер", image: "https://preview.redd.it/the-feltzer-is-underrated-v0-l515quppwpq81.jpg?width=640&crop=smart&auto=webp&s=14ffa27d5b14cbfca84984929f18634fe13e8ef0" },
        { name: "Glendale", price: 45000, type: "Седан", image: "https://i.imgur.com/glendale.jpg" },
        { name: "Krieger", price: 2850000, type: "Гиперкар", image: "https://images.mein-mmo.de/medien/2019/09/GTA-Online-Krieger-Titel-2.jpg" },
        { name: "Schafter", price: 75000, type: "Бизнес-седан", image: "https://i.imgur.com/schafter.jpg" },
        { name: "Schafter LWB", price: 95000, type: "Люкс-седан", image: "https://pic.rutubelist.ru/video/7d/f4/7df4a80e0ba716fd73406366c0afb9b7.jpg" },
        { name: "Stirling GT", price: 1500000, type: "Раритет", image: "https://img.gta5-mods.com/q75/images/benefactor-stirling-add-on/eadffa-Screenshot(1349)1.jpg" },
        { name: "XLS", price: 110000, type: "SUV", image: "https://preview.redd.it/tqb37o3ltzs21.jpg?width=640&crop=smart&auto=webp&s=62d30698e6cf7e862bd94961917ffae3d6e7d155" }
    ],
    ubermacht: [
        { name: "Sentinel", price: 55000, type: "Купе", image: "https://i.imgur.com/sentinel.jpg" },
        { name: "Sentinel XS", price: 75000, type: "Спорт-купе", image: "https://prod.hosted.cloud.rockstargames.com/ugc/gta5photo/4jtx23S7B02nEwjWU0pEqw_0_0.jpg" },
        { name: "Zion", price: 60000, type: "Купе", image: "https://img.gta5-mods.com/q75/images/ubermacht-zion-eu-spec/ae1eb6-0_20181121034054_1.png" },
        { name: "Zion Cabrio", price: 70000, type: "Кабриолет", image: "https://i.redd.it/ubermacht-zion-convertible-v0-wa6m637wdgya1.jpg?width=3840&format=pjpg&auto=webp&s=eb97f07b886f2f78e45c6ddf491cc629a488d42d" },
        { name: "Revolter", price: 95000, type: "Спорт-седан", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP2ggmHEHRoczVvjnu4WSFswq27sM3x_NdiA&s" },
        { name: "SC1", price: 1800000, type: "Суперкар", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRul2S_zOhekag54lklhw3k7t97rKNFrxR6Hg&s" },
        { name: "Cypher", price: 85000, type: "Спорт-седан", image: "https://i.redd.it/3mi18wvfw1l71.jpg" },
        { name: "Oracle", price: 65000, type: "Бизнес-седан", image: "https://i.redd.it/oracle-xs-v0-g1o4bfxcil3d1.jpg?width=1920&format=pjpg&auto=webp&s=c22f5052a35a539a577f998a1f742693727b3e97" },
        { name: "Oracle XS", price: 80000, type: "Спорт-седан", image: "https://img.gta5-mods.com/q75/images/ubermacht-oracle-xs-le-add-on-tuning-lod-s-vehfuncs/ca9af1-stew-LQ-3.jpg" },
        { name: "300R", price: 950000, type: "Спорткар", image: "https://i.imgur.com/300r.jpg" }
    ]
};

// Цены апгрейдов
const upgradePrices = {
    engine: [5000, 12500, 25000, 50000],
    brakes: [3000, 7500, 15000, 30000],
    turbo: [10000, 20000, 35000, 55000],
    transmission: [4000, 9000, 18000, 32000]
};

// Текущая конфигурация
let currentConfig = {
    brand: null,
    model: null,
    upgrades: {
        engine: 0,
        brakes: 0,
        turbo: 0,
        transmission: 0
    }
};

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    initializeBrandSelection();
    initializeUpgradeSelection();
});

// Выбор бренда
function initializeBrandSelection() {
    const brandOptions = document.querySelectorAll('.brand-option');
    
    brandOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Снимаем выделение со всех вариантов
            brandOptions.forEach(opt => opt.classList.remove('selected'));
            // Выделяем выбранный
            this.classList.add('selected');
            
            currentConfig.brand = this.dataset.brand;
            loadModels(currentConfig.brand);
            showStep('step-model');
        });
    });
}

// Загрузка моделей
function loadModels(brand) {
    const modelSelection = document.getElementById('model-selection');
    const models = carData[brand];
    
    modelSelection.innerHTML = '';
    
    models.forEach(model => {
        const modelOption = document.createElement('div');
        modelOption.className = 'model-option';
        modelOption.innerHTML = `
            <div class="model-info">
                <h4>${model.name}</h4>
                <div class="model-type">${model.type}</div>
                <div class="model-price">$${model.price.toLocaleString()}</div>
            </div>
        `;
        
        modelOption.addEventListener('click', function() {
            document.querySelectorAll('.model-option').forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            
            currentConfig.model = model;
            updatePreview();
            showStep('step-upgrades');
            updateSummary();
        });
        
        modelSelection.appendChild(modelOption);
    });
}

// Выбор апгрейдов
function initializeUpgradeSelection() {
    const upgradeOptions = document.querySelectorAll('.upgrade-option');
    
    upgradeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const upgradeType = this.dataset.upgrade;
            const level = parseInt(this.dataset.level);
            
            // Снимаем выделение с других уровней этого типа апгрейда
            document.querySelectorAll(`[data-upgrade="${upgradeType}"]`).forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Выделяем выбранный уровень
            this.classList.add('selected');
            
            currentConfig.upgrades[upgradeType] = level;
            updateSummary();
        });
    });
}

// Обновление предпросмотра
function updatePreview() {
    const carPreview = document.getElementById('car-preview');
    
    if (currentConfig.model) {
        carPreview.innerHTML = `
            <img src="${currentConfig.model.image}" alt="${currentConfig.model.name}" class="car-image">
            <div class="preview-info">
                <h3>${currentConfig.model.name}</h3>
                <p>${currentConfig.model.type}</p>
            </div>
        `;
    }
}

// Обновление итоговой суммы
function updateSummary() {
    if (!currentConfig.model) return;
    
    let total = currentConfig.model.price;
    
    // Добавляем стоимость апгрейдов
    Object.keys(currentConfig.upgrades).forEach(upgrade => {
        const level = currentConfig.upgrades[upgrade];
        if (level > 0) {
            total += upgradePrices[upgrade][level - 1];
        }
    });
    
    // Обновляем данные в интерфейсе
    document.getElementById('summary-model').textContent = currentConfig.model.name;
    document.getElementById('summary-baseprice').textContent = `$${currentConfig.model.price.toLocaleString()}`;
    document.getElementById('summary-engine').textContent = `Уровень ${currentConfig.upgrades.engine}`;
    document.getElementById('summary-brakes').textContent = `Уровень ${currentConfig.upgrades.brakes}`;
    document.getElementById('summary-turbo').textContent = `Уровень ${currentConfig.upgrades.turbo}`;
    document.getElementById('summary-transmission').textContent = `Уровень ${currentConfig.upgrades.transmission}`;
    document.getElementById('summary-total').textContent = `$${total.toLocaleString()}`;
    
    // Активируем кнопку заказа
    const orderButton = document.getElementById('order-button');
    orderButton.disabled = !currentConfig.model;
}

// Переключение шагов
function showStep(stepId) {
    document.querySelectorAll('.config-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById(stepId).classList.add('active');
}

// Обработка заказа
document.getElementById('order-button').addEventListener('click', function() {
    if (!currentConfig.model) return;
    
    const total = calculateTotal();
    
});

// Расчет итоговой суммы
function calculateTotal() {
    let total = currentConfig.model.price;
    
    Object.keys(currentConfig.upgrades).forEach(upgrade => {
        const level = currentConfig.upgrades[upgrade];
        if (level > 0) {
            total += upgradePrices[upgrade][level - 1];
        }
    });
    
    return total;
}

// Discord Webhook URL
const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1443450163954843778/YjI7lN4TvyizeyZvpRr_t--61JR9kGno7RlbD27fKeuuQs_Mk8DVG6J3mBCuhZRy1G7n';

// Функция для открытия модалки заказа
function openOrderModal() {
    if (!currentConfig.model) {
        alert('Пожалуйста, сначала выберите модель автомобиля');
        return;
    }
    
    // Заполняем summary в модалке
    const summaryContent = document.getElementById('orderSummaryContent');
    const summaryHTML = `
        <div class="order-model">${currentConfig.model.name}</div>
        <div class="order-config">
            <div>Двигатель: Уровень ${currentConfig.upgrades.engine}</div>
            <div>Тормоза: Уровень ${currentConfig.upgrades.brakes}</div>
            <div>Турбо: Уровень ${currentConfig.upgrades.turbo}</div>
            <div>Коробка: Уровень ${currentConfig.upgrades.transmission}</div>
        </div>
        <div class="order-total">Итоговая цена: ${document.getElementById('summary-total').textContent}</div>
    `;
    summaryContent.innerHTML = summaryHTML;
    
    // Показываем модалку
    document.getElementById('orderModal').style.display = 'flex';
}

// Функция отправки заказа в Discord
async function submitOrder(orderData) {
    try {
        const discordMessage = {
            username: "Ü&B Center Auto Orders",
            avatar_url: "https://via.placeholder.com/64/6ba8e9/ffffff?text=Ü&B",
            embeds: [{
                title: "🎯 НОВАЯ ЗАЯВКА | Ü&B CENTER",
                color: 0x6ba8e9,
                fields: [
                    {
                        name: "👤 Клиент",
                        value: orderData.customerName,
                        inline: true
                    },
                    {
                        name: "📞 Discord", 
                        value: orderData.customerDiscord,
                        inline: true
                    },
                    {
                        name: "🚗 Модель",
                        value: orderData.model,
                        inline: true
                    },
                    {
                        name: "⚙️ Конфигурация",
                        value: `• Двигатель: Уровень ${orderData.engine}\n• Тормоза: Уровень ${orderData.brakes}\n• Турбо: Уровень ${orderData.turbo}\n• КПП: Уровень ${orderData.transmission}`,
                        inline: false
                    },
                    {
                        name: "💰 Стоимость",
                        value: orderData.totalPrice,
                        inline: true
                    },
                    {
                        name: "📅 Заявка",
                        value: new Date().toLocaleString('ru-RU'),
                        inline: true
                    },
                    {
                        name: "💬 Примечание",
                        value: orderData.comment || "Не указано",
                        inline: false
                    }
                ],
                timestamp: new Date().toISOString()
            }]
        };

        const response = await fetch(DISCORD_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(discordMessage)
        });

        return response.ok;
    } catch (error) {
        console.error('Ошибка отправки заказа:', error);
        return false;
    }
}

// Обработчик формы заказа
document.addEventListener('DOMContentLoaded', function() {
    const orderForm = document.getElementById('orderForm');
    const orderModal = document.getElementById('orderModal');
    const cancelBtn = document.querySelector('.cancel-btn');
    const modalClose = orderModal.querySelector('.modal-close');
    
    // Открытие модалки заказа (добавь эту кнопку в summary-panel)
    const orderButton = document.createElement('button');
    orderButton.className = 'order-button';
    orderButton.textContent = 'Оформить заказ';
    orderButton.addEventListener('click', openOrderModal);
    document.querySelector('.summary-panel').appendChild(orderButton);
    
    // Закрытие модалки
    function closeOrderModal() {
        orderModal.style.display = 'none';
        orderForm.reset();
    }
    
    cancelBtn.addEventListener('click', closeOrderModal);
    modalClose.addEventListener('click', closeOrderModal);
    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) closeOrderModal();
    });
    
    // Отправка формы
    orderForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = orderForm.querySelector('.submit-order-btn');
        const originalText = submitBtn.innerHTML;
        
        // Показываем загрузку
        submitBtn.innerHTML = '<span>Отправка...</span>';
        submitBtn.disabled = true;
        
        const formData = new FormData(orderForm);
        const orderData = {
            customerName: formData.get('customerName'),
            customerDiscord: formData.get('customerDiscord'),
            customerComment: formData.get('customerComment'),
            model: currentConfig.model.name,
            engine: currentConfig.upgrades.engine,
            brakes: currentConfig.upgrades.brakes, 
            turbo: currentConfig.upgrades.turbo,
            transmission: currentConfig.upgrades.transmission,
            totalPrice: document.getElementById('summary-total').textContent
        };
        
        const success = await submitOrder(orderData);
        
        if (success) {
            alert('✅ Заявка успешно отправлена! Мы свяжемся с вами в Discord в ближайшее время.');
            closeOrderModal();
        } else {
            alert('❌ Ошибка при отправке заявки. Пожалуйста, попробуйте еще раз.');
        }
        
        // Возвращаем исходное состояние кнопки
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
});
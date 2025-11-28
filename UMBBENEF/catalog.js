// Обновленные данные моделей с категориями
const ubermachtModels = [
    {
        id: "sc1",
        name: "SC1",
        price: 1800000,
        type: "Суперкар",
        category: "sport",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRul2S_zOhekag54lklhw3k7t97rKNFrxR6Hg&s",
        description: "Флагманский суперкар с инновационными технологиями и непревзойденной динамикой."
    },
    {
        id: "sentinel-xs",
        name: "Sentinel XS",
        price: 75000,
        type: "Спорт-купе", 
        category: "coupe",
        image: "https://prod.hosted.cloud.rockstargames.com/ugc/gta5photo/4jtx23S7B02nEwjWU0pEqw_0_0.jpg",
        description: "Динамичное купе для городских дорог с агрессивным дизайном."
    },
    {
        id: "revolter",
        name: "Revolter",
        price: 95000,
        type: "Спорт-седан", 
        category: "sedan",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP2ggmHEHRoczVvjnu4WSFswq27sM3x_NdiA&s",
        description: "Четырехдверный седан с спортивным характером и роскошным интерьером."
    },
    {
        id: "cypher", 
        name: "Cypher",
        price: 85000,
        type: "Спорт-седан",
        category: "sedan",
        image: "https://i.redd.it/3mi18wvfw1l71.jpg",
        description: "Компактный седан с передовыми технологиями и отличной управляемостью."
    },
    {
        id: "oracle",
        name: "Oracle",
        price: 65000,
        type: "Бизнес-седан",
        category: "sedan",
        image: "https://i.redd.it/oracle-xs-v0-g1o4bfxcil3d1.jpg?width=1920&format=pjpg&auto=webp&s=c22f5052a35a539a577f998a1f742693727b3e97",
        description: "Элегантный седан для бизнеса с максимальным комфортом и технологиями."
    },
    {
        id: "oracle-xs",
        name: "Oracle XS", 
        price: 80000,
        type: "Спорт-седан",
        category: "sedan",
        image: "https://img.gta5-mods.com/q75/images/ubermacht-oracle-xs-le-add-on-tuning-lod-s-vehfuncs/ca9af1-stew-LQ-3.jpg",
        description: "Спортивная версия Oracle с улучшенными динамическими характеристиками."
    },
    {
        id: "zion",
        name: "Zion",
        price: 60000,
        type: "Купе",
        category: "coupe",
        image: "https://img.gta5-mods.com/q75/images/ubermacht-zion-eu-spec/ae1eb6-0_20181121034054_1.png",
        description: "Элегантное купе с классическими пропорциями и современным оснащением."
    },
    {
        id: "zion-cabrio",
        name: "Zion Cabrio",
        price: 70000,
        type: "Кабриолет",
        category: "coupe",
        image: "https://i.redd.it/ubermacht-zion-convertible-v0-wa6m637wdgya1.jpg?width=3840&format=pjpg&auto=webp&s=eb97f07b886f2f78e45c6ddf491cc629a488d42d",
        description: "Кабриолет-версия Zion для ценителей открытого вождения."
    }
];

const benefactorModels = [
    {
        id: "krieger",
        name: "Krieger",
        price: 2850000,
        type: "Гиперкар",
        category: "sport",
        image: "https://images.mein-mmo.de/medien/2019/09/GTA-Online-Krieger-Titel-2.jpg",
        description: "Гиперкар с технологиями F1, созданный для абсолютных рекордов."
    },
    {
        id: "schafter-lwb",
        name: "Schafter LWB",
        price: 95000,
        type: "Люкс-седан",
        category: "sedan",
        image: "https://pic.rutubelist.ru/video/7d/f4/7df4a80e0ba716fd73406366c0afb9b7.jpg",
        description: "Представительский седан с удлиненной базой и максимальным комфортом."
    },
    {
        id: "xls",
        name: "XLS",
        price: 110000,
        type: "SUV",
        category: "suv",
        image: "https://preview.redd.it/tqb37o3ltzs21.jpg?width=640&crop=smart&auto=webp&s=62d30698e6cf7e862bd94961917ffae3d6e7d155",
        description: "Полноразмерный SUV с роскошным интерьером и внедорожными capability."
    },
    {
        id: "stirling-gt",
        name: "Stirling GT", 
        price: 1500000,
        type: "Раритет",
        category: "vintage",
        image: "https://img.gta5-mods.com/q75/images/benefactor-stirling-add-on/eadffa-Screenshot(1349)1.jpg",
        description: "Легендарный раллийный автомобиль, восстановленный до оригинала."
    },
    {
        id: "brioso",
        name: "Brioso R/A",
        price: 25000,
        type: "Компакт",
        category: "coupe",
        image: "https://img.gta5-mods.com/q95/images/autolvce-brioso-grotti-brioso-standard/e70dbd-Image8.jpg", 
        description: "Компактный хэтчбек с ярким характером и отличной маневренностью."
    },
    {
        id: "feltzer",
        name: "Feltzer",
        price: 65000,
        type: "Родстер",
        category: "sport",
        image: "https://preview.redd.it/the-feltzer-is-underrated-v0-l515quppwpq81.jpg?width=640&crop=smart&auto=webp&s=14ffa27d5b14cbfca84984929f18634fe13e8ef0",
        description: "Спортивный родстер с классическими пропорциями и современными технологиями."
    },
    {
        id: "dubsta",
        name: "Dubsta",
        price: 85000,
        type: "SUV",
        category: "suv",
        image: "https://img.gta5-mods.com/q75/images/benefactor-dubsta-add-on-tuning-lods/b1a700-dubsta221696.jpg",
        description: "Премиальный SUV с брутальным дизайном и отличной проходимостью."
    },
    {
        id: "serrano",
        name: "Serrano",
        price: 70000,
        type: "SUV",
        category: "suv",
        image: "https://img.gta5-mods.com/q75/images/benefactor-serrano-remastered-add-on-tuning-lods/fed645-1.jpg",
        description: "Компактный SUV для города с элегантным дизайном и практичностью."
    }
];

// Глобальные переменные
let currentModels = [];
let currentFilter = 'all';
let currentSort = 'По цене (возр.)';

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    initializeCatalog();
    setupEventListeners();
});

function initializeCatalog() {
    const ubermachtGrid = document.getElementById('ubermacht-models');
    const benefactorGrid = document.getElementById('benefactor-models');
    
    if (ubermachtGrid) {
        currentModels = [...ubermachtModels];
        loadModels(currentModels, ubermachtGrid, false);
    }
    
    if (benefactorGrid) {
        currentModels = [...benefactorModels];
        loadModels(currentModels, benefactorGrid, true);
    }
}

function setupEventListeners() {
    // Фильтры по типу кузова
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Убираем активный класс у всех кнопок
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            // Добавляем активный класс текущей
            this.classList.add('active');
            
            currentFilter = this.textContent.toLowerCase();
            if (currentFilter === 'все') currentFilter = 'all';
            
            filterAndSortModels();
        });
    });
    
    // Сортировка
    document.querySelectorAll('.sort-select').forEach(select => {
        select.addEventListener('change', function() {
            currentSort = this.value;
            filterAndSortModels();
        });
    });
}

function filterAndSortModels() {
    let filteredModels = [...currentModels];
    
    // Фильтрация
    if (currentFilter !== 'all') {
        const filterMap = {
            'седаны': 'sedan',
            'купе': 'coupe', 
            'suv': 'suv',
            'спорткары': 'sport',
            'раритеты': 'vintage'
        };
        
        filteredModels = filteredModels.filter(model => 
            model.category === filterMap[currentFilter]
        );
    }
    
    // Сортировка
    filteredModels.sort((a, b) => {
        switch(currentSort) {
            case 'По цене (возр.)':
                return a.price - b.price;
            case 'По цене (убыв.)':
                return b.price - a.price;
            case 'По названию':
                return a.name.localeCompare(b.name);
            default:
                return a.price - b.price;
        }
    });
    
    // Обновляем отображение
    const ubermachtGrid = document.getElementById('ubermacht-models');
    const benefactorGrid = document.getElementById('benefactor-models');
    const isBenefactor = !!benefactorGrid;
    
    if (ubermachtGrid) loadModels(filteredModels, ubermachtGrid, false);
    if (benefactorGrid) loadModels(filteredModels, benefactorGrid, true);
}

function loadModels(models, container, isBenefactor) {
    container.innerHTML = '';
    
    if (models.length === 0) {
        container.innerHTML = '<div class="no-models">Модели не найдены</div>';
        return;
    }
    
    models.forEach(model => {
        const modelCard = createModelCard(model, isBenefactor);
        container.appendChild(modelCard);
    });
}

function createModelCard(model, isBenefactor) {
    const card = document.createElement('div');
    card.className = `model-card ${isBenefactor ? 'benefactor-model' : ''}`;
    
    const formattedPrice = `$${model.price.toLocaleString()}`;
    
    card.innerHTML = `
        <div class="model-image" style="background-image: url('${model.image}')">
            <span class="model-badge">${model.type}</span>
        </div>
        <div class="model-info">
            <h3 class="model-name">${model.name}</h3>
            <div class="model-type">${model.type}</div>
            <p class="model-description">${model.description}</p>
            <div class="model-footer">
                <div class="model-price">${formattedPrice}</div>
                <div class="model-actions">
                    <button class="details-btn" data-model-id="${model.id}">
                        Подробнее
                    </button>
                    <button class="buy-btn" data-model='${JSON.stringify(model).replace(/'/g, "&apos;")}'>
                        КУПИТЬ
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Добавляем обработчики
    const detailsBtn = card.querySelector('.details-btn');
    const buyBtn = card.querySelector('.buy-btn');
    
    detailsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showModelDetails(model, isBenefactor);
    });
    
    buyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const modelData = JSON.parse(buyBtn.dataset.model.replace(/&apos;/g, "'"));
        openBuyModal(modelData);
    });
    
    return card;
}

// Временная функция для подробностей (модальное окно)
function showModelDetails(model, isBenefactor) {
    const formattedPrice = `$${model.price.toLocaleString()}`;

    const modalHTML = `
        <div class="modal-overlay">
            <div class="modal-content ${isBenefactor ? 'benefactor-modal' : 'ubermacht-modal'}">
                <div class="modal-header">
                    <h2>${model.name}</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="modal-image" style="background-image: url('${model.image}')"></div>
                    <div class="modal-info">
                        <div class="modal-price">${formattedPrice}</div>
                        <div class="modal-type">${model.type}</div>
                        <p class="modal-description">${model.description}</p>
                        <div class="modal-features">
                            <h4>Основные характеристики:</h4>
                            <ul>
                                <li>Мощный двигатель</li>
                                <li>Премиальная отделка</li>
                                <li>Современные технологии</li>
                                <li>Высокая производительность</li>
                            </ul>
                        </div>
                        <button class="modal-config-btn">
                            Настроить конфигурацию
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Закрытие модалки - ИСПРАВЛЕННЫЙ КОД
    const overlay = document.querySelector('.modal-overlay:last-child');
    const closeBtn = overlay.querySelector('.modal-close');
    const modalConfigBtn = overlay.querySelector('.modal-config-btn');

    function closeModal() {
        overlay.remove();
    }

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    closeBtn.addEventListener('click', closeModal);

    modalConfigBtn.addEventListener('click', () => {
        configureModel(model.id);
        closeModal();
    });
}

function closeModal() {
    overlay.remove();
}

// ⬇️⬇️⬇️ ДОБАВЬ ЭТУ ФУНКЦИЮ В САМЫЙ КОНЕЦ ⬇️⬇️⬇️
window.configureModel = function(modelId) {
    // Переход в конфигуратор с выбранной моделью
    window.location.href = `configurator.html?model=${modelId}`;
};

// Функции для покупки
let currentBuyModel = null;

function openBuyModal(modelData) {
    currentBuyModel = modelData;
    
    document.getElementById('buyModelName').textContent = modelData.name;
    document.getElementById('buyModelPrice').textContent = `$${modelData.price.toLocaleString()}`;
    document.getElementById('buyTotalPrice').textContent = `$${modelData.price.toLocaleString()}`;
    
    document.getElementById('buyModal').style.display = 'flex';
}

function closeBuyModal() {
    document.getElementById('buyModal').style.display = 'none';
    document.getElementById('buyForm').reset();
    currentBuyModel = null;
}

// Делаем функции глобальными
window.openBuyModal = openBuyModal;
window.closeBuyModal = closeBuyModal;

// Обработчик формы покупки (добавь после DOMContentLoaded)
document.addEventListener('DOMContentLoaded', function() {
    const buyForm = document.getElementById('buyForm');
    if (buyForm) {
        buyForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!currentBuyModel) {
                alert('❌ Ошибка: модель не выбрана');
                return;
            }
            
            const submitBtn = buyForm.querySelector('.submit-buy-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = 'Отправка...';
            submitBtn.disabled = true;
            
            const orderData = {
                customerName: document.getElementById('buyCustomerName').value,
                customerDiscord: document.getElementById('buyCustomerDiscord').value,
                customerComment: document.getElementById('buyCustomerComment').value,
                model: currentBuyModel.name,
                price: `$${currentBuyModel.price.toLocaleString()}`
            };
            
            const success = await submitBuyOrder(orderData);
            
            if (success) {
                alert('✅ Заявка отправлена! Свяжемся с вами в Discord.');
                closeBuyModal();
            } else {
                alert('❌ Ошибка. Попробуйте еще раз.');
            }
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
    }

    // Закрытие модалки по клику вне её
    const buyModal = document.getElementById('buyModal');
    if (buyModal) {
        buyModal.addEventListener('click', (e) => {
            if (e.target === buyModal) closeBuyModal();
        });
    }
});

// Функция отправки в Discord
async function submitBuyOrder(orderData) {
    try {
        const discordMessage = {
            username: "Ü&B Center Продажи",
            embeds: [{
                title: "🛒 ПОКУПКА ИЗ КАТАЛОГА",
                color: 0xd4af37,
                fields: [
                    { name: "👤 Клиент", value: orderData.customerName, inline: true },
                    { name: "📞 Discord", value: orderData.customerDiscord, inline: true },
                    { name: "🚗 Модель", value: orderData.model, inline: true },
                    { name: "💰 Стоимость", value: orderData.price, inline: true },
                    { name: "💬 Примечание", value: orderData.customerComment || "Не указано", inline: false }
                ],
                timestamp: new Date().toISOString()
            }]
        };

        const response = await fetch('https://discord.com/api/webhooks/1444051261467918428/sBGmskTcfitOhalpvuKTC2RGIFMplQkjdkcJMkl2tX4meH60lB0E4XPKbjFgHHx6Xsto', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(discordMessage)
        });

        return response.ok;
    } catch (error) {
        console.error('Ошибка отправки:', error);
        return false;
    }
}

// Закрытие модалки
document.getElementById('buyModal').addEventListener('click', (e) => {
    if (e.target.id === 'buyModal') closeBuyModal();
});
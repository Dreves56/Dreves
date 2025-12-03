// Плавная прокрутка для навигации
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Находим все кнопки выбора
    const selectButtons = document.querySelectorAll('.select-btn');
    
    // Для каждой кнопки добавляем обработчик
    selectButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Находим название материала
            const materialName = this.closest('.material-card')
                                .querySelector('h3').textContent;
            
            // Показываем сообщение
           alert('Вы выбрали: ${materialName}');
            
            // Можно сохранить в localStorage
            localStorage.setItem('selectedMaterial', materialName);
            
            // Изменяем внешний вид кнопки
            this.textContent = '✓ Выбрано';
            this.style.background = '#27ae60';
            this.disabled = true;
        });
    });
});
    // Отправка на сервер
    const formData = new FormData(this);
    const name = formData.get('name') || 'пользователь';
    
    alert ('Спасибо, ${name} Мы свяжемся с вами в ближайшее время для уточнения деталей.');
    this.reset();
    
// Фиксированная навигация при скролле
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.backgroundColor = '#fff';
    }
    // ===== КНОПКИ ВЫБОРА МАТЕРИАЛА =====
 document.addEventListener('DOMContentLoaded', function() {
    // Находим все кнопки
    const selectButtons = document.querySelectorAll('.btn-select');
    const materialField = document.getElementById('selectedMaterial');
    
    if (selectButtons.length === 0) {
        console.log('Кнопки .btn-select не найдены');
        return;
    }
    
    if (!materialField) {
        console.log('Поле #selectedMaterial не найдено');
        return;
    }
    
    // Обработчик для кнопок выбора
    selectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const material = this.getAttribute('data-material');
            const price = this.getAttribute('data-price');
            
            // 1. Сбрасываем все кнопки
            selectButtons.forEach(btn => {
                btn.innerHTML = '<i class="fas fa-cube"></i> Выбрать';
                btn.classList.remove('selected');
            });
            
            // 2. Выделяем текущую кнопку
            this.innerHTML = '<i class="fas fa-check"></i> Выбрано';
            this.classList.add('selected');
            
            // 3. Сохраняем материал
            materialField.value = material;
            
            // 4. Показываем уведомление
            showMaterialAlert(material, price);
            
            // 5. Прокручиваем к форме через 1 секунду
            setTimeout(() => {
                const form = document.getElementById('orderForm');
                if (form) {
                    form.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 1000);
        });
    });
    
    // Функция уведомления
    function showMaterialAlert(material, price) {
        // Удаляем старое уведомление
        const oldAlert = document.querySelector('.material-alert');
        if (oldAlert) oldAlert.remove();
        
        // Создаём новое
        const alert = document.createElement('div');
        alert.className = 'material-alert';
        alert.innerHTML = 
            <div class="alert-content">
                <i class="fas fa-check-circle"></i>
                <div>
                    <strong>Выбрано: ${material}</strong>
                    <p>Стоимость от ${formatPrice(price)} за м²</p>
                    <p>Теперь заполните форму заказа ниже ↓</p>
                </div>
                <button class="alert-close">&times;</button>
            </div>
        ;
        
        document.body.appendChild(alert);
        
        // Кнопка закрытия
        alert.querySelector('.alert-close').addEventListener('click', () => {
            alert.remove();
        });
        
        // Автоудаление через 5 секунд
        setTimeout(() => {
            if (alert.parentNode) {
                alert.style.opacity = '0';
                setTimeout(() => alert.remove(), 300);
            }
        }, 5000);
    }
    
    // Форматирование цены
    function formatPrice(price) {
        return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
    }
});
});
// Ждём полной загрузки DOM перед выполнением кода
document.addEventListener('DOMContentLoaded', function () {
    const newsSection = document.querySelector('.news'); // Находим контейнер с новостями по классу
    const listRadio = document.getElementById('radio-list'); // Находим радио‑кнопку «Список» по ID
    const tileRadio = document.getElementById('radio-tile'); // Находим радио‑кнопку «Сетка» по ID

    // Функция для обновления вида отображения новостей (Список/Сетка)
    function updateView() {
        // Переключаем класс news--grid в зависимости от состояния tileRadio
        // добавляем, если tileRadio отмечена (checked === true),
        // удаляем, если не отмечена (checked === false)
        newsSection.classList.toggle('news--grid', tileRadio.checked);
    }

    listRadio.addEventListener('change', updateView);
    tileRadio.addEventListener('change', updateView);

    // Инициализация: устанавливаем начальный вид новостей
    // Инициализируем отображение при загрузке страницы:
    // применяем текущий вид новостей (согласно выбранному по умолчанию варианту)
    updateView();
});

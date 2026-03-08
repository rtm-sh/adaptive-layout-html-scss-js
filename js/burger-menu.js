// Ждём полной загрузки DOM перед выполнением кода
document.addEventListener('DOMContentLoaded', function () {
    const menuButton = document.querySelector('.header__menu'); // Находим кнопку меню
    const header = document.querySelector('.header'); // Находим элемент шапки сайта
    const overlay = document.querySelector('.overlay'); // Находим элемент затемнения (оверлея)

    // Функция для открытия/закрытия меню и обновления атрибутов доступности
    function toggleMenu() {
        header.classList.toggle('header--open'); // Переключаем класс у шапки: открываем/закрываем меню
        overlay.classList.toggle('overlay--active'); // Переключаем класс у оверлея: показываем/скрываем затемнение

        const isOpen = header.classList.contains('header--open'); // Проверяем, открыто ли меню сейчас (есть ли класс header--open)
        menuButton.setAttribute('aria-expanded', isOpen); // Обновляем ARIA‑атрибут: сообщает скринридерам состояние меню (открыто/закрыто)

        // Меняем текстовое описание кнопки для скринридеров
        menuButton.setAttribute('aria-label', isOpen
            // Если меню открыто — надпись «Закрыть меню»
            ? 'Закрыть меню'
            // Если закрыто — надпись «Открыть меню»
            : 'Открыть меню'
        );
    }

    menuButton.addEventListener('click', () => {
        toggleMenu();
    });
});

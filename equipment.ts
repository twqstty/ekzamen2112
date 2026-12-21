export type EquipmentCategory = 'Ноутбуки' | 'Периферия' | 'Сетевое';
export type EquipmentStatus = 'В наличии' | 'Выдано';

export interface LabItem {
  id: number;
  name: string;
  category: EquipmentCategory;
  quantity: number;
  status: EquipmentStatus;
  shortDesc: string;
  fullDesc: string;
  specs: string[];
}

export const LAB_EQUIPMENT: LabItem[] = [
  {
    id: 1,
    name: 'Ноутбук Lenovo ThinkPad E15',
    category: 'Ноутбуки',
    quantity: 8,
    status: 'В наличии',
    shortDesc: 'Рабочая станция для веб-разработки и Docker.',
    fullDesc: 'Основной учебный ноутбук для занятий по фронтенду и бэкенду. Предустановлены Node.js, Git и VS Code.',
    specs: ['RAM: 16 ГБ DDR4', 'SSD: 512 ГБ NVMe', 'Экран: 15.6" Full HD IPS'],
  },
  {
    id: 2,
    name: 'Ноутбук Apple MacBook Air M2',
    category: 'Ноутбуки',
    quantity: 3,
    status: 'Выдано',
    shortDesc: 'Ноутбук для тестирования мобильных и PWA-сборок.',
    fullDesc: 'Используется на защитах проектов и при проверке кроссбраузерности в Safari.',
    specs: ['Чип: Apple M2', 'RAM: 16 ГБ', 'SSD: 256 ГБ'],
  },
  {
    id: 3,
    name: 'Монитор Dell P2422H 24"',
    category: 'Периферия',
    quantity: 14,
    status: 'В наличии',
    shortDesc: 'IPS-монитор с регулировкой по высоте и USB-хабом.',
    fullDesc: 'Второй экран на учебные столы для параллельной работы с кодом и макетами в Figma.',
    specs: ['Матрица: IPS 60 Гц', 'Разрешение: 1920×1080', 'Порты: HDMI, DisplayPort, USB 3.2'],
  },
  {
    id: 4,
    name: 'Графический планшет Wacom Intuos S',
    category: 'Периферия',
    quantity: 5,
    status: 'Выдано',
    shortDesc: 'Компактный планшет для схем архитектуры и UI-набросков.',
    fullDesc: 'Выдаётся на занятия по проектированию интерфейсов и разбору схем на онлайн-доске.',
    specs: ['Активная область: 152×95 мм', 'Чувствительность: 4096 уровней', 'Подключение: USB / Bluetooth'],
  },
  {
    id: 5,
    name: 'Маршрутизатор MikroTik hEX S',
    category: 'Сетевое',
    quantity: 4,
    status: 'В наличии',
    shortDesc: 'Гигабитный роутер для настройки локальных стендов.',
    fullDesc: 'Применяется для раздачи локальной сети в аудитории и стендовых проверок HTTP-сервисов.',
    specs: ['Порты: 5× Gigabit Ethernet', 'SFP-слот: 1 шт.', 'Поддержка PoE'],
  },
  {
    id: 6,
    name: 'Коммутатор TP-Link TL-SG108',
    category: 'Сетевое',
    quantity: 6,
    status: 'В наличии',
    shortDesc: '8-портовый неуправляемый гигабитный свитч.',
    fullDesc: 'Металлический корпус, подключение рабочих станций в один сегмент сети без сложной настройки.',
    specs: ['Порты: 8× 10/100/1000 Мбит/с', 'Корпус: металл', 'Plug & Play'],
  },
];

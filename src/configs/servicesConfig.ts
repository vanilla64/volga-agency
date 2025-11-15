import { IServiceCardItem } from '../types/ServiceCardItem';
import pic1 from '../assets/serviceCards/pic-1.png'
import pic2 from '../assets/serviceCards/pic-2.png'
import pic3 from '../assets/serviceCards/pic-3.png'

export const servicesConfig: IServiceCardItem[] = [
  {
    title: 'Объемные буквы',
    description: 'Объёмные буквы - это один из наиболее востребованных рекламных инструментов. Такие вывески могут отличаться по размеру, материалу, цвету, шрифту, способу организации подсветки.',
    limits: 'от 2 до 14 дней',
    price: 'от 16 тыс. руб.',
    img: pic1,
  },
  {
    title: 'Брендирование автотранспорта',
    description: 'Брендирование транспорта — это технологический процесс размещения на заранее подготовленной поверхности транспортного средства рекламы той фирмы, услуги которой Вы хотите продвинуть.',
    limits: 'от 2 до 14 дней',
    price: 'от 16 тыс. руб.',
    img: pic2,
  },
  {
    title: 'Изготовление лайтбоксов',
    description: 'Световые короба — это светотехнические изделия, которые широко используются как в рекламных, так и в информационных целях.',
    limits: 'от 2 до 14 дней',
    price: 'от 16 тыс. руб.',
    img: pic3,
  },
]

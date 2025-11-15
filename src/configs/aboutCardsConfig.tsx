import { IAboutCardItem } from '../types/AboutCard';
import medal from '../assets/aboutSection/medal.svg';
import clock from '../assets/aboutSection/clock.svg';
import { Typography } from 'antd';

const { Text } = Typography;

export const aboutCardsConfig: IAboutCardItem[] = [
  {
    title: <Text>Гарантия <strong>качества</strong></Text>,
    description: 'Если даже в полученной партии вы обнаружите брак (некачественная обрезка, несоответствие цвета или макета — перепечатаем в срочном порядке и за наш счет). При этом нет необходимости все проверять сразу — мы даем 3 дня на проверку.',
    img: medal,
  },
  {
    title: <Text>Гарантия <strong>сроков</strong></Text>,
    description: 'Мы понимаем, насколько важно получить заказ вовремя, поэтому несем материальную ответственность за срыв сроков, которая прописана в договоре.',
    img: clock,
  },
]

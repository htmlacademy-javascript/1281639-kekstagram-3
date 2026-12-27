import { getRandomInteger, getRandomArrayElement, createIdGenerator } from './util.js';

//константы для данного модуля
const GALLERY_LENGTH = 25;
const AVATAR_MIN_ID = 1;
const AVATAR_MAX_ID = 6;
const MIN_LIKES = 15;
const MAX_LIKES = 200;
const MIN_COMMENTS_COUNT = 0;
const MAX_COMMENTS_COUNT = 30;


const NAMES = [
  'Николай',
  'Елена',
  'Артем',
  'Никита',
  'Света',
  'Ирина',
  'Сергей',
  'Юлия',
  'Вечеслав',
  'Игорь'
];

const COMMENTS = [
  'Всё отлично',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const DESCRIPTIONS = [
  'Вид на пляж с отелем на заднем фоне',
  'Указатель пути к пляжу',
  'Вид на бухту с берега',
  'Девушка на пляже',
  'Овощное рагу',
  'Черный автомобиль с открытой дверью',
  'Разрезанная клубника в тарелке',
  'Сок и ягоды на столе',
  'Самолет пролетает над пляжем',
  'Обувь в обувнице',
  'Дорога и огороженные участки',
  'Автомобиль Ауди',
  'Салат в тарелке',
  'Котик в виде суши',
  'Ноги в сапогах на диване и журныльный столик',
  'Летящий самолет',
  'Хор на сцене',
  'Красный автомобиль',
  'Тапочки с подсветкой',
  'Пальмы и дома',
  'Салат в тарелке',
  'Закат на пляже',
  'Краб',
  'Фото с концерта',
  'Автомобиль и бегемот'
];


const createMessage = () => //функция генерирует комментарий из массова комментариев, из одного или двух значений
  Array.from({ length: getRandomInteger(1, 2) }, () =>
    getRandomArrayElement(COMMENTS)
  ).join(' ');


const createCommentId = createIdGenerator();

const createComment = () =>({
  id: createCommentId(),
  avatar: `img/avatar-${getRandomInteger(AVATAR_MIN_ID, AVATAR_MAX_ID)}.svg`,
  message: createMessage(),
  name: getRandomArrayElement(NAMES)
});

const createPicture = (index) => ({
  id: index,
  url: `photos/${index + 1}.jpg`,
  description: DESCRIPTIONS[index], //добавляем описания к соответствующим фото, порядок фото известен
  likes: getRandomInteger(MIN_LIKES, MAX_LIKES),
  comments: Array.from(
    { length: getRandomInteger(MIN_COMMENTS_COUNT, MAX_COMMENTS_COUNT) },
    () => createComment()
  ),
});

const createGallery = () =>
  Array.from({ length: GALLERY_LENGTH }, (_, pictureIndex) =>
    createPicture(pictureIndex)
  );

export { createGallery };


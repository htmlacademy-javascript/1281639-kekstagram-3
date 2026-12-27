import { showBigPicture } from './show-big-picture.js';

const thumbnailTemplate = document.querySelector('#picture').content.querySelector('.picture');
const container = document.querySelector('.pictures');

const createThumbnail = (thumbnail) => {
  const {url, description, comments, likes} = thumbnail;
  const picture = thumbnailTemplate.cloneNode(true);

  picture.querySelector('.picture__img').src = url;
  picture.querySelector('.picture__img').alt = description;
  picture.querySelector('.picture__comments').textContent = comments.length;
  picture.querySelector('.picture__likes').textContent = likes;

  const onThumbnailElementClick = (evt) => {
    evt.preventDefault();
    showBigPicture(thumbnail);
  };

  picture.addEventListener('click', onThumbnailElementClick);

  return picture;
};

const renderThumbnails = (thumbnails) => {
  const fragment = document.createDocumentFragment();
  thumbnails.forEach((thumbnail) => {
    const thumbnailElement = createThumbnail(thumbnail);
    fragment.append(thumbnailElement);
  });

  container.append(fragment);
};

export { renderThumbnails };

//блок отображения полноэкранного изображения
import { numDecline, toggleClass, isEscapeKey} from './util.js';
const COMMENTS_STEP = 5;

const body = document.querySelector('body');
const commentContainer = document.querySelector('#social__comment').content.querySelector('.social__comment');
const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const pictureCaption = bigPicture.querySelector('.social__caption');
const socialCommentsShownCount = bigPicture.querySelector('.social__comment-shown-count');
const socialCommentsTotalCount = bigPicture.querySelector('.social__comment-total-count');
const socialCommentsText = bigPicture.querySelector('.social__comment-text');
const socialComments = bigPicture.querySelector('.social__comments');
const loadCommentsButton = bigPicture.querySelector('.comments-loader');
const pictureCloseButton = bigPicture.querySelector('.big-picture__cancel');

const commentFragment = document.createDocumentFragment();

let commentsCount = COMMENTS_STEP;
let currentComments = [];

const toggleModal = () => {
  toggleClass(bigPicture, 'hidden');
  toggleClass(body, 'modal-open');
};

const show = (picture) => {
  const {url, likes, description} = picture;

  bigPictureImage.src = url;
  likesCount.textContent = likes;
  pictureCaption.textContent = description;
};

const closeBigPicture = () => {
  commentsCount = COMMENTS_STEP;
  toggleModal();
  document.removeEventListener('keydown', onBigPictureEscKeydown);
};

function onBigPictureEscKeydown(evt) {
  if (isEscapeKey(evt)) {
    closeBigPicture();
  }
}

const onCloseBigPictureClick = () => {
  closeBigPicture();

  document.removeEventListener('keydown', onBigPictureEscKeydown);
};

const renderComment = (comment) => {
  const newComment = commentContainer.cloneNode(true);

  const avatar = newComment.querySelector('.social__picture');

  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  newComment.querySelector('.social__text').textContent = comment.message;

  return newComment;
};


const renderComments = () => {
  socialComments.innerHTML = '';
  commentsCount = (commentsCount > currentComments.length) ? currentComments.length : commentsCount;

  socialCommentsShownCount.textContent = commentsCount;
  socialCommentsTotalCount.textContent = currentComments.length;
  socialCommentsText.textContent = numDecline(currentComments.length, 'комментария', 'комментариев', 'комметариев');

  for (let i = 0; i < commentsCount; i++) {
    commentFragment.appendChild(renderComment(currentComments[i]));
  }

  if (currentComments.length <= COMMENTS_STEP || commentsCount >= currentComments.length) {
    loadCommentsButton.classList.add('hidden');
  } else {
    loadCommentsButton.classList.remove('hidden');
  }

  socialComments.appendChild(commentFragment);
};

const onLoadButtonClick = () => {
  commentsCount += COMMENTS_STEP;
  renderComments();
};

const showBigPicture = (picture) => {

  currentComments = picture.comments.slice();

  show(picture);

  renderComments();

  document.addEventListener('keydown', onBigPictureEscKeydown);

  toggleModal();
};

loadCommentsButton.addEventListener('click', onLoadButtonClick);
pictureCloseButton.addEventListener('click', onCloseBigPictureClick);

export { showBigPicture };

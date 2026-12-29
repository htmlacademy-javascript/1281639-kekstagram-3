// иодуль для работы с формой
import { toggleClass, isEscapeKey } from './util.js';

const body = document.querySelector('body');
const uploadForm = body.querySelector('.img-upload__form');
const fileField = uploadForm.querySelector('.img-upload__input');
const hashtagField = uploadForm.querySelector('.text__hashtags');
const commentField = uploadForm.querySelector('.text__description');
const overlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');

const MAX_HASHTAG_COUNT = 5;
const hashtag = /^#[a-zа-яё0-9]{1,19}$/i;


const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
}, false);

const toggleModal = () => {
  toggleClass(overlay, 'hidden');
  toggleClass(body, 'modal-open');
};

const openForm = () => {
  toggleModal();
  body.addEventListener('keydown', onUploadFormEscKeydown);
};

const resetForm = () => {
  uploadForm.reset();
};

const CloseForm = () => {
  toggleModal();
  resetForm();
  body.removeEventListener('keydown', onUploadFormEscKeydown);
};

const isTextFieldFocused = () =>
  document.activeElement === hashtagField ||
  document.activeElement === commentField;

function onUploadFormEscKeydown(evt){
  if (isEscapeKey(evt) && !isTextFieldFocused()) {
    evt.preventDefault();
    CloseForm();
  }
}

const onCancelButtomClick = () => {
  CloseForm();
};

const onFileUploadChange = () => {
  openForm();
};

const validateHashtagsCounts = (value) => {
  const hashtags = value.split(' ');
  return (hashtags.length <= MAX_HASHTAG_COUNT);
};

const validateHashtagsUnique = (value) => {
  const hashtags = value.toLowerCase().split(' ');

  const set = new Set(hashtags);
  return (hashtags.length === set.size);
};

const validateHashtag = (value) => {
  const hashtags = value.split(' ');
  for (let i = 0; i < hashtags.length; i++) {
    if (!hashtag.test(hashtags[i])) {
      return false;
    }
  }
  return true;
};

pristine.addValidator(
  hashtagField,
  validateHashtagsCounts,
  'Нельзя указать больше 5 хэштегов'
);

pristine.addValidator(
  hashtagField,
  validateHashtagsUnique,
  'Хэштеги не должны повторяться'
);

pristine.addValidator(
  hashtagField,
  validateHashtag,
  'Хэштег должен начинаться с символа # и состоять только из букв и чисел.'
);

const onFormSubmit = (evt) => {
  evt.preventDefault();
  pristine.validate();
};

fileField.addEventListener('change', onFileUploadChange);
cancelButton.addEventListener('click', onCancelButtomClick);
uploadForm.addEventListener('submit', onFormSubmit);

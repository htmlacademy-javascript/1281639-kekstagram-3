import { createGallery } from './data.js';
import { renderThumbnails } from './render-thumbnail.js';
import './upload-form.js';

renderThumbnails(createGallery());

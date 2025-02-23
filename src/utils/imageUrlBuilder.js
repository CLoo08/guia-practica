import { BASE_IMAGE_URL } from '../constants/urls';

function buildImageUrl(imagePath) {
  if (imagePath === "../../imagenes/default_portrait.webp") {
    return imagePath;
  }
  if (imagePath.startsWith("http")) {
    return imagePath;
  }
  return `${BASE_IMAGE_URL}${imagePath}`;
}

export { buildImageUrl };

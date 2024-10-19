function addCloudinaryTransformation(url, transformations) {
    // Check if the URL is a Cloudinary URL
    if (url.includes('/upload/')) {
      // Insert transformations after '/upload/'
      return url.replace('/upload/', `/upload/${transformations}/`);
    }
    return url; // If not a Cloudinary URL, return the original URL
  }


export default addCloudinaryTransformation
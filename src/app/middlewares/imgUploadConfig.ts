import multer from 'multer';

// Configure multer to handle file uploads
// '/temp' for vercel
const upload = multer({ dest: '/tmp/uploads/' }); // Saves files to "uploads" directory temporarily
export default upload;
